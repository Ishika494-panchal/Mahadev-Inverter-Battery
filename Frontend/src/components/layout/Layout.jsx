import React from 'react';
import { Toaster } from 'react-hot-toast';
import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppButton from '../ui/WhatsAppButton';
import ProductModal from '../ui/ProductModal';
import FlyerModal from '../ui/FlyerModal';
import { BUSINESS_INFO } from '../../data/products';
import { buildGeneralWhatsAppUrl } from '../../utils/helpers';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-white pb-14 md:pb-0">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />

      {/* Desktop floating WhatsApp button */}
      <WhatsAppButton variant="floating" className="hidden md:flex" />

      {/* Sticky mobile quick-action bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-navy-950/95 backdrop-blur-md border-t border-navy-700 grid grid-cols-2 divide-x divide-navy-700 shadow-2xl">
        <a
          href={`tel:${BUSINESS_INFO.phoneTel}`}
          className="flex items-center justify-center gap-2 py-3.5 text-electric-400 font-bold text-sm active:bg-navy-800"
        >
          <FaPhoneAlt className="w-4 h-4" /> Call Now
        </a>
        <a
          href={buildGeneralWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-3.5 bg-green-600/90 text-white font-bold text-sm active:bg-green-600"
        >
          <FaWhatsapp className="w-4 h-4" /> WhatsApp
        </a>
      </div>

      {/* Modals */}
      <ProductModal />
      <FlyerModal />

      {/* Toast notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#0D1F3C',
            color: '#fff',
            border: '1px solid #152B50',
          },
          success: { iconTheme: { primary: '#FACC15', secondary: '#0A1628' } },
        }}
      />
    </div>
  );
};

export default Layout;
