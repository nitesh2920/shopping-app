# Quick Setup Guide

## 🚀 Getting Started in 5 Minutes

### Step 1: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 2: Start MongoDB

Make sure MongoDB is running on your system:

```bash
# If using local MongoDB
mongod

# Or use MongoDB Atlas connection string in backend/.env
```

### Step 3: Configure Environment

The `.env` file is already created in `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/vibe-commerce
```

### Step 4: Start Backend Server

```bash
# From backend directory
npm run dev
```

Server will start on `http://localhost:5000`

### Step 5: Seed Database with Products

Open a new terminal and run:

```bash
curl -X POST http://localhost:5000/api/products/seed
```

Or visit in browser: `http://localhost:5000/api/products/seed`

### Step 6: Install Frontend Dependencies

Open a new terminal:

```bash
cd frontend
npm install
```

### Step 7: Start Frontend

```bash
# From frontend directory
npm run dev
```

Frontend will start on `http://localhost:5173`

### Step 8: Open in Browser

Visit `http://localhost:5173` and start shopping! 🛍️

---

## ✅ Verification Checklist

- [ ] MongoDB is running
- [ ] Backend server is running on port 5000
- [ ] Database is seeded with products
- [ ] Frontend is running on port 5173
- [ ] Can see products on the homepage
- [ ] Can add items to cart
- [ ] Can complete checkout

---

## 🐛 Troubleshooting

### MongoDB Connection Error

**Problem**: `MongoDB connection failed`

**Solution**: 
- Make sure MongoDB is installed and running
- Check if MongoDB is running on port 27017
- Or update `MONGODB_URI` in `backend/.env` to use MongoDB Atlas

### Port Already in Use

**Problem**: `Port 5000 is already in use`

**Solution**:
- Change PORT in `backend/.env` to another port (e.g., 5001)
- Update API_URL in `frontend/src/App.jsx` accordingly

### CORS Error

**Problem**: `CORS policy blocked`

**Solution**:
- Make sure backend is running
- Check that backend has CORS enabled (already configured)
- Verify API_URL in frontend matches backend URL

### Products Not Loading

**Problem**: Products array is empty

**Solution**:
- Run the seed endpoint: `POST http://localhost:5000/api/products/seed`
- Check MongoDB connection
- Verify backend logs for errors

---

## 📝 API Testing

Test backend endpoints using curl or Postman:

```bash
# Health check
curl http://localhost:5000/api/health

# Get all products
curl http://localhost:5000/api/products

# Get cart
curl http://localhost:5000/api/cart

# Add to cart
curl -X POST http://localhost:5000/api/cart \
  -H "Content-Type: application/json" \
  -d '{"productId":"PRODUCT_ID_HERE","quantity":1}'
```

---

## 🎯 Features to Test

1. **Product Grid**: View all 10 products
2. **Add to Cart**: Click "Add to Cart" on products
3. **Cart Management**: 
   - Update quantities using +/- buttons
   - Remove items using trash icon
   - View real-time total
4. **Checkout**:
   - Click "Proceed to Checkout"
   - Fill in name and email
   - Submit order
5. **Receipt**: View order confirmation with order number

---

## 📦 Tech Stack

- **Frontend**: React 19 + Vite
- **Backend**: Node.js + Express
- **Database**: MongoDB + Mongoose
- **Styling**: Pure CSS (no frameworks)

---

## 🚀 Next Steps

- Deploy backend to Railway/Render/Heroku
- Deploy frontend to Vercel/Netlify
- Add user authentication
- Integrate real payment gateway
- Add product search and filters
- Implement order history page
