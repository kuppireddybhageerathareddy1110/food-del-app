import React, { useState, useContext } from 'react';
import './Navbar.css';
import { assets } from '../../assets/assets';
import { Link, useNavigate } from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext';

const Navbar = ({ setShowLogin }) => {
  const [menu, setMenu] = useState("home");
  const { getTotalCartAmount, token, setToken } = useContext(StoreContext);
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem('token');
    setToken(''); // Clear token on logout
    navigate("/"); // Redirect to home
  }

  return (
    <div className='navbar'>
      {/* Logo wrapped with Link */}
      <Link to='/'>
        <img src={assets.logo} alt="Company logo" className="logo" />
      </Link>
      
      <ul className="navbar-menu">
        <Link to='/' onClick={() => setMenu("home")} className={menu === "home" ? "active" : ""}>home</Link>
        <Link to='/#explore-menu' onClick={() => { setMenu("menu"); navigate('/'); }} className={menu === "menu" ? "active" : ""}>menu</Link>
        <Link to='/#app-download' onClick={() => { setMenu("mobile-app"); navigate('/'); }} className={menu === "mobile-app" ? "active" : ""}>mobile app</Link>
        <Link to='/#footer' onClick={() => { setMenu("contact-us"); navigate('/'); }} className={menu === "contact-us" ? "active" : ""}>contact us</Link>
      </ul>

      <div className="navbar-right">
        <img src={assets.search_icon} alt="Search icon" />
        <div className="navbar-search-icon">
          {/* Basket icon wrapped with Link to /cart */}
          <Link to='/cart' aria-label="Cart">
            <img src={assets.basket_icon} alt="Basket icon" />
          </Link>
          {/* Show dot if cart has items */}
          {getTotalCartAmount() > 0 && <div className="dot"></div>}
        </div>

        {/* Conditional rendering for login/logout and profile */}
        {!token ? (
          <button onClick={() => setShowLogin(true)}>sign in</button>
        ) : (
          <div className='navbar-profile'>
            <img src={assets.profile_icon} alt="User profile" />
            <ul className="nav-profile-dropdown">
              <li>
                <Link to='/orders' aria-label="Orders">
                  <img src={assets.bag_icon} alt="Orders icon" />
                  <p>Orders</p>
                </Link>
              </li>
              <hr />
              <li onClick={logout}>
                <img src={assets.logout_icon} alt="Logout icon" />
                <p>LogOut</p>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default Navbar;
