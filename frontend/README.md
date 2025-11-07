# Vibe Commerce - Full Stack Shopping Cart

A full-stack e-commerce shopping cart application built with React, Node.js, Express, and MongoDB.

## 🚀 Features

- **Product Catalog**: Browse 10 mock products with images, descriptions, and prices
- **Shopping Cart**: Add/remove items, update quantities, view cart total
- **Checkout Flow**: Customer information form with order confirmation
- **Receipt Generation**: Mock order receipt with order number and timestamp
- **Responsive Design**: Mobile-friendly UI
- **Database Persistence**: MongoDB integration for cart and order data
- **Error Handling**: Comprehensive error handling throughout the app

## 📁 Project Structure

```
vibe-commerce/
├── frontend/          # React frontend application
│   ├── src/
│   │   ├── components/
│   │   │   ├── Cart.jsx
│   │   │   ├── CheckoutModal.jsx
│   │   │   ├── ProductGrid.jsx
│   │   │   └── ReceiptModal.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── backend/           # Node.js/Express backend API
    ├── config/
    │   └── db.js
    ├── models/
    │   ├── Cart.js
    │   ├── Order.js
    │   └── Product.js
    ├── routes/
    │   ├── cart.js
    │   ├── checkout.js
    │   └── products.js
    ├── server.js
    └── package.json
```

## 🛠️ Tech Stack

### Frontend
- React 19
- Vite
- CSS3 (responsive design)

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- CORS
- dotenv

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## 🔧 Installation & Setup

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd vibe-commerce
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/vibe-commerce
```

Start MongoDB (if running locally):

```bash
mongod
```

Start the backend server:

```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### 3. Seed the Database

Make a POST request to seed products:

```bash
curl -X POST http://localhost:5000/api/products/seed
```

Or visit `http://localhost:5000/api/products/seed` in your browser.

### 4. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on `http://localhost:5173`

## 🌐 API Endpoints

### Products
- `GET /api/products` - Get all products
- `POST /api/products/seed` - Seed database with mock products

### Cart
- `GET /api/cart` - Get current cart
- `POST /api/cart` - Add item to cart
  ```json
  { "productId": "...", "quantity": 1 }
  ```
- `PUT /api/cart/:itemId` - Update item quantity
  ```json
  { "quantity": 2 }
  ```
- `DELETE /api/cart/:itemId` - Remove item from cart
- `DELETE /api/cart` - Clear entire cart

### Checkout
- `POST /api/checkout` - Process checkout
  ```json
  {
    "customerName": "John Doe",
    "customerEmail": "john@example.com",
    "cartItems": [...]
  }
  ```

## 🎯 Usage

1. **Browse Products**: View the product grid on the homepage
2. **Add to Cart**: Click "Add to Cart" on any product
3. **Manage Cart**: Update quantities or remove items from the cart sidebar
4. **Checkout**: Click "Proceed to Checkout" and fill in your details
5. **Confirmation**: View your order receipt with order number and details

## ✨ Bonus Features Implemented

- ✅ Database persistence with MongoDB
- ✅ Comprehensive error handling
- ✅ Mock user session (guest user)
- ✅ Responsive design for mobile/tablet/desktop
- ✅ Order history with unique order numbers
- ✅ Real-time cart updates

## 🧪 Testing

### Test the Backend API

```bash
# Health check
curl http://localhost:5000/api/health

# Get products
curl http://localhost:5000/api/products

# Get cart
curl http://localhost:5000/api/cart
```

### Test the Frontend

1. Open `http://localhost:5173` in your browser
2. Add products to cart
3. Update quantities
4. Complete checkout flow
5. View receipt

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop (1024px+)
- Tablet (768px - 1024px)
- Mobile (< 768px)

## 🚀 Deployment

### Backend Deployment (Heroku/Railway/Render)

1. Set environment variables
2. Deploy the `backend` folder
3. Update MongoDB URI to production database

### Frontend Deployment (Vercel/Netlify)

1. Update API_URL in `frontend/src/App.jsx` to production backend URL
2. Deploy the `frontend` folder
3. Build command: `npm run build`
4. Output directory: `dist`

## 📝 License

MIT

## 👤 Author

Vibe Commerce Team

---

Built for Vibe Commerce screening assignment
