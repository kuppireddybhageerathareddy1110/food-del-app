import React, { useContext, useState } from 'react';
import './LoginPopup.css';
import { assets } from '../../assets/assets';
import axios from "axios";
import { StoreContext } from '../../context/StoreContext';

const LoginPopup = ({ setShowLogin }) => {
  const { url, setToken } = useContext(StoreContext);
  const [currState, setCurrState] = useState("Login");
  const [data, setData] = useState({ name: '', email: '', password: '' });
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const onChangeHandler = (event) => {
    const { name, value } = event.target;
    setData((prevData) => ({ ...prevData, [name]: value }));
  };

  const onLogin = async (event) => {
    event.preventDefault();
    let newUrl = `${url}/api/user/${currState === "Login" ? "login" : "register"}`;
    setIsLoading(true);

    const payload =
      currState === "Login"
        ? { email: data.email, password: data.password }
        : { name: data.name, email: data.email, password: data.password };

    try {
      const response = await axios.post(newUrl, payload, {
        headers: { "Content-Type": "application/json" }  // ⬅️ FIX ADDED
      });

      if (response.data.success) {
        setToken(response.data.token);
        localStorage.setItem('token', response.data.token);
        setShowLogin(false);
      } else {
        setErrorMessage(response.data.message);
      }
    } catch (error) {
      console.error("Login/Signup error:", error);
      setErrorMessage(error.response?.data.message || "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className='login-popup'>
      <form onSubmit={onLogin} className='login-popup-container'>
        <div className='login-popup-title'>
          <h2>{currState}</h2>
          <img onClick={() => setShowLogin(false)} src={assets.cross_icon} alt="Close" />
        </div>
        <div className='login-popup-inputs'>
          {currState === "Signup" && (
            <input
              name='name'
              onChange={onChangeHandler}
              value={data.name}
              type="text"
              placeholder='Your username'
              required
            />
          )}
          <input
            name='email'
            onChange={onChangeHandler}
            value={data.email}
            type='email'
            placeholder='Your email'
            required
          />
          <input
            name='password'
            onChange={onChangeHandler}
            value={data.password}
            type='password'
            placeholder='Your password'
            required
          />
        </div>

        {errorMessage && <p className='error-message'>{errorMessage}</p>}

        <button type="submit" disabled={isLoading}>
          {currState === "Signup" ? "Create account" : "Login"}
        </button>

        <div className='login-popup-condition'>
          <input type="checkbox" required />
          <p>By continuing, I agree to the Terms of Use & Privacy Policy.</p>
        </div>

        <p>
          {currState === "Login" ?
            <>Create a new account? <span onClick={() => setCurrState("Signup")}>Click here</span></> :
            <>Already have an account? <span onClick={() => setCurrState("Login")}>Login here</span></>
          }
        </p>
           <div className='admin-login-link'>
  <p>Are you an Admin?</p>
  <button
    type="button"
    className="admin-btn"
    onClick={() => window.open("https://food-del-app-xi.vercel.app/", "_blank")}
  >
    Login as Admin
  </button>
</div>

      </form>
    </div>
    
  );
};

export default LoginPopup;
