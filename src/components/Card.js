import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatchCart, useCart } from './ContextReducer';

export default function Card(props) {
  const data = useCart();            // cart state (array of items)
  const dispatch = useDispatchCart(); // reducer dispatcher
  const navigate = useNavigate();

  const [qty, setQty] = useState(1);
  const [size, setSize] = useState(Object.keys(props.options)[0] || ""); 
  const priceRef = useRef();

  const options = props.options; // size-price options
  const priceOptions = Object.keys(options);
  const foodItem = props.item;

  // Handle quantity change
  const handleQty = (e) => {
    setQty(e.target.value);
  };

  // Handle size (Small/Medium/Large) change
  const handleOptions = (e) => {
    setSize(e.target.value);
  };

  // Add or update item in cart
  const handleAddToCart = async () => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
      return;
    }

    // Check if this item (id+size) already exists in cart
    let existingFood = data.find(
      (item) => item.id === foodItem._id && item.size === size
    );

    if (existingFood) {
      // Update existing item
      await dispatch({
        type: "UPDATE",
        id: foodItem._id,
        size: size,
        price: finalPrice,
        qty: qty
      });
    } else {
      // Add new item
      await dispatch({
        type: "ADD",
        id: foodItem._id,
        name: foodItem.name,
        price: finalPrice,
        qty: qty,
        size: size,
        img: props.ImgSrc
      });
    }
  };

  // Final price calculation
  let finalPrice = qty * parseInt(options[size]);

  return (
    <div>
      <div className="card mt-3" style={{ width: "16rem", maxHeight: "360px" }}>
        {/* Food image */}
        <img
          src={props.ImgSrc}
          className="card-img-top"
          alt={props.foodName}
          style={{ height: "120px", objectFit: "fill" }}
        />

        <div className="card-body">
          <h5 className="card-title">{props.foodName}</h5>

          {/* Select Qty and Size */}
          <div className="container w-100 p-0" style={{ height: "38px" }}>
            
            {/* Quantity dropdown */}
            <select
              className="m-2 h-100 w-20 bg-success text-black rounded"
              value={qty}
              onChange={handleQty}
            >
              {Array.from(Array(6), (e, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>

            {/* Size dropdown */}
            <select
              className="m-2 h-100 w-20 bg-success text-black rounded"
              ref={priceRef}
              value={size}
              onChange={handleOptions}
            >
              {priceOptions.map((i) => (
                <option key={i} value={i}>
                  {i}
                </option>
              ))}
            </select>

            {/* Price display */}
            <div className="d-inline ms-2 h-100 w-20 fs-5">
              ₹{finalPrice}/-
            </div>
          </div>

          <hr />

          {/* Add to Cart button */}
          <button
            className="btn btn-success justify-center ms-2"
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
