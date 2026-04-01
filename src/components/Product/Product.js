import './Product.css';

const Product = () => {
  return (
    <div className="product-card">
      <img
        src="./images.jfif"
        alt="product"
        className="product-image"
      />

      <h2 className="product-title">iPhone 17</h2>

      <p className="product-description">
       lorem ipsum lorem ipsumlorem ipsumlorem ipsum
      </p>

      <div className="product-price">1500$</div>

      <button className="product-button">Купить</button>
    </div>
  );
};

export default Product;