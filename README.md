# AutoHub

A React and Vite storefront for car parts, backed by Express and MongoDB.
The frontend calls the local API on port 5000 for products, orders and customers.

## Run locally

Install Node.js with npm and start a local MongoDB instance. From the repository root, create `backend/.env` with this line for a local demo database:

```dotenv
MONGO_URI=mongodb://127.0.0.1:27017/autohub_demo
```

Keep credentials out of Git. If using Atlas, use a separate demo database and put the connection string only in that local file.

In one terminal run

```sh
cd backend
npm install
node server.js
```

Open http://localhost:5000/api/products and check that you get a JSON array. An empty database can return an empty array.

In another terminal, starting from the repository root, run

```sh
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite. On Windows PowerShell, use `npm.cmd` if script execution is disabled.

## Demo checklist

1. Use demo inventory and check that a product returned by the API appears in the catalogue.
2. Search for its name and add it to the cart. Change the quantity and verify the subtotal.
3. Use fictional contact details and cash on delivery for a test order. Check the order in the admin view.
4. Run `npm run build` in the frontend folder to verify the production build.

Keep this demo local. The API exposes customer and order data, so use synthetic data only.
