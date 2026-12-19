import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable section header with tag, title, and optional subtitle.
 * @param {string} tag - small label above the title (e.g. "Our Products")
 * @param {string} title - main heading
 * @param {string} subtitle - optional paragraph below the title
 * @param {string} align - 'center' | 'left'
 * @param {boolean} light - use light (dark background) color scheme
 */
const SectionHeader = ({
  tag,
  title,
  subtitle,
  align = 'center',
  light = false,
  className = '',
}) => {
  return (
    <div className={`mb-12 ${align === 'center' ? 'text-center' : 'text-left'} ${className}`}>
      {tag && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="section-tag"
        >
          {tag}
        </motion.span>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className={`text-3xl md:text-4xl font-bold leading-tight ${
          light ? 'text-white' : 'text-navy-900'
        }`}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className={`mt-4 text-base md:text-lg max-w-2xl ${
            align === 'center' ? 'mx-auto' : ''
          } ${light ? 'text-gray-300' : 'text-gray-500'}`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
};

export default SectionHeader;

