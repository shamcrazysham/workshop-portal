import React, { useState } from 'react';

function Form({ onSubmit }) {
  const initialState = {
    fullName: '',
    email: '',
    phone: '',
    college: '',
    department: '',
    year: '',
    workshopCategory: '',
    experienceLevel: '',
  };

  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const years = ['1st Year', '2nd Year', '3rd Year', '4th Year', 'Other'];
  const categories = [
    'Web Development',
    'Data Science',
    'UI/UX Design',
    'Machine Learning',
    'Cyber Security',
    'Cloud Computing',
    'Mobile Development',
    'Game Development',
  ];
  const experienceLevels = ['Beginner', 'Intermediate', 'Advanced'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required.';
    if (!formData.email.trim()) newErrors.email = 'Email is required.';
    else if (!/^\S+@\S+\.\S+$/.test(formData.email))
      newErrors.email = 'Invalid email format.';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required.';
    else if (!/^\+?[0-9]{10,15}$/.test(formData.phone))
      newErrors.phone = 'Invalid phone number.';
    if (!formData.college.trim()) newErrors.college = 'College name is required.';
    if (!formData.department.trim())
      newErrors.department = 'Department is required.';
    if (!formData.year) newErrors.year = 'Select year of study.';
    if (!formData.workshopCategory)
      newErrors.workshopCategory = 'Select workshop category.';
    if (!formData.experienceLevel)
      newErrors.experienceLevel = 'Select experience level.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const resetForm = () => {
    setFormData(initialState);
    setErrors({});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    // Simulated async request
    setTimeout(() => {
      onSubmit(formData);
      setLoading(false);
      // Optional: resetForm();
    }, 1500);
  };

  return (
    <form className="registration-form" onSubmit={handleSubmit} noValidate>
      <h2>Workshop Registration</h2>

      <div className="form-group">
        <label htmlFor="fullName">Full Name *</label>
        <input
          type="text"
          id="fullName"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          placeholder="John Doe"
        />
        {errors.fullName && <span className="error">{errors.fullName}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="email">Email *</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="john@example.com"
        />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="phone">Phone Number *</label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="+1234567890"
        />
        {errors.phone && <span className="error">{errors.phone}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="college">College Name *</label>
        <input
          type="text"
          id="college"
          name="college"
          value={formData.college}
          onChange={handleChange}
          placeholder="ABC University"
        />
        {errors.college && <span className="error">{errors.college}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="department">Department *</label>
        <input
          type="text"
          id="department"
          name="department"
          value={formData.department}
          onChange={handleChange}
          placeholder="Computer Science"
        />
        {errors.department && <span className="error">{errors.department}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="year">Year of Study *</label>
        <select id="year" name="year" value={formData.year} onChange={handleChange}>
          <option value="">-- Select Year --</option>
          {years.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
        {errors.year && <span className="error">{errors.year}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="workshopCategory">Workshop Category *</label>
        <select
          id="workshopCategory"
          name="workshopCategory"
          value={formData.workshopCategory}
          onChange={handleChange}
        >
          <option value="">-- Select Category --</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        {errors.workshopCategory && (
          <span className="error">{errors.workshopCategory}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="experienceLevel">Experience Level *</label>
        <select
          id="experienceLevel"
          name="experienceLevel"
          value={formData.experienceLevel}
          onChange={handleChange}
        >
          <option value="">-- Select Level --</option>
          {experienceLevels.map((lvl) => (
            <option key={lvl} value={lvl}>
              {lvl}
            </option>
          ))}
        </select>
        {errors.experienceLevel && (
          <span className="error">{errors.experienceLevel}</span>
        )}
      </div>

      <div className="form-actions">
        <button type="reset" className="reset-btn" onClick={resetForm} disabled={loading}>
          Reset
        </button>
        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? <span className="spinner"></span> : 'Submit'}
        </button>
      </div>

      {/* Scoped CSS */}
      <style>{`
        .registration-form {
          max-width: 600px;
          margin: 2rem auto;
          padding: 2rem;
          background: rgba(255, 246, 246, 0.1);
          border-radius: 15px;
          backdrop-filter: blur(15px);
          box-shadow: 0 8px 32px rgba(20, 8, 8, 0.3);
          color: #fff;
        }
        .registration-form h2 {
          text-align: center;
          margin-bottom: 1.5rem;
          font-size: 1.8rem;
          background: linear-gradient(90deg,rgb(132, 78, 204),rgb(97, 73, 184));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .form-group {
          display: flex;
          flex-direction: column;
          margin-bottom: 1rem;
        }
        .form-group label {
          margin-bottom: 0.5rem;
          font-weight: 500;
        }
        .form-group input,
        .form-group select {
          padding: 0.75rem 1rem;
          border: 1px solid rgba(255,255,255,0.3);
          border-radius: 8px;
          background: rgba(255,255,255,0.05);
          color: gray;
          font-size: 1rem;
          outline: none;
          transition: border-color 0.3s, background 0.3s;
        }
        .form-group input:focus,
        .form-group select:focus {
          border-color: #fff;
          background: rgba(255,255,255,0.15);
        }
        .error {
          color: #ff6b6b;
          margin-top: 0.25rem;
          font-size: 0.875rem;
        }
        .form-actions {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 2rem;
        }
        .reset-btn,
        .submit-btn {
          padding: 0.75rem 1.5rem;
          border: none;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          transition: background 0.3s, transform 0.2s;
        }
        .reset-btn {
          background: rgba(255,255,255,0.2);
          color: #fff;
        }
        .reset-btn:hover {
          background: rgba(255,255,255,0.3);
        }
        .submit-btn {
          background: linear-gradient(45deg, #a87de0, #3b2d6c);
          color: #fff;
        }
        .submit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        }
        .reset-btn:disabled,
        .submit-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        .spinner {
          width: 20px;
          height: 20px;
          border: 3px solid rgba(255,255,255,0.3);
          border-top: 3px solid #fff;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
          display: inline-block;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @media (max-width: 576px) {
          .registration-form { padding: 1.5rem; }
          .form-actions { flex-direction: column; gap: 0.75rem; }
          .reset-btn,
          .submit-btn { width: 100%; }
        }
      `}</style>
    </form>
  );
}

export default Form;
