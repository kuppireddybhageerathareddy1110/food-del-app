import React, { useState } from 'react';
import PropTypes from 'prop-types'; // Optional for prop validation
import './Home.css';
import Header from '../../components/Header/Header';
import ExploreMenu from '../../components/ExploreMenu/ExploreMenu';
import FoodDisplay from '../../components/FoodDisplay/FoodDisplay';
import AppDownload from '../../components/AppDownload/AppDownload';

const Home = () => {
  const [category, setCategory] = useState("All");

  return (
    <div className="home-container">
      <Header />
      <ExploreMenu category={category} setCategory={setCategory} />
      <h2>{category === "All" ? "All Dishes" : `${category} Dishes`}</h2> {/* Dynamic title */}
      <FoodDisplay category={category} />
      <AppDownload />
    </div>
  );
};

// Optional: PropTypes for better prop validation
Home.propTypes = {
  category: PropTypes.string,
  setCategory: PropTypes.func,
};

export default Home;
