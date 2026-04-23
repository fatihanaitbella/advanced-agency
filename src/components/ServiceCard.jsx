import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const ServiceCard = ({ icon, title, description, serviceId }) => {
  return (
    <motion.div
      whileHover={{ y: -8, borderColor: '#84cc16' }}
      className="bg-[#111111] border border-gray-900 rounded-xl p-8 transition-all duration-300 hover:shadow-xl hover:shadow-lime/5 group h-full flex flex-col"
    >
      <div className="mb-6">
        <div className="w-14 h-14 bg-lime/10 rounded-lg flex items-center justify-center group-hover:bg-lime/20 transition-colors">
          {icon}
        </div>
      </div>
      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed flex-grow">{description}</p>
      {serviceId && (
        <div className="mt-auto pt-4">
          <Link
            to={`/services/${serviceId}`}
            className="inline-flex items-center text-lime hover:text-lime-dark transition-colors text-sm font-semibold"
          >
            Learn more
            <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      )}
    </motion.div>
  );
};

export default ServiceCard;
