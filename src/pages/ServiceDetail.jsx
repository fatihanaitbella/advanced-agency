import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import AnimatedSection from '../components/AnimatedSection';

const ServiceDetail = () => {
  const { serviceId } = useParams();
  const { t } = useTranslation();

  // Check if service exists
  const validServices = ['mobile', 'web', 'ecommerce', 'ai'];
  if (!validServices.includes(serviceId)) {
    return <Navigate to="/services" replace />;
  }

  // Get service data from translations
  const serviceKey = `serviceDetail.${serviceId}`;
  
  const icons = {
    mobile: (
      <svg className="w-16 h-16 text-lime" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    web: (
      <svg className="w-16 h-16 text-lime" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    ecommerce: (
      <svg className="w-16 h-16 text-lime" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    ai: (
      <svg className="w-16 h-16 text-lime" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    )
  };

  return (
    <div className="min-h-screen pt-20 bg-black">
      {/* Hero Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="flex justify-center mb-6">
              {icons[serviceId]}
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 uppercase">
              {t(`${serviceKey}.title`)}
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              {t(`${serviceKey}.fullDescription`)}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Technologies */}
      <AnimatedSection className="py-20 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12 uppercase">
            {t('serviceDetail.technologies')}
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {t(`${serviceKey}.technologies`, { returnObjects: true }).map((tech, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="px-6 py-3 bg-lime text-black font-semibold rounded-full text-sm"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Benefits */}
      <AnimatedSection className="py-20 bg-black">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12 uppercase">
            {t('serviceDetail.benefits')}
          </h2>
          <div className="space-y-4">
            {t(`${serviceKey}.benefits`, { returnObjects: true }).map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start space-x-4 bg-[#111111] p-6 rounded-lg border border-gray-900"
              >
                <svg className="w-6 h-6 text-lime flex-shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <p className="text-gray-300">{benefit}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* CTA */}
      <AnimatedSection className="py-20 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 uppercase">
            {t('serviceDetail.interestedTitle')}
          </h2>
          <p className="text-gray-400 text-xl mb-8">
            {t('serviceDetail.interestedSubtitle')}
          </p>
          <Link
            to="/contact"
            className="inline-block bg-lime hover:bg-lime-dark text-black font-bold px-8 py-4 rounded-full transition-all hover:scale-105 uppercase text-sm tracking-wider"
          >
            {t('serviceDetail.contactUs')}
          </Link>
        </div>
      </AnimatedSection>
    </div>
  );
};

export default ServiceDetail;
