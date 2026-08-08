import React from "react";
import { Link } from "react-router-dom";

function Community() {
  const communities = [
    {
      id: 1,
      name: "Community Kitchen",
      location: "Downtown",
      img: "https://images.pexels.com/photos/6646915/pexels-photo-6646915.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 2,
      name: "Helping Hands",
      location: "City Center",
      img: "https://images.pexels.com/photos/6646916/pexels-photo-6646916.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 3,
      name: "Food Bank",
      location: "West Side",
      img: "https://images.pexels.com/photos/6646917/pexels-photo-6646917.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 4,
      name: "Neighborhood Volunteers",
      location: "East End",
      img: "https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 5,
      name: "Hope Kitchen",
      location: "North District",
      img: "https://images.pexels.com/photos/699524/pexels-photo-699524.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 6,
      name: "United Hearts",
      location: "South Side",
      img: "https://images.pexels.com/photos/6408373/pexels-photo-6408373.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 7,
      name: "Meals of Love",
      location: "Riverside",
      img: "https://images.pexels.com/photos/699522/pexels-photo-699522.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 8,
      name: "Goodwill Food Center",
      location: "Green Park",
      img: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
  ];

  return (
    <div className="container my-5">
      {/* Page Title */}
      <h1 className="text-center mb-5 fw-bold text-success">
        🍽️ Communities Serving Food
      </h1>

      {/* Cards Grid */}
      <div className="row">
        {communities.map((community) => (
          <div key={community.id} className="col-md-6 col-lg-3 mb-4">
            <div className="card h-100 shadow-lg border-0 rounded-3 overflow-hidden">
              <img
                src={community.img}
                className="card-img-top"
                alt={community.name}
                style={{ height: "180px", objectFit: "cover" }}
              />
              <div className="card-body text-center">
                <h5 className="card-title fw-bold">{community.name}</h5>
                <p className="text-muted">{community.location}</p>
                <Link
                  to={`/community/${community.id}`}
                  className="btn btn-success btn-sm"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Community;
