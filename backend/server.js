require('dotenv').config({quiet:true});
const path = require('node:path');
const { randomUUID } = require('node:crypto');
const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const helmet = require('helmet');
const session = require('express-session');
const { MongoStore } = require('connect-mongo');
const { rateLimit } = require('express-rate-limit');
const Product = require('./models/Product');
const Order = require('./models/Order');
const Account = mongoose.model('Account', {
  email: {type:String, unique:true}, name:String, hash:{type:String,select:false}, orders:{type:Number,default:0}
});
const clean = x => typeof x === 'string' ? x.trim() : '';
const validPassword = x => typeof x==='string' && x.length>=10 && Buffer.byteLength(x)<=72;
const validEmail = x => x.length<=254 && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x);
const validStock = x => Number.isSafeInteger(x) && x>=0 && x<=1000000;
const admin = (req,res,next) => req.session.user?.admin === true ? next() : res.sendStatus(403);
const limit = n => rateLimit({windowMs:900000,limit:n,standardHeaders:true,legacyHeaders:false});
const invalid = res => res.status(400).json({error:'Check your details and try again.'});

function makeApp(store,adminHash,secret,production) {
  const app = express();
  if(production) app.set('trust proxy',1);
  app.use(helmet({contentSecurityPolicy:{directives:{'img-src':["'self'",'data:','https:']}}}));
  app.get('/healthz',(req,res)=>res.sendStatus(mongoose.connection.readyState===1?200:503));
  app.use(express.static(path.resolve(__dirname,'../frontend/dist')));
  app.use('/api', (req,res,next)=>{
    res.set('Cache-Control','no-store');
    if(!['GET','HEAD'].includes(req.method) && (!req.is('application/json') || req.get('Sec-Fetch-Site')==='cross-site')) return res.sendStatus(403);
    next();
  },express.json({limit:'24kb'}),session({
    name:'ah.sid',store,secret,resave:false,saveUninitialized:false,
    cookie:{httpOnly:true,sameSite:'strict',secure:production,maxAge:3600000}
  }));
  app.get('/api/session',(req,res)=>res.json(req.session.user||null));
  app.post('/api/logout',(req,res,next)=>req.session.destroy(err=>err?next(err):res.clearCookie('ah.sid').sendStatus(204)));
  app.post(['/api/login','/api/signup'],limit(15),async(req,res,next)=>{
    const {password}=req.body;
    const email=clean(req.body.email).toLowerCase();
    const name=clean(req.body.fullName);
    const isAdmin=email==='admin';
    let user;
    if(req.path==='/api/signup'){
      if(!validEmail(email)||!validPassword(password)||!name||name.length>100) return invalid(res);
      await Account.create({email,name,hash:await bcrypt.hash(password,12)});
      user={email,name,admin:false};
    } else {
      const account=isAdmin?null:await Account.findOne({email}).select('+hash');
      if(!validPassword(password)||!await bcrypt.compare(password,isAdmin?adminHash:(account?.hash||adminHash))||(!isAdmin&&!account)) return res.sendStatus(401);
      user={email,name:isAdmin?'Admin':account.name,admin:isAdmin};
    }
    req.session.regenerate(err=>{
      if(err) return next(err);
      req.session.user=user;
      res.json(user);
    });
  });
  app.get('/api/products',async(req,res)=>res.json(await Product.find()));
  app.get('/api/customers',admin,async(req,res)=>res.json(await Account.find().select('name email orders').lean()));
  app.get('/api/orders',admin,async(req,res)=>res.json(await Order.find().sort({date:-1})));
  app.post('/api/products',admin,async(req,res)=>{
    const {price,stock}=req.body;
    const name=clean(req.body.name),category=clean(req.body.category),image=clean(req.body.image);
    if(!name||!category||!validStock(stock)||!Number.isSafeInteger(price)||price<1||price>100000000||(image&&!image.startsWith('https://'))) return invalid(res);
    if(await Product.exists({name})) return res.sendStatus(409);
    res.status(201).json(await Product.create({name,category,price,stock,image,alt:name,id:Date.now()}));
  });
  app.put('/api/products/:id',admin,async(req,res)=>{
    const {stock}=req.body;
    if(!validStock(stock)) return invalid(res);
    const item=await Product.findByIdAndUpdate(req.params.id,{stock},{new:true});
    if(!item) return res.sendStatus(404);
    res.json(item);
  });
  app.delete('/api/products/:id',admin,async(req,res)=>{
    if(!await Product.findByIdAndDelete(req.params.id)) return res.sendStatus(404);
    res.json({deleted:true});
  });
  app.put('/api/orders/:id',admin,async(req,res)=>{
    const {status}=req.body;
    if(!['Pending','Confirmed','Processing','Shipped','Delivered','Cancelled'].includes(status)) return invalid(res);
    const order=await Order.findByIdAndUpdate(req.params.id,{status},{new:true});
    if(!order) return res.sendStatus(404);
    res.json(order);
  });
  app.post('/api/orders',limit(10),async(req,res)=>{
    const user=req.session.user;
    if(!user||user.admin) return res.sendStatus(401);
    const {items}=req.body;
    const details=Object.fromEntries(['customer','address','phone','city','pinCode'].map(k=>[k,clean(req.body[k])]));
    if(Object.values(details).some(v=>!v||v.length>300)||!/^\d{10}$/.test(details.phone)||!/^\d{6}$/.test(details.pinCode)||!Array.isArray(items)||!items.length||items.length>50) return invalid(res);
    if(items.some(x=>!x||!mongoose.isObjectIdOrHexString(x.id)||!Number.isInteger(x.quantity)||x.quantity<1||x.quantity>100)) return invalid(res);
    const orderId='AH'+randomUUID().slice(0,8).toUpperCase();
    await mongoose.connection.transaction(async session=>{
      const lines=[];
      for(const {id,quantity,price} of items){
        const product=await Product.findOneAndUpdate({_id:id,stock:{$gte:quantity}},{$inc:{stock:-quantity}},{session});
        if(!product||product.price!==price) throw Object.assign(new Error('Inventory changed'),{inventory:true});
        lines.push({name:product.name,price:product.price,quantity});
      }
      const amount=lines.reduce((n,x)=>n+x.price*x.quantity,0);
      await Order.create([{...details,orderId,items:lines,amount,email:user.email,paymentMethod:'COD'}],{session});
      await Account.updateOne({email:user.email},{$inc:{orders:1}},{session});
    });
    res.status(201).json({orderId});
  });
  app.use((err,req,res,next)=>{
    if(err.inventory||err.code===11000) return res.sendStatus(409);
    if(err.name==='CastError'||err.status===400) return invalid(res);
    console.error('Request failed',err.name);
    res.sendStatus(500);
  });
  return app;
}
async function start(serverless = false){
  const {ADMIN_PASSWORD,MONGO_URI,SESSION_SECRET,NODE_ENV,PORT}=process.env;
  function requireSetting(ok,reason){
    if(!ok) {console.error('Configuration issue:',reason);throw Error('Invalid configuration')}
  }
  requireSetting(validPassword(ADMIN_PASSWORD)&&ADMIN_PASSWORD.length>=16,'ADMIN_PASSWORD needs 16 or more characters and at most 72 bytes');
  requireSetting(SESSION_SECRET?.length>=32,'SESSION_SECRET needs at least 32 characters');
  const uri=clean(MONGO_URI).replace(/^MONGO_URI\s*=\s*/,'').replace(/^["']|["']$/g,'');
  requireSetting(/^mongodb(\+srv)?:\/\//.test(uri),'MONGO_URI needs a MongoDB connection string');
  requireSetting(!/[<>]/.test(uri),'Replace the placeholders in MONGO_URI');
  console.log('Connecting to MongoDB');
  await mongoose.connect(uri,{serverSelectionTimeoutMS:15000});
  console.log('MongoDB connected. Initializing collections');
  await Promise.all([Account.init(),Order.init(),Product.init()]);
  if(process.env.SEED_PRODUCTS==='true' && !await Product.exists({})){
    await Product.insertMany([
      ['Premium Brake Pads','Brakes',1499,25],['Engine Air Filter','Engine',899,18],
      ['Car Battery','Electrical',5499,8],['LED Headlights','Lighting',2499,15]
    ].map(([name,category,price,stock],i)=>({name,category,price,stock,id:i+1,alt:name})));
  }
  const store=MongoStore.create({client:mongoose.connection.getClient(),dbName:mongoose.connection.name});
  const app=makeApp(store,await bcrypt.hash(ADMIN_PASSWORD,12),SESSION_SECRET,NODE_ENV==='production');
  if (serverless) return app;

return app.listen(PORT || 5000, '0.0.0.0', () => {
  console.log('AutoHub ready');
});
}
module.exports={makeApp,start};
if(require.main===module) start().catch(err=>{console.error('Check environment and MongoDB connectivity:',err.name, String(err.code||'').replace(/[^A-Za-z0-9_]/g,'').slice(0,20));process.exit(1)});
