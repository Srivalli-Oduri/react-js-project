export default function CartModal({
  isOpen,
  cart,
  onClose,
  onChangeQuantity,
  onCheckout,
}) {
  if (!isOpen) return null

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <div
      className="modal fade show d-block ck-modal-overlay"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal-dialog modal-dialog-centered ck-modal-dialog ck-cart-dialog">
        <div className="modal-content ck-modal cart-modal border-0">
          <button
            type="button"
            className="close-btn"
            aria-label="Close cart modal"
            onClick={onClose}
          >
            <i className="fa-solid fa-xmark" />
          </button>
          <h2>Your Shopping Cart</h2>

          <div className="cart-items-list">
            {cart.length === 0 ? (
              <div className="empty-cart">
                <i className="fa-solid fa-basket-shopping" />
                <p>Your cart is empty!</p>
              </div>
            ) : (
              cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />
                  <div className="cart-item-info">
                    <strong>{item.name}</strong>
                    <p className="m-0">₹{item.price}</p>
                    <div className="quantity-controls">
                      <button
                        type="button"
                        aria-label={`Decrease ${item.name} quantity`}
                        onClick={() => onChangeQuantity(item.id, -1)}
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        aria-label={`Increase ${item.name} quantity`}
                        onClick={() => onChangeQuantity(item.id, 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <strong>₹{item.price * item.quantity}</strong>
                </div>
              ))
            )}
          </div>

          <div className="cart-total">
            <h3>Total:</h3>
            <h3>₹{total}</h3>
          </div>

          <button
            type="button"
            className="btn primary-btn checkout-btn"
            onClick={onCheckout}
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  )
}
