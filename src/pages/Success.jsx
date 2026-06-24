import React from 'react';
import { useNavigate } from 'react-router-dom';

function Success() {
  const navigate = useNavigate();
  const [registration, setRegistration] = React.useState(null);

  React.useEffect(() => {
    const stored = localStorage.getItem('lastRegistration');
    if (stored) setRegistration(JSON.parse(stored));
  }, []);

  const goHome = () => navigate('/');
  const registerAgain = () => navigate('/register');

  // If no data (e.g., direct URL entry), show fallback
  if (!registration) {
    return (
      <section className="success-page">
        <div className="fallback">
          <h2>No recent registration found.</h2>
          <button onClick={registerAgain}>Register Now</button>
        </div>
        <style>{`
          .success-page {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            background: linear-gradient(135deg, #3b2d6c, #1e3c72);
          }
          .fallback {
            text-align: center;
            background: rgba(255,255,255,0.1);
            padding: 2rem;
            border-radius: 12px;
            backdrop-filter: blur(12px);
          }
          button {
            margin-top: 1rem;
            padding: 0.75rem 1.5rem;
            border: none;
            border-radius: 8px;
            background: linear-gradient(45deg, #a87de0, #3b2d6c);
            color: #fff;
            font-size: 1rem;
            cursor: pointer;
            transition: transform 0.2s;
          }
          button:hover { transform: translateY(-2px); }
        `}</style>
      </section>
    );
  }

  return (
    <section className="success-page">
      <div className="card">
        <div className="checkmark">
          <svg viewBox="0 0 52 52">
            <circle className="checkmark-circle" cx="26" cy="26" r="25" fill="none" />
            <path className="checkmark-check" fill="none" d="M14 27l7 7 16-16" />
          </svg>
        </div>
        <h2>Registration Successful!</h2>
        <p className="thank-you">Thank you for registering, {registration.fullName}.</p>

        <div className="details">
          <h3>Your Details:</h3>
          <ul>
            <li><strong>Email:</strong> {registration.email}</li>
            <li><strong>Phone:</strong> {registration.phone}</li>
            <li><strong>College:</strong> {registration.college}</li>
            <li><strong>Department:</strong> {registration.department}</li>
            <li><strong>Year:</strong> {registration.year}</li>
            <li><strong>Category:</strong> {registration.workshopCategory}</li>
            <li><strong>Experience:</strong> {registration.experienceLevel}</li>
          </ul>
        </div>

        <div className="actions">
          <button onClick={goHome}>Go Home</button>
          <button onClick={registerAgain}>Register Another</button>
        </div>
      </div>

      {/* Scoped CSS */}
      <style>{`
        .success-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #3b2d6c, #1e3c72);
          padding: 2rem;
        }
        .card {
          background: rgba(255,255,255,0.12);
          backdrop-filter: blur(12px);
          border-radius: 18px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.4);
          max-width: 500px;
          width: 100%;
          padding: 2.5rem;
          text-align: center;
          color: #fff;
        }
        .checkmark {
          width: 80px; height: 80px; margin: 0 auto 1rem;
        }
        .checkmark svg {
          width: 100%; height: 100%;
          stroke: #3be168;
          stroke-width: 5;
          stroke-miterlimit: 10;
          animation: scaleIn 0.4s ease-in-out forwards;
        }
        .checkmark-circle {
          stroke-dasharray: 166;
          stroke-dashoffset: 166;
          animation: drawCircle 0.6s ease-out forwards;
        }
        .checkmark-check {
          stroke-dasharray: 48;
          stroke-dashoffset: 48;
          animation: drawCheck 0.3s 0.6s ease-out forwards;
        }
        @keyframes drawCircle { to { stroke-dashoffset: 0; } }
        @keyframes drawCheck { to { stroke-dashoffset: 0; } }
        @keyframes scaleIn { 0% { transform: scale(0); } 100% { transform: scale(1); } }

        h2 {
          font-size: 2rem;
          margin-bottom: 0.5rem;
          background: linear-gradient(90deg, #a87de0, #3b2d6c);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .thank-you { margin-bottom: 1.5rem; }

        .details h3 {
          margin-bottom: 0.5rem;
          font-size: 1.2rem;
          color: #a87de0;
        }
        .details ul {
          list-style: none;
          text-align: left;
          padding: 0;
          margin: 0;
        }
        .details li {
          margin-bottom: 0.35rem;
        }
        .details strong { color: #fff; }

        .actions {
          margin-top: 2rem;
          display: flex;
          gap: 1rem;
          justify-content: center;
        }
        .actions button {
          padding: 0.75rem 1.5rem;
          border: none;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.3s, transform 0.2s;
        }
        .actions button:first-child {
          background: #3b2d6c;
          color: #fff;
        }
        .actions button:last-child {
          background: linear-gradient(45deg, #a87de0, #3b2d6c);
          color: #fff;
        }
        .actions button:hover { transform: translateY(-2px); }

        @media (max-width: 480px) {
          .card { padding: 1.5rem; }
          .actions { flex-direction: column; }
          .actions button { width: 100%; }
        }
      `}</style>
    </section>
  );
}

export default Success;
