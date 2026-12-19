import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { buildWhatsAppUrl, buildGeneralWhatsAppUrl } from '../../utils/helpers';

/**
 * WhatsApp button — two modes:
 * 1. product prop → product-specific enquiry
 * 2. No prop → floating global button
 */
const WhatsAppButton = ({ product, variant = 'icon', className = '' }) => {
  const url = product ? buildWhatsAppUrl(product) : buildGeneralWhatsAppUrl();

  if (variant === 'floating') {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-400 
                    rounded-full flex items-center justify-center shadow-lg 
                    hover:shadow-green-500/40 hover:scale-110 transition-all duration-300 ${className}`}
      >
        <FaWhatsapp className="w-7 h-7 text-white" />
      </a>
    );
  }

  if (variant === 'button') {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-2 bg-green-500 hover:bg-green-400 text-white 
                    font-semibold px-5 py-2.5 rounded-lg transition-all duration-200 
                    hover:-translate-y-0.5 hover:shadow-lg text-sm ${className}`}
      >
        <FaWhatsapp className="w-4 h-4" />
        Enquire on WhatsApp
      </a>
    );
  }

  // Default: icon-only small button (used on product cards)
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp"
      className={`inline-flex items-center gap-1.5 bg-green-500/10 hover:bg-green-500 
                  text-green-400 hover:text-white border border-green-500/30 hover:border-green-500
                  font-medium px-3 py-1.5 rounded-lg transition-all duration-200 text-xs ${className}`}
    >
      <FaWhatsapp className="w-3.5 h-3.5" />
      WhatsApp
    </a>
  );
};

export default WhatsAppButton;

