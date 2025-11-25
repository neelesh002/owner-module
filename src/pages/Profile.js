import React, { useState, useEffect } from "react";

export default function Profile() {
  const [formData, setFormData] = useState({
    ownerName: "",
    salonName: "",
    email: "",
    phoneNumber: "",
    location: "",
    businessId: "",
    licenseImagePath: "",
    status: "",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [selectedFile, setSelectedFile] = useState(null);

  // ✅ Get logged-in owner (stored during login)
  const owner = JSON.parse(localStorage.getItem("owner"));
  const ownerId = owner?.ownerId;

  // ✅ Fetch profile on page load
  useEffect(() => {
    if (!ownerId) {
      console.warn("❌ No ownerId found in localStorage!");
      setLoading(false);
      return;
    }

    fetch(`http://localhost:7071/api/owner/${ownerId}/profile`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch profile");
        return res.json();
      })
      .then((data) => {
        setFormData({
          ownerName: data.ownerName || "",
          salonName: data.salonName || "",
          email: data.email || "",
          phoneNumber: data.phoneNumber || "",
          location: data.location || "",
          businessId: data.businessId || "",
          licenseImagePath: data.licenseImagePath || "",
          status: data.status || "",
        });
        setLoading(false);
      })
      .catch((err) => {
        console.error("❌ Fetch Error:", err);
        setLoading(false);
      });
  }, [ownerId]);

  // ✅ Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Save updated profile
  const handleSave = () => {
    if (!ownerId) return alert("❌ Owner ID not found!");

    fetch(`http://localhost:7071/api/owner/${ownerId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Update failed");
        return res.json();
      })
      .then((data) => {
        setFormData(data);
        setIsEditing(false);
        alert("✅ Profile updated successfully!");
      })
      .catch((err) => {
        console.error("❌ Update Error:", err);
        alert("❌ Failed to update profile");
      });
  };

  // ✅ Handle license file selection
  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  // ✅ Upload license to backend
  const handleLicenseUpload = () => {
    if (!selectedFile) return alert("Please select a file first!");
    if (!ownerId) return alert("Owner ID not found!");

    const formDataUpload = new FormData();
    formDataUpload.append("file", selectedFile);

    fetch(`http://localhost:7071/api/owner/upload-license/${ownerId}`, {
      method: "POST",
      body: formDataUpload,
    })
      .then((res) => {
        if (!res.ok) throw new Error("Upload failed");
        return res.text();
      })
      .then(() => {
        alert("✅ License uploaded successfully!");
        setSelectedFile(null);
        window.location.reload();
      })
      .catch((err) => {
        console.error("❌ Upload Error:", err);
        alert("❌ Failed to upload license");
      });
  };

  const handleEdit = () => setIsEditing(true);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <h4>Loading profile...</h4>
      </div>
    );
  }

  return (
    <div className="container mt-4 pb-5">
      <h2 className="text-center fw-bold mb-4">👤 Salon Owner Profile</h2>

      <div className="card shadow p-4">
        {/* Profile Info */}
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label">Owner Name</label>
            <input
              type="text"
              name="ownerName"
              value={formData.ownerName}
              onChange={handleChange}
              disabled={!isEditing}
              className="form-control"
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Salon Name</label>
            <input
              type="text"
              name="salonName"
              value={formData.salonName}
              onChange={handleChange}
              disabled={!isEditing}
              className="form-control"
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              disabled
              className="form-control"
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Phone Number</label>
            <input
              type="text"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              disabled={!isEditing}
              className="form-control"
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Location</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              disabled={!isEditing}
              className="form-control"
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Business ID</label>
            <input
              type="text"
              name="businessId"
              value={formData.businessId}
              disabled
              className="form-control"
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Approval Status</label>
            <input
              type="text"
              name="status"
              value={formData.status}
              disabled
              className={`form-control ${
                formData.status === "APPROVED"
                  ? "text-success fw-bold"
                  : formData.status === "PENDING_APPROVAL"
                  ? "text-warning fw-bold"
                  : "text-danger fw-bold"
              }`}
            />
          </div>

          <div className="col-md-6 text-center">
            <label className="form-label d-block">License Document</label>

            {formData.licenseImagePath ? (
              <a
                href={`http://localhost:7071/${formData.licenseImagePath}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-primary btn-sm mb-2"
              >
                📄 View Current License
              </a>
            ) : (
              <p className="text-muted">No license uploaded</p>
            )}

            <div className="mt-2">
              <input
                type="file"
                accept="image/*,application/pdf"
                onChange={handleFileChange}
                disabled={!isEditing}
                className="form-control form-control-sm"
              />
              <button
                className="btn btn-sm btn-success mt-2"
                onClick={handleLicenseUpload}
                disabled={!selectedFile}
              >
                ⬆️ Upload License
              </button>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="d-flex justify-content-end mt-4">
          <button
            className="btn btn-outline-primary me-2"
            onClick={handleEdit}
            disabled={isEditing}
          >
            ✏️ Edit
          </button>

          <button
            className="btn btn-success"
            onClick={handleSave}
            disabled={!isEditing}
          >
            💾 Save
          </button>
        </div>
      </div>
    </div>
  );
}
