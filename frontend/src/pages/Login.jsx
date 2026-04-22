import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const API_BASE = 'http://localhost:8000';

const Login = ({ isRegisterDefault = false }) => {
  const [isRegister, setIsRegister] = useState(isRegisterDefault);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    setIsRegister(isRegisterDefault);
    setError('');
  }, [isRegisterDefault]);

  const toggleAuthMode = () => {
    const newMode = !isRegister;
    setIsRegister(newMode);
    navigate(newMode ? '/register' : '/login');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      if (isRegister) {
        const res = await fetch(`${API_BASE}/api/auth/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password, full_name: fullName, username })
        });
        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.detail || 'Registration failed');
        }
        await loginUser();
      } else {
        await loginUser();
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const loginUser = async () => {
    const res = await fetch(`${API_BASE}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    if (!res.ok) throw new Error('Incorrect credentials. Please try again.');
    const data = await res.json();
    localStorage.setItem('token', data.access_token);
    navigate('/dashboard');
  };

  // Framer Motion Variants
  const containerVariants = {
    hidden: { opacity: 0, scale: 0.98 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        duration: 0.8, 
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <div className="prism-wrapper" style={{ 
      minHeight: '100vh', 
      backgroundColor: 'var(--prism-bg)', 
      position: 'relative', 
      overflow: 'hidden', 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <div className="noise-overlay"></div>
      <div className="mesh-gradient" style={{ opacity: 0.7 }}></div>
      <div className="vignette" style={{ background: 'radial-gradient(circle at 50% 50%, transparent 0%, rgba(11, 1, 29, 0.4) 100%)' }}></div>
      
      {/* Prism Accent Glows */}
      <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: '500px', height: '500px', background: 'var(--prism-pink)', filter: 'blur(180px)', opacity: 0.3 }}></div>
      <div style={{ position: 'absolute', bottom: '-10%', right: '-10%', width: '500px', height: '500px', background: 'var(--prism-blue)', filter: 'blur(180px)', opacity: 0.3 }}></div>
      
      <nav style={{ padding: '40px 6%', position: 'relative', zIndex: 100 }}>
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="netfrix-logo" 
          onClick={() => navigate('/')}
        >
          Netfrix
        </motion.div>
      </nav>

      <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px', position: 'relative', zIndex: 10 }}>
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="glass-pane premium-card shimmer-trigger"
          style={{ 
            padding: '60px', 
            width: '100%', 
            maxWidth: '520px', 
            borderRadius: '24px',
            position: 'relative'
          }}
        >
          <motion.h1 variants={itemVariants} style={{ fontSize: '3rem', fontWeight: 300, fontFamily: 'var(--font-display)', marginBottom: '32px', textAlign: 'center', color: 'white' }}>
            {isRegister ? 'Join the Elite' : 'Welcome Back'}
          </motion.h1>
          
          {error && <motion.p variants={itemVariants} style={{ background: 'rgba(229, 9, 20, 0.1)', color: 'var(--noir-red)', border: '1px solid rgba(229, 9, 20, 0.2)', padding: '15px', borderRadius: '12px', marginBottom: '24px', fontSize: '0.85rem', textAlign: 'center' }}>{error}</motion.p>}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {isRegister && (
              <>
                <motion.div variants={itemVariants}>
                  <input 
                    type="text" 
                    placeholder="Full Name"
                    className="noir-input"
                    style={{ width: '100%' }}
                    required
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                  />
                </motion.div>
                <motion.div variants={itemVariants}>
                  <input 
                    type="text" 
                    placeholder="Grand Username"
                    className="noir-input"
                    style={{ width: '100%' }}
                    required
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                  />
                </motion.div>
              </>
            )}
            <motion.div variants={itemVariants}>
              <input 
                type="email" 
                placeholder="Email Address"
                className="noir-input"
                style={{ width: '100%' }}
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </motion.div>
            <motion.div variants={itemVariants}>
              <input 
                type="password" 
                placeholder="Password"
                className="noir-input"
                style={{ width: '100%' }}
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </motion.div>
            
            <motion.button 
              variants={itemVariants}
              type="submit" 
              className="btn-noir" 
              style={{ marginTop: '20px', padding: '20px', fontSize: '1rem' }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {isRegister ? 'Begin Your Story' : 'Enter Sanctuary'}
            </motion.button>
          </form>

          <motion.div variants={itemVariants} style={{ marginTop: '40px', color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem', textAlign: 'center' }}>
            {isRegister ? 'Already an initiate? ' : 'New seeker? '}
            <span 
              onClick={toggleAuthMode} 
              style={{ color: 'white', cursor: 'pointer', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: '6px' }}
            >
              {isRegister ? 'Sign in' : 'Start here'}
            </span>
          </motion.div>
        </motion.div>
      </div>

      <footer style={{ padding: '40px 6%', color: 'rgba(255,255,255,0.2)', fontSize: '0.75rem', textAlign: 'center', position: 'relative', zIndex: 10 }}>
        <p>© 2026 Netfrix Noir. The ultimate pinnacle of content delivery.</p>
      </footer>
    </div>
  );
};

export default Login;
