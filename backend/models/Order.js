import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  customerEmail: { type: String, required: true },
  items: [{
    productId: mongoose.Schema.Types.ObjectId,
    name: String,
    quantity: Number,
    price: Number
  }],
  total: { type: Number, required: true },
  orderNumber: { type: String, unique: true },
  status: { type: String, default: 'completed' }
}, { timestamps: true });

export default mongoose.model('Order', orderSchema);
