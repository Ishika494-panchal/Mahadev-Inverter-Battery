import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaBolt,
  FaBatteryFull,
  FaArrowRight,
  FaShieldAlt,
  FaHome,
  FaTachometerAlt,
  FaPhoneAlt,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaImage,
  FaFire,
} from 'react-icons/fa';
import SectionHeader from '../components/ui/SectionHeader';
import ProductCard from '../components/ui/ProductCard';
import {
  BUSINESS_INFO,
  BRANDS,
  COMBO_OFFERS,
  TRUST_HIGHLIGHTS,
} from '../data/products';
import { buildGeneralWhatsAppUrl, buildWhatsAppUrl } from '../utils/helpers';
import { useAppContext } from '../context/AppContext';

const TRUST_ICONS = [
  { icon: FaHome, iconBg: 'bg-blue-500/15 text-blue-600' },
  { icon: FaShieldAlt, iconBg: 'bg-green-500/15 text-green-600' },
  { icon: FaBolt, iconBg: 'bg-crimson-500/15 text-crimson-600' },
  { icon: FaBatteryFull, iconBg: 'bg-emerald-500/15 text-emerald-600' },
  { icon: FaTachometerAlt, iconBg: 'bg-sky-500/15 text-sky-600' },
];

// ─────────────────────── Hero Section ───────────────────────
const HeroSection = () => {
  const { openFlyerModal } = useAppContext();

  return (
    <section className="relative min-h-[92vh] bg-navy-950 flex items-center overflow-hidden pt-28 pb-16">
      {/* Background image with dark gradient scrim */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="/images/hero-banner.jpg"
          alt="Mahadev Inverter and Battery setup"
          className="w-full h-full object-cover object-right opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/40" />
      </div>

      <div className="container-max px-4 md:px-8 lg:px-16 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left copy */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex flex-wrap items-center gap-2.5 mb-5"
            >
              <span className="font-hindi inline-flex items-center gap-2 bg-crimson-600/90 border border-electric-400/40 text-electric-200 font-bold text-xs px-4 py-1.5 rounded-full">
                {BUSINESS_INFO.mantra}
              </span>
              <span className="inline-flex items-center gap-1.5 bg-electric-400/15 border border-electric-400/40 text-electric-300 font-semibold text-xs px-3.5 py-1.5 rounded-full">
                <FaMapMarkerAlt className="w-3 h-3" /> Godadra, Surat
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.08] tracking-tight mb-4"
            >
              Mahadev{' '}
              <span className="gradient-text block sm:inline">
                Inverter & Battery
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="font-hindi text-xl sm:text-2xl font-bold text-electric-200 mb-3"
            >
              {BUSINESS_INFO.taglineHindi}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22 }}
              className="text-gray-300 text-base sm:text-lg leading-relaxed mb-7 max-w-xl"
            >
              {BUSINESS_INFO.taglineEnglish}. Complete branded inverter + tubular battery combos
              from <strong className="text-white">Luminous</strong>,{' '}
              <strong className="text-white">AUTOBAT EnerRed</strong> &{' '}
              <strong className="text-white">Livfast</strong> with up to{' '}
              <strong className="text-electric-400">78 Months Battery Warranty</strong>.
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="flex flex-wrap gap-3 mb-7"
            >
              <a href="#combos" className="btn-primary text-sm sm:text-base px-7 py-3.5">
                <FaFire className="w-4 h-4" /> Explore 6 Combo Offers
              </a>
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold px-6 py-3.5 rounded-xl transition-all text-sm sm:text-base shadow-lg hover:-translate-y-0.5"
              >
                <FaWhatsapp className="w-5 h-5" /> WhatsApp Order
              </a>
              <button
                onClick={openFlyerModal}
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/25 font-semibold px-5 py-3.5 rounded-xl transition-all text-sm cursor-pointer"
              >
                <FaImage className="w-4 h-4 text-electric-400" /> Offer Flyer
              </button>
            </motion.div>

            {/* Quick Phone numbers */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.35 }}
              className="flex flex-wrap items-center gap-4 text-sm text-gray-300"
            >
              <a
                href={`tel:${BUSINESS_INFO.phoneTel}`}
                className="flex items-center gap-2 font-bold text-white hover:text-electric-400 transition-colors"
              >
                <span className="w-8 h-8 rounded-lg bg-electric-400/15 border border-electric-400/30 flex items-center justify-center text-electric-400">
                  <FaPhoneAlt className="w-3.5 h-3.5" />
                </span>
                {BUSINESS_INFO.phoneFormatted}
              </a>
              <a
                href={`tel:${BUSINESS_INFO.secondaryPhoneTel}`}
                className="flex items-center gap-2 font-bold text-white hover:text-electric-400 transition-colors"
              >
                <span className="w-8 h-8 rounded-lg bg-electric-400/15 border border-electric-400/30 flex items-center justify-center text-electric-400">
                  <FaPhoneAlt className="w-3.5 h-3.5" />
                </span>
                {BUSINESS_INFO.secondaryPhoneFormatted}
              </a>
            </motion.div>
          </div>

          {/* Right Quick Deal Snapshot Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="lg:col-span-5"
          >
            <div className="bg-navy-900/85 backdrop-blur-md border border-electric-400/30 rounded-3xl p-6 shadow-2xl">
              <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-navy-700">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-electric-400">
                    Official Offer Rates
                  </span>
                  <h2 className="text-white font-extrabold text-xl">
                    Combos Starting at{' '}
                    <span className="text-electric-400">Rs. 19,000/-</span>
                  </h2>
                </div>
                <span className="bg-crimson-500 text-white text-[10px] font-black uppercase px-2.5 py-1 rounded-full">
                  6 Deals
                </span>
              </div>

              <div className="space-y-3">
                {[
                  {
                    label: 'AUTOBAT EnerRed + Luminous',
                    detail: '150 AH / 200 AH • 78 Mo. Battery Warranty',
                    price: 'From ₹19,000/-',
                    color: 'bg-red-500/15 border-red-400/30 text-red-200',
                  },
                  {
                    label: 'Livfast Battery + Inverter',
                    detail: '150 AH / 210 AH • Up to 60 Mo. Warranty',
                    price: 'From ₹20,000/-',
                    color: 'bg-amber-500/15 border-amber-400/30 text-amber-200',
                  },
                  {
                    label: 'Luminous + Luminous Set',
                    detail: '150 AH / 200 AH Tall Tubular • 48 Mo.',
                    price: 'From ₹21,000/-',
                    color: 'bg-blue-500/15 border-blue-400/30 text-blue-200',
                  },
                ].map((item) => (
                  <a
                    key={item.label}
                    href="#combos"
                    className={`flex items-center justify-between gap-3 rounded-2xl border p-3.5 hover:scale-[1.01] transition-transform ${item.color}`}
                  >
                    <div>
                      <p className="text-white font-bold text-sm">{item.label}</p>
                      <p className="text-xs opacity-85 mt-0.5">{item.detail}</p>
                    </div>
                    <span className="bg-navy-950/70 text-electric-300 font-extrabold text-xs px-3 py-1.5 rounded-full whitespace-nowrap">
                      {item.price}
                    </span>
                  </a>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-navy-700 flex items-center justify-between text-xs text-gray-400">
                <span>All inverters: 36 Months Warranty</span>
                <span className="text-electric-300 font-semibold">*T&C Apply</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// ─────────────────────── Trust Strip (5 Flyer Badges) ───────────────────────
const TrustStrip = () => (
  <section className="bg-white border-b border-gray-200 py-8">
    <div className="container-max px-4 md:px-8 lg:px-16">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {TRUST_HIGHLIGHTS.map((item, idx) => {
          const { icon: Icon, iconBg } = TRUST_ICONS[idx % TRUST_ICONS.length];
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="flex flex-col items-center text-center bg-gray-50 hover:bg-electric-400/10 border border-gray-200 hover:border-electric-400 rounded-2xl p-4 transition-all"
            >
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-2.5 ${iconBg}`}>
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-hindi text-navy-900 font-extrabold text-sm leading-snug">
                {item.title}
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">{item.subtitle}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

// ─────────────────────── Combo Offers Section ───────────────────────
const ComboOffersSection = () => {
  const [selectedBrand, setSelectedBrand] = useState('All');
  const { openFlyerModal } = useAppContext();

  const brandFilters = ['All', 'AUTOBAT EnerRed', 'Luminous', 'Livfast'];

  const visibleCombos =
    selectedBrand === 'All'
      ? COMBO_OFFERS
      : COMBO_OFFERS.filter(
          (c) => c.brand === selectedBrand || c.inverterBrand === selectedBrand
        );

  return (
    <section id="combos" className="section-padding bg-slate-50 scroll-mt-24">
      <div className="container-max">
        <SectionHeader
          tag="Official Combo Offers"
          title="Best Value Inverter + Battery Combos"
          subtitle="All prices and warranty periods are matched directly to our official store offer card in Godadra, Surat."
        />

        {/* Brand filter pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {brandFilters.map((bf) => (
            <button
              key={bf}
              onClick={() => setSelectedBrand(bf)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                selectedBrand === bf
                  ? 'bg-navy-900 text-electric-400 border-navy-900 shadow-md'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-navy-900 hover:text-navy-900'
              }`}
            >
              {bf === 'All' ? 'All 6 Combos' : bf}
            </button>
          ))}
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCombos.map((combo, i) => (
            <ProductCard key={combo.id} product={combo} index={i} />
          ))}
        </div>

        {/* Disclaimer + Flyer link */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white border border-gray-200 rounded-2xl px-6 py-4">
          <div className="flex items-center gap-3 text-sm">
            <span className="bg-crimson-500 text-white font-bold text-xs px-3 py-1 rounded-full">
              Note
            </span>
            <span className="text-gray-700 font-semibold font-hindi">
              {BUSINESS_INFO.disclaimer}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={openFlyerModal}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-crimson-600 hover:text-crimson-500 cursor-pointer"
            >
              <FaImage className="w-4 h-4" /> View Original Flyer
            </button>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-navy-900 hover:text-blue-700"
            >
              View Full Catalogue <FaArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─────────────────────── Comparison Table ───────────────────────
const ComboComparison = () => (
  <section className="section-padding bg-navy-900 text-white">
    <div className="container-max">
      <SectionHeader
        tag="Compare Deals"
        title="Quick Combo Comparison"
        subtitle="Compare capacity, warranties, and offer prices side by side to pick the right power backup."
        light
      />

      <div className="overflow-x-auto rounded-2xl border border-navy-700 bg-navy-950/60 shadow-2xl">
        <table className="w-full text-left border-collapse min-w-[780px]">
          <thead>
            <tr className="bg-navy-800 border-b border-navy-700 text-electric-400 text-xs uppercase tracking-wider">
              <th className="py-4 px-5 font-bold">Combo Set</th>
              <th className="py-4 px-4 font-bold">Battery</th>
              <th className="py-4 px-4 font-bold">Inverter</th>
              <th className="py-4 px-4 font-bold">Warranty (Bat / Inv)</th>
              <th className="py-4 px-4 font-bold">Load / Best For</th>
              <th className="py-4 px-4 font-bold">Offer Price*</th>
              <th className="py-4 px-5 font-bold text-right">Order</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy-800 text-sm">
            {COMBO_OFFERS.map((combo) => (
              <tr
                key={combo.id}
                className="hover:bg-navy-800/60 transition-colors"
              >
                <td className="py-4 px-5">
                  <p className="font-bold text-white">{combo.shortTitle}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{combo.badge}</p>
                </td>
                <td className="py-4 px-4 font-semibold text-gray-200">
                  {combo.batteryAh}
                </td>
                <td className="py-4 px-4 font-semibold text-gray-200">
                  {combo.inverterWatt}
                </td>
                <td className="py-4 px-4">
                  <span className="inline-flex items-center gap-1 text-green-300 font-bold text-xs bg-green-500/15 border border-green-500/30 px-2.5 py-1 rounded-full">
                    {combo.batteryWarranty.replace(' Warranty', '')}
                  </span>
                  <span className="mx-1 text-gray-500">/</span>
                  <span className="inline-flex items-center gap-1 text-blue-300 font-bold text-xs bg-blue-500/15 border border-blue-500/30 px-2.5 py-1 rounded-full">
                    {combo.inverterWarranty.replace(' Warranty', '')}
                  </span>
                </td>
                <td className="py-4 px-4 text-xs text-gray-300 font-medium">
                  {combo.loadCapacity || combo.bestFor}
                </td>
                <td className="py-4 px-4">
                  <span className="text-electric-400 font-extrabold text-base">
                    {combo.priceLabel}
                  </span>
                </td>
                <td className="py-4 px-5 text-right">
                  <a
                    href={buildWhatsAppUrl(combo)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-green-600 hover:bg-green-500 text-white font-bold text-xs px-3.5 py-2 rounded-lg transition-colors"
                  >
                    <FaWhatsapp className="w-3.5 h-3.5" /> Enquire
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-gray-400 mt-4 text-center">{BUSINESS_INFO.disclaimer}</p>
    </div>
  </section>
);

// ─────────────────────── Official Flyer & Store Preview ───────────────────────
const FlyerAndStoreSection = () => {
  const { openFlyerModal } = useAppContext();

  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Flyer card */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex justify-center"
          >
            <button
              onClick={openFlyerModal}
              className="group relative rounded-3xl overflow-hidden border-4 border-navy-900 shadow-2xl hover:shadow-electric-400/20 transition-all cursor-pointer max-w-md w-full"
            >
              <img
                src={BUSINESS_INFO.flyerImage}
                alt="Mahadev Inverter and Battery Official Flyer"
                className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-500"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/95 via-navy-950/60 to-transparent p-4 flex items-center justify-center">
                <span className="inline-flex items-center gap-2 bg-electric-400 text-navy-950 font-bold text-xs px-4 py-2 rounded-full shadow-lg">
                  <FaImage className="w-3.5 h-3.5" /> Click to View Full Size Flyer
                </span>
              </div>
            </button>
          </motion.div>

          {/* Store & Brands Info */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <span className="section-tag-light">Visit Our Store in Surat</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-navy-900 leading-tight mb-4">
              Trusted Brands. Honest Prices. Local Godadra Support.
            </h2>
            <p className="text-gray-600 text-base leading-relaxed mb-6">
              Whether you need backup for your <strong>home</strong>, <strong>shop</strong>, or{' '}
              <strong>office</strong>, we help you choose the right battery AH and inverter wattage
              so you never sit in the dark.
            </p>

            {/* Brand cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-7">
              {BRANDS.map((b) => (
                <Link
                  key={b.id}
                  to={`/products?brand=${encodeURIComponent(b.name.split(' ')[0])}`}
                  className="bg-slate-50 border border-gray-200 hover:border-crimson-500 rounded-xl p-4 transition-all group"
                >
                  <p className="text-navy-900 font-extrabold text-sm group-hover:text-crimson-600 transition-colors">
                    {b.name}
                  </p>
                  <p className="text-gray-500 text-xs mt-1">{b.tagline}</p>
                </Link>
              ))}
            </div>

            {/* Address + Contact box */}
            <div className="bg-navy-900 text-white rounded-2xl p-6 space-y-4">
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="w-5 h-5 text-electric-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-widest text-electric-400 font-bold mb-0.5">
                    Shop Address
                  </p>
                  <p className="font-semibold text-sm sm:text-base">{BUSINESS_INFO.address}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={`tel:${BUSINESS_INFO.phoneTel}`}
                  className="btn-primary text-xs sm:text-sm py-2.5 px-4"
                >
                  <FaPhoneAlt className="w-3.5 h-3.5" /> {BUSINESS_INFO.phoneFormatted}
                </a>
                <a
                  href={`tel:${BUSINESS_INFO.secondaryPhoneTel}`}
                  className="btn-secondary text-xs sm:text-sm py-2.5 px-4"
                >
                  <FaPhoneAlt className="w-3.5 h-3.5" /> {BUSINESS_INFO.secondaryPhoneFormatted}
                </a>
                <a
                  href={BUSINESS_INFO.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-colors"
                >
                  <FaMapMarkerAlt className="w-3.5 h-3.5 text-electric-400" /> Directions
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// ─────────────────────── Final CTA Banner ───────────────────────
const CTASection = () => (
  <section className="py-16 px-4 md:px-8 lg:px-16 bg-gradient-to-r from-electric-400 via-electric-300 to-saffron-400">
    <div className="container-max text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
      >
        <p className="font-hindi text-crimson-700 font-extrabold text-sm uppercase tracking-wider mb-2">
          {BUSINESS_INFO.mantra}
        </p>
        <h2 className="font-hindi text-3xl md:text-4xl font-black text-navy-950 mb-3">
          ★ {BUSINESS_INFO.sloganHindi} ★
        </h2>
        <p className="text-navy-900 font-medium text-base md:text-lg mb-8 max-w-2xl mx-auto">
          Call or WhatsApp us today for fast combo delivery & expert guidance in Godadra, Surat.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <a
            href={`tel:${BUSINESS_INFO.phoneTel}`}
            className="inline-flex items-center gap-2 bg-navy-950 hover:bg-navy-800 text-electric-400 font-bold px-7 py-3.5 rounded-xl transition-all shadow-xl"
          >
            <FaPhoneAlt className="w-4 h-4" /> Call {BUSINESS_INFO.phone}
          </a>
          <a
            href={buildGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold px-7 py-3.5 rounded-xl transition-all shadow-xl"
          >
            <FaWhatsapp className="w-5 h-5" /> Chat on WhatsApp
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-white text-navy-950 hover:bg-gray-100 font-bold px-6 py-3.5 rounded-xl transition-all shadow-md"
          >
            Visit Store <FaArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </motion.div>
    </div>
  </section>
);

const HomePage = () => {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <ComboOffersSection />
      <ComboComparison />
      <FlyerAndStoreSection />
      <CTASection />
    </>
  );
};

export default HomePage;
