import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaDownload, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import { useAppContext } from '../../context/AppContext';
import { BUSINESS_INFO } from '../../data/products';
import { buildGeneralWhatsAppUrl } from '../../utils/helpers';

const FlyerModal = () => {
  const { flyerOpen, closeFlyerModal } = useAppContext();

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') closeFlyerModal();
    };
    if (flyerOpen) {
      window.addEventListener('keydown', handleKey);
    }
    return () => window.removeEventListener('keydown', handleKey);
  }, [flyerOpen, closeFlyerModal]);

  return (
    <AnimatePresence>
      {flyerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeFlyerModal}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="pointer-events-auto bg-navy-900 border border-navy-700 rounded-2xl max-w-2xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-navy-700 bg-navy-950">
                <div>
                  <h3 className="text-white font-bold text-sm sm:text-base">
                    Official Combo Rate Card — Mahadev Inverter & Battery
                  </h3>
                  <p className="text-gray-400 text-xs">{BUSINESS_INFO.disclaimer}</p>
                </div>
                <button
                  onClick={closeFlyerModal}
                  aria-label="Close flyer"
                  className="text-gray-400 hover:text-white p-2 rounded-lg hover:bg-navy-800 transition-colors"
                >
                  <FaTimes className="w-5 h-5" />
                </button>
              </div>

              <div className="overflow-y-auto bg-navy-950/60 p-3 flex justify-center">
                <img
                  src={BUSINESS_INFO.flyerImage}
                  alt="Mahadev Inverter and Battery Official Combo Offer Flyer"
                  className="w-full max-w-lg rounded-xl border border-navy-700 shadow-lg object-contain"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 border-t border-navy-700 bg-navy-950">
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={`tel:${BUSINESS_INFO.phoneTel}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold bg-electric-400 text-navy-900 px-3.5 py-2 rounded-lg hover:bg-electric-300 transition-colors"
                  >
                    <FaPhoneAlt className="w-3 h-3" /> {BUSINESS_INFO.phone}
                  </a>
                  <a
                    href={buildGeneralWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold bg-green-500 text-white px-3.5 py-2 rounded-lg hover:bg-green-400 transition-colors"
                  >
                    <FaWhatsapp className="w-3.5 h-3.5" /> WhatsApp
                  </a>
                </div>
                <a
                  href={BUSINESS_INFO.flyerImage}
                  download="Mahadev-Inverter-Battery-Offers.jpg"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-300 hover:text-electric-400 border border-navy-700 px-3 py-2 rounded-lg transition-colors"
                >
                  <FaDownload className="w-3 h-3" /> Download Flyer
                </a>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default FlyerModal;
