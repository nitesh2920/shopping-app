import express from 'express';
import Product from '../models/Product.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch products', error: error.message });
  }
});

router.post('/seed', async (req, res) => {
  try {
    await Product.deleteMany({});
    
    const products = [
      {
        name: 'Wireless Headphones',
        price: 79.99,
        description: 'Premium noise-canceling headphones with 30-hour battery life',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
        category: 'Electronics'
      },
      {
        name: 'Smart Watch',
        price: 249.99,
        description: 'Fitness tracker with heart rate monitor and GPS',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
        category: 'Electronics'
      },
      {
        name: 'Leather Backpack',
        price: 89.99,
        description: 'Stylish genuine leather backpack with laptop compartment',
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
        category: 'Accessories'
      },
      {
        name: 'Running Shoes',
        price: 129.99,
        description: 'Lightweight running shoes with superior cushioning',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
        category: 'Footwear'
      },
      {
        name: 'Coffee Maker',
        price: 159.99,
        description: 'Programmable coffee maker with thermal carafe',
        image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500',
        category: 'Home'
      },
      {
        name: 'Yoga Mat',
        price: 34.99,
        description: 'Non-slip eco-friendly yoga mat with carrying strap',
        image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500',
        category: 'Fitness'
      },
      {
        name: 'Desk Lamp',
        price: 45.99,
        description: 'LED desk lamp with adjustable brightness and color temperature',
        image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500',
        category: 'Home'
      },
      {
        name: 'Sunglasses',
        price: 119.99,
        description: 'Polarized sunglasses with UV protection',
        image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500',
        category: 'Accessories'
      },
      {
        name: 'Portable Speaker',
        price: 69.99,
        description: 'Waterproof Bluetooth speaker with 12-hour playtime',
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
        category: 'Electronics'
      },
      {
        name: 'Water Bottle',
        price: 24.99,
        description: 'Insulated stainless steel water bottle keeps drinks cold for 24hrs',
        image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500',
        category: 'Fitness'
      }
    ];

    const createdProducts = await Product.insertMany(products);
    res.status(201).json({ message: 'Products seeded successfully', products: createdProducts });
  } catch (error) {
    res.status(500).json({ message: 'Failed to seed products', error: error.message });
  }
});

export default router;
