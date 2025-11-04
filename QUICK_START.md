# Quick Start Guide

Get your ecommerce shop up and running in 5 minutes!

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Set Up MongoDB

**Option A: Local MongoDB**
- Make sure MongoDB is installed and running locally
- Default connection: `mongodb://localhost:27017/clothes-ecommerce`

**Option B: MongoDB Atlas (Cloud)**
- Sign up at https://www.mongodb.com/atlas
- Create a free cluster
- Get your connection string
- Update `MONGODB_URI` in your `.env` file

## Step 3: Configure Environment

Create a `.env` file (OPTIONAL - app works with safe defaults):

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/clothes-ecommerce
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
```

**Note:** App works without `.env` file using safe defaults for development!

## Step 4: Seed the Database

Run the seed script to populate sample data:

```bash
npm run seed
```

This will create:
- ✅ Admin user (admin@fashionstore.com / admin123456)
- ✅ Sample customer (customer@example.com / customer123456)
- ✅ 6 sample products

## Step 5: Start the Server

```bash
# Development mode (auto-restart on changes)
npm run dev

# Or production mode
npm start
```

## Step 6: Access the Application

Open your browser and go to:
- **Homepage:** http://localhost:5000
- **Products:** http://localhost:5000/products.html
- **Admin Panel:** http://localhost:5000/admin.html

## Test Credentials

### Admin Account
- Email: `admin@fashionstore.com`
- Password: `admin123456`

### Customer Account
- Email: `customer@example.com`
- Password: `customer123456`

## Features to Try

### As Customer:
1. Browse products by category
2. Search for products
3. View product details
4. Add items to cart
5. Place an order
6. View order history

### As Admin:
1. Create new products
2. Upload product images
3. Edit product details
4. Manage inventory (sizes and quantities)
5. View all orders
6. Update order status

## Troubleshooting

### Cannot connect to MongoDB
- Make sure MongoDB is running
- Check your `MONGODB_URI` in `.env`
- For Atlas, whitelist your IP address

### Port already in use
- Change `PORT` in `.env` file
- Or stop the application using that port

### Module not found errors
- Run `npm install` again
- Delete `node_modules` folder and reinstall

## Next Steps

- Customize product categories
- Add your own products
- Configure Stripe for payments
- Set up email notifications
- Deploy to production

## Need Help?

- Check the full [README.md](README.md) for detailed documentation
- Review the API endpoints
- Inspect the code structure

Happy coding! 🚀
