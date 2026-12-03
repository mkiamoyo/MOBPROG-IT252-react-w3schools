import React, { useState, useRef, forwardRef } from 'react';

// Custom Input Component using React forwardRef
// forwardRef allows the parent component to access the input element
const CustomInput = forwardRef((props, ref) => (
  <input
    ref={ref}
    {...props}
    style={{
      width: '100%',
      padding: '12px',
      marginBottom: '12px',
      border: '1px solid #b8ded3',
      borderRadius: '10px',
      boxSizing: 'border-box'
    }}
  />
));

// Contact Form Component
const ContactForm = () => {

  // useState manages multiple form input values
  const [formData, setFormData] = useState({
    name: '',
    inquiryType: 'Internship',
    message: '',
    subscribe: false,
    contactMethod: 'Email'
  });

  // useRef creates a reference to the name input
  const nameInputRef = useRef(null);

  // Handles changes in all form inputs
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    // Spread Operator preserves the other form values
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Handles form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    alert(
      `Salamat, ${formData.name}! Your ${formData.inquiryType} message was received.`
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        margin: '2rem auto',
        maxWidth: '550px',
        padding: '2rem',
        background: 'linear-gradient(135deg, #f0fcf6, #ffffff, #f1edfc)',
        border: '1px solid #d9eee7',
        borderRadius: '20px',
        boxShadow: '0 8px 25px rgba(83,145,128,0.12)'
      }}
    >

      {/* Portfolio contact heading */}
      <h2 style={{ color: '#003366' }}>
        Let's Connect ✦
      </h2>

      <p style={{ color: '#54766d', marginBottom: '20px' }}>
        Mari Krisha Iana C. Amoyo
      </p>

      {/* Button demonstrates useRef by focusing the name input */}
      <button
        type="button"
        onClick={() => nameInputRef.current.focus()}
        style={{
          marginBottom: '12px',
          padding: '9px 15px',
          border: 'none',
          borderRadius: '20px',
          backgroundColor: '#d9f2e8',
          color: '#315e58',
          cursor: 'pointer'
        }}
      >
        Focus Name Input
      </button>

      {/* Text Input using forwardRef */}
      <CustomInput
        ref={nameInputRef}
        type="text"
        name="name"
        placeholder="Recruiter / Classmate Name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      {/* Select Dropdown */}
      <label style={{ color: '#315e58' }}>
        Purpose:
      </label>

      <select
        name="inquiryType"
        value={formData.inquiryType}
        onChange={handleChange}
        style={{
          width: '100%',
          padding: '12px',
          margin: '10px 0',
          border: '1px solid #b8ded3',
          borderRadius: '10px'
        }}
      >
        <option value="Internship">
          OJT / Internship Opportunity
        </option>
        <option value="Collab">
          APC Hackathon / Org Collaboration
        </option>
        <option value="Freelance">
          Freelance Web Project
        </option>
      </select>

      {/* Radio Buttons */}
      <div style={{ margin: '15px 0', color: '#315e58' }}>
        <p>Preferred Reply:</p>

        <label>
          <input
            type="radio"
            name="contactMethod"
            value="Email"
            checked={formData.contactMethod === 'Email'}
            onChange={handleChange}
          />
          {' '}Email
        </label>

        <label style={{ marginLeft: '20px' }}>
          <input
            type="radio"
            name="contactMethod"
            value="LinkedIn"
            checked={formData.contactMethod === 'LinkedIn'}
            onChange={handleChange}
          />
          {' '}LinkedIn
        </label>
      </div>

      {/* Textarea for messages */}
      <textarea
        name="message"
        rows="4"
        placeholder="Write your message here..."
        value={formData.message}
        onChange={handleChange}
        style={{
          width: '100%',
          padding: '12px',
          marginTop: '10px',
          border: '1px solid #b8ded3',
          borderRadius: '10px',
          boxSizing: 'border-box'
        }}
      />

      {/* Checkbox for resume request */}
      <div style={{ margin: '15px 0', color: '#315e58' }}>
        <label>
          <input
            type="checkbox"
            name="subscribe"
            checked={formData.subscribe}
            onChange={handleChange}
          />
          {' '}Send me a copy of your APC Resume (PDF)
        </label>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        style={{
          width: '100%',
          padding: '12px',
          border: 'none',
          borderRadius: '30px',
          background: 'linear-gradient(135deg, #70c9b0, #8bd3e6)',
          color: '#ffffff',
          fontWeight: 'bold',
          cursor: 'pointer'
        }}
      >
        Send Message ✦
      </button>

    </form>
  );
};

// Export ContactForm for use in App.jsx
export default ContactForm;