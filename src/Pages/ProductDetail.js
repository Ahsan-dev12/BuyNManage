import React, { useState, useEffect, useContext } from 'react';
import './ProductDetail.css';
import { useParams } from 'react-router-dom';
import ProductAPI from '../Services/ProductAPI';
import { MyContext } from '../Context/CartContext';
import Footer from '../Components/Footer';

function ProductDetail() {
  const { AddToCart, RemoveToItem, SubTotalFunc, IncreaseQuantity, DecreaseQuantity } = useContext(MyContext);
  const { id } = useParams();
  const [productDetail, setProductDetails] = useState(null);

  useEffect(() => {
    async function fetch() {
      const product = await ProductAPI.FetchByProductId(id);
      setProductDetails(product);
    }
    fetch();
  }, [id]);

  if (!productDetail) {
    return <h2 className="loading">Loading...</h2>;
  }

  return (
    <>
    <div className="product-detail-container">
      <div className="product-card">
        {/* Image Section */}
        <div className="product-image">
          <img src={productDetail.image} alt={productDetail.title} />
        </div>

        {/* Details Section */}
        <div className="product-info">
          <h2 className="product-title">{productDetail.title}</h2>
          <p className="product-price">Price: <span>{productDetail.price} Rs</span></p>
          <p className="product-description">{productDetail.description}</p>
          <p className="product-subtotal">
            Sub Total: <span>{SubTotalFunc(productDetail.id)} Rs</span>
          </p>

          <div className="button-group">
            <button className="btn primary" onClick={() => AddToCart(productDetail)}>
              Add to Cart <i className="bi bi-cart3"></i>
            </button>

            <div className="quantity-controls">
              <i className="bi bi-plus" onClick={() => IncreaseQuantity(productDetail.id)}></i>
              <i className="bi bi-dash" onClick={() => DecreaseQuantity(productDetail.id)}></i>
            </div>

            <button className="btn danger" onClick={() => RemoveToItem(productDetail.id)}>
              Remove <i className="bi bi-cart3"></i>
            </button>
          </div>
        </div>
      </div>
      
    </div>
    <Footer/>
    </>
  );
}

export default ProductDetail;
