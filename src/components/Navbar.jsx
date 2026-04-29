import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Grid } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { i18n } = useTranslation();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    const newLang = i18n.language === 'fr' ? 'en' : 'fr';
    i18n.changeLanguage(newLang);
  };

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { path: '/', label: 'HOME' },
    { path: '/about', label: 'ABOUT' },
    { path: '/services', label: 'SERVICES' },
    { path: '/contact', label: 'CONTACT' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black/95 backdrop-blur-sm' : 'bg-black'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <div className="bg-black px-2 py-1 md:px-3 md:py-2">
              <div className="flex flex-col">
                <div className="flex items-center leading-none">
                  <span className="text-white font-black text-lg md:text-2xl tracking-tight">AD</span>
                  <span style={{display: 'inline-block',width: 0,height: 0,borderLeft: '4px solid transparent',borderRight: '4px solid transparent',borderTop: '10px solid #84cc16',margin: '0 0px',position: 'relative',top: '-3px'}} className="md:border-l-[5px] md:border-r-[5px] md:border-t-[12px] md:top-[-4px]"></span>
                  <span className="text-white font-black text-lg md:text-2xl tracking-tight">ANCED</span>
                </div>
                <div className="text-[#84cc16] text-[8px] md:text-[10px] font-semibold tracking-[0.3em] md:tracking-[0.4em] leading-none mt-[-1px] md:mt-[-2px] text-right">AGENCY</div>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-xs font-semibold tracking-wider transition-colors ${
                  isActive(link.path)
                    ? 'text-lime'
                    : 'text-white hover:text-lime'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Side - Desktop */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={toggleLanguage}
              className="text-white font-medium hover:text-[#84cc16] transition-colors"
            >
              {i18n.language === 'fr' ? 'EN' : 'FR'}
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="w-10 h-10 bg-[#84cc16] rounded-full flex items-center justify-center hover:bg-[#65a30d] transition-colors"
            >
              <Grid className="w-5 h-5 text-black" />
            </button>
          </div>

          {/* Right Side - Mobile */}
          <div className="md:hidden flex items-center space-x-3">
            <button
              onClick={toggleLanguage}
              className="text-white text-sm font-medium hover:text-[#84cc16] transition-colors"
            >
              {i18n.language === 'fr' ? 'EN' : 'FR'}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-white"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black border-t border-gray-900"
          >
            <div className="px-4 md:px-6 py-4 space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block py-2 text-sm font-semibold tracking-wider transition-colors ${
                    isActive(link.path)
                      ? 'text-lime'
                      : 'text-white hover:text-lime'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fullscreen Menu Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 bg-[#0a0a0a] z-50 flex flex-col p-8">
          {/* Close button top right */}
          <button
            onClick={() => setMenuOpen(false)}
            className="absolute top-6 right-6 text-white text-2xl hover:text-[#84cc16]"
          >
            ✕
          </button>

          {/* Logo top left */}
          <div className="mb-12">
            <div className="flex flex-col">
              <div className="flex items-center leading-none">
                <span className="text-white font-black text-3xl tracking-tight">AD</span>
                <span 
                  style={{
                    display: 'inline-block',
                    width: 0, 
                    height: 0,
                    borderLeft: '7px solid transparent',
                    borderRight: '7px solid transparent',
                    borderTop: '12px solid #84cc16',
                    margin: '0 1px',
                    position: 'relative',
                    top: '-4px'
                  }}
                ></span>
                <span className="text-white font-black text-3xl tracking-tight">ANCED</span>
              </div>
              <div className="text-[#84cc16] text-xs font-semibold tracking-[0.4em] mt-[-2px]">
                AGENCY
              </div>
            </div>
          </div>

          {/* Nav links */}
          <nav className="flex flex-col gap-6">
            <Link 
              to="/" 
              onClick={() => setMenuOpen(false)} 
              className="text-[#84cc16] text-xl font-semibold hover:text-white transition-colors"
            >
              Home
            </Link>
            <Link 
              to="/about" 
              onClick={() => setMenuOpen(false)} 
              className="text-white text-xl hover:text-[#84cc16] transition-colors"
            >
              About
            </Link>
            <Link 
              to="/services" 
              onClick={() => setMenuOpen(false)} 
              className="text-white text-xl hover:text-[#84cc16] transition-colors"
            >
              Services
            </Link>
            <Link 
              to="/contact" 
              onClick={() => setMenuOpen(false)} 
              className="text-white text-xl hover:text-[#84cc16] transition-colors"
            >
              Contact
            </Link>
          </nav>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
