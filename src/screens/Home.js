import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [foodData, setFoodData] = useState([]);
  const [analytics, setAnalytics] = useState({
    donations: 10,
    restaurants: 5,
    consumers: 50,
    orders: 20,
  });

  const [animated, setAnimated] = useState({
    donations: 10,
    restaurants: 10,
    consumers: 0,
    orders: 0,
  });

  const navigate = useNavigate();

  // Fetch food data from backend
  useEffect(() => {
    const fetchFoodData = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/auth/fooddata", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ order_date: new Date().toISOString().slice(0, 10) }),
        });
        const data = await response.json();
        setFoodData(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching food data:", error);
        setFoodData([]);
      }
    };

    const fetchAnalytics = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/auth/analytics");
        const data = await response.json();

        // ✅ Fallback: if any value is missing or zero, replace with dummy numbers
        setAnalytics({
          donations: data.donations > 0 ? data.donations : 15,
          restaurants: data.restaurants > 0 ? data.restaurants : 8,
          consumers: data.consumers > 0 ? data.consumers : 120,
          orders: data.orders > 0 ? data.orders : 45,
        });
      } catch (error) {
        console.error("Error fetching analytics:", error);
        // ✅ Dummy data if backend not ready
        setAnalytics({
          donations: 15,
          restaurants: 8,
          consumers: 120,
          orders: 45,
        });
      }
    };

    fetchFoodData();
    fetchAnalytics();
  }, []);

  // Animate counters
  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const intervalTime = duration / steps;

    const counters = Object.keys(analytics).map((key) => ({
      key,
      increment: analytics[key] / steps,
    }));

    let step = 0;
    const interval = setInterval(() => {
      step++;
      setAnimated((prev) => {
        const updated = { ...prev };
        counters.forEach(({ key, increment }) => {
          updated[key] = Math.min(
            Math.round(prev[key] + increment),
            analytics[key]
          );
        });
        return updated;
      });
      if (step >= steps) clearInterval(interval);
    }, intervalTime);

    return () => clearInterval(interval);
  }, [analytics]);

  // Options
  const options = [
    {
      title: "Community Donated Food",
      img: "https://images.pexels.com/photos/3184183/pexels-photo-3184183.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
      bgColor: "bg-primary",
      link: "/community",
    },
    {
      title: "Surplus Food Deal",
      img: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
      bgColor: "bg-warning",
      link: "/surplus",
    },
    {
      title: "Fresh Deal",
      img: "https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
      bgColor: "bg-success",
      link: "/fresh",
    },
  ];

  return (
    <div>
      <Navbar />

      {/* Hero Section */}
      <div
        className="text-light d-flex align-items-center justify-content-center"
        style={{
          backgroundImage: `url("https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "90vh",
          position: "relative",
        }}
      >
        <div className="bg-dark bg-opacity-50 p-5 rounded text-center">
          <h1 className="display-4 fw-bold">Save Food, Share Love</h1>
          <p className="lead">
            Join us in reducing food wastage and making surplus food available for everyone.
          </p>
          <div className="d-flex justify-content-center gap-3 mt-3 flex-wrap">
            <button
              onClick={() => navigate("/explore")}
              className="btn btn-success btn-lg"
            >
              Explore Food Near You
            </button>
          </div>
        </div>
      </div>

      {/* Options Section */}
      <div className="container my-5">
        <h2 className="text-center mb-4">Available Food</h2>
        <div className="row mb-4">
          {options.map((option, index) => (
            <div key={index} className="col-md-4 mb-3">
              <div
                className="card text-white shadow-lg option-card"
                style={{
                  cursor: "pointer",
                  overflow: "hidden",
                  borderRadius: "15px",
                  height: "100%",
                }}
                onClick={() => navigate(option.link)}
              >
                <img
                  src={option.img}
                  className="card-img"
                  alt={option.title}
                  style={{ height: "200px", objectFit: "cover", transition: "transform 0.3s" }}
                />
                <div
                  className={`card-img-overlay d-flex align-items-center justify-content-center ${option.bgColor} bg-opacity-75`}
                  style={{ transition: "background 0.3s" }}
                >
                  <h5 className="card-title text-center">{option.title}</h5>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Food List */}
        <div className="row">
          {foodData.length > 0 ? (
            foodData.map((item, i) =>
              item ? (
                <div key={i} className="col-md-4 mb-4">
                  <div className="card h-100 shadow-lg">
                    <img
                      src={item.img ?? "https://via.placeholder.com/400x200"}
                      className="card-img-top"
                      style={{ height: "200px", objectFit: "cover" }}
                      alt={item.name ?? "Food Item"}
                    />
                    <div className="card-body text-center">
                      <h5 className="card-title">{item.name ?? "Unnamed Item"}</h5>
                      <p className="card-text">
                        {item.description ?? item.desc ?? "No description available."}
                      </p>
                      <button className="btn btn-outline-success">Order Now</button>
                    </div>
                  </div>
                </div>
              ) : null
            )
          ) : (
            <p className="text-center">No food available right now.</p>
          )}
        </div>
      </div>

      {/* Analytics Dashboard */}
      <div className="bg-dark text-light py-5">
        <div className="container">
          <h2 className="text-center mb-4">📊 Analytics Dashboard</h2>
          <div className="row text-center">
            <div className="col-md-3">
              <div className="card bg-success text-white shadow-lg mb-3">
                <div className="card-body">
                  <h3>{animated.donations}</h3>
                  <p>Community Donations</p>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card bg-warning text-dark shadow-lg mb-3">
                <div className="card-body">
                  <h3>{animated.restaurants}</h3>
                  <p>Restaurants Listed</p>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card bg-primary text-white shadow-lg mb-3">
                <div className="card-body">
                  <h3>{animated.consumers}</h3>
                  <p>Active Consumers</p>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card bg-danger text-white shadow-lg mb-3">
                <div className="card-body">
                  <h3>{animated.orders}</h3>
                  <p>Orders Placed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />

      <style>{`
        .option-card:hover img {
          transform: scale(1.1);
        }
        .option-card:hover .card-img-overlay {
          background: rgba(0, 0, 0, 0.5);
        }
      `}</style>
    </div>
  );
}
