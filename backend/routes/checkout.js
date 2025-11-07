import express from 'express';
import Cart from '../models/Cart.js';
import Order from '../models/Order.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { customerName, customerEmail, cartItems } = req.body;

    if (!customerName || !customerEmail) {
      return res.status(400).json({ message: 'Customer name and email are required' });
    }

    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const orderNumber = 'ORD-'+Date.now()+'-'+Math.random().toString(36).substr(2, 9).toUpperCase();

    const order = await Order.create({
      customerName,
      customerEmail,
      items: cartItems.map(item => ({
        productId: item.productId._id || item.productId,
        name: item.productId.name || item.name,
        quantity: item.quantity,
        price: item.price
      })),
      total,
      orderNumber,
      status: 'completed'
    });

    await Cart.findOneAndUpdate(
      { userId: 'guest' },
      { items: [], total: 0 }
    );

    res.status(201).json({
      message: 'Order placed successfully',
      order: {
        orderNumber: order.orderNumber,
        customerName: order.customerName,
        customerEmail: order.customerEmail,
        items: order.items,
        total: order.total,
        timestamp: order.createdAt
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Checkout failed', error: error.message });
  }
});

export default router;
