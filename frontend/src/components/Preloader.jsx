import { useState, useEffect } from 'react';
import './Preloader.css';

const Preloader = ({ isLoading }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (!isLoading) {
      const timer = setTimeout(() => {
        setIsVisible(false);
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  if (!isVisible) return null;

  return (
    <div className={`preloader ${!isLoading ? 'preloader--hidden' : ''}`}>
      <div className="preloader__content">
        <div className="preloader__logo-container">
          <img 
            src="/Just_logo.png" 
            alt="Loading..." 
            className="preloader__logo"
          />
        </div>
        <div className="preloader__spinner-container">
          <div className="preloader__spinner"></div>
        </div>
      </div>
    </div>
  );
};

export default Preloader;