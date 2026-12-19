import React from 'react';
import { motion } from 'framer-motion';
import { FaBolt, FaBatteryFull, FaFire, FaShieldAlt, FaCheckCircle, FaFan } from 'react-icons/fa';
import Badge from '../ui/Badge';
import WhatsAppButton from '../ui/WhatsAppButton';
import { useAppContext } from '../../context/AppContext';

const accentStyles = {
  red: {
    ring: 'hover:border-crimson-500/60',
    chip: 'bg-crimson-500 text-white',
    bg: 'from-red-50 via-white to-sky-50',
  },
  blue: {
    ring: 'hover:border-blue-500/60',
    chip: 'bg-blue-600 text-white',
    bg: 'from-sky-50 via-white to-blue-50',
  },
  amber: {
    ring: 'hover:border-amber-500/60',
    chip: 'bg-amber-500 text-navy-950',
    bg: 'from-amber-50 via-white to-orange-50',
  },
};

const ProductCard = ({ product, index = 0 }) => {
  const { openProductModal } = useAppContext();
  const isCombo = product.category === 'combo';
  const theme = accentStyles[product.accentTheme] || accentStyles.blue;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: (index % 3) * 0.08 }}
      className={`bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl ${theme.ring} transition-all duration-300 group flex flex-col`}
    >
      {/* Top visual banner */}
      <div className={`relative bg-gradient-to-br ${theme.bg} p-4 pb-3 border-b border-gray-100`}>
        <div className="flex items-center justify-between gap-2 mb-2">
          <span
            className={`inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full ${
              isCombo ? theme.chip : 'bg-navy-900 text-electric-400'
            }`}
          >
            {isCombo ? (
              <FaFire className="w-3 h-3" />
            ) : product.category === 'inverter' ? (
              <FaBolt className="w-3 h-3" />
            ) : (
              <FaBatteryFull className="w-3 h-3" />
            )}
            {isCombo ? product.badge || 'Combo Offer' : product.category === 'inverter' ? 'Inverter' : 'Battery'}
          </span>

          {product.loadCapacity && (
            <span className="inline-flex items-center gap-1 bg-navy-900 text-electric-400 text-[11px] font-bold px-2.5 py-1 rounded-full">
              <FaFan className="w-3 h-3" /> {product.loadCapacity}
            </span>
          )}
        </div>

        <div className="relative h-44 sm:h-48 flex items-center justify-center rounded-xl overflow-hidden">
          <img
            src={product.imageUrl || '/images/combo-luminous-luminous.jpg'}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Price Pill floating cleanly */}
        {product.priceLabel && (
          <div className="mt-2 flex items-center justify-between gap-2">
            <div className="inline-flex items-center bg-offer-gradient text-white font-extrabold text-base sm:text-lg px-4 py-1.5 rounded-full shadow-md">
              {isCombo ? product.priceLabel : product.priceLabel}
            </div>
            {isCombo && (
              <span className="text-[11px] font-semibold text-gray-500">*T&C Apply</span>
            )}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex flex-wrap items-center gap-1.5 mb-2">
          <Badge className="bg-navy-900/5 text-navy-900 border-navy-900/15 text-[11px]">
            {product.brand}
          </Badge>
          {product.inverterBrand && product.inverterBrand !== product.brand && (
            <Badge className="bg-blue-50 text-blue-700 border-blue-200 text-[11px]">
              + {product.inverterBrand}
            </Badge>
          )}
        </div>

        <h3 className="text-navy-900 font-extrabold text-base leading-snug mb-1.5 group-hover:text-crimson-600 transition-colors">
          {product.name}
        </h3>

        {product.batteryModel && (
          <p className="text-xs text-gray-500 mb-3 leading-relaxed">
            {product.batteryModel}
            {product.inverterModel ? ` + ${product.inverterModel}` : ''}
          </p>
        )}

        {/* Dual warranty pills for combos, single for individual */}
        {isCombo ? (
          <div className="grid grid-cols-2 gap-2 mb-4">
            <div className="bg-green-50 border border-green-200 rounded-xl px-3 py-2">
              <div className="flex items-center gap-1 text-[10px] font-bold uppercase text-green-700 tracking-wide">
                <FaCheckCircle className="w-3 h-3 flex-shrink-0" /> Battery
              </div>
              <div className="text-xs font-extrabold text-navy-900 mt-0.5">
                {product.batteryWarranty.replace(' Warranty', '')}
              </div>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-xl px-3 py-2">
              <div className="flex items-center gap-1 text-[10px] font-bold uppercase text-blue-700 tracking-wide">
                <FaShieldAlt className="w-3 h-3 flex-shrink-0" /> Inverter
              </div>
              <div className="text-xs font-extrabold text-navy-900 mt-0.5">
                {product.inverterWarranty.replace(' Warranty', '')}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2 mb-4">
            {product.capacity && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-navy-900 bg-gray-100 px-2.5 py-1 rounded-lg">
                <FaBolt className="w-3 h-3 text-saffron-500" /> {product.capacity}
              </span>
            )}
            {product.warranty && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-green-700 bg-green-50 border border-green-200 px-2.5 py-1 rounded-lg">
                <FaShieldAlt className="w-3 h-3" /> {product.warranty}
              </span>
            )}
          </div>
        )}

        <p className="text-gray-600 text-xs leading-relaxed mb-5 flex-1 line-clamp-2">
          {product.description}
        </p>

        {/* Actions */}
        <div className="flex gap-2 mt-auto">
          <WhatsAppButton
            product={product}
            variant="button"
            className="flex-1 justify-center py-2.5 px-3 text-xs rounded-xl"
          />
          <button
            onClick={() => openProductModal(product)}
            className="flex-1 text-xs font-bold text-navy-900 bg-electric-400/20 border border-electric-400 hover:bg-electric-400 rounded-xl px-3 py-2.5 transition-all duration-200 cursor-pointer"
          >
            View Details
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
