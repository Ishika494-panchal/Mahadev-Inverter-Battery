import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaTimes,
  FaBolt,
  FaBatteryFull,
  FaFire,
  FaShieldAlt,
  FaTools,
  FaCheck,
  FaPhoneAlt,
  FaFan,
  FaTag,
} from 'react-icons/fa';
import { useAppContext } from '../../context/AppContext';
import { BUSINESS_INFO } from '../../data/products';
import Badge from '../ui/Badge';
import WhatsAppButton from '../ui/WhatsAppButton';

const ProductModal = () => {
  const { productModal, closeProductModal } = useAppContext();

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') closeProductModal();
    };
    if (productModal) window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [productModal, closeProductModal]);

  const isCombo = productModal?.category === 'combo';

  return (
    <AnimatePresence>
      {productModal && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeProductModal}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm"
          />
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="pointer-events-auto bg-navy-900 border border-navy-700 rounded-2xl max-w-xl w-full max-h-[92vh] overflow-y-auto shadow-2xl">
              {/* Header */}
              <div className="relative p-5 border-b border-navy-700 bg-navy-950">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-xl bg-electric-400/15 border border-electric-400/35 flex items-center justify-center flex-shrink-0">
                    {isCombo ? (
                      <FaFire className="w-5 h-5 text-electric-400" />
                    ) : productModal.category === 'inverter' ? (
                      <FaBolt className="w-5 h-5 text-electric-400" />
                    ) : (
                      <FaBatteryFull className="w-5 h-5 text-electric-400" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="text-white font-bold text-lg leading-snug">
                      {productModal.name}
                    </h2>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      <Badge variant="brand">{productModal.brand}</Badge>
                      {productModal.inverterBrand &&
                        productModal.inverterBrand !== productModal.brand && (
                          <Badge variant="category">+ {productModal.inverterBrand}</Badge>
                        )}
                      <Badge variant={isCombo ? 'combo' : 'category'}>
                        {isCombo
                          ? 'Combo Offer'
                          : productModal.category === 'inverter'
                          ? 'Inverter'
                          : 'Battery'}
                      </Badge>
                    </div>
                  </div>
                  <button
                    onClick={closeProductModal}
                    aria-label="Close details"
                    className="text-gray-400 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-navy-800"
                  >
                    <FaTimes className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Product image */}
              {productModal.imageUrl && (
                <div className="bg-gradient-to-br from-slate-50 to-sky-100 px-6 py-4 flex items-center justify-between gap-4 border-b border-navy-700">
                  <img
                    src={productModal.imageUrl}
                    alt={productModal.name}
                    className="w-full max-h-52 object-contain"
                  />
                </div>
              )}

              {/* Body */}
              <div className="p-6 space-y-5">
                {/* Price Banner */}
                {productModal.priceLabel && (
                  <div className="flex flex-wrap items-center justify-between gap-3 bg-navy-800 border border-navy-700 rounded-xl p-4">
                    <div>
                      <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">
                        {isCombo ? 'Combo Offer Price' : 'Pricing Info'}
                      </span>
                      <div className="text-2xl font-extrabold text-electric-400">
                        {productModal.priceLabel}
                      </div>
                    </div>
                    <span className="text-xs text-gray-400">{BUSINESS_INFO.disclaimer}</span>
                  </div>
                )}

                {/* Specifications */}
                <div>
                  <h3 className="text-electric-400 text-xs font-semibold uppercase tracking-widest mb-3">
                    Specifications & Warranty
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {productModal.capacity && (
                      <div className="bg-navy-800 border border-navy-700 rounded-xl p-3">
                        <span className="flex items-center gap-1.5 text-gray-400 text-xs mb-1">
                          <FaTag className="w-3 h-3 text-electric-400" /> Capacity
                        </span>
                        <p className="text-white font-semibold text-sm">{productModal.capacity}</p>
                      </div>
                    )}
                    {productModal.technology && (
                      <div className="bg-navy-800 border border-navy-700 rounded-xl p-3">
                        <span className="flex items-center gap-1.5 text-gray-400 text-xs mb-1">
                          <FaTools className="w-3 h-3 text-electric-400" /> Type / Technology
                        </span>
                        <p className="text-white font-semibold text-sm">{productModal.technology}</p>
                      </div>
                    )}
                    {productModal.batteryWarranty && (
                      <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-3">
                        <span className="flex items-center gap-1.5 text-green-300 text-xs mb-1">
                          <FaShieldAlt className="w-3 h-3" /> Battery Warranty
                        </span>
                        <p className="text-white font-bold text-sm">
                          {productModal.batteryWarranty}
                        </p>
                      </div>
                    )}
                    {productModal.inverterWarranty && (
                      <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-3">
                        <span className="flex items-center gap-1.5 text-blue-300 text-xs mb-1">
                          <FaShieldAlt className="w-3 h-3" /> Inverter Warranty
                        </span>
                        <p className="text-white font-bold text-sm">
                          {productModal.inverterWarranty}
                        </p>
                      </div>
                    )}
                    {!productModal.batteryWarranty && productModal.warranty && (
                      <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-3 sm:col-span-2">
                        <span className="flex items-center gap-1.5 text-green-300 text-xs mb-1">
                          <FaShieldAlt className="w-3 h-3" /> Warranty
                        </span>
                        <p className="text-white font-bold text-sm">{productModal.warranty}</p>
                      </div>
                    )}
                    {productModal.loadCapacity && (
                      <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3 sm:col-span-2">
                        <span className="flex items-center gap-1.5 text-amber-300 text-xs mb-1">
                          <FaFan className="w-3 h-3" /> Load Capacity (As per flyer)
                        </span>
                        <p className="text-white font-bold text-sm">{productModal.loadCapacity}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Description */}
                {productModal.description && (
                  <div>
                    <h3 className="text-electric-400 text-xs font-semibold uppercase tracking-widest mb-2">
                      Overview
                    </h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {productModal.description}
                    </p>
                  </div>
                )}

                {/* Features */}
                {productModal.features && productModal.features.length > 0 && (
                  <div>
                    <h3 className="text-electric-400 text-xs font-semibold uppercase tracking-widest mb-3">
                      Key Highlights
                    </h3>
                    <ul className="space-y-2">
                      {productModal.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-gray-200 text-sm">
                          <FaCheck className="w-3.5 h-3.5 text-electric-400 flex-shrink-0 mt-1" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* CTA */}
                <div className="pt-3 border-t border-navy-700 space-y-2.5">
                  <WhatsAppButton
                    product={productModal}
                    variant="button"
                    className="w-full justify-center py-3 rounded-xl"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={`tel:${BUSINESS_INFO.phoneTel}`}
                      className="flex items-center justify-center gap-1.5 bg-electric-400 hover:bg-electric-300 text-navy-900 font-bold text-xs py-2.5 px-3 rounded-xl transition-colors"
                    >
                      <FaPhoneAlt className="w-3 h-3" /> Call {BUSINESS_INFO.phone}
                    </a>
                    <a
                      href={`tel:${BUSINESS_INFO.secondaryPhoneTel}`}
                      className="flex items-center justify-center gap-1.5 bg-navy-800 hover:bg-navy-700 text-white border border-navy-600 font-semibold text-xs py-2.5 px-3 rounded-xl transition-colors"
                    >
                      <FaPhoneAlt className="w-3 h-3 text-electric-400" /> Call {BUSINESS_INFO.secondaryPhone}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProductModal;
