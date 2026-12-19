import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaBolt,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaImage,
} from 'react-icons/fa';
import { BUSINESS_INFO, BRANDS } from '../../data/products';
import { buildGeneralWhatsAppUrl } from '../../utils/helpers';
import { useAppContext } from '../../context/AppContext';

const Footer = () => {
  const year = new Date().getFullYear();
  const { openFlyerModal } = useAppContext();

  return (
    <footer className="bg-navy-950 border-t border-navy-800 text-gray-300">
      {/* Hindi slogan strip */}
      <div className="bg-crimson-600 py-3 px-4 text-center">
        <p className="font-hindi text-white font-bold text-sm sm:text-base tracking-wide">
          ★ {BUSINESS_INFO.sloganHindi} ★
          <span className="hidden sm:inline font-sans font-medium text-electric-200 ml-3 text-xs uppercase tracking-wider">
            {BUSINESS_INFO.sloganEnglish}
          </span>
        </p>
      </div>

      {/* Main footer */}
      <div className="container-max section-padding pb-10 pt-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <span className="font-hindi text-xs font-bold text-electric-400 tracking-wide block mb-2">
              {BUSINESS_INFO.mantra}
            </span>
            <Link to="/" className="flex items-center gap-3 mb-4 group w-fit">
              <div className="w-10 h-10 bg-gradient-to-br from-electric-400 to-saffron-400 rounded-xl flex items-center justify-center shadow-glow-yellow">
                <FaBolt className="w-5 h-5 text-navy-950" />
              </div>
              <div>
                <span className="text-white font-black block text-base leading-tight">Mahadev</span>
                <span className="text-electric-400 font-bold text-[11px] uppercase tracking-wider block">
                  Inverter & Battery
                </span>
              </div>
            </Link>
            <p className="font-hindi text-electric-200/90 text-xs font-medium mb-2">
              {BUSINESS_INFO.taglineHindi}
            </p>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Power backup combo offers for homes, shops & offices in Godadra, Surat — backed by genuine manufacturer warranties.
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-semibold px-4 py-2 rounded-lg transition-colors text-xs"
              >
                <FaWhatsapp className="w-4 h-4" /> WhatsApp
              </a>
              <button
                onClick={openFlyerModal}
                className="inline-flex items-center gap-1.5 bg-navy-800 hover:bg-navy-700 text-electric-400 border border-navy-600 font-semibold px-3.5 py-2 rounded-lg transition-colors text-xs cursor-pointer"
              >
                <FaImage className="w-3.5 h-3.5" /> Offer Flyer
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-4 text-xs uppercase tracking-widest">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {[
                { label: 'Home', to: '/' },
                { label: 'Combo Offers (₹19,000+)', to: '/products?category=combo' },
                { label: 'Inverters', to: '/products?category=inverter' },
                { label: 'Tubular Batteries', to: '/products?category=battery' },
                { label: 'About Us', to: '/about' },
                { label: 'Contact & Directions', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-gray-400 hover:text-electric-400 transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-electric-400/40 group-hover:bg-electric-400 transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Featured Brands */}
          <div>
            <h3 className="text-white font-bold mb-4 text-xs uppercase tracking-widest">
              Featured Brands
            </h3>
            <ul className="space-y-2.5">
              {BRANDS.map((brand) => (
                <li key={brand.id}>
                  <Link
                    to={`/products?brand=${encodeURIComponent(brand.name.split(' ')[0])}`}
                    className="text-gray-400 hover:text-electric-400 transition-colors text-sm flex flex-col group"
                  >
                    <span className="flex items-center gap-2 font-medium text-gray-200 group-hover:text-electric-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-electric-400/40 group-hover:bg-electric-400 transition-colors" />
                      {brand.name}
                    </span>
                    <span className="text-xs text-gray-500 pl-3.5">{brand.tagline}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold mb-4 text-xs uppercase tracking-widest">
              Visit or Call Us
            </h3>
            <ul className="space-y-3.5">
              <li>
                <a
                  href={`tel:${BUSINESS_INFO.phoneTel}`}
                  className="flex items-center gap-3 text-white hover:text-electric-400 transition-colors font-bold text-sm"
                >
                  <FaPhoneAlt className="w-4 h-4 text-electric-400 flex-shrink-0" />
                  {BUSINESS_INFO.phoneFormatted}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${BUSINESS_INFO.secondaryPhoneTel}`}
                  className="flex items-center gap-3 text-white hover:text-electric-400 transition-colors font-bold text-sm"
                >
                  <FaPhoneAlt className="w-4 h-4 text-electric-400 flex-shrink-0" />
                  {BUSINESS_INFO.secondaryPhoneFormatted}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-gray-400 hover:text-electric-400 transition-colors text-sm"
                >
                  <FaMapMarkerAlt className="w-4 h-4 text-crimson-400 mt-0.5 flex-shrink-0" />
                  <span>{BUSINESS_INFO.address}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-navy-800 py-4 px-4 md:px-8 lg:px-16">
        <div className="container-max flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <p>© {year} {BUSINESS_INFO.name}. All rights reserved.</p>
          <p className="text-gray-400 font-medium">{BUSINESS_INFO.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
