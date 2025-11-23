function ProductCard({ product, addToCart }) {
  return (
    <article className="product-card">
      <div className="product-thumb">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="product-img"
          />
        ) : (
          <div className="product-bar"></div>
        )}
      </div>

      <div className="product-title">{product.name}</div>
      <div className="product-meta">{product.subtitle}</div>

      <div className="product-bottom">
        <div>
          <span className="product-price-main">Nrs {product.price}</span>
          {product.hasOldPrice && (
            <span className="product-price-old">Nrs {product.oldPrice}</span>
          )}
        </div>

        <span className="product-tag">{product.tag}</span>
      </div>

      <button
        className="add-to-cart-btn"
        onClick={() => addToCart(product)}
      >
        Add to Cart
      </button>
    </article>
  );
}

export default ProductCard;
