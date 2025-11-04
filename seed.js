const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Product = require('./models/Product');
const connectDB = require('./config/database');

dotenv.config();

// Sample products data
const sampleProducts = [
  {
    name: "Classic White T-Shirt",
    description: "Premium cotton white t-shirt, perfect for casual wear. Comfortable and breathable fabric.",
    price: 29.99,
    category: "mens",
    sizes: [
      { size: "S", quantity: 15 },
      { size: "M", quantity: 20 },
      { size: "L", quantity: 18 },
      { size: "XL", quantity: 12 }
    ],
    brand: "FashionCo",
    color: "White",
    material: "100% Cotton",
    featured: true,
    inStock: true,
    images: [{ url: "https://via.placeholder.com/400x500/FFFFFF/333333?text=White+T-Shirt" }]
  },
  {
    name: "Denim Jacket",
    description: "Classic blue denim jacket with metal buttons. Timeless style for any season.",
    price: 79.99,
    category: "mens",
    sizes: [
      { size: "S", quantity: 10 },
      { size: "M", quantity: 15 },
      { size: "L", quantity: 12 }
    ],
    brand: "DenimWorks",
    color: "Blue",
    material: "100% Cotton Denim",
    featured: true,
    inStock: true,
    images: [{ url: "https://via.placeholder.com/400x500/0066CC/FFFFFF?text=Denim+Jacket" }]
  },
  {
    name: "Floral Summer Dress",
    description: "Beautiful floral print dress perfect for summer occasions. Lightweight and elegant.",
    price: 64.99,
    category: "womens",
    sizes: [
      { size: "S", quantity: 8 },
      { size: "M", quantity: 12 },
      { size: "L", quantity: 10 },
      { size: "XL", quantity: 6 }
    ],
    brand: "Elegance",
    color: "Multi-color",
    material: "Polyester Blend",
    featured: true,
    inStock: true,
    images: [{ url: "https://via.placeholder.com/400x500/FFB6C1/FFFFFF?text=Floral+Dress" }]
  },
  {
    name: "Designer Handbag",
    description: "Luxury leather handbag with gold hardware. Perfect for both casual and formal occasions.",
    price: 199.99,
    category: "accessories",
    sizes: [{ size: "One Size", quantity: 25 }],
    brand: "LuxuryBags",
    color: "Black",
    material: "Genuine Leather",
    featured: false,
    inStock: true,
    images: [{ url: "https://via.placeholder.com/400x500/000000/FFFFFF?text=Luxury+Handbag" }]
  },
  {
    name: "Running Sneakers",
    description: "Comfortable running shoes with cushioned sole and breathable mesh upper.",
    price: 89.99,
    category: "shoes",
    sizes: [
      { size: "6", quantity: 5 },
      { size: "7", quantity: 8 },
      { size: "8", quantity: 10 },
      { size: "9", quantity: 12 },
      { size: "10", quantity: 8 }
    ],
    brand: "SportFit",
    color: "White/Blue",
    material: "Synthetic Mesh",
    featured: true,
    inStock: true,
    images: [{ url: "https://via.placeholder.com/400x500/00A8FF/FFFFFF?text=Running+Shoes" }]
  },
  {
    name: "Kids Cartoon T-Shirt",
    description: "Fun cartoon print t-shirt for kids. Soft and safe fabric suitable for children.",
    price: 24.99,
    category: "kids",
    sizes: [
      { size: "XS", quantity: 20 },
      { size: "S", quantity: 25 },
      { size: "M", quantity: 22 },
      { size: "L", quantity: 18 }
    ],
    brand: "KidzFashion",
    color: "Red",
    material: "Organic Cotton",
    featured: false,
    inStock: true,
    images: [{ url: "https://via.placeholder.com/400x500/FF0000/FFFFFF?text=Kids+T-Shirt" }]
  }
];

// Seed function
async function seedDatabase() {
  try {
    console.log('Connecting to database...');
    await connectDB();

    // Create admin user
    console.log('Creating admin user...');
    const adminExists = await User.findOne({ email: 'admin@fashionstore.com' });
    
    if (!adminExists) {
      const admin = await User.create({
        name: 'Admin User',
        email: 'admin@fashionstore.com',
        password: 'admin123456',
        isAdmin: true,
        address: {
          street: '123 Admin St',
          city: 'Admin City',
          state: 'AC',
          zipCode: '12345',
          country: 'USA'
        }
      });
      console.log('✅ Admin user created:');
      console.log('   Email: admin@fashionstore.com');
      console.log('   Password: admin123456');
    } else {
      console.log('ℹ️  Admin user already exists');
    }

    // Create sample customer
    console.log('Creating sample customer...');
    const customerExists = await User.findOne({ email: 'customer@example.com' });
    
    if (!customerExists) {
      await User.create({
        name: 'John Doe',
        email: 'customer@example.com',
        password: 'customer123456',
        address: {
          street: '456 Customer Ave',
          city: 'Customer City',
          state: 'CC',
          zipCode: '54321',
          country: 'USA'
        }
      });
      console.log('✅ Sample customer created:');
      console.log('   Email: customer@example.com');
      console.log('   Password: customer123456');
    } else {
      console.log('ℹ️  Sample customer already exists');
    }

    // Add sample products
    console.log('Adding sample products...');
    await Product.deleteMany({});
    const products = await Product.insertMany(sampleProducts);
    console.log(`✅ ${products.length} products added to database`);

    console.log('\n🎉 Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

// Run seed
seedDatabase();
