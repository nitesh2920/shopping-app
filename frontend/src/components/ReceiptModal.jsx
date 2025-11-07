import './ReceiptModal.css';

function ReceiptModal({ receipt, onClose }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content receipt-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>✅ Order Confirmed!</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        
        <div className="receipt-content">
          <div className="receipt-success">
            <div className="success-icon">🎉</div>
            <p>Thank you for your order!</p>
          </div>

          <div className="receipt-details">
            <div className="receipt-row">
              <span>Order Number:</span>
              <strong>{receipt.orderNumber}</strong>
            </div>
            <div className="receipt-row">
              <span>Customer:</span>
              <span>{receipt.customerName}</span>
            </div>
            <div className="receipt-row">
              <span>Email:</span>
              <span>{receipt.customerEmail}</span>
            </div>
            <div className="receipt-row">
              <span>Date:</span>
              <span>{formatDate(receipt.timestamp)}</span>
            </div>
          </div>

          <div className="receipt-items">
            <h3>Items</h3>
            {receipt.items.map((item, index) => (
              <div key={index} className="receipt-item">
                <span>{item.name} × {item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="receipt-total">
            <span>Total Amount:</span>
            <strong>${receipt.total.toFixed(2)}</strong>
          </div>

          <button className="btn btn-primary btn-full" onClick={onClose}>
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}

export default ReceiptModal;
