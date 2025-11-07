import { useState, useEffect } from 'react';
import ProductGrid from './components/ProductGrid';
import Cart from './components/Cart';
import CheckoutModal from './components/CheckoutModal';
import ReceiptModal from './components/ReceiptModal';
import './App.css';

const API_URL = 'http://localhost:5001/api';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts();
    fetchCart();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch(`${API_URL}/products`);
      const data = await response.json();
      setProducts(data);
    } catch (err) {
      setError('Failed to load products');
      console.error(err);
    }
  };

  const fetchCart = async () => {
    try {
      const response = await fetch(`${API_URL}/cart`);
      const data = await response.json();
      setCart(data);
    } catch (err) {
      console.error('Failed to fetch cart:', err);
    }
  };

  const addToCart = async (productId) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/cart`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, quantity: 1 })
      });
      const data = await response.json();
      setCart(data);
      setError(null);
    } catch (err) {
      setError('Failed to add item to cart');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateCartItem = async (itemId, quantity) => {
    try {
      const response = await fetch(`${API_URL}/cart/${itemId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity })
      });
      const data = await response.json();
      setCart(data);
    } catch (err) {
      setError('Failed to update cart');
      console.error(err);
    }
  };

  const removeFromCart = async (itemId) => {
    try {
      const response = await fetch(`${API_URL}/cart/${itemId}`, {
        method: 'DELETE'
      });
      const data = await response.json();
      setCart(data);
    } catch (err) {
      setError('Failed to remove item');
      console.error(err);
    }
  };

  const handleCheckout = async (customerInfo) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...customerInfo,
          cartItems: cart.items
        })
      });
      const data = await response.json();
      setReceipt(data.order);
      setShowCheckout(false);
      fetchCart();
      setError(null);
    } catch (err) {
      setError('Checkout failed');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const cartItemCount = cart?.items?.length || 0;

  return (
    <div className="app">
      <header className="app-header">
        <div className="container">
          <h1>🛍️ Vibe Commerce</h1>
          <div className="cart-badge">
            Cart ({cartItemCount})
          </div>
        </div>
      </header>

      {error && (
        <div className="error-banner">
          {error}
          <button onClick={() => setError(null)}>✕</button>
        </div>
      )}

      <main className="container">
        <div className="main-content">
          <section className="products-section">
            <h2>Products</h2>
            <ProductGrid 
              products={products} 
              onAddToCart={addToCart}
              loading={loading}
            />
          </section>

          <aside className="cart-section">
            <Cart
              cart={cart}
              onUpdateQuantity={updateCartItem}
              onRemoveItem={removeFromCart}
              onCheckout={() => setShowCheckout(true)}
            />
          </aside>
        </div>
      </main>

      {showCheckout && (
        <CheckoutModal
          cart={cart}
          onClose={() => setShowCheckout(false)}
          onSubmit={handleCheckout}
          loading={loading}
        />
      )}

      {receipt && (
        <ReceiptModal
          receipt={receipt}
          onClose={() => setReceipt(null)}
        />
      )}
    </div>
  );
}

export default App;
