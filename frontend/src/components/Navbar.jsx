import { useState, useEffect } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (sectionId) => {
        closeMenu();
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="navbar-container">
                <a href="#" className="navbar-logo" onClick={(e) => {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }}>
                    <img src="/Logo_Optimal_Textsamping.png" alt="Portfolio Optimizer" onError={(e) => {
                        console.log('Logo failed to load');
                        e.target.style.display = 'none';
                    }} />
                </a>
                
                <ul className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
                    <li><a href="#dashboard" onClick={(e) => {
                        e.preventDefault();
                        scrollToSection('dashboard');
                    }}>Dashboard</a></li>
                    <li><a href="#add-asset" onClick={(e) => {
                        e.preventDefault();
                        scrollToSection('add-asset');
                    }}>Tambah Aset</a></li>
                    <li><a href="#optimizer" onClick={(e) => {
                        e.preventDefault();
                        scrollToSection('optimizer');
                    }}>Optimizer</a></li>
                    <li><a href="#about" onClick={(e) => {
                        e.preventDefault();
                        scrollToSection('about');
                    }}>Tentang</a></li>
                </ul>
                
                <button className="navbar-mobile-toggle" onClick={toggleMenu}>
                    {isMenuOpen ? <FaTimes /> : <FaBars />}
                </button>
            </div>
        </nav>
    );
}

export default Navbar;