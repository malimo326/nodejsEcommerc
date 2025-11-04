# Setup Instructions for Clothes Ecommerce

## Complete Setup Guide

Follow these steps to get your ecommerce shop running:

### 1. Prerequisites Check

Before starting, ensure you have installed:
- ✅ Node.js (v14 or higher)
- ✅ MongoDB (local installation OR MongoDB Atlas account)
- ✅ Code editor (VS Code recommended)
- ✅ Git (optional, for version control)

**Verify installations:**
```bash
node --version   # Should show v14 or higher
npm --version    # Should show version number
```

### 2. Database Setup

#### Option A: Local MongoDB

1. **Install MongoDB Community Edition** (if not installed)
   - Windows: Download from https://www.mongodb.com/try/download/community
   - Extract and install
   
2. **Create Data Directory**
```bash
# Create MongoDB data folder
mkdir C:\data\db
```

3. **Start MongoDB Service**
```bash
# Open new terminal/command prompt and run:
mongod

# Or install as Windows service:
mongod --install
net start MongoDB
```

4. **Verify MongoDB is Running**
```bash
# Open another terminal
mongo
# You should see MongoDB shell prompt
```

#### Option B: MongoDB Atlas (Cloud - Recommended for beginners)

1. **Sign Up**
   - Go to https://www.mongodb.com/atlas
   - Create free account

2. **Create Cluster**
   - Click "Build a Database"
   - Choose FREE tier (M0)
   - Select region (choose closest to you)
   - Click "Create Cluster"

3. **Create Database User**
   - Database Access → Add New Database User
   - Username: `admin` (or your choice)
   - Password: Generate secure password
   - User Privileges: "Read and write to any database"

4. **Whitelist IP**
   - Network Access → Add IP Address
   - Add Current IP Address (or use 0.0.0.0/0 for development)

5. **Get Connection String**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy connection string (replace <password> with your password)

### 3. Project Setup

```bash
# Navigate to project directory
cd "C:\Users\Mali11\Desktop\NodeJs project"

# Install all dependencies
npm install

# This will install:
# - express (web framework)
# - mongoose (MongoDB driver)
# - bcryptjs (password hashing)
# - jsonwebtoken (authentication)
# - multer (file uploads)
# - cors (cross-origin requests)
# - dotenv (environment variables)
# - stripe (payments)
# - nodemon (development auto-restart)
```

### 4. Environment Configuration

Create a `.env` file in the root directory:

```bash
# Create .env file
type nul > .env    # Windows
# or
touch .env         # Linux/Mac
```

**Add the following content:**

For Local MongoDB:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/clothes-ecommerce
JWT_SECRET=my_super_secret_jwt_key_change_in_production_abc123xyz789
JWT_EXPIRE=7d
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
```

For MongoDB Atlas:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://admin:<password>@cluster0.xxxxx.mongodb.net/clothes-ecommerce?retryWrites=true&w=majority
JWT_SECRET=my_super_secret_jwt_key_change_in_production_abc123xyz789
JWT_EXPIRE=7d
```

**Important Notes:**
- Replace `<password>` in Atlas URI with your actual password
- Change `JWT_SECRET` to a long random string
- Keep `.env` secure, never commit it to git

### 5. Seed the Database

Populate your database with sample data:

```bash
npm run seed
```

**What gets created:**
- ✅ Admin user: `admin@fashionstore.com` / `admin123456`
- ✅ Test customer: `customer@example.com` / `customer123456`
- ✅ 6 sample products across different categories

**Expected output:**
```
Connecting to database...
MongoDB Connected: localhost or cluster-xxxxx
Creating admin user...
✅ Admin user created:
   Email: admin@fashionstore.com
   Password: admin123456
Creating sample customer...
✅ Sample customer created:
   Email: customer@example.com
   Password: customer123456
Adding sample products...
✅ 6 products added to database

🎉 Database seeding completed successfully!
```

### 6. Start the Server

**Development mode** (with auto-restart):
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

**You should see:**
```
MongoDB Connected: localhost or cluster-xxxxx
Server running on port 5000
```

### 7. Access the Application

Open your web browser and navigate to:

- **Homepage:** http://localhost:5000
- **Products:** http://localhost:5000/products.html
- **Cart:** http://localhost:5000/cart.html
- **Orders:** http://localhost:5000/orders.html
- **Admin Panel:** http://localhost:5000/admin.html
- **API:** http://localhost:5000/api/products

### 8. Test the Application

#### As Customer:
1. Browse products on homepage
2. Click "Products" in navigation
3. Filter by category or search
4. Click a product to view details
5. Add items to cart
6. Go to Cart and checkout
7. Create an account or login

#### As Admin:
1. Login at http://localhost:5000/login.html
2. Use: `admin@fashionstore.com` / `admin123456`
3. Click "Admin" in navigation
4. Try creating a new product
5. Upload product images
6. Check "Orders" tab to see all orders

## Troubleshooting

### Common Issues

#### 1. "Cannot find module" errors
```bash
# Solution: Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

#### 2. MongoDB connection error
- Check MongoDB is running: `mongo --version`
- Verify MONGODB_URI in .env
- Check network settings (firewall, VPN)

#### 3. Port 5000 already in use
```bash
# Change port in .env file
PORT=3000
# Then access http://localhost:3000
```

#### 4. "Module not found: 'bcryptjs'"
```bash
# Install specific missing module
npm install bcryptjs
```

#### 5. Upload folder errors
```bash
# Create uploads folder manually
mkdir uploads
```

### Verification Checklist

- [ ] Node.js installed and working
- [ ] MongoDB running (local or Atlas)
- [ ] Dependencies installed (`npm install`)
- [ ] .env file created with correct values
- [ ] Database seeded (`npm run seed`)
- [ ] Server starts without errors
- [ ] Can access http://localhost:5000
- [ ] Can login as admin
- [ ] Can see sample products
- [ ] Can add items to cart

## Next Steps

### Customization
1. Update product categories in `models/Product.js`
2. Modify UI colors in `public/css/style.css`
3. Add your logo and branding
4. Configure payment gateway (Stripe)

### Additional Features
- Email notifications
- Product reviews
- Wishlist
- Discount codes
- Shipping integration
- Multi-currency support

### Deployment
- Heroku (recommended for beginners)
- AWS Elastic Beanstalk
- DigitalOcean
- Vercel + MongoDB Atlas
- Railway or Render

## Getting Help

If you encounter issues:
1. Check error messages in terminal
2. Review the README.md
3. Check MongoDB logs
4. Verify all environment variables
5. Ensure all dependencies are installed

## Development Tips

### Useful Commands

```bash
# Run in development mode
npm run dev

# Start production server
npm start

# Reset database (delete all data)
npm run seed

# Check for outdated packages
npm outdated

# Update all packages (careful!)
npm update
```

### File Watching

With `npm run dev`, the server auto-restarts when you modify:
- `.js` files in root
- Files in `models/`, `controllers/`, `routes/`, etc.

### Debugging

Add console.log() statements:
```javascript
console.log('Debug:', someVariable);
```

Check browser console (F12) for frontend errors.

### Database Inspection

Use MongoDB Compass (GUI tool):
- Download: https://www.mongodb.com/products/compass
- Connect to local: `mongodb://localhost:27017`
- Or Atlas: use connection string

## Security Notes

**Before going to production:**
1. Change all default passwords
2. Use strong JWT_SECRET
3. Enable HTTPS
4. Implement rate limiting
5. Add input sanitization
6. Use environment-specific configs
7. Set up proper logging
8. Configure CORS properly
9. Add security headers
10. Regular security updates

## Support

- Documentation: README.md
- Quick Start: QUICK_START.md
- Project Structure: PROJECT_STRUCTURE.md
- This Guide: SETUP_INSTRUCTIONS.md

Good luck with your ecommerce shop! 🚀
