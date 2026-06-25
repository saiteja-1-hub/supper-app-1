import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";
import "./RegistrationForm.css";

const RegistrationForm = () => {
  const setUser = useStore((state) => state.setUser);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    mobile: "",
    agreed: false,
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const tempErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^\d{10}$/;

    if (!formData.name.trim()) tempErrors.name = "Field is required";
    if (!formData.username.trim()) tempErrors.username = "Field is required";
    if (!emailPattern.test(formData.email)) tempErrors.email = "Field is required";
    if (!phonePattern.test(formData.mobile)) tempErrors.mobile = "Field is required";
    if (!formData.agreed) tempErrors.agreed = "Check this box if you want to proceed";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleFormSubmission = (event) => {
    event.preventDefault();
    if (validateForm()) {
      setUser(formData);
      navigate("/categories");
    }
  };

  return (
    <form onSubmit={handleFormSubmission} className="form-container">
      <div className="form-content">
        <div className="img-container">
          <h1 className="form-heading">Discover new things on Superapp</h1>
        </div>

        <div className="form-fields">
          <h1 className="form-super-heading">Super app</h1>
          <p className="form-para">Create your new account</p>

          <div className="form-inputs">
            <div className="input-group">
              <input
                placeholder="Name"
                className="input"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
              {errors.name && <span className="error-text">{errors.name}</span>}
            </div>

            <div className="input-group">
              <input
                placeholder="UserName"
                className="input"
                type="text"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              />
              {errors.username && <span className="error-text">{errors.username}</span>}
            </div>

            <div className="input-group">
              <input
                placeholder="Email"
                className="input"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="input-group">
              <input
                placeholder="Mobile"
                className="input"
                type="text"
                value={formData.mobile}
                onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
              />
              {errors.mobile && <span className="error-text">{errors.mobile}</span>}
            </div>
          </div>

          <div className="checkbox-container">
            <div className="checkbox-row">
              <div className="checkbox-line">
                <input
                  className="input-checkbox"
                  type="checkbox"
                  checked={formData.agreed}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      agreed: e.target.checked,
                    })
                  }
                />
                <label className="label-checkbox">
                  Share my registration data with Superapp
                </label>
              </div>
              {errors.agreed && <span className="error-text">{errors.agreed}</span>}
            </div>
          </div>

          <div className="flex-align-container">
            <button className="submit-button" type="submit">
              <span className="submit-text">Submit Registration Details</span>
            </button>
          </div>

          <div className="bottom-text">
            <p className="form-second-bottom-most-para">
              By clicking on Sign up, you agree to Superapp
              <span className="form-second-bottom-span"> Terms and Conditions of Use </span>
            </p>
            <p className="form-bottom-most-para">
              To learn more about how Superapp collects, uses, shares and protects your personal data
              please head Superapp
              <span className="form-bottom-span"> Privacy Policy </span>
            </p>
          </div>
        </div>
      </div>
    </form>
  );
};

export default RegistrationForm;