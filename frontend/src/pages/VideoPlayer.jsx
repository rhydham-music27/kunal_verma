import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const API_BASE = 'http://localhost:8000';

const VideoPlayer = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [content, setContent] = useState(null);
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [showControls, setShowControls] = useState(true);
    const videoRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(0);
    const controlsTimeoutRef = useRef(null);

    useEffect(() => {
        fetchData();
        const token = localStorage.getItem('token');
        if (token) fetchUser(token);
    }, [id]);

    const fetchData = async () => {
        try {
            const res = await fetch(`${API_BASE}/api/content`);
            if (res.ok) {
                const allContent = await res.json();
                const item = allContent.find(c => c.id === parseInt(id));
                setContent(item);
            }
        } catch (error) {
            console.error("Error fetching content:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const fetchUser = async (token) => {
        try {
            const res = await fetch(`${API_BASE}/api/users/me`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.ok) {
                const userData = await res.json();
                setUser(userData);
            }
        } catch (error) {
            console.error("Error fetching user:", error);
        }
    };

    // Auto-hide controls
    const handleMouseMove = () => {
        setShowControls(true);
        if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
        controlsTimeoutRef.current = setTimeout(() => {
            if (isPlaying) setShowControls(false);
        }, 3000);
    };

    const togglePlay = () => {
        if (videoRef.current.paused) {
            videoRef.current.play();
            setIsPlaying(true);
        } else {
            videoRef.current.pause();
            setIsPlaying(false);
        }
    };

    const formatTime = (seconds) => {
        if (!seconds || isNaN(seconds)) return "00:00";
        const date = new Date(seconds * 1000);
        return date.toISOString().substr(14, 5);
    };

    const handleTimeUpdate = () => {
        if (!videoRef.current || !videoRef.current.duration) return;
        const p = (videoRef.current.currentTime / videoRef.current.duration) * 100;
        setProgress(p);
    };

    const handleSeek = (e) => {
        if (!videoRef.current || !videoRef.current.duration) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const percentage = x / rect.width;
        videoRef.current.currentTime = percentage * videoRef.current.duration;
    };

    const [isProcessing, setIsProcessing] = useState(false);
    const [cardData, setCardData] = useState({
        number: '',
        name: '',
        expiry: '',
        cvv: ''
    });

    const handlePayment = async (e) => {
        e.preventDefault();
        setIsProcessing(true);
        const token = localStorage.getItem('token');
        
        try {
            // Artificial delay for cinematic effect
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            const res = await fetch(`${API_BASE}/api/payments/dummy-success`, {
                method: 'POST',
                headers: { Authorization: `Bearer ${token}` }
            });
            
            if (res.ok) {
                // Refresh profile to trigger is_premium = true
                if (token) await fetchUser(token);
                // Also trigger content re-fetch just in case
                await fetchData();
            }
        } catch (error) {
            console.error("Payment error:", error);
        } finally {
            setIsProcessing(false);
        }
    };

    if (isLoading) return <div className="prism-bg" style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>Loading Cinema...</div>;
    
    if (!content) return <div className="prism-bg" style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>Content Not Found</div>;

    const isLocked = content.is_premium && !user?.is_premium;

    if (isLocked) {
        return (
            <div 
                className="prism-bg" 
                style={{ 
                    height: '100vh', 
                    display: 'flex', 
                    flexDirection: 'column', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    color: 'white', 
                    padding: '20px',
                    backgroundImage: `linear-gradient(rgba(0,0,0,0.85), rgba(0,0,0,0.85)), url('/bg-premium.png')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    position: 'relative'
                }}
            >
                <motion.div 
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    className="checkout-card"
                >
                    <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                        <div style={{ color: 'var(--prism-pink)', textTransform: 'uppercase', letterSpacing: '4px', fontSize: '0.7rem', fontWeight: 900, marginBottom: '10px' }}>Premium Archive</div>
                        <h2 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-display)', marginBottom: '10px' }}>Unlock Archive</h2>
                        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem' }}>Instant access to high-resonance cinematic content.</p>
                    </div>

                    <form onSubmit={handlePayment}>
                        <div className="prism-input-group">
                            <label>Cardholder Name</label>
                            <input 
                                required
                                className="prism-input" 
                                placeholder="J. DOE" 
                                value={cardData.name}
                                onChange={e => setCardData({...cardData, name: e.target.value.toUpperCase()})}
                            />
                        </div>
                        <div className="prism-input-group">
                            <label>Card Number</label>
                            <input 
                                required
                                className="prism-input" 
                                placeholder="0000 0000 0000 0000" 
                                value={cardData.number}
                                onChange={e => setCardData({...cardData, number: e.target.value})}
                            />
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                            <div className="prism-input-group">
                                <label>Expiry</label>
                                <input 
                                    required
                                    className="prism-input" 
                                    placeholder="MM / YY" 
                                    value={cardData.expiry}
                                    onChange={e => setCardData({...cardData, expiry: e.target.value})}
                                />
                            </div>
                            <div className="prism-input-group">
                                <label>CVV</label>
                                <input 
                                    required
                                    className="prism-input" 
                                    placeholder="•••" 
                                    type="password"
                                    value={cardData.cvv}
                                    onChange={e => setCardData({...cardData, cvv: e.target.value})}
                                />
                            </div>
                        </div>

                        <button type="submit" disabled={isProcessing} className="unlock-btn" style={{ marginTop: '10px' }}>
                            {isProcessing ? 'Decrypting Payment...' : 'Unlock Instant Access'}
                        </button>
                    </form>

                    <button 
                        onClick={() => navigate('/dashboard')} 
                        style={{ width: '100%', background: 'none', border: 'none', color: 'rgba(255,255,255,0.3)', marginTop: '20px', fontSize: '0.8rem', cursor: 'pointer', letterSpacing: '2px' }}
                    >
                        RETURN TO VAULT
                    </button>
                </motion.div>
            </div>
        );
    }

    return (
        <div 
            className="prism-bg" 
            style={{ height: '100vh', overflow: 'hidden', position: 'relative', background: '#000' }}
            onMouseMove={handleMouseMove}
        >
            {/* Background Cinematic Glow */}
            <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at center, rgba(0,210,255,0.1) 0%, rgba(0,0,0,1) 80%)', pointerEvents: 'none' }}></div>

            <video 
                ref={videoRef}
                src={content.video_url}
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                onTimeUpdate={handleTimeUpdate}
                onClick={togglePlay}
                autoPlay
            />

            {/* Back Button */}
            <AnimatePresence>
                {showControls && (
                    <motion.button
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        onClick={() => navigate('/dashboard')}
                        style={{
                            position: 'absolute',
                            top: '40px',
                            left: '40px',
                            background: 'rgba(255,255,255,0.05)',
                            backdropFilter: 'blur(20px)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '50px',
                            padding: '12px 25px',
                            color: 'white',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            zIndex: 100
                        }}
                    >
                        <span style={{ fontSize: '1.2rem' }}>←</span>
                        <span style={{ fontSize: '0.9rem', fontWeight: 600, letterSpacing: '1px' }}>LEAVE THEATER</span>
                    </motion.button>
                )}
            </AnimatePresence>

            {/* Top Info Shield */}
            <AnimatePresence>
                {showControls && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        style={{
                            position: 'absolute',
                            top: '40px',
                            right: '40px',
                            textAlign: 'right',
                            zIndex: 100
                        }}
                    >
                        <div style={{ color: 'var(--prism-pink)', textTransform: 'uppercase', letterSpacing: '3px', fontSize: '0.7rem', fontWeight: 800 }}>{content.category}</div>
                        <h2 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-display)', color: 'white', marginTop: '5px' }}>{content.title}</h2>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Custom Controls Shield */}
            <AnimatePresence>
                {showControls && (
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 50 }}
                        style={{
                            position: 'absolute',
                            bottom: '0',
                            left: '0',
                            right: '0',
                            padding: '100px 40px 60px',
                            background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 100%)',
                            zIndex: 100
                        }}
                    >
                        {/* Progress Bar Container */}
                        <div 
                            onClick={handleSeek}
                            style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '10px', cursor: 'pointer', marginBottom: '30px', position: 'relative' }}
                        >
                            <div style={{ 
                                position: 'absolute', 
                                left: 0, 
                                top: 0, 
                                height: '100%', 
                                width: `${progress}%`, 
                                background: 'linear-gradient(90deg, var(--prism-pink), var(--prism-blue))',
                                borderRadius: '10px',
                                boxShadow: '0 0 15px var(--prism-pink)'
                            }}></div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
                                <motion.button 
                                    whileHover={{ scale: 1.1 }}
                                    onClick={togglePlay}
                                    style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontSize: '2rem' }}
                                >
                                    {isPlaying ? '⏸' : '▶'}
                                </motion.button>
                                <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem', letterSpacing: '1px' }}>
                                    {formatTime(videoRef.current?.currentTime)} / {formatTime(videoRef.current?.duration)}
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                                <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', letterSpacing: '2px' }}>PRISM HD</div>
                                <div style={{ width: '40px', height: '40px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '1.2rem', cursor: 'pointer' }}>⚙</div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default VideoPlayer;
