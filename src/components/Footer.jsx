import { useNavigate } from 'react-router-dom';

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="relative text-white py-16 md:py-20 overflow-hidden">
      {/* Background Image with Dark Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0.75)), url('https://advancedagency.fr/wp-content/uploads/2025/02/44b503153063467.6329428a5efb7.webp')`,
        }}
      ></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* SECTION 1 - Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center mb-16">
          
          {/* Left Side - Let's Talk Circle */}
          <div className="flex justify-center lg:justify-start">
            <div 
              onClick={() => navigate('/contact')}
              className="w-48 h-48 bg-[#84cc16] rounded-full flex flex-col items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-105 group"
            >
              <p className="text-black font-bold text-3xl uppercase tracking-wide">
                Let's Talk
              </p>
              {/* Arrow Icon (↗) */}
              <svg 
                className="w-10 h-10 text-black mt-2 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </div>
          </div>

          {/* Right Side - Two Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            
            {/* Column 1 - Social Media */}
            <div className="text-center md:text-left">
              <h3 className="text-gray-400 text-xs uppercase tracking-wider mb-6">
                Social Media
              </h3>
              <ul className="space-y-4">
                <li>
                  <a 
                    href="https://www.instagram.com/advanced__agency" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white uppercase text-sm font-medium hover:text-[#84cc16] transition-colors inline-flex items-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                    Instagram
                  </a>
                </li>
                <li>
                  <a 
                    href="https://web.facebook.com/Advancedagencymaroc" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white uppercase text-sm font-medium hover:text-[#84cc16] transition-colors inline-flex items-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                    Facebook
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 2 - Contact Info */}
            <div className="text-center md:text-left">
              <h3 className="text-gray-400 text-xs uppercase tracking-wider mb-6">
                Contact Info
              </h3>
              <ul className="space-y-3 text-white">
                <li className="text-sm font-light leading-relaxed">
                  TECHNOPOLE 1 AGADIR BAY
                </li>
                <li className="text-sm font-light">
                  MOROCCO
                </li>
                <li>
                  <a 
                    href="tel:+212666571808" 
                    className="text-sm font-light hover:text-[#84cc16] transition-colors"
                  >
                    +212 666 571 808
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* SECTION 2 - Bottom Bar */}
        <div className="pt-8 border-t border-white/20">
          <p className="text-center text-gray-400 text-sm font-light">
            © 2025 Advanced Agency. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
