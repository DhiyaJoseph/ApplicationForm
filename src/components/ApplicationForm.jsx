import React, { useState } from "react";
import { validateForm } from "../utils/validation";
import { initiatePayment } from "../services/payment";

export default function ApplicationForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    gender: "",
    dob: "",
    bio: "",
    resume: null,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData((prev) => ({ ...prev, resume: file }));
    if (errors.resume) setErrors((prev) => ({ ...prev, resume: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      await initiatePayment(formData);
      alert("Form submitted successfully!");
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        gender: "",
        dob: "",
        bio: "",
        resume: null,
      });
    } catch (error) {
      console.error("Payment failed:", error);
      alert("Payment initiation failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mt-5 mb-5">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "600px" }}>
        <h2 className="text-center mb-4 text-primary fw-bold">Application Form</h2>
        <form onSubmit={handleSubmit}>

         
          <div className="mb-3">
            <label className="form-label fw-semibold">Full Name</label>
            <input
              type="text"
              name="fullName"
              className={`form-control ${errors.fullName ? "is-invalid" : ""}`}
              value={formData.fullName}
              onChange={handleInputChange}
              placeholder="Enter your full name"
            />
            {errors.fullName && (
              <div className="invalid-feedback">{errors.fullName}</div>
            )}
          </div>

          
          <div className="mb-3">
            <label className="form-label fw-semibold">Email Address</label>
            <input
              type="email"
              name="email"
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
              value={formData.email}
              onChange={handleInputChange}
              placeholder="email@email.com"
            />
            {errors.email && (
              <div className="invalid-feedback">{errors.email}</div>
            )}
          </div>

     
          <div className="mb-3">
            <label className="form-label fw-semibold">Phone Number</label>
            <input
              type="tel"
              name="phone"
              className={`form-control ${errors.phone ? "is-invalid" : ""}`}
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="Enter 10-digit phone number"
            />
            {errors.phone && (
              <div className="invalid-feedback">{errors.phone}</div>
            )}
          </div>

         
          <div className="mb-3">
            <label className="form-label fw-semibold">Gender</label>
            <div>
              {["Male", "Female", "Other"].map((g) => (
                <div className="form-check form-check-inline" key={g}>
                  <input
                    className="form-check-input"
                    type="radio"
                    name="gender"
                    id={g}
                    value={g.toLowerCase()}
                    checked={formData.gender === g.toLowerCase()}
                    onChange={handleInputChange}
                  />
                  <label className="form-check-label" htmlFor={g}>
                    {g}
                  </label>
                </div>
              ))}
            </div>
            {errors.gender && (
              <div className="text-danger small mt-1">{errors.gender}</div>
            )}
          </div>

          
          <div className="mb-3">
            <label className="form-label fw-semibold">Date of Birth</label>
            <input
              type="date"
              name="dob"
              className={`form-control ${errors.dob ? "is-invalid" : ""}`}
              value={formData.dob}
              onChange={handleInputChange}
            />
            {errors.dob && <div className="invalid-feedback">{errors.dob}</div>}
          </div>

       
          <div className="mb-3">
            <label className="form-label fw-semibold">Short Bio</label>
            <textarea
              name="bio"
              className={`form-control ${errors.bio ? "is-invalid" : ""}`}
              rows="3"
              value={formData.bio}
              onChange={handleInputChange}
              placeholder="Tell us briefly about yourself..."
            />
            {errors.bio && <div className="invalid-feedback">{errors.bio}</div>}
          </div>

          
          <div className="mb-3">
            <label className="form-label fw-semibold">
              Resume (PDF/DOC, max 2MB)
            </label>
            <input
              type="file"
              name="resume"
              className={`form-control ${errors.resume ? "is-invalid" : ""}`}
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
            />
            {errors.resume && (
              <div className="invalid-feedback">{errors.resume}</div>
            )}
            {formData.resume && (
              <div className="text-success small mt-1">
                Uploaded: {formData.resume.name}
              </div>
            )}
          </div>

          
          <div className="alert alert-info">
            <strong>Application Fee:</strong> ₹50 <br />
            You will be redirected to Razorpay after form submission.
          </div>

          
          <button
            type="submit"
            className="btn btn-primary w-100 py-2 fw-semibold"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Processing..." : "Submit & Pay ₹50"}
          </button>
        </form>
      </div>
    </div>
  );
}
