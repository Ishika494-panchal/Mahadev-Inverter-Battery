import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaBolt,
  FaShieldAlt,
  FaHandshake,
  FaArrowRight,
  FaMapMarkerAlt,
  FaFire,
  FaPhoneAlt,
  FaCheckCircle,
} from 'react-icons/fa';
import SectionHeader from '../components/ui/SectionHeader';
import { BUSINESS_INFO, BRANDS } from '../data/products';

const VALUES = [
  {
    icon: FaShieldAlt,
    title: 'Genuine Warranty Products',
    desc: 'Every combo carries genuine manufacturer warranty — up to 78 months on batteries and 36 months on inverters.',
  },
  {
    icon: FaHandshake,
    title: '100% भरोसा (Honest Advice)',
    desc: 'We recommend the right AH battery and Watt inverter for your real load so you get maximum value without overspending.',
  },
  {
    icon: FaBolt,
    title: 'Fast Charge & High Performance',
    desc: 'Reliable tubular batteries and modern digital inverters built to handle Indian summers and frequent power cuts.',
  },
  {
    icon: FaCheckCircle,
    title: 'Local Godadra Support',
    desc: 'Conveniently located near Madhav Shopping Center in Godadra, Surat for easy in-store support and warranty assistance.',
  },
];

const STATS = [
  { icon: FaFire, label: 'Ready Combo Offers', value: '6' },
  { icon: FaShieldAlt, label: 'Max Battery Warranty', value: '78 Mo.' },
  { icon: FaBolt, label: 'Inverter Warranty', value: '36 Mo.' },
  { icon: FaMapMarkerAlt, label: 'Location', value: 'Godadra, Surat' },
];

const AboutPage = () => {
  return (
    <div className="pt-[100px]">
      {/* Hero */}
      <section className="bg-hero-gradient section-padding">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="max-w-3xl"
          >
            <span className="font-hindi inline-block text-electric-300 font-bold text-xs mb-3">
              {BUSINESS_INFO.mantra}
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-white mb-5 leading-tight">
              Powering Godadra, Surat with{' '}
              <span className="gradient-text">Trust & Performance</span>
            </h1>
            <p className="font-hindi text-electric-200 font-semibold text-lg mb-3">
              {BUSINESS_INFO.taglineHindi}
            </p>
            <p className="text-gray-300 text-base md:text-lg leading-relaxed">
              Mahadev Inverter and Battery provides dependable, warranty-backed inverter and tubular
              battery combos for homes, shops, and offices across Godadra and Surat.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-12 border-b border-gray-200">
        <div className="container-max px-4 md:px-8 lg:px-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {STATS.map(({ icon: Icon, label, value }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.08 }}
                className="text-center p-5 rounded-2xl bg-slate-50 border border-gray-200"
              >
                <Icon className="w-6 h-6 text-crimson-500 mx-auto mb-2" />
                <div className="text-2xl sm:text-3xl font-black text-navy-900 mb-1">{value}</div>
                <div className="text-gray-600 text-xs font-medium">{label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story + Flyer visual */}
      <section className="section-padding bg-white">
        <div className="container-max grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="section-tag-light">About Our Shop</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-navy-900 mb-5">
              Built on Quality, Clarity & Fair Combo Pricing
            </h2>
            <div className="space-y-4 text-gray-600 text-sm sm:text-base leading-relaxed">
              <p>
                At <strong>Mahadev Inverter and Battery</strong>, we make choosing backup power simple.
                Instead of confusing quotes, we offer clear, ready-to-install battery and inverter
                combos starting at <strong>Rs. 19,000/-</strong>.
              </p>
              <p>
                We stock top-performing sets from <strong>AUTOBAT EnerRed</strong> (Made in India HP
                High Performance tubular batteries), <strong>Luminous</strong> (EVO D inverters & Tall
                Tubular batteries), and <strong>Livfast</strong> (high-capacity 150 AH & 210 AH combos).
              </p>
              <p className="font-semibold text-navy-900">
                Visit us at: {BUSINESS_INFO.address}
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/products?category=combo" className="btn-primary text-sm">
                View Combo Offers <FaArrowRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href={`tel:${BUSINESS_INFO.phoneTel}`}
                className="inline-flex items-center gap-2 border-2 border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-electric-400 font-bold text-sm px-5 py-3 rounded-xl transition-colors"
              >
                <FaPhoneAlt className="w-3.5 h-3.5" /> {BUSINESS_INFO.phone}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-navy-900 rounded-3xl p-8 border border-navy-700 text-center"
          >
            <div className="w-20 h-20 bg-electric-400/15 border-2 border-electric-400/40 rounded-2xl flex items-center justify-center mx-auto mb-5">
              <FaBolt className="w-10 h-10 text-electric-400" />
            </div>
            <p className="font-hindi text-electric-300 font-bold text-xs mb-1">
              {BUSINESS_INFO.mantra}
            </p>
            <h3 className="text-white font-black text-2xl mb-2">{BUSINESS_INFO.name}</h3>
            <p className="text-gray-300 text-sm mb-6">{BUSINESS_INFO.address}</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {BRANDS.map((b) => (
                <span
                  key={b.id}
                  className="text-xs font-bold bg-electric-400/15 text-electric-300 border border-electric-400/30 px-3.5 py-1.5 rounded-full"
                >
                  {b.name}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-navy-900">
        <div className="container-max">
          <SectionHeader
            tag="Our Promise"
            title="What We Stand For"
            subtitle="Honest pricing, genuine manufacturer warranty, and long backup guarantee."
            light
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {VALUES.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="card-dark"
              >
                <div className="w-11 h-11 bg-electric-400/15 border border-electric-400/30 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-electric-400" />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-gradient-to-r from-electric-400 to-saffron-400 text-center">
        <div className="container-max">
          <h2 className="font-hindi text-3xl font-black text-navy-950 mb-3">
            ★ {BUSINESS_INFO.sloganHindi} ★
          </h2>
          <p className="text-navy-900 font-medium mb-7 max-w-lg mx-auto">
            Reach out to Mahadev Inverter and Battery in Godadra, Surat today.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              to="/products?category=combo"
              className="inline-flex items-center gap-2 bg-navy-950 text-electric-400 font-bold px-6 py-3 rounded-xl hover:bg-navy-800 transition-colors"
            >
              Browse Combos <FaArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-white text-navy-950 font-bold px-6 py-3 rounded-xl hover:bg-gray-100 transition-colors"
            >
              Contact & Directions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
