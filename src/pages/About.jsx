import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useState, useEffect } from 'react';
import AnimatedSection from '../components/AnimatedSection';
import aboutImg from '../assets/about.png';

const CounterAnimation = ({ end, duration = 2000, suffix = '' }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime;
    let animationFrame;

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = (currentTime - startTime) / duration;

      if (progress < 1) {
        setCount(Math.floor(end * progress));
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return <span>{count}{suffix}</span>;
};

const About = () => {
  const { t } = useTranslation();
  const skills = [
    { name: t('about.skills.web'), percentage: 90 },
    { name: t('about.skills.mobile'), percentage: 85 },
    { name: t('about.skills.ai'), percentage: 80 },
  ];

  const stats = [
    { value: '50+', label: t('about.stats.projects') },
    { value: '3+', label: t('about.stats.years') },
    { value: '20+', label: t('about.stats.clients') },
    { value: '10+', label: t('about.stats.awards') },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Section 1 - Page Hero */}
      <section
        className="relative min-h-[60vh] flex items-center justify-center bg-black"
        style={{
          backgroundImage: `url(${aboutImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Dark overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: 'rgba(0,0,0,0.75)',
          }}
        ></div>

        <div className="relative z-10 text-center pt-20 px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
              {t('about.hero.title')}
            </h1>
            <p className="text-gray-400 text-sm">
              {t('about.hero.breadcrumb')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Section 2 - About Split */}
      <AnimatedSection className="py-16 md:py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left - Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="relative rounded-2xl overflow-hidden h-[450px]">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800"
                  alt="Developer"
                  className="w-full h-full object-cover"
                />
                
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black/40"></div>
                
                {/* Stat box bottom left */}
                <div className="absolute bottom-8 left-8 bg-[#84cc16] rounded-2xl p-5">
                  <p className="text-black font-black text-3xl">50+</p>
                  <p className="text-black text-sm font-medium">Projects Done</p>
                </div>
                
                {/* Corner accents */}
                <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-[#84cc16]"></div>
                <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-[#84cc16]"></div>
              </div>
            </motion.div>

            {/* Right - Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <p className="text-lime text-xs md:text-sm mb-3 md:mb-4 tracking-wide">
                {t('about.aboutUs.label')}
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 md:mb-6">
                {t('about.aboutUs.title')}
              </h2>
              <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-6 md:mb-8">
                {t('about.aboutUs.content')}
              </p>
              <Link
                to="/contact"
                className="inline-block border-2 border-white text-white hover:bg-white hover:text-black font-bold px-6 md:px-8 py-2 md:py-3 rounded-full transition-all"
              >
                {t('about.aboutUs.cta')}
              </Link>
            </motion.div>
          </div>
        </div>
      </AnimatedSection>

      {/* Section 3 - Our Skills */}
      <AnimatedSection className="py-16 md:py-24 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16">
            {/* Left - Skills */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 md:mb-6">
                {t('about.skills.title')}
              </h2>
              <p className="text-gray-400 text-base md:text-lg mb-6 md:mb-8">
                {t('about.skillsDesc')}
              </p>

              {/* Skill Bars */}
              <div className="space-y-6">
                {skills.map((skill, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="flex justify-between mb-2">
                      <span className="text-white font-semibold">{skill.name}</span>
                      <span className="text-lime font-semibold">{skill.percentage}%</span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.percentage}%` }}
                        transition={{ duration: 1, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="bg-lime h-full rounded-full"
                      ></motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right - Stats Grid */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-8"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center p-4 md:p-6 bg-[#111111] rounded-xl border border-gray-900 hover:border-lime/50 transition-colors"
                >
                  <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-400 text-xs md:text-sm">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </AnimatedSection>

      {/* Section 4 - CTA Banner */}
      <AnimatedSection
        className="relative py-24 md:py-32 bg-black"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1920')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Dark overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: 'rgba(0,0,0,0.7)',
          }}
        ></div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="text-lime text-xs md:text-sm mb-3 md:mb-4 tracking-wide">
              {t('about.cta.label')}
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 md:mb-8">
              {t('about.cta.title')}
            </h2>
            <Link
              to="/contact"
              className="inline-block bg-white hover:bg-gray-100 text-black font-bold px-8 md:px-10 py-3 md:py-4 rounded-full transition-all hover:scale-105"
            >
              {t('about.cta.button')}
            </Link>
          </motion.div>
        </div>
      </AnimatedSection>
    </div>
  );
};

export default About;
