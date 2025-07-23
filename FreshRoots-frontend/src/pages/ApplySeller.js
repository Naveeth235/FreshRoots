import React, { useState } from 'react';
import '../styles/ApplySeller.css';

const ApplySeller = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    storeName: '',
    description: '',
    agreeTerms: false,
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  if (!formData.agreeTerms) {
    alert("You must agree to the terms and conditions.");
    return;
  }

  const token = localStorage.getItem("jwtToken"); 

  if (!token) {
    alert("You must be logged in to apply as a seller.");
    return;
  }

  try {
    const response = await fetch('http://localhost:8080/user/apply-seller', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({
        email: formData.email
      })
    });

    if (response.ok) {
      setSubmitted(true);
    } else {
      const errorText = await response.text();
      alert(errorText || 'Application failed');
    }
  } catch (err) {
    console.error('Error submitting application:', err);
    alert('Something went wrong. Please try again.');
  }
};


  if (submitted) {
    return (
      <div className="apply-seller-container">
        <h2>🎉 Application Submitted!</h2>
        <p>
          Thank you for applying to become a seller on FreshRoots. Our admin team will review your request shortly.
        </p>
      </div>
    );
  }

  return (
    <div className="apply-seller-container">
      <h1>Become a Seller on FreshRoots</h1>

      <section className="info-section">
        <p>
          FreshRoots is Sri Lanka’s growing online marketplace for <strong>organic farmers</strong>, <strong>home bakers</strong>,
          <strong>gardeners</strong>, and <strong>local producers</strong>.
        </p>

        <h3>🌱 Why Sell on FreshRoots?</h3>
        <ul>
          <li>No listing fees – start for free</li>
          <li>Dedicated seller dashboard</li>
          <li>Built-in order and delivery management</li>
          <li>Flexible payout options</li>
          <li>We promote your products for you</li>
        </ul>
      </section>

      <form className="seller-form" onSubmit={handleSubmit}>
        <h2>👩‍🌾 Seller Application Form</h2>

        <input
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <input
          name="storeName"
          placeholder="Your Store Name"
          value={formData.storeName}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Tell us about what you sell, your process, or what makes you unique..."
          value={formData.description}
          onChange={handleChange}
          rows="4"
          required
        />

        <label className="terms-checkbox">
          <input
            type="checkbox"
            name="agreeTerms"
            checked={formData.agreeTerms}
            onChange={handleChange}
          />
          I agree to the <a href="/terms" target="_blank" rel="noopener noreferrer">Terms & Conditions</a>
        </label>

        <button type="submit">Submit Application</button>
      </form>
    </div>
  );
};

export default ApplySeller;
