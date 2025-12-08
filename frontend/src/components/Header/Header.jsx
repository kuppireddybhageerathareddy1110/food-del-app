import React from 'react';
import './Header.css';

const Header = () => {
  const handleViewMenu = () => {
    // Implement navigation or action here
    console.log("View Menu clicked");
  };

  return (
    <header className='header'>
      <div className="header-contents">
        <h2>Order Your Favourite Food Here</h2>
        <p>
          Choose from a diverse menu featuring a delectable array of dishes crafted with the finest ingredients and culinary expertise. Our mission is to satisfy your cravings and elevate your dining experience, one delicious meal at a time.
        </p>
        <button onClick={handleViewMenu} aria-label="View the menu">View Menu</button>
      </div>
    </header>
  );
};

export default Header;

