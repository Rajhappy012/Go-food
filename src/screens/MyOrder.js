import React, { useEffect, useState } from 'react';
import Footer from '../components/Footer';

export default function MyOrder() {
  const [orderData, setOrderData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMyOrder = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/myOrderData", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: localStorage.getItem('userEmail') })
      });

      const response = await res.json();
      if (response?.orderData?.order_data) {
        setOrderData(response.orderData.order_data.reverse());
      } else {
        setOrderData([]);
      }
    } catch (error) {
      console.error("Error fetching order data:", error);
      setOrderData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyOrder();
  }, []);

  return (
    <div>
      <div className="container my-5">
        {loading ? (
          <p className="text-center">Loading your orders...</p>
        ) : orderData.length > 0 ? (
          orderData.map((order, idx) => {
            const items = order[0];
            const date = order[1];
            return (
              <div key={idx} className="mb-5">
                <h5 className="text-center mb-3">
                  {new Date(date).toLocaleString()}
                </h5>
                <hr />
                <div className="row">
                  {items.map((item, i) => (
                    <div key={i} className="col-12 col-md-6 col-lg-3">
                      <div className="card mt-3 shadow-sm" style={{ maxHeight: "360px" }}>
                        <img
                          src={item.img}
                          className="card-img-top"
                          alt={item.name}
                          style={{ height: "120px", objectFit: "cover" }}
                        />
                        <div className="card-body">
                          <h5 className="card-title">{item.name}</h5>
                          <div className="d-flex justify-content-between align-items-center">
                            <span>{item.qty} × {item.size}</span>
                            <span className="fs-5">₹{item.price}/-</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-center">No orders found</p>
        )}
      </div>

      <Footer />
    </div>
  );
}
