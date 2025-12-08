import React, { useContext } from 'react'; // Import useContext
import './Cart.css';
import { StoreContext } from '../../context/StoreContext'; // Ensure StoreContext is correctly imported
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cartItems, food_list, removeFromCart ,getTotalCartAmount,url} = useContext(StoreContext); // Destructure context values

   const navigate = useNavigate();

  return (
    <div className='cart'>
      <div className='cart-items'>
        <div className='cart-items-title'>
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        < br />
        <hr />
        
        {/* Correctly handle map function */}
        {food_list.map((item) => {
          if (cartItems[item._id] > 0) {
            return (
                <div>
              <div className='cart-items-title cart-items-item' key={item._id}>
                <img src={url+"/images/"+item.image} alt={item.name} />
                <p>{item.name}</p>
                <p>{item.price}</p>
                <p>{cartItems[item._id]}</p>
                <p>{item.price * cartItems[item._id]}</p>
                {/* Add an onClick handler for remove action */}
                <p onClick={() => removeFromCart(item._id)} className="cross">x</p>
              </div>
              <hr />
              </div>
            );
          }
          return null; // Ensure items with cartItems[item._id] <= 0 are not rendered
        })}
      </div>
      <div className='cart-bottom'>
        <div className='cart-total'>
            <h2>Cart totals</h2>
            <div>
                <div className='cart-total-details'>
                    <p>Subtotal</p>
                    <p>${getTotalCartAmount()}</p>


                </div>
                <div className='cart-total-details'>
                <p>Delivery Fee</p>
                <p>${getTotalCartAmount()===0?0:2}</p>


                </div>
                <div className='cart-total-details'>
                    <b>Total</b>
                    <b>${ getTotalCartAmount()===0?0:getTotalCartAmount()+2}</b>
                </div>
            </div>
            <button onClick={()=>navigate('/order')}> Proceed to Checkout</button>
        </div>
        <div className='cart-promocode'>
            <div>
                <p>If you have a promocode ,Enter it here</p>
                <div className='cart-promocode-input'>
                    <input type='text' placeholder='Enter promo code' />
                    <button>Submit</button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;