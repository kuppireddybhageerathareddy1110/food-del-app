import React, { useContext } from 'react';
import './FoodItem.css';
import { assets } from '../../assets/assets';
import { StoreContext } from '../../context/StoreContext';

const FoodItem = ({ id, name, price, description, image }) => {
  const { cartItems, addToCart, removeFromCart, url } = useContext(StoreContext);

  const imageUrl =
    typeof image === "string"
      ? (image.startsWith("http") ? image : `${url}/images/${image}`)
      : assets.placeholder_image;

  return (
    <div className='food-item'>
      <div className='food-item-img-container'>
        <img
          className='food-item-image'
          src={imageUrl}
          alt={name}
          onError={(e) => {
            e.target.src = assets.placeholder_image;
          }}
        />

        {!cartItems[id] ? (
          <img className='add'
            onClick={() => addToCart(id)}
            src={assets.add_icon_white}
            alt="Add"
          />
        ) : (
          <div className='food-item-counter'>
            <img onClick={() => removeFromCart(id)} src={assets.remove_icon_red} alt="Remove" />
            <p>{cartItems[id]}</p>
            <img onClick={() => addToCart(id)} src={assets.add_icon_green} alt="Add" />
          </div>
        )}
      </div>

      <div className='food-item-info'>
        <div className='food-item-name-rating'>
          <p>{name}</p>
          <img src={assets.rating_starts} alt="Rating Stars" />
        </div>
        <p className='food-item-description'>{description}</p>
        <p className='food-item-price'>${price.toFixed(2)}</p>
      </div>
    </div>
  );
};

export default FoodItem;
