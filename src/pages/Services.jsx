import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Smartphone, Globe, ShoppingCart, Brain } from 'lucide-react';

const Services = () => {
  const { t } = useTranslation();

  const services = [
    {
      id: 'mobile',
      icon: Smartphone,
      title: t('services.mobile.title'),
      description: t('services.mobile.description')
    },
    {
      id: 'web',
      icon: Globe,
      title: t('services.web.title'),
      description: t('services.web.description')
    },
    {
      id: 'ecommerce',
      icon: ShoppingCart,
      title: t('services.ecommerce.title'),
      description: t('services.ecommerce.description')
    },
    {
      id: 'ai',
      icon: Brain,
      title: t('services.ai.title'),
      description: t('services.ai.description')
    }
  ];

  return (
    <div className="min-h-screen bg-black">
      {/* SECTION 1 - PAGE HERO */}
      <section className="pt-24 md:pt-32 pb-12 md:pb-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4">
              Services
            </h1>
            <p className="text-gray-500 text-sm">
              Home / Services
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2 - SCROLLING TICKER (TOP) */}
      <div className="bg-[#84cc16] py-3 md:py-4 overflow-hidden">
        <motion.div
          className="flex whitespace-nowrap"
          animate={{
            x: [0, -1000]
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 20,
              ease: "linear"
            }
          }}
        >
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex items-center text-black text-sm font-bold uppercase tracking-wider">
              <span className="mx-8">Web Development</span>
              <span className="mx-2">✦</span>
              <span className="mx-8">Mobile App</span>
              <span className="mx-2">✦</span>
              <span className="mx-8">E-commerce</span>
              <span className="mx-2">✦</span>
              <span className="mx-8">Agentic AI</span>
              <span className="mx-2">✦</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* SECTION 3 - SERVICES GRID */}
      <section className="py-16 md:py-24 bg-black relative overflow-hidden">
        {/* Large watermark text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <h2 className="text-[8rem] md:text-[12rem] lg:text-[20rem] font-bold text-gray-900 opacity-5 select-none">
            SERVICES
          </h2>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
          {/* Section Label */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16">
            <div className="flex items-center justify-center gap-3 mb-4 md:mb-6">
              <span className="w-2 h-2 bg-[#84cc16] rounded-full"></span>
              <p className="text-gray-400 text-xs md:text-sm uppercase tracking-wider">
                {t('services.specialization')}
              </p>
              <span className="w-2 h-2 bg-[#84cc16] rounded-full"></span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
              {t('services.provide')}
            </h2>
          </motion.div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-stretch">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  whileHover={{ y: -8, transition: { duration: 0.2 } }}
                  className="bg-[#111] rounded-2xl p-6 md:p-8 h-full flex flex-col border border-[#1f2937] hover:border-[#84cc16] transition-all duration-300 cursor-pointer group"
                  style={{ boxShadow: 'none' }}
                  onMouseEnter={e => e.currentTarget.style.boxShadow = '0 8px 30px rgba(132,204,22,0.15)'}
                  onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
                >
                  {/* Icon */}
                  <div className="w-14 h-14 md:w-16 md:h-16 bg-[#1a1a1a] rounded-full flex items-center justify-center mb-4 md:mb-6 group-hover:bg-[#84cc16] transition-colors">
                    <IconComponent className="w-7 h-7 md:w-8 md:h-8 text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-3 md:mb-4">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 text-sm leading-relaxed flex-grow">
                    {service.description}
                  </p>

                  {/* Learn More Link */}
                  <div className="mt-auto pt-4">
                    <Link
                      to={`/services/${service.id}`}
                      className="text-[#84cc16] text-sm font-semibold hover:text-[#65a30d] transition-colors inline-flex items-center gap-2"
                    >
                      Learn more →
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4 - CTA */}
      <section className="py-16 md:py-24 bg-black">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 md:mb-8 leading-tight">
              <span className="text-white">{t('services.ctaTitle1')}</span>
              <span className="text-[#84cc16]">{t('services.ctaTitle2')}</span>
              <br />
              <span className="text-white">{t('services.ctaTitle3')}</span>
            </h2>
            <Link
              to="/contact"
              className="inline-block bg-[#84cc16] hover:bg-[#65a30d] text-black font-bold px-8 md:px-10 py-3 md:py-4 rounded-full transition-all hover:scale-105 uppercase text-sm tracking-wider"
            >
              {t('services.contactBtn')}
            </Link>
          </motion.div>
        </div>
      </section>

      {/* SECTION 5 - SCROLLING TICKER (BOTTOM) */}
      <div className="bg-[#84cc16] py-3 md:py-4 overflow-hidden">
        <motion.div
          className="flex whitespace-nowrap"
          animate={{
            x: [0, -1000]
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 20,
              ease: "linear"
            }
          }}
        >
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex items-center text-black text-sm font-bold uppercase tracking-wider">
              <span className="mx-8">Web Development</span>
              <span className="mx-2">✦</span>
              <span className="mx-8">Mobile App</span>
              <span className="mx-2">✦</span>
              <span className="mx-8">E-commerce</span>
              <span className="mx-2">✦</span>
              <span className="mx-8">Agentic AI</span>
              <span className="mx-2">✦</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Services;
