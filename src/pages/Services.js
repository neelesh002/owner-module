import React from "react";

export default function Services() {
  return (
    <div className="page">
      <h2>Services</h2>
      <form className="form-grid">
        <input type="text" placeholder="Add new service" />
        <input type="number" placeholder="Price ₹" />
        <button className="btn-primary">Add Service</button>
      </form>

      <table className="table">
        <thead>
          <tr><th>Service</th><th>Price</th><th>Action</th></tr>
        </thead>
        <tbody>
          <tr><td>Haircut</td><td>₹300</td><td><button className="btn-outline">Edit</button></td></tr>
          <tr><td>Facial</td><td>₹800</td><td><button className="btn-outline">Edit</button></td></tr>
        </tbody>
      </table>
    </div>
  );
}
