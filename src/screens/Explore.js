import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Explore() {
  const [location, setLocation] = useState(null);
  const [city, setCity] = useState(null);

  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
          );
          const data = await response.json();
          const cityName = data.address.city || data.address.town || data.address.village;
          setCity(cityName);
          setLocation({ latitude, longitude });
        } catch (error) {
          console.error("Error fetching location:", error);
        }
      });
    } else {
      alert("Geolocation is not supported by this browser.");
    }
  };

  // Famous food data
  const cityFood = {
    Kolkata: { food: "Rosogolla", fact: "Kolkata is the cultural capital of India." },
    Mumbai: { food: "Vada Pav", fact: "Mumbai never sleeps and loves street food." },
    Delhi: { food: "Chole Bhature", fact: "Delhi is famous for its spicy North Indian food." },
    Chennai: { food: "Dosa", fact: "Chennai is known for its filter coffee and dosas." },
    Hyderabad: { food: "Biryani", fact: "Hyderabad Biryani is world-famous." },
    Bangalore: { food: "Idli & Vada", fact: "Bangalore blends tradition with modern food culture." },
  };

  return (
    <div>
      <Navbar />

      <div
        className="container d-flex flex-column align-items-center justify-content-center"
        style={{ minHeight: "80vh" }}
      >
        {/* Heading */}
        <h1 className="fw-bold mb-4 text-center">
          🌍 <span className="text-success">Explore Food Near You</span>
        </h1>

        {/* Location Button */}
        <button
          onClick={getLocation}
          className="btn btn-lg btn-success shadow px-5 py-2 mb-4 rounded-pill"
        >
          📍 Get My Location
        </button>

        {/* Location Card */}
        {city && (
          <div className="card shadow-lg border-0" style={{ maxWidth: "600px" }}>
            <div className="card-body text-center">
              <h3 className="fw-bold text-primary mb-3">
                🍴 Famous in {city}
              </h3>
              <p className="mb-2">
                <strong>Food:</strong> {cityFood[city]?.food || "Special Local Dish"}
              </p>
              <p className="text-muted">
                <strong>Fact:</strong> {cityFood[city]?.fact || "This city has unique food culture."}
              </p>
              <button className="btn btn-outline-success rounded-pill mt-2">
                Order Now
              </button>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
