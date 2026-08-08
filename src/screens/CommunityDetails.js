import React from "react";
import { useParams, Link } from "react-router-dom";

function CommunityDetails() {
  const { id } = useParams();

  // Temporary dummy details (later you can fetch from backend)
  const communityDetails = {
    1: { name: "Community Kitchen", food: "Rice & Curry", quantity: "10 plates" },
    2: { name: "Helping Hands", food: "Bread Packets", quantity: "25 packets" },
    3: { name: "Food Bank", food: "Vegetable Salad", quantity: "15 bowls" },
  };

  const community = communityDetails[id] || {
    name: "Unknown Community",
    food: "N/A",
    quantity: "N/A",
  };

  return (
    <div className="container my-5">
      <h2 className="fw-bold text-success">{community.name}</h2>
      <p><strong>Available Food:</strong> {community.food}</p>
      <p><strong>Quantity:</strong> {community.quantity}</p>
      <Link to="/community" className="btn btn-secondary">⬅ Back to Communities</Link>
    </div>
  );
}

export default CommunityDetails;
