'use client';

import { useState } from 'react';

interface LeadFormProps {
  variant?: 'default' | 'property';
  propertyId?: string;
  propertyTitle?: string;
  className?: string;
}

export function LeadForm({ variant = 'default', propertyId, propertyTitle, className = '' }: LeadFormProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    interest: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          propertyId,
          propertyTitle,
          source: variant,
        }),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          interest: '',
          message: '',
        });
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  if (isSubmitted) {
    return (
      <div className={`bg-light-clay/30 p-12 text-center ${className}`}>
        <div className="max-w-md mx-auto">
          <div className="w-16 h-16 bg-orange/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-2xl text-charcoal mb-4">Thank You</h3>
          <p className="text-charcoal/60">
            We&apos;ve received your inquiry and will be in touch shortly. Our team is committed to providing you with exceptional service.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`space-y-6 ${className}`}>
      {variant === 'property' && propertyTitle && (
        <div className="bg-light-clay/30 p-4 mb-6">
          <p className="text-sm text-charcoal/60">Inquiring about:</p>
          <p className="text-charcoal font-medium">{propertyTitle}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="firstName" className="block text-sm text-charcoal/70 mb-2">
            First Name *
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-white border border-light-clay focus:border-charcoal outline-none transition-colors duration-300 text-charcoal"
            placeholder="John"
          />
        </div>
        <div>
          <label htmlFor="lastName" className="block text-sm text-charcoal/70 mb-2">
            Last Name *
          </label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-white border border-light-clay focus:border-charcoal outline-none transition-colors duration-300 text-charcoal"
            placeholder="Doe"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="email" className="block text-sm text-charcoal/70 mb-2">
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-white border border-light-clay focus:border-charcoal outline-none transition-colors duration-300 text-charcoal"
            placeholder="john@example.com"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm text-charcoal/70 mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-white border border-light-clay focus:border-charcoal outline-none transition-colors duration-300 text-charcoal"
            placeholder="+1 (555) 123-4567"
          />
        </div>
      </div>

      {variant === 'default' && (
        <div>
          <label htmlFor="interest" className="block text-sm text-charcoal/70 mb-2">
            Area of Interest
          </label>
          <select
            id="interest"
            name="interest"
            value={formData.interest}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-white border border-light-clay focus:border-charcoal outline-none transition-colors duration-300 text-charcoal"
          >
            <option value="">Select an option</option>
            <option value="properties-residential">Residential Properties</option>
            <option value="properties-commercial">Commercial Properties</option>
            <option value="management">Property Management</option>
            <option value="investment">Investment Opportunities</option>
            <option value="other">Other Inquiry</option>
          </select>
        </div>
      )}

      <div>
        <label htmlFor="message" className="block text-sm text-charcoal/70 mb-2">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={4}
          className="w-full px-4 py-3 bg-white border border-light-clay focus:border-charcoal outline-none transition-colors duration-300 text-charcoal resize-none"
          placeholder="Tell us about your requirements..."
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'Sending...' : 'Submit Inquiry'}
      </button>

      <p className="text-xs text-charcoal/40 text-center">
        By submitting this form, you agree to our Privacy Policy and consent to being contacted regarding your inquiry.
      </p>
    </form>
  );
}
