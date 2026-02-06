// Simple script to seed initial products to MockAPI
// Run with: node scripts/seed-data.js

const axios = require('axios');

// IMPORTANT: Replace this with your own mockapi.io endpoint
// This should match the API_BASE_URL in services/api.ts
const API_BASE_URL = 'https://6985c1d36964f10bf2545b27.mockapi.io';

const sampleProducts = [
  {
    name: 'Wireless Headphones',
    description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life.',
    price: 99.99,
    category: 'Electronics',
    stock: 25,
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    createdAt: new Date().toISOString(),
  },
  {
    name: 'Cotton T-Shirt',
    description: 'Premium cotton t-shirt available in multiple colors. Comfortable and durable.',
    price: 24.99,
    category: 'Clothing',
    stock: 100,
    imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
    createdAt: new Date().toISOString(),
  },
  {
    name: 'JavaScript: The Definitive Guide',
    description: 'Comprehensive guide to JavaScript programming. Perfect for beginners and experts.',
    price: 49.99,
    category: 'Books',
    stock: 15,
    imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400',
    createdAt: new Date().toISOString(),
  },
  {
    name: 'Garden Tool Set',
    description: '5-piece garden tool set with ergonomic handles. Perfect for all your gardening needs.',
    price: 34.99,
    category: 'Home & Garden',
    stock: 50,
    imageUrl: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400',
    createdAt: new Date().toISOString(),
  },
  {
    name: 'Yoga Mat',
    description: 'Non-slip yoga mat with extra cushioning. Perfect for all types of workouts.',
    price: 29.99,
    category: 'Sports',
    stock: 75,
    imageUrl: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400',
    createdAt: new Date().toISOString(),
  },
  {
    name: 'Building Blocks Set',
    description: '500-piece building blocks set for creative play. Safe and educational.',
    price: 39.99,
    category: 'Toys',
    stock: 30,
    imageUrl: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400',
    createdAt: new Date().toISOString(),
  },
  {
    name: 'Laptop Stand',
    description: 'Adjustable aluminum laptop stand. Improves posture and cooling.',
    price: 44.99,
    category: 'Electronics',
    stock: 40,
    imageUrl: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
    createdAt: new Date().toISOString(),
  },
  {
    name: 'Running Shoes',
    description: 'Lightweight running shoes with excellent cushioning and support.',
    price: 89.99,
    category: 'Sports',
    stock: 60,
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
    createdAt: new Date().toISOString(),
  },
  {
    name: 'Coffee Maker',
    description: 'Programmable coffee maker with 12-cup capacity. Start your day right!',
    price: 79.99,
    category: 'Home & Garden',
    stock: 20,
    imageUrl: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400',
    createdAt: new Date().toISOString(),
  },
  {
    name: 'Denim Jeans',
    description: 'Classic fit denim jeans. Durable and stylish for everyday wear.',
    price: 59.99,
    category: 'Clothing',
    stock: 80,
    imageUrl: 'https://images.unsplash.com/photo-1542272454315-7f6f2d93d77c?w=400',
    createdAt: new Date().toISOString(),
  },
];

async function seedProducts() {
  console.log('🌱 Starting to seed products...\n');

  for (const product of sampleProducts) {
    try {
      await axios.post(`${API_BASE_URL}/products`, product);
      console.log(`Created: ${product.name}`);
    } catch (error) {
      console.error(` Failed to create: ${product.name}`, error.message);
    }
  }

  console.log('\n✨ Seeding complete!');
}

seedProducts();
