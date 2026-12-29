const {makeApp}=require('./server');
const bcrypt=require('./node_modules/bcryptjs');
const session=require('./node_modules/express-session');
const mongoose=require('./node_modules/mongoose');
const assert=require('node:assert/strict');
const id=new mongoose.Types.ObjectId().toString();
let order,account;
Object.assign(mongoose.model('Product'),{find:async()=>[{_id:id,price:899}],findOneAndUpdate:async()=>({name:'Filter',price:899})});
Object.assign(mongoose.model('Order'),{find:()=>({sort:()=>[order]}),create:async arr=>{order=arr[0]}});
Object.assign(mongoose.model('Account'),{create:async a=>{account=a},findOne:()=>({select:()=>account}),updateOne:async()=>{}});
mongoose.connection.transaction=async fn=>fn({});
const password=require('node:crypto').randomBytes(18).toString('hex');
const app=makeApp(new session.MemoryStore(),bcrypt.hashSync(password,4),password,false);
const server=app.listen(0,'127.0.0.1',async()=>{
try {
let cookie='';
async function test(path,code,body,method=body?'POST':'GET'){
 const r=await fetch('http://127.0.0.1:'+server.address().port+path,{method,headers:{cookie,'Content-Type':'application/json'},body:JSON.stringify(body)});
 console.log(path,r.status);assert.equal(r.status,code);
 if(r.headers.get('set-cookie'))cookie=r.headers.get('set-cookie').split(';')[0];
}
await test('/',200);await test('/api/products',200);await test('/api/orders',403);await test('/api/customers',403);await test('/api/products',403,{});await test('/api/orders',401,{});
await test('/api/login',401,{email:'admin',password:'incorrectpassword'});
await test('/api/signup',200,{email:'test@example.org',password,fullName:'sample',admin:true});
assert.notEqual(account.hash,password);
await test('/api/orders',403);
const data={items:[{id,quantity:2,price:899}],amount:1,address:'Test',phone:'9876543210',pinCode:'123456',city:'Test',customer:'Test'};
await test('/api/orders',201,data);assert.equal(order.amount,1798);
data.items[0].price=1;await test('/api/orders',409,data);
await test('/api/logout',204,{});
await test('/api/login',200,{email:'admin',password});await test('/api/orders',200);
await test('/api/logout',204,{});await test('/api/orders',403);
}finally{server.close()}
});
