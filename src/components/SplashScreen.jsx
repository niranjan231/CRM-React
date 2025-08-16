import React, { useState, useEffect } from 'react';
import { useHistory } from 'react-router-dom';
import "../components/styles/SplashScreen.css"


const CubicleSplashScreen = () => {
  const [logoLoaded, setLogoLoaded] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const history = useHistory();

  // Generate floating bubbles
  const bubbles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    size: Math.random() * 80 + 20,
    left: Math.random() * 100,
    delay: Math.random() * 5,
    duration: Math.random() * 10 + 15,
  }));

  useEffect(() => {
    // Animate logo entrance
    const logoTimer = setTimeout(() => {
      setLogoLoaded(true);
    }, 300);

    // Simulate loading progress
    const progressInterval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        const increment = Math.random() * 8 + 2;
        return Math.min(prev + increment, 100);
      });
    }, 150);

    return () => {
      clearTimeout(logoTimer);
      clearInterval(progressInterval);
    };
  }, []);

  useEffect(() => {
    if (loadingProgress === 100) {
      const navigationTimeout = setTimeout(() => {
        history.push('/login');
      }, 500); // Navigate to login after a brief delay
      return () => clearTimeout(navigationTimeout);
    }
  }, [loadingProgress, history]);

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center position-relative bg-primary text-light">
      {/* Background Animation */}
      <div className="position-absolute top-0 start-0 w-100 h-100 bg-gradient" style={{
        background: 'linear-gradient(135deg, #007BFF 0%, #0056b3 100%)',
        opacity: 0.8,
        zIndex: '-1'
      }} />

      {/* Floating Bubbles */}
      {bubbles.map((bubble) => (
        <div
          key={bubble.id}
          className="position-absolute rounded-circle bg-light"
          style={{
            width: `${bubble.size}px`,
            height: `${bubble.size}px`,
            left: `${bubble.left}%`,
            top: `${Math.random() * 100}%`,
            animation: `bubble-animation ${bubble.duration}s ease-in-out ${bubble.delay}s infinite`,
            zIndex: '-2',
          }}
        />
      ))}

      {/* Centered Cubicle Name */}
      <div className={`text-center transition-all ${logoLoaded ? 'opacity-1' : 'opacity-0'}`} style={{ transition: 'opacity 1s ease-in-out' }}>
        {/* Logo and Name */}
        <h1
          className="display-3 fw-bold mb-4"
          style={{
            textShadow: '0px 0px 15px rgba(255, 255, 255, 0.6)',
          }}
        >
          Cubicle
        </h1>

        {/* Progress Bar */}
        <div className="progress w-50 mx-auto" style={{ height: '8px' }}>
          <div
            className="progress-bar bg-light"
            role="progressbar"
            style={{ width: `${loadingProgress}%` }}
            aria-valuenow={loadingProgress}
            aria-valuemin="0"
            aria-valuemax="100"
          />
        </div>

        {/* Loading Text */}
        <p className="mt-3 fs-5">
          {loadingProgress < 30 && "Initializing workspace..."}
          {loadingProgress >= 30 && loadingProgress < 60 && "Loading components..."}
          {loadingProgress >= 60 && loadingProgress < 90 && "Setting up environment..."}
          {loadingProgress >= 90 && loadingProgress < 100 && "Almost ready..."}
          {loadingProgress === 100 && "Welcome to Cubicle!"}
        </p>
      </div>
    </div>
  );
};

export default CubicleSplashScreen;


