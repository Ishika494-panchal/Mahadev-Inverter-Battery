import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBolt, FaBars, FaTimes, FaPhoneAlt, FaMapMarkerAlt, FaImage } from 'react-icons/fa';
import { BUSINESS_INFO } from '../../data/products';
import { useAppContext } from '../../context/AppContext';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Combo Offers', to: '/products?category=combo' },
  { label: 'All Products', to: '/products' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { openFlyerModal } = useAppContext();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40">
        {/* Top devotional & contact bar */}
        <div className="bg-crimson-600 text-white border-b border-crimson-500/50">
          <div className="container-max px-4 md:px-8 lg:px-16 h-9 flex items-center justify-between text-xs gap-2">
            <span className="font-hindi font-bold tracking-wide text-electric-200 whitespace-nowrap">
              {BUSINESS_INFO.mantra}
            </span>

            <div className="hidden md:flex items-center gap-4 text-white/95 font-medium">
              <a
                href={BUSINESS_INFO.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-electric-200 transition-colors"
              >
                <FaMapMarkerAlt className="w-3 h-3 text-electric-300" />
                {BUSINESS_INFO.shortAddress}
              </a>
              <span className="opacity-40">|</span>
              <a
                href={`tel:${BUSINESS_INFO.phoneTel}`}
                className="flex items-center gap-1 hover:text-electric-200 transition-colors font-semibold"
              >
                <FaPhoneAlt className="w-2.5 h-2.5 text-electric-300" />
                {BUSINESS_INFO.phone}
              </a>
              <span className="opacity-40">|</span>
              <a
                href={`tel:${BUSINESS_INFO.secondaryPhoneTel}`}
                className="flex items-center gap-1 hover:text-electric-200 transition-colors font-semibold"
              >
                {BUSINESS_INFO.secondaryPhone}
              </a>
            </div>

            <button
              onClick={openFlyerModal}
              className="flex items-center gap-1.5 font-semibold text-electric-200 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              <FaImage className="w-3 h-3" />
              <span className="hidden sm:inline">View Offer Flyer</span>
              <span className="sm:hidden">Flyer</span>
            </button>
          </div>
        </div>

        {/* Main navigation bar */}
        <div
          className={`transition-all duration-300 ${
            scrolled
              ? 'bg-navy-950/95 backdrop-blur-md shadow-xl shadow-black/25 border-b border-navy-700/70'
              : 'bg-navy-900/90 backdrop-blur-sm border-b border-white/10'
          }`}
        >
          <div className="container-max px-4 md:px-8 lg:px-16">
            <div className="flex items-center justify-between h-16 md:h-[70px]">
              {/* Logo */}
              <Link to="/" className="flex items-center gap-3 group">
                <div className="w-10 h-10 bg-gradient-to-br from-electric-400 to-saffron-400 rounded-xl flex items-center justify-center shadow-glow-yellow group-hover:scale-105 transition-transform">
                  <FaBolt className="w-5 h-5 text-navy-950" />
                </div>
                <div className="leading-tight">
                  <span className="text-white font-black text-base tracking-tight block">
                    Mahadev
                  </span>
                  <span className="text-electric-400 font-bold text-[11px] uppercase tracking-wider block">
                    Inverter & Battery
                  </span>
                </div>
              </Link>

              {/* Desktop Navigation */}
              <nav className="hidden lg:flex items-center gap-1">
                {NAV_LINKS.map((link) => {
                  const isComboLink = link.to.includes('category=combo');
                  const isProductsAll = link.to === '/products';
                  const active = isComboLink
                    ? location.pathname === '/products' && location.search.includes('category=combo')
                    : isProductsAll
                    ? location.pathname === '/products' && !location.search.includes('category=combo')
                    : location.pathname === link.to;

                  return (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                        active
                          ? 'text-electric-400 bg-electric-400/10'
                          : 'text-gray-200 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {link.label}
                    </NavLink>
                  );
                })}
              </nav>

              {/* CTA + Mobile Toggle */}
              <div className="flex items-center gap-2.5">
                <a
                  href={`tel:${BUSINESS_INFO.phoneTel}`}
                  className="hidden sm:inline-flex items-center gap-2 bg-electric-400 hover:bg-electric-300 text-navy-950 font-bold text-xs md:text-sm px-4 py-2.5 rounded-xl shadow-glow-yellow transition-all"
                >
                  <FaPhoneAlt className="w-3.5 h-3.5" />
                  <span>{BUSINESS_INFO.phone}</span>
                </a>

                {/* Mobile hamburger */}
                <button
                  onClick={() => setMenuOpen((v) => !v)}
                  aria-label="Toggle menu"
                  className="lg:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
                >
                  {menuOpen ? <FaTimes className="w-5 h-5" /> : <FaBars className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-50 bg-black/65 lg:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-navy-900 border-l border-navy-700 lg:hidden flex flex-col"
            >
              <div className="flex items-center justify-between p-5 border-b border-navy-700">
                <div>
                  <span className="font-hindi text-[11px] font-bold text-electric-400 block">
                    {BUSINESS_INFO.mantra}
                  </span>
                  <span className="text-white font-bold text-sm">Mahadev Inverter & Battery</span>
                </div>
                <button
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="text-gray-400 hover:text-white p-1"
                >
                  <FaTimes className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex-1 p-4 space-y-1">
                {NAV_LINKS.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={() => setMenuOpen(false)}
                    className="block px-4 py-3 rounded-xl text-sm font-semibold text-gray-200 hover:text-electric-400 hover:bg-white/5 transition-colors"
                  >
                    {link.label}
                  </NavLink>
                ))}
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    openFlyerModal();
                  }}
                  className="w-full text-left flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-electric-400 bg-electric-400/10 border border-electric-400/20 mt-3"
                >
                  <FaImage className="w-4 h-4" /> View Official Flyer
                </button>
              </nav>

              <div className="p-5 border-t border-navy-700 space-y-2.5 bg-navy-950">
                <p className="text-xs text-gray-400 flex items-start gap-2">
                  <FaMapMarkerAlt className="w-3.5 h-3.5 text-electric-400 mt-0.5 flex-shrink-0" />
                  {BUSINESS_INFO.address}
                </p>
                <a
                  href={`tel:${BUSINESS_INFO.phoneTel}`}
                  className="btn-primary w-full text-xs py-2.5"
                >
                  <FaPhoneAlt className="w-3 h-3" /> {BUSINESS_INFO.phoneFormatted}
                </a>
                <a
                  href={`tel:${BUSINESS_INFO.secondaryPhoneTel}`}
                  className="btn-secondary w-full text-xs py-2.5"
                >
                  <FaPhoneAlt className="w-3 h-3" /> {BUSINESS_INFO.secondaryPhoneFormatted}
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
