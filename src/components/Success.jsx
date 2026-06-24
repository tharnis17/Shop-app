function Success({ setView }) {
  return (
    <div className="success">
      <div className="big">🎉</div>
      <h2>Order Placed Successfully!</h2>
      <p>Thank you for shopping with us.</p>

      <div className="btn-row">
        <button onClick={() => setView("products")}>
          Continue Shopping
        </button>

        <button onClick={() => setView("orders")}>
          View Orders
        </button>
      </div>
    </div>
  );
}

export default Success;