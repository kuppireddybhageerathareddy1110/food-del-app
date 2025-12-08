import React, { useContext, useState } from "react";
import "./PlaceOrder.css";
import { StoreContext } from "../../context/StoreContext";
import { useNavigate } from "react-router-dom";

const PlaceOrder = () => {
  const { getTotalCartAmount, token, cartItems, url } = useContext(StoreContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",
    phone: "",
  });

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      alert("Please login before placing an order!");
      return;
    }

    const orderData = {
      userData: formData,
      items: cartItems,
      totalAmount: getTotalCartAmount() + 2,
    };

    try {
     const res = await fetch(`${url}/api/order/place`, {
  method: "POST",
  headers: {
  "Content-Type": "application/json",
  Authorization: `Bearer ${token}`,
}
,
  body: JSON.stringify(orderData),
});


      const data = await res.json();
      console.log("ORDER RESPONSE:", data);

      if (data.success) {
        alert("Order placed successfully!");
        navigate("/payment-success");
      } else {
        alert(data.message || "Order failed!");
      }
    } catch (err) {
      console.log("FETCH ERROR:", err);
      alert("Something went wrong!");
    }
  };

  return (
    <form className="place-order" onSubmit={handleSubmit}>
      <div className="place-order-left">
        <p className="title">Delivery Information</p>
        <div className="multi-fields">
          <input name="firstName" type="text" placeholder="First Name" onChange={handleChange} required />
          <input name="lastName" type="text" placeholder="Last Name" onChange={handleChange} required />
        </div>
        <input name="email" type="email" placeholder="Email address" onChange={handleChange} required />
        <input name="street" type="text" placeholder="Street" onChange={handleChange} required />
        <div className="multi-fields">
          <input name="city" type="text" placeholder="City" onChange={handleChange} required />
          <input name="state" type="text" placeholder="State" onChange={handleChange} required />
        </div>
        <div className="multi-fields">
          <input name="zipCode" type="text" placeholder="Zip Code" onChange={handleChange} required />
          <input name="country" type="text" placeholder="Country" onChange={handleChange} required />
        </div>
        <input name="phone" type="text" placeholder="Phone" onChange={handleChange} required />
      </div>

      <div className="place-order-right">
        <div className="cart-total">
          <h2>Cart totals</h2>
          <div className="cart-total-details">
            <p>Subtotal</p>
            <p>${getTotalCartAmount()}</p>
          </div>
          <div className="cart-total-details">
            <p>Delivery Fee</p>
            <p>${getTotalCartAmount() === 0 ? 0 : 2}</p>
          </div>
          <div className="cart-total-details">
            <b>Total</b>
            <b>${getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 2}</b>
          </div>

          <button type="submit">Proceed to Payment</button>
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;
