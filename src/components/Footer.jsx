import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-black text-white py-12 md:py-16 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-8 md:mb-12">
          {/* Logo & Tagline */}
          <div className="col-span-1 md:col-span-2 lg:col-span-2 text-center md:text-left">
            <Link to="/" className="inline-flex items-center justify-center md:justify-start">
              <div className="bg-black px-2 md:px-3 py-1 md:py-2">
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
            <p className="text-gray-400 text-sm max-w-md mt-4 mx-auto md:mx-0 text-center md:text-left">
              Together Towards a Digital Morocco
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center md:text-left">
            <h3 className="text-white font-semibold mb-4 text-sm">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-lime transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-lime transition-colors text-sm">
                  About
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-400 hover:text-lime transition-colors text-sm">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-lime transition-colors text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="text-center md:text-left">
            <h3 className="text-white font-semibold mb-4 text-sm">Contact</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Technopole 1 Agadir Bay Morocco</li>
              <li>
                <a href="tel:+212666571808" className="hover:text-lime transition-colors">
                  +212 666 571 808
                </a>
              </li>
              <li>
                <a href="mailto:contact@advancedagency.ma" className="hover:text-lime transition-colors">
                  contact@advancedagency.ma
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 md:pt-8 border-t border-gray-900">
          <p className="text-center text-gray-500 text-xs md:text-sm py-4">
            © 2025 Advanced Agency. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
