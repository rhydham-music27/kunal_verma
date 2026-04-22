import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const API_BASE = 'http://localhost:8000';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [contents, setContents] = useState([]);
  const [premiumContent, setPremiumContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProfile();
    fetchContents();
  }, []);

  const fetchContents = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/content`);
      if (res.ok) {
        const data = await res.json();
        setContents(data);
      }
    } catch (error) {
      console.error("Error fetching content:", error);
    }
  };

  const fetchProfile = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/api/users/me`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) throw new Error('Failed to fetch profile');
      const data = await res.json();
      setUser(data);
      if (data.is_premium) {
        fetchPremiumContent(token);
      }
    } catch (error) {
      console.error(error);
      navigate('/login');
    } finally {
      setLoading(false);
    }
  };

  const fetchPremiumContent = async (token) => {
    try {
      const res = await fetch(`${API_BASE}/api/content/premium`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setPremiumContent(data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleSubscribe = async () => {
    const token = localStorage.getItem('token');
    try {
      // Create session
      const createRes = await fetch(`${API_BASE}/api/payments/create-checkout-session`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` }
      });
      const createData = await createRes.json();
      console.log('Redirecting to dummy checkout', createData.url);
      
      // Simulate successful checkout completion using our dummy webhook/success endpoint
      const successRes = await fetch(`${API_BASE}/api/payments/dummy-success`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (successRes.ok) {
        alert("Subscription Successful! Enjoy Premium content.");
        fetchProfile(); // reload profile to see premium content
      }
    } catch (e) {
      console.error('Subscription error', e);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  if (loading) return <div style={{ color: 'white', display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontSize: '2rem' }}>Loading Sanctuary...</div>;

  return (
    <div style={{ backgroundColor: 'var(--noir-bg)', minHeight: '100vh', position: 'relative' }}>
      <div className="noise-overlay"></div>
      <div className="mesh-gradient"></div>
      <div className="vignette"></div>
      
      {/* Dashboard Nav */}
      <nav style={{ 
        padding: '24px 6%', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        background: 'rgba(5, 5, 5, 0.4)',
        backdropFilter: 'blur(30px) saturate(180%)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        borderBottom: '1px solid var(--glass-border)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '60px' }}>
          <div className="netfrix-logo" onClick={() => navigate('/')} style={{ cursor: 'pointer', fontSize: '2.4rem' }}>Netfrix</div>
          <div style={{ display: 'flex', gap: '30px', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '3px', fontWeight: 600, color: 'rgba(255,255,255,0.4)' }}>
            <span style={{ color: 'white' }}>Overview</span>
            <span className="shimmer-trigger" style={{ cursor: 'pointer' }}><span className="shimmer-text">Originals</span></span>
            <span className="shimmer-trigger" style={{ cursor: 'pointer' }}><span className="shimmer-text">Masterclasses</span></span>
            <span className="shimmer-trigger" style={{ cursor: 'pointer' }}><span className="shimmer-text">The Vault</span></span>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '2px' }}>Welcome, {user.username || 'Elite'}</div>
            <div style={{ fontSize: '1rem', fontWeight: 300, fontFamily: 'var(--font-display)', color: 'white' }}>{user.full_name || user.email}</div>
          </div>
          <button className="btn-noir" onClick={handleLogout} style={{ padding: '10px 24px', fontSize: '0.75rem', borderRadius: '4px', textTransform: 'uppercase', letterSpacing: '1px', background: 'transparent', border: '1px solid var(--glass-border)', boxShadow: 'none' }}>Sign Out</button>
        </div>
      </nav>

      <div className="container-noir" style={{ marginTop: '80px', position: 'relative', zIndex: 10 }}>
        {/* Banner for Free Users */}
        {!user.is_premium && (
          <motion.div 
            className="glass-pane premium-card shimmer-trigger"
            style={{ 
              padding: '100px 80px', 
              borderRadius: '32px',
              marginBottom: '100px',
              borderLeft: '4px solid var(--prism-pink)',
              position: 'relative',
              overflow: 'hidden',
              background: 'rgba(0,0,0,0.8)'
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Background Image Layer */}
            <div style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: 'url(/prism_vault_banner.png)',
              backgroundSize: 'cover',
              backgroundPosition: 'right',
              opacity: 0.4,
              zIndex: 0
            }}></div>

            <div style={{ position: 'relative', zIndex: 1 }}>
              <span style={{ color: 'var(--prism-pink)', textTransform: 'uppercase', letterSpacing: '5px', fontSize: '0.8rem', fontWeight: 700 }}>Privileged Access</span>
              <h2 className="shimmer-text" style={{ fontSize: '4.5rem', fontFamily: 'var(--font-display)', fontWeight: 300, marginBottom: '20px', marginTop: '10px' }}>The Treasury Awaits</h2>
              <p style={{ fontSize: '1.4rem', color: 'rgba(255,255,255,0.7)', marginBottom: '50px', maxWidth: '700px', fontWeight: 300, lineHeight: 1.6 }}>Unlock the high-fidelity archives. Experience cinematic excellence curated for the most discerning eyes.</p>
              <motion.button 
                className="btn-noir" 
                onClick={handleSubscribe} 
                style={{ padding: '24px 60px', fontSize: '1.1rem' }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Elevate Status
              </motion.button>
            </div>
          </motion.div>
        )}

        {user.is_premium && premiumContent && (
          <div style={{ marginBottom: '80px' }}>
            <div style={{ marginBottom: '25px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
              <div>
                 <span style={{ color: 'var(--prism-pink)', textTransform: 'uppercase', letterSpacing: '3px', fontSize: '0.75rem', fontWeight: 700 }}>Exclusive Access</span>
                 <h2 style={{ fontSize: '2.8rem', fontFamily: 'var(--font-display)', fontWeight: 300, marginTop: '5px' }}>{premiumContent.title}</h2>
              </div>
            </div>
            
            <div className="glass-pane premium-card" style={{ padding: '0', borderRadius: '24px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
               <div style={{ position: 'relative' }}>
                <video controls style={{ width: '100%', display: 'block', maxHeight: '600px', objectFit: 'cover' }}>
                  <source src={premiumContent.video_url} type="video/mp4" />
                </video>
                <div style={{ padding: '30px', background: 'linear-gradient(to top, var(--noir-bg), transparent)' }}>
                   <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.2rem', fontWeight: 300, maxWidth: '900px', lineHeight: '1.8' }}>
                     {premiumContent.content}
                   </p>
                </div>
               </div>
            </div>
          </div>
        )}

        {/* Cinematic Rows */}
        <div className="content-rail" style={{ marginBottom: '80px' }}>
          <h3 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-display)', fontWeight: 300, marginBottom: '30px', color: '#fff', letterSpacing: '1px' }}>
            Spiderman Series
          </h3>
          <div className="rail-items" style={{ display: 'flex', gap: '24px', overflowX: 'auto', paddingBottom: '20px' }}>
            {contents.filter(c => c.category === 'Spiderman Series').map(item => {
              const isLocked = !user?.is_premium && item.is_premium;
              return (
                <motion.div 
                  key={item.id} 
                  style={{ 
                    minWidth: '320px', 
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                    cursor: 'pointer'
                  }}
                  whileHover={{ y: -5 }}
                  onClick={() => navigate(`/watch/${item.id}`)}
                >
                  <div className="premium-card" style={{ 
                    width: '100%', 
                    height: '180px', 
                    borderRadius: '12px', 
                    overflow: 'hidden', 
                    position: 'relative' 
                  }}>
                    <img 
                      src={item.thumbnail_url} 
                      alt={item.title} 
                      style={{ 
                        width: '100%', 
                        height: '100%', 
                        objectFit: 'cover',
                        filter: isLocked ? 'blur(15px) brightness(0.6)' : 'none',
                        transition: '0.4s'
                      }} 
                    />
                    {isLocked && (
                      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                         <span style={{ color: 'white', background: 'var(--prism-pink)', padding: '6px 15px', borderRadius: '50px', fontSize: '0.7rem', fontWeight: 800, boxShadow: '0 0 20px var(--prism-pink)' }}>PREMIUM</span>
                      </div>
                    )}
                  </div>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <div style={{ minWidth: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(45deg, var(--prism-pink), var(--prism-blue))' }}></div>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#fff', lineHeight: 1.2 }}>{item.title}</div>
                      <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', marginTop: '4px' }}>Netfrix Studios • {item.views} views</div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="content-rail" style={{ marginBottom: '100px' }}>
          <h3 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-display)', fontWeight: 300, marginBottom: '30px', color: '#fff', letterSpacing: '1px' }}>
            Bollywood Archives
          </h3>
          <div className="rail-items" style={{ display: 'flex', gap: '24px', overflowX: 'auto', paddingBottom: '30px' }}>
            {contents.filter(c => c.category === 'Bollywood').map(item => {
              const isLocked = !user?.is_premium && item.is_premium;
              return (
                <motion.div 
                  key={item.id} 
                  style={{ 
                    minWidth: '320px', 
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                    cursor: 'pointer'
                  }}
                  whileHover={{ y: -5 }}
                  onClick={() => navigate(`/watch/${item.id}`)}
                >
                  <div className="premium-card" style={{ 
                    width: '100%', 
                    height: '180px', 
                    borderRadius: '12px', 
                    overflow: 'hidden', 
                    position: 'relative',
                    background: 'rgba(0,0,0,0.5)'
                  }}>
                    <img 
                      src={item.thumbnail_url} 
                      alt={item.title} 
                      style={{ 
                        width: '100%', 
                        height: '100%', 
                        objectFit: 'cover',
                        filter: isLocked ? 'blur(20px) brightness(0.5)' : 'none',
                        transition: '0.4s'
                      }} 
                    />
                    {isLocked && (
                      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                         <span style={{ color: 'white', background: 'var(--prism-pink)', padding: '6px 15px', borderRadius: '50px', fontSize: '0.65rem', fontWeight: 800, boxShadow: '0 0 20px var(--prism-pink)' }}>PREMIUM VAULT</span>
                      </div>
                    )}
                  </div>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <div style={{ minWidth: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--prism-cyan), var(--prism-blue))' }}></div>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#fff', lineHeight: 1.2 }}>{item.title}</div>
                      <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginTop: '4px' }}>Original Series • {item.views} views</div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
