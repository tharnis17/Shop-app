function Orders({ orders, setView }) {
  return (
    <div className="page">
      <h2>Your Orders</h2>

      {orders.length === 0 ? (
        <div className="empty">
          <p>No orders yet</p>
          <button onClick={() => setView("products")}>
            Start Shopping
          </button>
        </div>
      ) : (
        orders.map((order) => (
          <div key={order.id} className="order-card">
            <div className="order-head">
              <strong>Order #{order.id}</strong>
              <span className="order-date">
                {order.date}
              </span>
            </div>

            <div className="order-items">
              {order.items.map((item) => (
                <p key={item.id}>
                  {item.name} × {item.quantity}
                </p>
              ))}
            </div>

            <div className="order-total">
              Total: ₹{order.total}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;