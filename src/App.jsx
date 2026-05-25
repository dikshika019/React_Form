import React, { useState } from 'react';


function MyForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName:'',
    age:'',
    companyName:'',
    
   
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Form Data Submitted:", formData);
    alert(`Welcome ${formData.firstName}!`);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  return (
    <div className="form-card">
      <h2 className="form-header">Professional Details</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          
          {/* First Name */}
          <div className="input-group">
            <label className="field-label">First Name</label>
            <input
              type="text"
              name="firstName" // State key se match hota hai
              value={formData.firstName}
              onChange={handleChange}
              className="input-box"
              placeholder="John"
              required
            />
          </div>

          {/* Last Name */}
          <div className="input-group">
            <label className="field-label">Last Name</label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              className="input-box"
              placeholder="Doe"
              required
            />
          </div>

          {/* Age (Full Width) */}
          <div className="input-group full-width">
            <label className="field-label">Age</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              className="input-box"
              placeholder="25"
              min="1"
              max="120"
              required
            />
          </div>

          {/* Company Name (Full Width) */}
          <div className="input-group full-width">
            <label className="field-label">Company Name</label>
            <input
              type="text"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              className="input-box"
              placeholder="Google, Microsoft, etc."
              required
            />
          </div>

        </div>

        <button type="submit" className="submit-btn">
          Submit
        </button>
      </form>
    </div>
  );
}

export default MyForm;