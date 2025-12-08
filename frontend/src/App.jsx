import React, { useContext, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Home from './pages/Home/Home';
import Cart from './pages/Cart/Cart';
import PlaceOrder from './pages/PlaceOrder/PlaceOrder';
import Footer from './components/Footer/Footer';
import LoginPopup from './components/LoginPopup/LoginPopup';
import Orders from './pages/Orders/Orders';   // ⬅️ Add this import
import { StoreContext } from './context/StoreContext';

const App = () => {
  const [showLogin, setShowLogin] = useState(false);
  const { cartItems } = useContext(StoreContext);

  return (
    <>
      {showLogin && <LoginPopup setShowLogin={setShowLogin} />}

      <div className="app">
        <Navbar setShowLogin={setShowLogin} />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/order" element={<PlaceOrder />} />
          <Route path="/orders" element={<Orders />} /> {/* ⭐ Orders Page Added */}

          <Route
            path="/payment-success"
            element={
              <h2 style={{ textAlign: 'center', marginTop: '50px' }}>
                🎉 Payment Successful! 🎉
              </h2>
            }
          />
        </Routes>
      </div>

      <Footer />
    </>
  );
};

export default App;
