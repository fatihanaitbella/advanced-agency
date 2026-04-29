import { useTranslation } from 'react-i18next';
import logo1 from '../assets/logo1.png';
import logo2 from '../assets/logo2.png';
import logo3 from '../assets/logo3.png';
import logo4 from '../assets/logo4.png';
import logo5 from '../assets/logo5.png';
import logo6 from '../assets/logo6.png';
import logo7 from '../assets/logo7.png';

const PartnersSlider = () => {
  const { t } = useTranslation();
  
  // Partner logos array
  const logos = [logo1, logo2, logo3, logo4, logo5, logo6, logo7];

  return (
    <section className="bg-black py-16 md:py-24 overflow-hidden">
      <div className="max-w-full">
        {/* Section Title */}
        <h2 
          className="text-white/40 text-center text-xs md:text-sm font-light uppercase mb-12 md:mb-16 tracking-[0.3em]"
        >
          {t('partners.title')}
        </h2>

        {/* Infinite Scrolling Container */}
        <div className="relative overflow-hidden">
          {/* Gradient overlays */}
          <div 
            className="absolute left-0 top-0 bottom-0 z-10 pointer-events-none"
            style={{ width: '15%', background: 'linear-gradient(to right, rgb(0,0,0) 0%, transparent 100%)' }}
          ></div>
          <div 
            className="absolute right-0 top-0 bottom-0 z-10 pointer-events-none"
            style={{ width: '15%', background: 'linear-gradient(to left, rgb(0,0,0) 0%, transparent 100%)' }}
          ></div>

          {/* Track */}
          <div 
            className="flex" 
            style={{ width: 'max-content', animation: 'scroll-left 25s linear infinite' }}
          >
            {[...logos, ...logos, ...logos, ...logos].map((logo, index) => (
              <div 
                key={index} 
                className="flex-shrink-0 inline-flex items-center justify-center px-10 py-8"
              >
                <img
                  src={logo}
                  alt={`Partner ${index + 1}`}
                  className="h-12 md:h-16 w-auto object-contain opacity-60 hover:opacity-100 transition-opacity duration-500"
                  style={{ filter: 'grayscale(1) brightness(200%)' }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CSS Animation for Right to Left scrolling */}
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes scroll-left {
            0% { transform: translateX(0); }
            100% { transform: translateX(-25%); }
          }
        `
      }} />
    </section>
  );
};

export default PartnersSlider;
