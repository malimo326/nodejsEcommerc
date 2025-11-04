# ⚠️ Creating Your .env File (OPTIONAL)

**Good News:** The app now works without a `.env` file using safe defaults! However, it's recommended to create one for security. Follow these steps:

## Quick Fix

1. **Create a file named `.env`** in the root directory of your project

2. **Copy and paste this content:**

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/clothes-ecommerce
JWT_SECRET=my_super_secret_jwt_key_change_this_in_production_abc123xyz789
JWT_EXPIRE=7d
```

3. **Save the file**

4. **Restart your server** (Ctrl+C and then `npm run dev`)

## For MongoDB Atlas (Cloud Database)

If you want to use MongoDB Atlas instead of local MongoDB:

1. Go to https://www.mongodb.com/atlas
2. Create a free account
3. Create a free cluster
4. Create a database user
5. Whitelist your IP (or use 0.0.0.0/0 for development)
6. Get your connection string
7. Replace the `MONGODB_URI` in your `.env` file

**Example:**
```env
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/clothes-ecommerce?retryWrites=true&w=majority
```

## Current Status

The app will now work with DEFAULT values even without `.env` file, but for security and proper configuration, you should create the `.env` file.

**Default values being used:**
- Port: 5000
- MongoDB: mongodb://localhost:27017/clothes-ecommerce
- JWT Secret: development_secret_key_change_in_production

**⚠️ WARNING:** The default JWT secret is NOT secure for production!
