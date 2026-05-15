require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Product = require('./models/Product');

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});

    // Create users
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@shop.com',
      password: 'admin123',
      role: 'admin',
    });

    const normalUser = await User.create({
      name: 'John Doe',
      email: 'user@shop.com',
      password: 'user123',
      role: 'user',
    });

    console.log('✓ Users created');

    // Create products
    const products = [
      {
        name: 'Wireless Headphones',
        description: 'Premium noise-cancelling wireless headphones with 30-hour battery life',
        price: 199.99,
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
        stock: 50,
      },
      {
        name: 'USB-C Cable',
        description: 'Fast charging 2-meter USB-C to USB-C cable',
        price: 12.99,
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500&h=500&fit=crop',
        stock: 200,
      },
      {
        name: '4K Webcam',
        description: 'Professional 4K webcam with auto-focus and stereo microphone',
        price: 89.99,
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1599933575432-41d1a4fb1d6e?w=500&h=500&fit=crop',
        stock: 30,
      },
      {
        name: 'Cotton T-Shirt',
        description: 'Comfortable 100% organic cotton t-shirt in classic colors',
        price: 24.99,
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop',
        stock: 100,
      },
      {
        name: 'Denim Jeans',
        description: 'Classic fit denim jeans with comfortable stretch',
        price: 59.99,
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1542272604-787c62d465d1?w=500&h=500&fit=crop',
        stock: 75,
      },
      {
        name: 'Leather Jacket',
        description: 'Premium genuine leather jacket for all seasons',
        price: 179.99,
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=500&h=500&fit=crop',
        stock: 40,
      },
      {
        name: 'JavaScript Guide',
        description: 'Comprehensive guide to modern JavaScript and ES6+ features',
        price: 34.99,
        category: 'Books',
        image: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=500&h=500&fit=crop',
        stock: 120,
      },
      {
        name: 'React in Action',
        description: 'Master React.js with real-world projects and best practices',
        price: 44.99,
        category: 'Books',
        image: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=500&h=500&fit=crop',
        stock: 85,
      },
    ];

    await Product.insertMany(products);
    console.log('✓ Products created');

    console.log('✓ Database seeded successfully!');
    console.log('\nTest Credentials:');
    console.log('Admin: admin@shop.com / admin123');
    console.log('User: user@shop.com / user123');

    process.exit(0);
  } catch (error) {
    console.error('✗ Seeding failed:', error);
    process.exit(1);
  }
};

seedDatabase();
