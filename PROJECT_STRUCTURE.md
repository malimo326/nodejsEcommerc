# Project Structure Overview

This document provides a comprehensive overview of the project structure.

## Directory Tree

```
NodeJs project/
│
├── config/
│   └── database.js              # MongoDB connection configuration
│
├── controllers/                 # Request handlers (business logic)
│   ├── authController.js        # User authentication (register, login, getMe)
│   ├── orderController.js       # Order CRUD operations
│   └── productController.js     # Product CRUD operations
│
├── middleware/                  # Express middleware
│   ├── auth.js                  # JWT authentication & admin authorization
│   └── upload.js                # Multer file upload configuration
│
├── models/                      # Mongoose database schemas
│   ├── Order.js                 # Order schema (users, items, status, shipping)
│   ├── Product.js               # Product schema (name, price, sizes, images)
│   └── User.js                  # User schema (auth, profile, admin flag)
│
├── public/                      # Frontend static files
│   ├── css/
│   │   └── style.css            # Main stylesheet (responsive, modern design)
│   │
│   ├── js/                      # Client-side JavaScript
│   │   ├── admin.js             # Admin panel functionality
│   │   ├── api.js               # API client (fetch wrapper)
│   │   ├── auth.js              # Authentication utilities
│   │   ├── cart.js              # Shopping cart management
│   │   ├── index.js             # Homepage scripts
│   │   ├── login.js             # Login form handler
│   │   ├── orders.js            # Order history display
│   │   ├── products.js          # Product browsing & filtering
│   │   └── register.js          # Registration form handler
│   │
│   └── *.html                   # Frontend pages
│       ├── index.html           # Homepage with featured products
│       ├── products.html        # Product listing & search
│       ├── cart.html            # Shopping cart
│       ├── orders.html          # Order history
│       ├── login.html           # Login page
│       ├── register.html        # Registration page
│       └── admin.html           # Admin dashboard
│
├── routes/                      # API route definitions
│   ├── auth.js                  # POST /register, /login, GET /me
│   ├── orders.js                # CRUD operations for orders
│   └── products.js              # CRUD operations for products
│
├── uploads/                     # Product images storage (created at runtime)
│
├── .env                         # Environment variables (create from .env.example)
├── .gitignore                   # Git ignore rules
├── package.json                 # Dependencies & scripts
├── QUICK_START.md               # Quick setup guide
├── README.md                    # Full documentation
├── PROJECT_STRUCTURE.md         # This file
├── seed.js                      # Database seed script
└── server.js                    # Express server entry point
```

## File Responsibilities

### Backend Core Files

**server.js**
- Express app initialization
- Middleware configuration
- Route mounting
- Error handling
- Static file serving
- Server startup

**config/database.js**
- MongoDB connection
- Connection error handling

### Models (Database Schemas)

**User.js**
- User authentication (email, password)
- User profile (name, address, phone)
- Admin flag
- Password hashing
- JWT token generation

**Product.js**
- Product details (name, description, price)
- Category classification
- Size-based inventory
- Image URLs
- Featured flag
- Search text indexing

**Order.js**
- Order items relationship
- Customer information
- Shipping address
- Payment details
- Order status tracking
- Price calculations

### Controllers (Business Logic)

**authController.js**
- User registration with validation
- User login with password verification
- Current user profile retrieval

**productController.js**
- Product listing with filters/search/pagination
- Single product retrieval
- Product creation/update/deletion (admin only)
- Image upload handling

**orderController.js**
- Order creation with stock validation
- Order listing (user/admin specific)
- Order status updates (admin only)
- Automatic inventory deduction

### Middleware

**auth.js**
- JWT token verification
- User authentication check
- Admin authorization check

**upload.js**
- Multer disk storage configuration
- Image type validation
- File size limits

### Frontend HTML Pages

**index.html**
- Landing page
- Featured products showcase
- Category navigation
- Global navigation bar

**products.html**
- Product grid display
- Search functionality
- Category filtering
- Pagination
- Product detail modal

**cart.html**
- Cart item display
- Quantity management
- Order summary calculation
- Checkout flow

**orders.html**
- Order history display
- Order details view
- Status information

**login.html** & **register.html**
- User authentication forms
- Form validation
- Error display

**admin.html**
- Product management tab
- Order management tab
- Product CRUD forms
- Order status updates

### Frontend JavaScript

**api.js**
- Centralized API client
- JWT token injection
- Fetch wrapper with error handling
- Auth, Product, and Order API methods

**auth.js**
- Authentication state checking
- User menu display
- Logout functionality
- Cart count updates

**products.js**
- Product loading and display
- Category filtering
- Search with debouncing
- Pagination
- Modal product details
- Cart integration

**cart.js**
- LocalStorage cart management
- Quantity updates
- Item removal
- Order summary calculations
- Checkout process

**orders.js**
- Order history loading
- Order display formatting

**admin.js**
- Product CRUD operations
- Order management
- Image uploads via FormData
- Tab switching

## Data Flow

### User Registration Flow
1. User fills form on `register.html`
2. `register.js` → `api.js` → `POST /api/auth/register`
3. `authController.js` validates and creates user
4. Password hashed via bcrypt
5. JWT token returned and stored in localStorage
6. User redirected to homepage

### Product Browsing Flow
1. User visits `products.html`
2. `products.js` loads → `productAPI.getAll()`
3. Server queries MongoDB with filters
4. Products rendered in grid
5. User clicks product → modal opens
6. User selects size → adds to cart
7. Cart saved to localStorage

### Order Placement Flow
1. User reviews cart on `cart.html`
2. Clicks "Proceed to Checkout"
3. `cart.js` → verifies authentication
4. `orderAPI.create()` → `POST /api/orders`
5. Server validates stock availability
6. Deducts inventory quantities
7. Creates order in database
8. Clears cart and redirects to orders page

### Admin Product Management
1. Admin logs in and navigates to admin panel
2. Clicks "Add New Product"
3. Fills form and uploads images
4. `admin.js` sends FormData to server
5. Server saves product and images
6. Admin can edit/delete products

## Security Features

- **Authentication**: JWT tokens with expiration
- **Authorization**: Role-based access (admin vs customer)
- **Password Security**: bcrypt hashing with salt
- **Protected Routes**: Middleware checks authentication
- **File Upload Security**: Type validation, size limits
- **Input Validation**: Mongoose schema validation
- **CORS**: Cross-origin resource sharing configured

## Database Structure

```
User Collection
  - email (unique)
  - hashed password
  - name, phone, address
  - isAdmin (boolean)
  - timestamps

Product Collection
  - name, description, price
  - category, brand, color, material
  - sizes array with quantities
  - images array with URLs
  - featured, inStock flags
  - rating, numReviews
  - timestamps
  - text index for search

Order Collection
  - user (reference to User)
  - orderItems array
  - shippingAddress object
  - paymentMethod, paymentResult
  - taxPrice, shippingPrice, totalPrice
  - isPaid, isDelivered flags
  - status enum
  - timestamps
```

## API Endpoint Summary

### Public Endpoints
- `GET /api/products` - Browse all products
- `GET /api/products/:id` - View product details
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Sign in

### Protected Endpoints (User)
- `GET /api/auth/me` - Get current user
- `POST /api/orders` - Place order
- `GET /api/orders` - View user's orders
- `GET /api/orders/:id` - View order details

### Admin Only Endpoints
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product
- `PUT /api/orders/:id/status` - Update order status
- `DELETE /api/orders/:id` - Delete order

## Environment Variables

```
PORT - Server port (default: 5000)
NODE_ENV - Environment mode
MONGODB_URI - MongoDB connection string
JWT_SECRET - Secret key for JWT tokens
JWT_EXPIRE - Token expiration (e.g., "7d")
```

## Development Workflow

1. **Install dependencies**: `npm install`
2. **Configure environment**: Create `.env` file
3. **Start MongoDB**: Local or cloud
4. **Seed database**: `npm run seed`
5. **Run development server**: `npm run dev`
6. **Access application**: http://localhost:5000

## Production Deployment

1. Update `NODE_ENV=production`
2. Use strong `JWT_SECRET`
3. Configure secure `MONGODB_URI`
4. Set up file uploads (Cloudinary, S3, etc.)
5. Add payment gateway (Stripe)
6. Enable HTTPS
7. Set up monitoring
8. Configure email service

## Extensibility

Easy to extend with:
- Additional product fields
- New categories
- Reviews/ratings system
- Payment integration
- Email notifications
- Shipping integration
- Advanced search
- Wishlist feature
- Coupon codes
- Loyalty program
