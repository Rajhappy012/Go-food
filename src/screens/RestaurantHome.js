// src/screens/RestaurantHome.js
import React from "react";

const RestaurantHome = () => {
  return (
    <div>
      <h2>Restaurant Dashboard</h2>
      <label>
        Available Offers:
        <input type="text" />
      </label>
      <br />
      <label>
        Upload Food Photos:
        <input type="file" multiple />
      </label>
      <br />
      <button>Submit</button>
    </div>
  );
};

export default RestaurantHome;
