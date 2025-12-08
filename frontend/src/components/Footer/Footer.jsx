import React from 'react';
import './Footer.css';
import { assets } from '../../assets/assets';

const Footer = () => {
  return (
    <footer className='footer' id='footer'>
      <div className='footer-content'>
        {/* Left Section */}
        <div className='footer-content-left'>
          <img src={assets.logo} alt="Tomato Logo" />
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          <div className='footer-social-icons'>
            <a href="https://www.facebook.com" aria-label="Visit our Facebook page">
              <img src={assets.facebook_icon} alt="Facebook logo" />
            </a>
            <a href="https://www.twitter.com" aria-label="Visit our Twitter page">
              <img src={assets.twitter_icon} alt="Twitter logo" />
            </a>
            <a href="https://www.linkedin.com" aria-label="Visit our LinkedIn page">
              <img src={assets.linkedin_icon} alt="LinkedIn logo" />
            </a>
          </div>
        </div>

        {/* Center Section */}
        <nav className='footer-content-center'>
          <h2>Company</h2>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/delivery">Delivery</a></li>
            <li><a href="/privacy-policy">Privacy Policy</a></li>
          </ul>
        </nav>

        {/* Right Section */}
        <div className='footer-content-right'>
          <h2>Get in Touch</h2>
          <ul>
            <li>+1-212-456-7890</li>
            <li><a href="mailto:contact@tomato.com">contact@tomato.com</a></li>
          </ul>
        </div>
      </div>

      <hr />

      <p className='footer-copyright'>
        © 2024 Tomato.com - All Rights Reserved
      </p>
    </footer>
  );
};

export default Footer;
