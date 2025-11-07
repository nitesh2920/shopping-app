import './Cart.css';

function Cart({ cart, onUpdateQuantity, onRemoveItem, onCheckout }) {
  if (!cart || cart.items.length === 0) {
    return (
      <div className="cart">
        <h2>Shopping Cart</h2>
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <p className="empty-cart-icon">🛒</p>
        </div>
      </div>
    );
  }

  return (
    <div className="cart">
      <h2>Shopping Cart</h2>
      <div className="cart-items">
        {cart.items.map(item => (
          <div key={item._id} className="cart-item">
            <img 
              src={item.productId.image} 
              alt={item.productId.name}
              className="cart-item-image"
            />
            <div className="cart-item-details">
              <h4>{item.productId.name}</h4>
              <p className="cart-item-price">${item.price.toFixed(2)}</p>
              <div className="quantity-controls">
                <button 
                  onClick={() => onUpdateQuantity(item._id, item.quantity - 1)}
                  disabled={item.quantity <= 1}
                  className="btn-quantity"
                >
                  -
                </button>
                <span className="quantity">{item.quantity}</span>
                <button 
                  onClick={() => onUpdateQuantity(item._id, item.quantity + 1)}
                  className="btn-quantity"
                >
                  +
                </button>
              </div>
            </div>
            <div className="cart-item-actions">
              <p className="cart-item-total">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
              <button 
                onClick={() => onRemoveItem(item._id)}
                className="btn-remove"
                title="Remove item"
              >
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="cart-summary">
        <div className="cart-total">
          <span>Total:</span>
          <span className="total-amount">${cart.total.toFixed(2)}</span>
        </div>
        <button 
          className="btn btn-checkout"
          onClick={onCheckout}
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}

export default Cart;
