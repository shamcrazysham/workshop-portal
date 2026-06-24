import React from 'react';
import { Link } from 'react-router-dom';
import nandhaImg   from "../assets/nandhaImg.jpg";
import dineshImg   from "../assets/dineshImg.jpg";
import keithImg    from "../assets/KeithImg.jpg";

function Home() {
  // Sample speakers
  const speakers = [
    {
      name: 'Nandhakumar',
      title: 'Digital techinical content creator',
      img: nandhaImg,
    },
    {
      name: 'Dinesh Manoharan',
      title: 'Cyber-security Professional',
      img: dineshImg,
    },
    {
      name: 'Chunk_keith',
      title: 'Cyber-security content creator',
      img: keithImg,
    },

  ];

  // Sample statistics
  const stats = [
    { label: 'Participants', value: '450+' },
    { label: 'Workshops', value: '22' },
    { label: 'Speakers', value: '8' },
    { label: 'Countries', value: '3' },
  ];

  return (
    <main className="home">
      {/* HERO */}
      <section id="hero" className="hero">
        <div className="hero-content">
          <h1>Ultimate Tech Workshop 2026</h1>
          <p>
            Explore the latest trends, hands‑on labs, and network with industry leaders.
          </p>
          <Link to="/register" className="cta-btn">
            Register Now
          </Link>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section id="highlights" className="highlights">
        <h2>Workshop Highlights</h2>
        <div className="highlight-grid">
          <div className="highlight-item">
            <div className="icon">💡</div>
            <h3>Hands‑On Labs</h3>
            <p>Interactive sessions with real‑world projects.</p>
          </div>
          <div className="highlight-item">
            <div className="icon">🧑‍🏫</div>
            <h3>Expert Speakers</h3>
            <p>Learn from leading professionals.</p>
          </div>
          <div className="highlight-item">
            <div className="icon">🤝</div>
            <h3>Networking</h3>
            <p>Connect with peers and mentors.</p>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section id="benefits" className="benefits">
        <h2>Why Attend?</h2>
        <ul className="benefit-list">
          <li>Gain practical experience with cutting‑edge tech.</li>
          <li>Earn certificates and badges for your portfolio.</li>
          <li>Access exclusive resources and post‑event recordings.</li>
          <li>Opportunity to win exciting giveaways.</li>
        </ul>
      </section>

      {/* SPEAKERS */}
      <section id="speakers" className="speakers">
        <h2>Featured Speakers</h2>
        <div className="speakers-grid">
          {speakers.map((sp, idx) => (
            <div key={idx} className="speaker-card">
              <img src={sp.img} alt={sp.name} />
              <h3>{sp.name}</h3>
              <p>{sp.title}</p>
            </div>
          ))}
        </div>
      </section>

      {/* STATISTICS */}
      <section id="stats" className="stats">
        <h2>Our Impact</h2>
        <div className="stats-grid">
          {stats.map((stat, idx) => (
            <div key={idx} className="stat-item">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-content">
          <h3>WorkshopX 2026</h3>
          <p>
            Contact us: <a href="mailto:info@workshopx.com">info@workshopx.com</a>
          </p>
          <p>© {new Date().getFullYear()} WorkshopX. All Rights Reserved.</p>
        </div>
      </footer>

      {/* Scoped CSS */}
      <style>{`
        .home { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #fff; }

        /* HERO */
        .hero {
          background: linear-gradient(135deg, #4e2a61, #3b2d6c);
          padding: 6rem 1rem;
          text-align: center;
          position: relative;
          overflow: hidden;
        }
        .hero::before {
          content: "";
          position: absolute;
          inset: 0;
          background: url('https://images.unsplash.com/photo-1521790797524-b359f2e2b949?auto=format&fit=crop&w=1400&q=80')
            center/cover no-repeat;
          opacity: 0.25;
          z-index: 0;
        }
        .hero-content { position: relative; z-index: 1; max-width: 800px; margin: 0 auto; }
        .hero h1 {
          font-size: 3rem;
          margin-bottom: 1rem;
          background: linear-gradient(90deg,rgb(160, 140, 231),rgb(60, 41, 126));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .hero p { font-size: 1.2rem; margin-bottom: 2rem; }
        .cta-btn {
          display: inline-block;
          padding: 0.9rem 2rem;
          background: linear-gradient(45deg, #a87de0, #3b2d6c);
          color: #fff;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .cta-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 16px rgba(0,0,0,0.3);
        }

        /* COMMON SECTION STYLES */
        section { padding: 4rem 1rem; }
        h2 {
          text-align: center;
          font-size: 2rem;
          margin-bottom: 2rem;
          background: linear-gradient(90deg,rgb(159, 127, 201),rgb(128, 109, 194));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        /* HIGHLIGHTS */
        .highlight-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
        }
        .highlight-item {
          background: rgba(255,255,255,0.1);
          padding: 2rem;
          border-radius: 12px;
          backdrop-filter: blur(10px);
          text-align: center;
          transition: transform 0.3s;
        }
        .highlight-item:hover { transform: translateY(-5px); }
        .highlight-item .icon { font-size: 2.5rem; margin-bottom: 1rem; }

        /* BENEFITS */
        .benefit-list {
          max-width: 600px;
          margin: 0 auto;
          list-style: disc;
          padding-left: 1.5rem;
          font-size: 1.1rem;
          line-height: 1.6;
        }

        /* SPEAKERS */
        .speakers-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 2rem;
          max-width: 1200px;
          margin: 0 auto;
        }
        .speaker-card {
          background: rgba(255,255,255,0.1);
          padding: 1.5rem;
          border-radius: 12px;
          backdrop-filter: blur(10px);
          text-align: center;
          transition: transform 0.3s;
        }
        .speaker-card:hover { transform: translateY(-5px); }
        .speaker-card img {
          width: 100px; height: 100px; border-radius: 50%; object-fit: cover;
          margin-bottom: 1rem;
        }
        .speaker-card h3 { margin-bottom: 0.3rem; font-size: 1.2rem; }
        .speaker-card p { font-size: 0.95rem; opacity: 0.85; }

        /* STATS */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 2rem;
          max-width: 800px;
          margin: 0 auto;
        }
        .stat-item {
          background: rgba(255,255,255,0.1);
          padding: 1.5rem;
          border-radius: 12px;
          backdrop-filter: blur(10px);
          text-align: center;
        }
        .stat-value {
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
          background: linear-gradient(90deg, #a87de0, #3b2d6c);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .stat-label { font-size: 1rem; opacity: 0.8; }

        /* FOOTER */
        .footer {
          background: rgba(0,0,0,0.5);
          padding: 2rem 1rem;
          text-align: center;
        }
        .footer-content h3 { font-size: 1.5rem; margin-bottom: 0.5rem; }
        .footer-content p { margin: 0.3rem 0; font-size: 0.95rem; }
        .footer-content a { color: #a87de0; text-decoration: underline; }

        @media (max-width: 768px) {
          .hero h1 { font-size: 2.5rem; }
          .hero p { font-size: 1rem; }
        }
        @media (max-width: 480px) {
          .hero { padding: 4rem 0.5rem; }
          .cta-btn { padding: 0.75rem 1.5rem; }
        }
      `}</style>
    </main>
  );
}

export default Home;
