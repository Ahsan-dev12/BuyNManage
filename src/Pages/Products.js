import { useState, useEffect } from 'react'
import './Products.css';
import ProductAPI from '../Services/ProductAPI';
import ItemCard from '../Components/ItemCard';
import Footer from '../Components/Footer';


function Products({ query, setQuery }) {
  const [productList, setProductList] = useState([]);

useEffect(() => {
  async function searchProduct() {
    if (query && query.trim().length > 0) {
      const product = await ProductAPI.FetchBySearchQuery(query.toLowerCase());
      setProductList(product);
    } else {
      const product = await ProductAPI.FetchAllProducts();
      setProductList(product);
    }
  }
  searchProduct();
}, [query]);


  if (productList.length === 0) {
    return (
      <h3 id="loading">Loading.....</h3>
    )
  }

  return (
    <>
        <div className="container text-center">
          <div className="row" id="section">
            {productList.length === 0 ? (
              <p>No Products Found</p>
            ) : (
              productList.map((product) => (
                <div className="col-12 col-sm-6 col-lg-3" id="productrow" key={product.id}>
                  <ItemCard
                    id={product.id}
                    image={product.image}
                    title={product.title}
                    price={product.price}
                  />
                </div>
              ))
            )}
          </div>
        </div>
<Footer/>
    </>
  )
}

export default Products;
