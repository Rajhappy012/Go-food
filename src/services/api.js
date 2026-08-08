import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { fetchMeals, fetchDeals, fetchDonations } from "../services/api";

export default function Home() {
  const [meals, setMeals] = useState([]);
  const [deals, setDeals] = useState([]);
  const [donations, setDonations] = useState([]);

  useEffect(() => {
    fetchMeals().then(res => setMeals(res.data));
    fetchDeals().then(res => setDeals(res.data));
    fetchDonations().then(res => setDonations(res.data));
  }, []);

  return (
    <div>
      <Navbar />

      {/* Hero Section */}
      <div className="hero">
        <h1>Save Food, Share Love</h1>
        <p>Prevent food wastage with us</p>
        <button className="btn btn-success">Explore Food</button>
      </div>

      {/* Meals */}
      <div className="container my-5">
        <h2>Fresh Meals</h2>
        <div className="row">
          {meals.map((meal) => (
            <div className="col-md-4 mb-3" key={meal._id}>
              <div className="card">
                <img src={meal.img} alt={meal.title} className="card-img-top" />
                <div className="card-body">
                  <h5>{meal.title}</h5>
                  <p>{meal.description}</p>
                  <span className="text-success">₹{meal.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Deals */}
      <div className="container my-5">
        <h2>Leftover Deals</h2>
        <div className="row">
          {deals.map((deal) => (
            <div className="col-md-4 mb-3" key={deal._id}>
              <div className="card">
                <img src={deal.img} alt={deal.title} className="card-img-top" />
                <div className="card-body">
                  <h5>{deal.title}</h5>
                  <p>{deal.description}</p>
                  <span className="text-success">₹{deal.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Donations */}
      <div className="container my-5">
        <h2>Community Donations</h2>
        <div className="row">
          {donations.map((don) => (
            <div className="col-md-4 mb-3" key={don._id}>
              <div className="card">
                <img src={don.img} alt={don.title} className="card-img-top" />
                <div className="card-body">
                  <h5>{don.title}</h5>
                  <p>{don.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
