import React, { useContext} from "react";
import "./Cart.css";
import { MyContext } from "../Context/CartContext";
import './Cart.css';
import Footer from "../Components/Footer";

function Cart() {
  const { IncreaseQuantity, DecreaseQuantity, cartItem, ClearCart, SubTotalFunc, TotalSum } = useContext(MyContext);
 
  return (

    <>
      <div className="container mt-4">
        <div id="box">
          
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">Product</th>
                  <th scope="col">Quantity</th>
                  <th scope="col">Price</th>
                  <th scope="col">SubTotal</th>
                </tr>
              </thead>
              <tbody>
                {cartItem.map((product, index) => (
                  <tr key={product.id}>
                    <th scope="row">{index + 1}</th>
                    <td>{product.title}</td>
                    <td>
                      <span>
                        {product.quantity}
                        <i
                          className="bi bi-plus ms-2"
                          onClick={() => IncreaseQuantity(product.id)}
                        ></i>
                        <i
                          className="bi bi-dash ms-2"
                          onClick={() => DecreaseQuantity(product.id)}
                        ></i>
                      </span>
                    </td>
                    <td>${product.price} Rs</td>
                    <td>{SubTotalFunc(product.id)} Rs</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Total & Button */}
          <div id="totalDiv">
            <button
              id="btn"
              type="button"
              className="btn btn-primary"
              onClick={ClearCart}
            >
              All Remove <i className="bi bi-cart3"></i>
            </button>
            <h3 id="totalTxt">Total : {TotalSum()} Rs</h3>
          </div>
          
        </div>
      </div>

      <Footer/>
    </>
  );
}

export default Cart;
