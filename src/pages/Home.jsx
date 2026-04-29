import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import AnimatedSection from '../components/AnimatedSection';
import ServiceCard from '../components/ServiceCard';
import PartnersSlider from '../components/PartnersSlider';
import image1 from '../assets/image1.png';
import image2 from '../assets/image2.png';
import image3 from '../assets/image3.png';
import image4 from '../assets/image4.png';

const Home = () => {
  const { t } = useTranslation();
  
  // Animation variants
  const fadeRight = {
    hidden: { opacity: 0, x: 80 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8 } }
  };
  
  const heroImages = [
    image1,
    image2,
    image3,
    image4
  ];

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);
  
  const services = [
    {
      id: 'mobile',
      icon: (
        <svg className="w-7 h-7 text-lime" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
      title: t('services.mobile.title'),
      description: t('services.mobile.description')
    },
    {
      id: 'web',
      icon: (
        <svg className="w-7 h-7 text-lime" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      title: t('services.web.title'),
      description: t('services.web.description')
    },
    {
      id: 'ecommerce',
      icon: (
        <svg className="w-7 h-7 text-lime" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: t('services.ecommerce.title'),
      description: t('services.ecommerce.description')
    },
    {
      id: 'ai',
      icon: (
        <svg className="w-7 h-7 text-lime" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      title: t('services.ai.title'),
      description: t('services.ai.description')
    }
  ];

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section - Full Width Centered */}
      <section 
        className="relative min-h-screen flex items-center justify-center bg-black"
        style={{ position: 'relative', zIndex: 1 }}
      >
        {/* Background Image */}
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${heroImages[currentImage]})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            transition: 'background-image 1s ease-in-out'
          }}
        ></div>

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/60"></div>
        
        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-4 gap-6 max-w-7xl mx-auto py-20">
          {/* Small Label */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lime text-xs md:text-sm tracking-wide"
          >
            {t('hero.label')}
          </motion.p>

          {/* Large Heading */}
          <h1 
            style={{ fontFamily: "'Playfair Display', serif" }} 
            className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight max-w-4xl"
          >
            <motion.span
              initial={{ opacity: 0, x: -80 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-white block"
            >
              {t('hero.title1')}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-[#84cc16] block"
            >
              {t('hero.title2')}
            </motion.span>
          </h1>

          {/* Paragraph */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-gray-300 text-base md:text-lg leading-relaxed max-w-2xl"
          >
            {t('hero.subtitle')}
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mt-4"
          >
            <Link
              to="/contact"
              className="bg-lime hover:bg-lime-dark text-black font-bold px-6 md:px-8 py-3 md:py-4 rounded-full transition-all hover:scale-105 text-center"
            >
              {t('hero.cta')}
            </Link>
            <Link
              to="/services"
              className="border-2 border-white text-white hover:bg-white hover:text-black font-bold px-6 md:px-8 py-3 md:py-4 rounded-full transition-all text-center"
            >
              {t('hero.cta2')}
            </Link>
          </motion.div>
        </div>

        {/* Slide indicator dots */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentImage ? 'bg-[#84cc16] w-6' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Methodology Section */}
      <section className="bg-black py-20" style={{ position: 'relative', zIndex: 5 }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* LEFT - Triangle decorative */}
            <motion.div
              initial={{ opacity: 0, y: -60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="flex justify-center items-end"
              style={{ marginTop: '-120px', position: 'relative', zIndex: 10 }}
            >
              <div 
                style={{
                  width: 0,
                  height: 0,
                  borderLeft: '160px solid transparent',
                  borderRight: '160px solid transparent',
                  borderTop: '320px solid rgba(132, 204, 22, 0.75)',
                  filter: 'drop-shadow(0 0 20px rgba(132,204,22,0.3))',
                }}
              ></div>
            </motion.div>

            {/* RIGHT - Text */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeRight}
            >
              <p className="text-[#84cc16] text-xs tracking-widest uppercase mb-6">
                • OUR METHODOLOGY : FROM INSIGHT TO ACTIVATION
              </p>
              <h2 
                className="text-white text-5xl font-bold uppercase mb-3" 
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                APPLICATION MOBILE
              </h2>
              <h3 className="text-gray-400 text-4xl uppercase tracking-wide">
                BRAND INNOVATION
              </h3>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <AnimatedSection className="py-16 md:py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          {/* Section Label & Title */}
          <div className="mb-12 md:mb-16">
            <motion.p 
              className="text-lime text-xs uppercase tracking-widest mb-4 md:mb-6"
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              • CORE SERVICES
            </motion.p>
            <motion.h2 
              className="text-4xl md:text-5xl lg:text-6xl font-bold uppercase"
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <span className="text-white block">DISCOVER OUR</span>
              <span className="text-gray-400 block">CAPABILITIES</span>
            </motion.h2>
          </div>
          
          {/* Services Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="h-full"
              >
                <ServiceCard {...service} serviceId={service.id} />
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection className="py-16 md:py-24 bg-black border-t border-gray-900">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 md:mb-8 uppercase">
            {t('home.ctaTitle')}
          </h2>
          <Link
            to="/contact"
            className="inline-block bg-lime hover:bg-lime-dark text-black font-bold px-8 md:px-10 py-3 md:py-4 rounded-full transition-all hover:scale-105 uppercase text-sm tracking-wider"
          >
            {t('home.ctaBtn')}
          </Link>
        </div>
      </AnimatedSection>

      {/* Partners Section */}
      <PartnersSlider />
    </div>
  );
};

export default Home;
