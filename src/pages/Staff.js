import React from "react";

export default function Staff() {
  return (
    <div className="page">
      <h2>Staff Management</h2>
      <form className="form-grid">
        <input type="text" placeholder="Staff Name" />
        <input type="text" placeholder="Role" />
        <button className="btn-primary">Add Staff</button>
      </form>

      <table className="table">
        <thead>
          <tr><th>Name</th><th>Role</th><th>Working Hours</th></tr>
        </thead>
        <tbody>
          <tr><td>Riya</td><td>Stylist</td><td>10 AM - 6 PM</td></tr>
          <tr><td>Amit</td><td>Colorist</td><td>12 PM - 8 PM</td></tr>
        </tbody>
      </table>
    </div>
  );
}
