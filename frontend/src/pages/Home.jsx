import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="noir-wrapper" style={{
      minHeight: '100vh',
      backgroundColor: 'var(--noir-bg)',
      position: 'relative',
      overflow: 'hidden',
      backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.1) 60%, rgba(0,0,0,0.95) 100%), url(/netfrix_background_wall.png)`,
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    }}>
      <div className="noise-overlay"></div>
      <div className="mesh-gradient" style={{ opacity: 0.35 }}></div>
      <div className="vignette" style={{ background: 'radial-gradient(circle at 50% 50%, rgba(0,0,0,0) 0%, rgba(0,0,0,0.9) 100%)' }}></div>

      {/* Dynamic Background Glows */}
      <div className="red-glow-ambient" style={{ top: '-10%', right: '-10%', opacity: 0.4 }}></div>
      <div className="red-glow-ambient" style={{ bottom: '-10%', left: '-10%', opacity: 0.2 }}></div>

      {/* Premium Navbar */}
      <nav style={{
        padding: '30px 6%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'absolute',
        width: '100%',
        top: 0,
        zIndex: 100,
        backdropFilter: 'blur(10px)'
      }}>
        <motion.div
          className="netfrix-logo"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          Netfrix
        </motion.div>
        <motion.button
          className="btn-noir"
          onClick={() => navigate('/login')}
          style={{ padding: '10px 24px', fontSize: '0.9rem', borderRadius: '30px' }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Sign In
        </motion.button>
      </nav>

      <div className="container-noir" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          style={{ maxWidth: '900px', position: 'relative', zIndex: 1 }}
        >
          <span style={{ color: 'var(--noir-red)', textTransform: 'uppercase', letterSpacing: '4px', fontSize: '0.9rem', fontWeight: 700, marginBottom: '20px', display: 'block' }}>
            A New Era of Cinematic Excellence
          </span>
          <h1 className="hero-title" style={{ marginBottom: '1.5rem' }}>
            Beyond Streaming. <br />
            <span style={{ color: 'rgba(255,255,255,0.7)' }}>Pure Emotion.</span>
          </h1>
          <p style={{ fontSize: '1.3rem', color: 'rgba(255,255,255,0.6)', maxWidth: '600px', marginBottom: '3rem', fontWeight: 300 }}>
            Enter a digital sanctuary where exclusive stories meet unparalleled visual depth. Curated for the few who seek more.
          </p>

          <div style={{ display: 'flex', gap: '15px' }}>
            <motion.button
              className="btn-noir"
              onClick={() => navigate('/register')}
              style={{ fontSize: '1.1rem', padding: '18px 48px', borderRadius: '4px' }}
              whileHover={{ x: 5 }}
            >
              Start Your Journey
            </motion.button>
            <button className="btn-noir btn-glass" style={{ padding: '18px 32px', borderRadius: '4px' }}>
              Learn More
            </button>
          </div>
        </motion.div>
      </div>

      {/* High-quality background image with vignette */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'url(https://images.unsplash.com/photo-1485846234645-a62644f84728?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        opacity: 0.2,
        zIndex: 0
      }}></div>
    </div>
  );
};

export default Home;
