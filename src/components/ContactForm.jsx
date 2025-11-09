import React, { useState } from 'react';
import './ContactForm.css'; 

const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// --- ContactForm Component ---

const ContactForm = () => {
  // 1. State for form fields
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  // 2. State for validation errors
  const [errors, setErrors] = useState({});

  // 3. State for API submission feedback
  const [submitStatus, setSubmitStatus] = useState({
    message: '', 
    isError: false,
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({ ...prevData, [name]: value }));
    setErrors(prevErrors => ({ ...prevErrors, [name]: '' }));
    setSubmitStatus({ message: '', isError: false });
  };

  // Client-side Validation Logic
  const validateForm = () => {
    let newErrors = {};
    let formIsValid = true;

    // a. Empty Form Submission Check 
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required.';
      formIsValid = false;
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.';
      formIsValid = false;
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required.';
      formIsValid = false;
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required.';
      formIsValid = false;
    }

    // b. Email Validation Check
    if (formData.email.trim() && !isValidEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
      formIsValid = false;
    }

    setErrors(newErrors);
    return formIsValid;
  };

  // API Submission Handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus({ message: '', isError: false }); 

    if (!validateForm()) {
      return;
    }

    const API_URL = 'https://vernanbackend.ezlab.in/api/contact-us/';

    // Prepare payload 
    const payload = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      message: formData.message,
    };
    

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setSubmitStatus({ 
          message: 'Form Submitted Successfully!', 
          isError: false 
        });
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        const errorData = await response.json();
        const errorMessage = errorData.detail || `API Error: ${response.status} ${response.statusText}`;
        setSubmitStatus({ 
          message: `Submission failed: ${errorMessage}`, 
          isError: true 
        });
      }
    } catch (error) {
      console.error("API Submission Error:", error);
      setSubmitStatus({ 
        message: 'A network error occurred. Please try again.', 
        isError: true 
      });
    }
  };

  return (
    <div className="contact-us-container">
      <div className="contact-form-card">
        <h2>👋 Contact Us</h2>
        
        <form onSubmit={handleSubmit} className="contact-form">
          {/* Form Status Message */}
          {submitStatus.message && (
            <div className={`status-message ${submitStatus.isError ? 'error' : 'success'}`}>
              {submitStatus.message}
            </div>
          )}

          {/* Name Field */}
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className={errors.name ? 'input-error' : ''}
            />
            {errors.name && <p className="error-text">{errors.name}</p>}
          </div>

          {/* Email Field */}
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email" 
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className={errors.email ? 'input-error' : ''}
            />
            {errors.email && <p className="error-text">{errors.email}</p>}
          </div>

          {/* Phone Field */}
          <div className="form-group">
            <label htmlFor="phone">Phone</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
              className={errors.phone ? 'input-error' : ''}
            />
            {errors.phone && <p className="error-text">{errors.phone}</p>}
          </div>

          {/* Message Field */}
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us how we can help"
              className={errors.message ? 'input-error' : ''}
            ></textarea>
            {errors.message && <p className="error-text">{errors.message}</p>}
          </div>

          {/* Submit Button */}
          <button type="submit" className="submit-button">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;