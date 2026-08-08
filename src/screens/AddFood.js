import React, { useState } from "react";
import { addMeal, addDeal, addDonation } from "../services/api";

export default function AddFood() {
  const [form, setForm] = useState({ title: "", description: "", price: "", img: "", category: "meal" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.category === "meal") await addMeal(form);
    if (form.category === "deal") await addDeal(form);
    if (form.category === "donation") await addDonation(form);
    alert("Food added successfully!");
    setForm({ title: "", description: "", price: "", img: "", category: "meal" });
  };

  return (
    <div className="container my-5">
      <h2>Add Food Item</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="title" value={form.title} onChange={handleChange} placeholder="Title" className="form-control mb-2" required/>
        <input type="text" name="description" value={form.description} onChange={handleChange} placeholder="Description" className="form-control mb-2" />
        <input type="number" name="price" value={form.price} onChange={handleChange} placeholder="Price" className="form-control mb-2" />
        <input type="text" name="img" value={form.img} onChange={handleChange} placeholder="Image URL" className="form-control mb-2" />
        
        <select name="category" value={form.category} onChange={handleChange} className="form-control mb-2">
          <option value="meal">Meal</option>
          <option value="deal">Deal</option>
          <option value="donation">Donation</option>
        </select>

        <button className="btn btn-success" type="submit">Submit</button>
      </form>
    </div>
  );
}
