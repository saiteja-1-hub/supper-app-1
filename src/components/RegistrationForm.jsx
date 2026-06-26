import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";
import "./RegistrationForm.css";

const RegistrationForm = () => {
  const navigate = useNavigate();
  const setUser = useStore((state) => state.setUser);

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    mobile: "",
    agreed: false,
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[0-9]{10}$/;

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.username.trim()) {
      newErrors.username = "Username is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailPattern.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!formData.mobile.trim()) {
      newErrors.mobile = "Mobile number is required";
    } else if (!phonePattern.test(formData.mobile)) {
      newErrors.mobile = "Enter a valid 10-digit mobile number";
    }

    if (!formData.agreed) {
      newErrors.agreed = "Please accept the terms";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleFormSubmission = (e) => {
    e.preventDefault();

    if (validateForm()) {
      setUser(formData);
      navigate("/categories");
    }
  };

  return (
    <form className="form-container" onSubmit={handleFormSubmission}>
      <div className="form-content">
        {/* Left Section */}
        <div className="img-container">
          <h1 className="form-heading">
            Discover new things on Superapp
          </h1>
        </div>

        {/* Right Section */}
        <div className="form-fields">
          <h1 className="form-super-heading">Super app</h1>

          <p className="form-para">Create your new account</p>

          <div className="form-inputs">
            <div className="input-group">
              <input
                id="name"
                name="name"
                 className="input-sp"
                
                type="text"
                placeholder="Name"
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
              />
              {errors.name && (
                <span className="error-text">{errors.name}</span>
              )}
            </div>

            <div className="input-group">
              <div>  
              <input 
                id="username"
                name="username"
                className="input-sp"
                type="text"
                placeholder="Username"
                autoComplete="username"
                value={formData.username}
                onChange={handleChange}
              />
              </div>
              {errors.username && (
                <span className="error-text">{errors.username}</span>
              )}
            </div>

            <div className="input-group">
              <input
                id="email"
                name="email"
                className="input-sp"
                type="email"
                placeholder="Email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && (
                <span className="error-text">{errors.email}</span>
              )}
            </div>

            <div className="input-group">
              <input
                id="mobile"
                name="mobile"
                className="input-sp"
                type="tel"
                placeholder="Mobile"
                autoComplete="tel"
                value={formData.mobile}
                onChange={handleChange}
              />
              {errors.mobile && (
                <span className="error-text">{errors.mobile}</span>
              )}
            </div>
          </div>

          <div className="checkbox-container">
            <div className="checkbox-line">
              <input
                id="agreed"
                name="agreed"
                className="input-checkbox"
                type="checkbox"
                checked={formData.agreed}
                onChange={handleChange}
              />

              <label htmlFor="agreed" className="label-checkbox">
                Share my registration data with Superapp
              </label>
            </div>

            {errors.agreed && (
              <span className="error-text">{errors.agreed}</span>
            )}
          </div>

          <div className="flex-align-container">
            <button type="submit" className="submit-button">
              <span className="submit-text">
                Submit Registration Details
              </span>
            </button>
          </div>

          <div className="bottom-text">
            <p className="form-second-bottom-most-para">
              By clicking on Sign Up, you agree to Superapp's
              <span className="form-second-bottom-span">
                {" "}
                Terms and Conditions of Use
              </span>
            </p>

            <p className="form-bottom-most-para">
              To learn more about how Superapp collects, uses, shares and
              protects your personal data, please read our
              <span className="form-bottom-span">
                {" "}
                Privacy Policy
              </span>
            </p>
          </div>
        </div>
      </div>
    </form>
  );
};

export default RegistrationForm;