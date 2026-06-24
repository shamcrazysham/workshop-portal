import React from 'react';
import Form from '../components/Form';
import { useNavigate } from 'react-router-dom';

function Register() {
  const navigate = useNavigate();

  const handleFormSubmit = (data) => {
    // Save to localStorage
    const stored = JSON.parse(localStorage.getItem('registrations') || '[]');
    const newEntry = { ...data, timestamp: new Date().toISOString() };
    stored.push(newEntry);
    localStorage.setItem('registrations', JSON.stringify(stored));
    localStorage.setItem('lastRegistration', JSON.stringify(newEntry));

    // Go to success page
    navigate('/success');
  };

  return (
    <section className="register-page">
      <Form onSubmit={handleFormSubmit} />
      <style>{`
        .register-page {
          padding-top: 80px; /* offset for sticky navbar */
          min-height: calc(100vh - 80px);
          display: flex;
          flex-direction: column;
          align-items: center;
        }
      `}</style>
    </section>
  );
}

export default Register;
