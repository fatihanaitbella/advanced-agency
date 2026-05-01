import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { supabase } from '../supabaseClient';

const Contact = () => {
  const { t, i18n } = useTranslation();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sanitize input to prevent XSS / injection
  const sanitizeInput = (value) => {
    return value
      .replace(/[<>]/g, '')           // Remove HTML tags
      .replace(/javascript:/gi, '')   // Remove JS injection
      .replace(/on\w+=/gi, '')        // Remove event handlers
      .replace(/['"`;]/g, '')         // Remove SQL special chars
      .trim();
  };

  // Full validation
  const validateForm = () => {
    const errors = {};

    if (!formData.firstName || formData.firstName.length < 2)
      errors.firstName = t('contact.errorName');

    if (!formData.lastName || formData.lastName.length < 2)
      errors.lastName = t('contact.errorLastName');

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!formData.email || !emailRegex.test(formData.email))
      errors.email = t('contact.errorEmail');

    const phoneRegex = /^[+]?[0-9\s\-()]{8,15}$/;
    if (!formData.phone || !phoneRegex.test(formData.phone))
      errors.phone = t('contact.errorPhone');

    if (!formData.service)
      errors.service = t('contact.errorService');

    if (!formData.message || formData.message.length < 10)
      errors.message = t('contact.errorMessage');

    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    // Sanitize all inputs before sending
    const sanitizedData = {
      first_name: sanitizeInput(formData.firstName),
      last_name:  sanitizeInput(formData.lastName),
      email:      sanitizeInput(formData.email),
      phone:      sanitizeInput(formData.phone),
      service:    sanitizeInput(formData.service),
      message:    sanitizeInput(formData.message)
    };

    // Save to Supabase
    try {
      const { error } = await supabase.from('contacts').insert([sanitizedData]);
      if (error) console.error('Supabase error:', error);
    } catch (error) {
      console.error('Error:', error);
    }

    // WhatsApp redirect
    const message = `Bonjour, je m'appelle ${sanitizedData.first_name} ${sanitizedData.last_name}.
Email: ${sanitizedData.email}
Téléphone: ${sanitizedData.phone}
Service demandé: ${sanitizedData.service}
Message: ${sanitizedData.message}`;

    window.open(`https://wa.me/212666571808?text=${encodeURIComponent(message)}`, '_blank');

    // Reset form
    setFormData({ firstName: '', lastName: '', email: '', phone: '', service: '', message: '' });
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-black pt-16 md:pt-20">
      {/* Section Header */}
      <section className="py-12 md:py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            {/* Badge */}
            <div className="inline-block px-4 md:px-6 py-2 border-2 border-[#84cc16] rounded-full mb-6 md:mb-8">
              <span className="text-[#84cc16] text-xs md:text-sm font-semibold tracking-wider uppercase">
                CONTACT
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-center mb-6 md:mb-8">
              {i18n.language === 'fr' ? (
                <>
                  <span className="text-white">Rejoignez-nous pour </span>
                  <span className="text-[#84cc16]">créer</span>
                  <span className="text-white"> quelque chose de</span>
                  <br />
                  <span className="text-[#84cc16]">génial</span>
                </>
              ) : (
                <>
                  <span className="text-white">Join us in </span>
                  <span className="text-[#84cc16]">creating</span>
                  <span className="text-white"> something</span>
                  <br />
                  <span className="text-[#84cc16]">great</span>
                </>
              )}
            </h1>
          </motion.div>

          {/* Main Content - Two Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto">
            {/* LEFT COLUMN - Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* First Name */}
                <div>
                  <input
                    type="text"
                    name="firstName"
                    placeholder={t('contact.formFirstName')}
                    value={formData.firstName}
                    onChange={handleChange}
                    className={`w-full px-6 py-4 bg-[#111111] border ${
                      errors.firstName ? 'border-red-500' : 'border-gray-800'
                    } rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#84cc16] transition-colors`}
                  />
                  {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
                </div>

                {/* Last Name */}
                <div>
                  <input
                    type="text"
                    name="lastName"
                    placeholder={t('contact.formLastName')}
                    value={formData.lastName}
                    onChange={handleChange}
                    className={`w-full px-6 py-4 bg-[#111111] border ${
                      errors.lastName ? 'border-red-500' : 'border-gray-800'
                    } rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#84cc16] transition-colors`}
                  />
                  {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
                </div>

                {/* Email */}
                <div>
                  <input
                    type="email"
                    name="email"
                    placeholder={t('contact.formEmail')}
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-6 py-4 bg-[#111111] border ${
                      errors.email ? 'border-red-500' : 'border-gray-800'
                    } rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#84cc16] transition-colors`}
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>

                {/* Phone */}
                <div>
                  <input
                    type="tel"
                    name="phone"
                    placeholder={t('contact.formPhone')}
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full px-6 py-4 bg-[#111111] border ${
                      errors.phone ? 'border-red-500' : 'border-gray-800'
                    } rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#84cc16] transition-colors`}
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>

                {/* Project Type */}
                <div>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className={`w-full px-6 py-4 bg-[#111111] border ${
                      errors.service ? 'border-red-500' : 'border-gray-800'
                    } rounded-lg text-white focus:outline-none focus:border-[#84cc16] transition-colors`}
                  >
                    <option value="">{t('contact.selectService')}</option>
                    <option value="Mobile App">{t('contact.serviceMobile')}</option>
                    <option value="Web Development">{t('contact.serviceWeb')}</option>
                    <option value="E-commerce">{t('contact.serviceEcommerce')}</option>
                    <option value="Agentic AI">{t('contact.serviceAI')}</option>
                    <option value="Other">{t('contact.serviceOther')}</option>
                  </select>
                  {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service}</p>}
                </div>

                {/* Message */}
                <div>
                  <textarea
                    name="message"
                    placeholder={t('contact.formMessage')}
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className={`w-full px-6 py-4 bg-[#111111] border ${
                      errors.message ? 'border-red-500' : 'border-gray-800'
                    } rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#84cc16] transition-colors resize-none`}
                  />
                  {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-4 rounded-lg font-bold text-black transition-all ${
                    isSubmitting
                      ? 'bg-gray-500 cursor-not-allowed'
                      : 'bg-[#84cc16] hover:bg-[#65a30d] hover:scale-105'
                  }`}
                >
                  {isSubmitting ? t('contact.sending') : t('contact.formSend')}
                </button>
              </form>
            </motion.div>

            {/* RIGHT COLUMN - Contact Info Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="bg-[#111] rounded-2xl p-6 flex flex-col gap-6">
                {/* Address */}
                <div>
                  <h3 className="text-white font-bold text-lg mb-1">{t('contact.addressTitle')}</h3>
                  <p className="text-gray-400 text-sm">{t('contact.info.address')}</p>
                </div>

                {/* Contact */}
                <div>
                  <h3 className="text-white font-bold text-lg mb-1">Contact</h3>
                  <p className="text-gray-400 text-sm">Phone : {t('contact.info.phone')}</p>
                  <p className="text-gray-400 text-sm">Email : {t('contact.info.email')}</p>
                </div>

                {/* Open Time */}
                <div>
                  <h3 className="text-white font-bold text-lg mb-1">{t('contact.openTime')}</h3>
                  <p className="text-gray-400 text-sm">{t('contact.schedule')}</p>
                </div>

                {/* Stay Connected */}
                <div>
                  <h3 className="text-white font-bold text-lg mb-3">{t('contact.connectWith')}</h3>
                  <div className="flex gap-3">
                    <a
                      href="https://www.instagram.com/advanced__agency?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-[#84cc16] rounded-full flex items-center justify-center hover:bg-[#65a30d] transition-colors"
                    >
                      <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                      </svg>
                    </a>
                    <a
                      href="https://web.facebook.com/Advancedagencymaroc"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-[#84cc16] rounded-full flex items-center justify-center hover:bg-[#65a30d] transition-colors"
                    >
                      <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
