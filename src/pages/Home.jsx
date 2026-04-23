import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import AnimatedSection from '../components/AnimatedSection';
import ServiceCard from '../components/ServiceCard';

const Home = () => {
  const { t } = useTranslation();
  
  const heroImages = [
    'https://advancedagency.fr/wp-content/uploads/2025/02/44b503153063467.6329428a5efb7.webp',
    'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1920',
    'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1920',
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920'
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
        className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden"
        style={{
          backgroundImage: `url(${heroImages[currentImage]})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transition: 'background-image 1s ease-in-out'
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/60"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Small Label */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-lime text-xs md:text-sm mb-6 md:mb-8 tracking-wide"
            >
              {t('hero.label')}
            </motion.p>

            {/* Large Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6 md:mb-8">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="block text-white"
              >
                {t('hero.title1')}
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="block text-lime"
              >
                {t('hero.title2')}
              </motion.span>
            </h1>

            {/* Paragraph */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-gray-400 text-base md:text-lg leading-relaxed mb-8 md:mb-10 max-w-2xl mx-auto px-4"
            >
              {t('hero.subtitle')}
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4"
            >
              <Link
                to="/contact"
                className="bg-lime hover:bg-lime-dark text-black font-bold px-6 md:px-8 py-3 md:py-4 rounded-full transition-all hover:scale-105 w-full sm:w-auto text-center"
              >
                {t('hero.cta')}
              </Link>
              <Link
                to="/services"
                className="border-2 border-white text-white hover:bg-white hover:text-black font-bold px-6 md:px-8 py-3 md:py-4 rounded-full transition-all w-full sm:w-auto text-center"
              >
                {t('hero.cta2')}
              </Link>
            </motion.div>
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
      <AnimatedSection className="py-16 md:py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left - Decorative Triangle */}
            <div className="flex justify-center lg:justify-start">
              <div className="w-0 h-0 border-l-[150px] border-l-transparent border-r-[150px] border-r-transparent border-t-[260px] border-t-lime opacity-80"></div>
            </div>

            {/* Right - Content */}
            <div>
              <p className="text-lime text-xs uppercase tracking-widest mb-4 md:mb-6">
                • OUR METHODOLOGY : FROM INSIGHT TO ACTIVATION
              </p>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold uppercase mb-3 md:mb-4">
                <span className="text-white block">APPLICATION</span>
                <span className="text-white block">MOBILE</span>
              </h2>
              <p className="text-gray-400 text-lg md:text-xl uppercase tracking-wide">
                BRAND INNOVATION
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Services Section */}
      <AnimatedSection className="py-16 md:py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          {/* Section Label & Title */}
          <div className="mb-12 md:mb-16">
            <p className="text-lime text-xs uppercase tracking-widest mb-4 md:mb-6">
              • CORE SERVICES
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold uppercase">
              <span className="text-white block">DISCOVER OUR</span>
              <span className="text-gray-400 block">CAPABILITIES</span>
            </h2>
          </div>
          
          {/* Services Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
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
            Ready to start your project?
          </h2>
          <Link
            to="/contact"
            className="inline-block bg-lime hover:bg-lime-dark text-black font-bold px-8 md:px-10 py-3 md:py-4 rounded-full transition-all hover:scale-105 uppercase text-sm tracking-wider"
          >
            Contact Us
          </Link>
        </div>
      </AnimatedSection>
    </div>
  );
};

export default Home;
