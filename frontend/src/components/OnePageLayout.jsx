import { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import Preloader from './Preloader.jsx';
import './OnePageLayout.css';

const OnePageLayout = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const controls = useAnimation();

  // Simulate loading time
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      // Start animations after preloader is hidden
      controls.start({ opacity: 1, y: 0 });
    }, 2000);

    return () => clearTimeout(timer);
  }, [controls]);

  // Handle scroll to detect active section
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2;
      
      // Get all sections
      const sections = ['home', 'dashboard', 'add-asset', 'optimizer', 'about'];
      
      // Find the section that is currently in view
      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionId = sections[i];
        const element = document.getElementById(sectionId);
        if (element) {
          const offsetTop = element.offsetTop;
          if (scrollPosition >= offsetTop) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to section function
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="onepage-layout">
      <Preloader isLoading={isLoading} />
      
      {/* Continuous parallax background */}
      <div 
        className="continuous-parallax-background"
        style={{
          backgroundImage: `url('/Stock-1.jpg')`,
        }}
      ></div>
      
      {/* Navigation Dots */}
      <div className="navigation-dots">
        {['home', 'dashboard', 'add-asset', 'optimizer', 'about'].map((section) => (
          <button
            key={section}
            className={`dot ${activeSection === section ? 'dot--active' : ''}`}
            onClick={() => scrollToSection(section)}
            aria-label={`Go to ${section} section`}
          />
        ))}
      </div>
      
      <motion.div 
        className="onepage-content"
        initial={{ opacity: 0, y: 20 }}
        animate={controls}
        transition={{ duration: 0.8 }}
        style={{ display: isLoading ? 'none' : 'block' }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export default OnePageLayout;