import './App.css';
import { Routes, Route } from 'react-router-dom';
import Products from './Pages/Products';
import ProductDetail from './Pages/ProductDetail';
import Header from './Components/Header';
import Cart from './Pages/Cart';
import { useState } from 'react';
import { CartContext } from './Context/CartContext';
import Footer from './Components/Footer';
import Home from './Pages/Home';
import Dashboard from './Admin/Dashboard';

import OrderCard from './Admin/AdminComponent/OrderCard';
import MiniCharts from './Admin/AdminComponent/MiniCharts';
import SaleChart from './Admin/AdminComponent/SaleChart';
import TopProducts from './Admin/AdminComponent/TopProducts';
import TargetChart from './Admin/AdminComponent/TargetChart';
import Login from './Auth/Login';

function App() {
  const [searchQuery, setSearchQuery] = useState(""); 

  return (
    <div id="mainApp">
      <CartContext>
        {/* Pass correct state names here */}
        <Header query={searchQuery} setQuery={setSearchQuery} />

        <Routes>
          <Route path='/login' element={ <Login />}/>
          <Route path='/' element={<Home/>}/>
          <Route path='/products' element={<Products query={searchQuery} />}/>
          <Route path='/productDetail/:id' element={<ProductDetail />} />
          <Route path='/cart' element={<Cart/>}/>
          <Route path='/dashboard' element={<Dashboard/>}/>
          
        </Routes>
        
        
      
      </CartContext>
    </div>
  );
}

export default App;
