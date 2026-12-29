# AutoHub on Render
This branch supersedes the local-only instructions in README.md.
Deploy the deploy-autohub branch as a Render Blueprint. Choose the free web service.
Use a dedicated MongoDB Atlas database with a database user scoped to readWrite on that database.
Include the database name in MONGO_URI, for example /autohub after the hostname and before any query parameters.
Allow the service's outbound IP ranges in Atlas Network Access. Use only the ranges shown in the service's Connect menu.
Enter MONGO_URI and a unique random ADMIN_PASSWORD (16 to 72 ASCII characters) in Render. Never commit them.
Render generates SESSION_SECRET. On the first start SEED_PRODUCTS inserts four sample products only when the collection is empty. Turn it off after seeding.
After deployment, verify /healthz and /api/products. Log in as admin using the configured password.
Customer accounts live in the accounts collection. Local browser accounts do not migrate. Sign up again with a new password.
Test COD checkout with fictional details. Verify the order through Admin and log out. No digital payments are processed.
For local testing use a MongoDB replica set, an untracked backend/.env with the same variables plus SESSION_SECRET (32+ random characters), and omit NODE_ENV. Run npm ci in each folder and npm run dev in separate terminals.
