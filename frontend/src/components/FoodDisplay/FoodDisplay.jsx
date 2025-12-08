import React, { useContext } from 'react';
import './FoodDisplay.css';
import { StoreContext } from '../../context/StoreContext';
import FoodItem from '../../components/FoodItem/FoodItem';

const FoodDisplay = ({ category }) => {
  const { food_list, loading } = useContext(StoreContext);

  if (loading) {
    return <div className="loading">Loading food items...</div>;
  }

  return (
    <div className='food-display' id='food-display'>
      <h2>Top Dishes Near You</h2>
      <div className='food-display-list'>
        {food_list && food_list.length > 0 ? (
          food_list
            .filter(item => category === "All" || category === item.category)
            .map(item => (
              <FoodItem
                key={item._id}
                id={item._id}              // 👈 Important fix
                name={item.name}
                description={item.description}
                price={item.price}
                image={item.image}
                category={item.category}
              />
            ))
        ) : (
          <p>No food items available</p>
        )}
      </div>
    </div>
  );
};

export default FoodDisplay;
