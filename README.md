# Clothes Ecommerce - Full Stack Node.js Application

A complete ecommerce platform for a clothes shop built with Node.js, Express, MongoDB, and vanilla JavaScript.

## Features

### Customer Features
- 🛍️ **Product Browsing**: Browse products by category (Men's, Women's, Kids, Shoes, Accessories)
- 🔍 **Search**: Search products by name or description
- 🛒 **Shopping Cart**: Add items to cart with size selection
- 📦 **Order Management**: View order history and track status
- 👤 **User Authentication**: Secure registration and login with JWT
- 🎨 **Modern UI**: Beautiful, responsive design
- ✨ **Featured Products**: Highlight trending items

### Admin Features
- 📊 **Product Management**: Create, update, and delete products
- 📸 **Image Upload**: Upload multiple product images
- 📦 **Order Management**: View all orders and update status
- 👥 **User Management**: Track customer orders
- 🏷️ **Inventory Management**: Track stock by size and color

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **File Upload**: Multer
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Password Security**: bcryptjs

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Setup Steps

1. **Clone the repository**
```bash
cd "C:\Users\Mali11\Desktop\NodeJs project"
```

2. **Install dependencies**
```bash
npm install
```

3. **Environment Configuration (OPTIONAL)**
The app will work with default values, but you should create a `.env` file for security:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/clothes-ecommerce
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
```

**Note:** Without `.env` file, the app uses safe defaults for development.

4. **Start MongoDB**
Make sure MongoDB is running on your system. If using MongoDB locally:
```bash
mongod
```

5. **Run the application**
```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

6. **Access the application**
- Frontend: `http://localhost:5000`
- API Base URL: `http://localhost:5000/api`

## Project Structure

```
NodeJs project/
├── config/
│   └── database.js          # MongoDB connection
├── controllers/
│   ├── authController.js    # Authentication logic
│   ├── productController.js # Product CRUD operations
│   └── orderController.js   # Order management
├── middleware/
│   ├── auth.js              # JWT authentication middleware
│   └── upload.js            # Multer file upload configuration
├── models/
│   ├── User.js              # User model
│   ├── Product.js           # Product model
│   └── Order.js             # Order model
├── routes/
│   ├── auth.js              # Authentication routes
│   ├── products.js          # Product routes
│   └── orders.js            # Order routes
├── public/
│   ├── css/
│   │   └── style.css        # Main stylesheet
│   ├── js/
│   │   ├── api.js           # API client
│   │   ├── auth.js          # Auth utilities
│   │   ├── cart.js          # Cart functionality
│   │   ├── products.js      # Product display
│   │   ├── orders.js        # Order display
│   │   ├── admin.js         # Admin panel
│   │   ├── login.js         # Login handler
│   │   ├── register.js      # Registration handler
│   │   └── index.js         # Home page
│   ├── index.html           # Home page
│   ├── products.html        # Products page
│   ├── cart.html            # Shopping cart
│   ├── orders.html          # Order history
│   ├── login.html           # Login page
│   ├── register.html        # Registration page
│   └── admin.html           # Admin panel
├── uploads/                 # Product images storage
├── server.js                # Express server setup
├── package.json             # Dependencies
└── README.md                # Project documentation
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Orders
- `POST /api/orders` - Create new order (protected)
- `GET /api/orders` - Get all orders (protected)
- `GET /api/orders/:id` - Get single order (protected)
- `PUT /api/orders/:id/status` - Update order status (admin only)
- `DELETE /api/orders/:id` - Delete order (admin only)

## Usage Guide

### Creating an Admin User

To create an admin user, you'll need to manually set the `isAdmin` field to `true` in the database:

```javascript
// Using MongoDB shell
use clothes-ecommerce
db.users.updateOne({email: "admin@example.com"}, {$set: {isAdmin: true}})
```

### Adding Products

1. Login as an admin
2. Navigate to Admin Panel
3. Click "Add New Product"
4. Fill in product details
5. Upload product images
6. Set sizes and quantities (format: `S:10,M:15,L:20`)
7. Save product

### Shopping Flow

1. Browse products on the home page
2. Search or filter by category
3. Click on a product to view details
4. Select size and add to cart
5. Review cart and proceed to checkout
6. Complete order (requires login)

## Security Features

- ✅ Password hashing with bcryptjs
- ✅ JWT token-based authentication
- ✅ Protected API routes
- ✅ Admin role-based access control
- ✅ Input validation
- ✅ Secure file uploads
- ✅ CORS configuration

## Future Enhancements

- 💳 Payment integration (Stripe/PayPal)
- 📧 Email notifications
- ⭐ Product reviews and ratings
- 🎫 Coupon/discount system
- 📊 Analytics dashboard
- 🌐 Multi-language support
- 📱 Progressive Web App (PWA)
- 🔔 Real-time notifications
- 🖼️ Image optimization
- 📦 Shipping integration

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License

## Support

For issues and questions, please open an issue on the repository.

---

Built with ❤️ using Node.js and Express
