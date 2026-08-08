// src/screens/Signup.js
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const [credentials, setCredentials] = useState({
    name: "",
    email: "",
    password: "",
    location: "",
    role: "", // community, restaurant, consumer
  });
  const [error, setError] = useState("");
  let navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch("http://localhost:5000/api/auth/createuser", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials), // send everything including role
      });

      const json = await response.json();
      console.log("Signup Response:", json); // 👈 Debug backend response

      if (json.success) {
        // Save user info in localStorage
        localStorage.setItem("userEmail", credentials.email);
        localStorage.setItem("token", json.authToken);
        localStorage.setItem("role", credentials.role);

        // Redirect user based on role
        if (credentials.role === "community") {
          navigate("/community");
        } else if (credentials.role === "restaurant") {
          navigate("/restaurant");
        } else if (credentials.role === "consumer") {
          navigate("/consumer");
        } else {
          navigate("/"); // fallback
        }
      } else {
        setError(json.error || "Signup failed! Please try again."); // show backend error if available
      }
    } catch (err) {
      setError("Server error! Please try again later.");
      console.error("Signup Error:", err);
    }
  };

  const onChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  return (
    <div
      style={{
        backgroundImage:
          'url("https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1")',
        height: "100vh",
        backgroundSize: "cover",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <form
        className="w-50 border bg-dark border-success rounded p-4"
        onSubmit={handleSubmit}
      >
        <h2 className="text-center text-light mb-4">Signup</h2>

        {error && <div className="alert alert-danger">{error}</div>}

        {/* Name */}
        <div className="mb-3">
          <label htmlFor="name" className="form-label text-light">
            Name
          </label>
          <input
            type="text"
            className="form-control"
            id="name"
            name="name"
            value={credentials.name}
            onChange={onChange}
            required
          />
        </div>

        {/* Email */}
        <div className="mb-3">
          <label htmlFor="email" className="form-label text-light">
            Email address
          </label>
          <input
            type="email"
            className="form-control"
            id="email"
            name="email"
            value={credentials.email}
            onChange={onChange}
            required
          />
          <div className="form-text text-light">
            We'll never share your email with anyone.
          </div>
        </div>

        {/* Password */}
        <div className="mb-3">
          <label htmlFor="password" className="form-label text-light">
            Password
          </label>
          <input
            type="password"
            className="form-control"
            id="password"
            name="password"
            value={credentials.password}
            onChange={onChange}
            required
          />
        </div>

        {/* Location */}
        <div className="mb-3">
          <label htmlFor="location" className="form-label text-light">
            Select Location
          </label>
          <select
            className="form-select"
            id="location"
            name="location"
            value={credentials.location}
            onChange={onChange}
            required
          >
            <option value="">Choose...</option>
            <option value="Delhi">Delhi</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Kolkata">Kolkata</option>
            <option value="Chennai">Chennai</option>
          </select>
        </div>

        {/* Role Selection */}
        <div className="mb-3">
          <label htmlFor="role" className="form-label text-light">
            Signup As
          </label>
          <select
            className="form-select"
            id="role"
            name="role"
            value={credentials.role}
            onChange={onChange}
            required
          >
            <option value="">Choose...</option>
            <option value="community">Community</option>
            <option value="restaurant">Restaurant</option>
            
            <option value="consumer">Consumer</option>
          </select>
        </div>

        {/* Buttons */}
        <div className="d-flex gap-2">
          <button type="submit" className="btn btn-success w-50">
            Submit
          </button>
          <Link to="/login" className="btn btn-outline-light w-50">
            Already a user?
          </Link>
        </div>
      </form>
    </div>
  );
}