import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

function ParallaxHero() {
  const [animationStage, setAnimationStage] = useState(0);

  useEffect(() => {
    // Stage 1: Initial unfold animation
    const timer1 = setTimeout(() => {
      setAnimationStage(1);
    }, 100);
    
    // Stage 2: Content reveal
    const timer2 = setTimeout(() => {
      setAnimationStage(2);
    }, 800);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <div 
      id="home"
      className="hero-container"
    >
      {/* Particle effects only in hero section */}
      <div className="hero-particle-background">
        {[...Array(75)].map((_, i) => (
          <motion.div 
            key={i}
            className="hero-particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 8 + 2}px`,
              height: `${Math.random() * 8 + 2}px`,
              opacity: Math.random() * 0.2 + 0.05,
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ 
              opacity: Math.random() * 0.2 + 0.05, 
              scale: 1,
              y: [0, Math.random() * 20 - 10, 0],
            }}
            transition={{ 
              duration: 2,
              delay: Math.random() * 2,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut"
            }}
          ></motion.div>
        ))}
      </div>
      
      {/* White blur overlay covering entire hero section */}
      <motion.div 
        className="hero-blur-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ duration: 1.5, delay: 0.5 }}
      ></motion.div>
      
      {/* Centered content */}
      <div className="hero-content-centered">
        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={animationStage >= 2 ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ 
            duration: 1.2, 
            delay: 0.9,
            ease: "easeOut"
          }}
        >
          Optimalkan Portfolio Anda
        </motion.h1>
        
        <motion.p
          className="hero-description"
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={animationStage >= 2 ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ 
            duration: 1.2, 
            delay: 1.2,
            ease: "easeOut"
          }}
        >
          Temukan kombinasi aset terbaik dengan algoritma knapsack yang efisien. 
          Bandingkan pendekatan rekursif dan iteratif untuk menemukan solusi optimal 
          berdasarkan modal dan return investasi Anda.
        </motion.p>
        
        <motion.button
          className="hero-button"
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={animationStage >= 2 ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ 
            duration: 1, 
            delay: 1.5,
            ease: "easeOut"
          }}
          whileHover={{ 
            scale: 1.03,
            y: -2,
            transition: { duration: 0.15 } 
          }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            document.getElementById('dashboard').scrollIntoView({ behavior: 'smooth' });
          }}
        >
          Mulai Optimasi Sekarang
        </motion.button>
        
        {/* Divider element below button */}
        <motion.div 
          className="hero-divider-centered"
          initial={{ opacity: 0, width: 0 }}
          animate={animationStage >= 2 ? { opacity: 1, width: 100 } : {}}
          transition={{ 
            duration: 1, 
            delay: 1.8,
            ease: "easeOut"
          }}
        ></motion.div>
      </div>
    </div>
  );
}

export default ParallaxHero;