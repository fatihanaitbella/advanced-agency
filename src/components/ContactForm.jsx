import { useState } from 'react';
import { useTranslation } from 'react-i18next';

const ContactForm = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    projectType: '',
    message: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'Required';
    }
    
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Required';
    }
    
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Build WhatsApp message
    const message = `Bonjour, je m'appelle ${formData.firstName} ${formData.lastName}.
Email: ${formData.email}
Téléphone: ${formData.phone}
Service demandé: ${formData.projectType || 'Non spécifié'}
Message: ${formData.message || 'Aucun message'}`;

    // Open WhatsApp
    const whatsappUrl = `https://wa.me/212666571808?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');

    // Reset form
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      projectType: '',
      message: ''
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* First Name */}
        <div>
          <label htmlFor="firstName" className="block text-sm font-medium text-white mb-2">
            {t('contact.form.firstName')} *
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            className={`w-full px-4 py-3 bg-[#1a1a1a] border ${
              errors.firstName ? 'border-red-500' : 'border-gray-800'
            } rounded-lg text-white focus:outline-none focus:border-lime transition-colors`}
          />
          {errors.firstName && (
            <p className="mt-1 text-sm text-red-500">{errors.firstName}</p>
          )}
        </div>

        {/* Last Name */}
        <div>
          <label htmlFor="lastName" className="block text-sm font-medium text-white mb-2">
            {t('contact.form.lastName')} *
          </label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            className={`w-full px-4 py-3 bg-[#1a1a1a] border ${
              errors.lastName ? 'border-red-500' : 'border-gray-800'
            } rounded-lg text-white focus:outline-none focus:border-lime transition-colors`}
          />
          {errors.lastName && (
            <p className="mt-1 text-sm text-red-500">{errors.lastName}</p>
          )}
        </div>
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
          {t('contact.form.email')} *
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={`w-full px-4 py-3 bg-[#1a1a1a] border ${
            errors.email ? 'border-red-500' : 'border-gray-800'
          } rounded-lg text-white focus:outline-none focus:border-lime transition-colors`}
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-500">{errors.email}</p>
        )}
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-white mb-2">
          {t('contact.form.phone')} *
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className={`w-full px-4 py-3 bg-[#1a1a1a] border ${
            errors.phone ? 'border-red-500' : 'border-gray-800'
          } rounded-lg text-white focus:outline-none focus:border-lime transition-colors`}
        />
        {errors.phone && (
          <p className="mt-1 text-sm text-red-500">{errors.phone}</p>
        )}
      </div>

      {/* Project Type */}
      <div>
        <label htmlFor="projectType" className="block text-sm font-medium text-white mb-2">
          {t('contact.form.projectType')}
        </label>
        <select
          id="projectType"
          name="projectType"
          value={formData.projectType}
          onChange={handleChange}
          className="w-full px-4 py-3 bg-[#1a1a1a] border border-gray-800 rounded-lg text-white focus:outline-none focus:border-lime transition-colors"
        >
          <option value="">Select...</option>
          <option value={t('contact.form.projectTypes.mobile')}>{t('contact.form.projectTypes.mobile')}</option>
          <option value={t('contact.form.projectTypes.web')}>{t('contact.form.projectTypes.web')}</option>
          <option value={t('contact.form.projectTypes.ecommerce')}>{t('contact.form.projectTypes.ecommerce')}</option>
          <option value={t('contact.form.projectTypes.ai')}>{t('contact.form.projectTypes.ai')}</option>
          <option value={t('contact.form.projectTypes.other')}>{t('contact.form.projectTypes.other')}</option>
        </select>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-white mb-2">
          {t('contact.form.message')}
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={5}
          className="w-full px-4 py-3 bg-[#1a1a1a] border border-gray-800 rounded-lg text-white focus:outline-none focus:border-lime transition-colors resize-none"
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full bg-lime hover:bg-lime-dark text-black font-bold py-4 rounded-lg transition-all hover:scale-105"
      >
        {t('contact.form.submit')}
      </button>
    </form>
  );
};

export default ContactForm;
