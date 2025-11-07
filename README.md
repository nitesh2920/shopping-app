# Shopping Cart App

Full stack shopping cart application for Vibe Commerce.

## Setup

Backend:
```
cd backend
npm install
npm run dev
```

Frontend:
```
cd frontend
npm install
npm run dev
```

Seed products:
```
curl -X POST http://localhost:5001/api/products/seed
```

Then open http://localhost:5173

## What's Inside

- React frontend with Vite
- Node.js + Express backend
- MongoDB for data storage
- 10 products to browse
- Shopping cart functionality
- Checkout flow

## API Routes

```
GET    /api/products       - list products
POST   /api/products/seed  - add sample products
GET    /api/cart          - get cart
POST   /api/cart          - add item
PUT    /api/cart/:id      - update quantity
DELETE /api/cart/:id      - remove item
POST   /api/checkout      - place order
```

## Tech Used

Frontend: React, Vite, CSS
Backend: Express, MongoDB, Mongoose
Other: CORS, dotenv

## Features

- Browse products
- Add to cart
- Update quantities
- Remove items
- Checkout form
- Order confirmation
- Works on mobile

## Notes

Port 5001 for backend, 5173 for frontend. Change in .env if needed.

MongoDB connection string goes in backend/.env file.
