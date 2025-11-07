import express from 'express';
import Cart from '../models/Cart.js';
import Product from '../models/Product.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    let cart = await Cart.findOne({ userId: 'guest' }).populate('items.productId');
    
    if (!cart) {
      cart = await Cart.create({ userId: 'guest', items: [], total: 0 });
    }

    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch cart', error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;

    if (!productId) {
      return res.status(400).json({ message: 'Product ID is required' });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    let cart = await Cart.findOne({ userId: 'guest' });
    
    if (!cart) {
      cart = await Cart.create({ userId: 'guest', items: [], total: 0 });
    }

    const existingItemIndex = cart.items.findIndex(
      item => item.productId.toString() === productId
    );

    if (existingItemIndex > -1) {
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      cart.items.push({
        productId,
        quantity,
        price: product.price
      });
    }

    cart.total = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    await cart.save();
    
    cart = await Cart.findOne({ userId: 'guest' }).populate('items.productId');
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: 'Failed to add item to cart', error: error.message });
  }
});

router.put('/:itemId', async (req, res) => {
  try {
    const { itemId } = req.params;
    const { quantity } = req.body;

    if (quantity < 1) {
      return res.status(400).json({ message: 'Quantity must be at least 1' });
    }

    let cart = await Cart.findOne({ userId: 'guest' });
    
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    const item = cart.items.id(itemId);
    if (!item) {
      return res.status(404).json({ message: 'Item not found in cart' });
    }

    item.quantity = quantity;
    cart.total = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    await cart.save();
    cart = await Cart.findOne({ userId: 'guest' }).populate('items.productId');
    
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update cart item', error: error.message });
  }
});

router.delete('/:itemId', async (req, res) => {
  try {
    const { itemId } = req.params;

    let cart = await Cart.findOne({ userId: 'guest' });
    
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    cart.items = cart.items.filter(item => item._id.toString() !== itemId);
    cart.total = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    await cart.save();
    cart = await Cart.findOne({ userId: 'guest' }).populate('items.productId');
    
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: 'Failed to remove item from cart', error: error.message });
  }
});

router.delete('/', async (req, res) => {
  try {
    let cart = await Cart.findOne({ userId: 'guest' });
    
    if (cart) {
      cart.items = [];
      cart.total = 0;
      await cart.save();
    }

    res.json({ message: 'Cart cleared successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to clear cart', error: error.message });
  }
});

export default router;
