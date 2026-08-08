import React from "react";

function Surplus() {
  const surplusDeals = [
    {
      name: "Veggie Delight Box",
      restaurant: "Green Leaf Cafe",
      price: "$5 (50% OFF)",
      img: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      name: "Pasta Special",
      restaurant: "Italiano Ristorante",
      price: "$7 (40% OFF)",
      img: "https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      name: "Biryani Combo",
      restaurant: "Spice Hub",
      price: "$6 (45% OFF)",
      img: "https://images.pexels.com/photos/1117862/pexels-photo-1117862.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      name: "Bakery Treat Pack",
      restaurant: "Sweet Delights",
      price: "$4 (60% OFF)",
      img: "https://images.pexels.com/photos/3026807/pexels-photo-3026807.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
  ];

  return (
    <div className="container my-5">
      {/* Title */}
      <h1 className="text-center fw-bold mb-3">🥡 Surplus Food Deals</h1>
      <p className="text-center text-muted mb-5">
        Grab discounted surplus meals from local restaurants and help reduce food waste 🌱
      </p>

      {/* Deals Grid */}
      <div className="row">
        {surplusDeals.map((deal, index) => (
          <div key={index} className="col-md-6 col-lg-3 mb-4">
            <div className="card h-100 shadow-lg border-0 rounded-3 overflow-hidden">
              <img
                src={deal.img}
                className="card-img-top"
                alt={deal.name}
                style={{ height: "180px", objectFit: "cover" }}
              />
              <div className="card-body text-center">
                <h5 className="card-title fw-bold">{deal.name}</h5>
                <p className="text-muted">{deal.restaurant}</p>
                <p className="text-success fw-bold">{deal.price}</p>
                <button className="btn btn-warning btn-sm">Grab Deal</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Surplus;
