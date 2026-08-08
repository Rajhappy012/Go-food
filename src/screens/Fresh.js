import React from "react";

function Fresh() {
  const freshDeals = [
    {
      name: "Organic Salad Bowl",
      restaurant: "Healthy Greens",
      price: "₹199 (Fresh Pick)",
      img: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      name: "Grilled Chicken Wrap",
      restaurant: "Fit Bites",
      price: "₹249 (New Arrival)",
      img: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      name: "Fruit Smoothie",
      restaurant: "Juice Junction",
      price: "₹129 (Limited Offer)",
      img: "https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      name: "Avocado Toast",
      restaurant: "Brunch & Co.",
      price: "₹149 (Fresh Special)",
      img: "https://images.pexels.com/photos/566566/pexels-photo-566566.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      name: "Paneer Tikka Wrap",
      restaurant: "Desi Bites",
      price: "₹179 (Hot Deal)",
      img: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      name: "Veggie Burger",
      restaurant: "Green Buns",
      price: "₹159 (Chef’s Choice)",
      img: "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      name: "Mango Lassi",
      restaurant: "Punjab Flavors",
      price: "₹99 (Summer Fresh)",
      img: "https://images.pexels.com/photos/674574/pexels-photo-674574.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      name: "Dosa with Chutney",
      restaurant: "South Spice",
      price: "₹129 (Freshly Made)",
      img: "https://images.pexels.com/photos/3026803/pexels-photo-3026803.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
  ];

  return (
    <div className="container my-5">
      {/* Title */}
      <h1 className="text-center fw-bold mb-3 text-success">🥗 Fresh Deals</h1>
      <p className="text-center text-muted mb-5">
        Enjoy today’s healthy & fresh food deals at the best prices 🌿
      </p>

      {/* Deals Grid */}
      <div className="row">
        {freshDeals.map((deal, index) => (
          <div key={index} className="col-md-6 col-lg-3 mb-4">
            <div className="card h-100 shadow-lg border-0 rounded-3 overflow-hidden">
              <img
                src={deal.img}
                className="card-img-top"
                alt={deal.name}
                style={{ height: "180px", objectFit: "cover" }}
              />
              <div className="card-body text-center">
                <h5 className="card-title fw-bold text-dark">{deal.name}</h5>
                <p className="text-muted">{deal.restaurant}</p>
                <p className="text-success fw-bold">{deal.price}</p>
                <button className="btn btn-success btn-sm">Order Now</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Fresh;
