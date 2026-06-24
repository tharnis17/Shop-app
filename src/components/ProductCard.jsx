function ProductCard({
  product,
  addToCart,
  toggleWishlist,
  isWished,
}) {
  return (
    <div className="card">
      <img
        src={product.image}
        alt={product.name}
        className="card-img"
      />

      <h3>{product.name}</h3>
      <p className="desc">{product.description}</p>
      <p className="price">₹{product.price}</p>

      <div className="btn-row">
        <button onClick={() => addToCart(product)}>
          Add to Cart
        </button>

        <button
          onClick={() => toggleWishlist(product)}
          style={{
            background: isWished ? "red" : "#f0a500",
            color: isWished ? "white" : "#1f2430",
          }}
        >
          {isWished ? "♥ Wishlisted" : "♡ Wishlist"}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;