import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaClock,
  FaCheck,
  FaWhatsapp,
  FaArrowRight,
} from 'react-icons/fa';
import toast from 'react-hot-toast';
import { BUSINESS_INFO, COMBO_OFFERS } from '../data/products';
import { buildGeneralWhatsAppUrl } from '../utils/helpers';

const INITIAL_FORM = { name: '', phone: '', combo: '', message: '' };

const ContactPage = () => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [loading, setLoading] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.phone.trim()) errs.phone = 'Phone number is required';
    else if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, '')))
      errs.phone = 'Enter a valid 10-digit Indian mobile number';
    if (!form.message.trim() && !form.combo)
      errs.message = 'Please select a combo or write a short message';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    const snapshot = { ...form };
    setTimeout(() => {
      setLoading(false);
      setSubmittedData(snapshot);
      setForm(INITIAL_FORM);
      toast.success('Enquiry ready! Send it via WhatsApp for instant response.');
    }, 350);
  };

  const buildSubmittedWhatsAppUrl = (data) => {
    const lines = [
      `Hello ${BUSINESS_INFO.name}!`,
      ``,
      `*Name:* ${data.name}`,
      `*Phone:* ${data.phone}`,
      data.combo ? `*Interested Combo:* ${data.combo}` : null,
      data.message ? `*Message:* ${data.message}` : null,
    ].filter((l) => l !== null);
    return buildGeneralWhatsAppUrl(lines.join('\n'));
  };

  const inputClass = (field) =>
    `w-full bg-navy-900 border ${
      errors[field] ? 'border-red-500/80' : 'border-navy-700'
    } rounded-xl px-4 py-3 text-white placeholder:text-gray-500 text-sm
    focus:outline-none focus:ring-2 focus:ring-electric-400/50 focus:border-electric-400 transition-all`;

  return (
    <div className="pt-[100px] min-h-screen bg-navy-950">
      {/* Header */}
      <section className="bg-hero-gradient py-12 px-4 md:px-8 lg:px-16 border-b border-navy-800">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <span className="section-tag">Contact & Store Location</span>
            <h1 className="text-3xl md:text-5xl font-black text-white mb-3">
              Visit or Call Mahadev Inverter & Battery
            </h1>
            <p className="text-gray-300 max-w-2xl text-sm sm:text-base">
              {BUSINESS_INFO.address} — call either number directly or message us on WhatsApp for quick combo pricing & availability.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-max grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Info column */}
          <div className="space-y-4">
            {[
              {
                icon: FaPhoneAlt,
                title: 'Primary Phone / WhatsApp',
                value: BUSINESS_INFO.phoneFormatted,
                href: `tel:${BUSINESS_INFO.phoneTel}`,
                linkLabel: `Call ${BUSINESS_INFO.phone}`,
              },
              {
                icon: FaPhoneAlt,
                title: 'Secondary Phone',
                value: BUSINESS_INFO.secondaryPhoneFormatted,
                href: `tel:${BUSINESS_INFO.secondaryPhoneTel}`,
                linkLabel: `Call ${BUSINESS_INFO.secondaryPhone}`,
              },
              {
                icon: FaMapMarkerAlt,
                title: 'Shop Address',
                value: BUSINESS_INFO.address,
                href: BUSINESS_INFO.mapsLink,
                linkLabel: 'Open in Google Maps',
              },
              {
                icon: FaClock,
                title: 'Store Availability',
                value: BUSINESS_INFO.hours,
                href: null,
                linkLabel: null,
              },
            ].map(({ icon: Icon, title, value, href, linkLabel }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.08 }}
                className="card-dark"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-electric-400/15 border border-electric-400/30 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-electric-400" />
                  </div>
                  <div>
                    <h3 className="text-gray-400 text-xs font-semibold mb-1">{title}</h3>
                    <p className="text-white text-sm font-bold leading-snug">{value}</p>
                    {href && linkLabel && (
                      <a
                        href={href}
                        target={href.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-electric-400 hover:text-electric-300 text-xs mt-2 font-bold"
                      >
                        {linkLabel} <FaArrowRight className="w-2.5 h-2.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}

            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-green-600/20 border border-green-500/40 hover:bg-green-600/30 rounded-2xl p-5 transition-all"
            >
              <div className="w-11 h-11 bg-green-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <FaWhatsapp className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-white font-extrabold text-sm">Chat on WhatsApp</p>
                <p className="text-green-200 text-xs">Fast reply on {BUSINESS_INFO.phone}</p>
              </div>
            </a>
          </div>

          {/* Form + Map */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-navy-800 border border-navy-700 rounded-2xl p-6 md:p-8"
            >
              {submittedData ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <div className="w-16 h-16 bg-green-500/20 border-2 border-green-400/50 rounded-full flex items-center justify-center mb-4">
                    <FaCheck className="w-7 h-7 text-green-400" />
                  </div>
                  <h3 className="text-white font-bold text-xl mb-2">
                    Your Enquiry is Ready!
                  </h3>
                  <p className="text-gray-300 text-sm mb-6 max-w-md">
                    Click below to send your pre-filled enquiry directly to{' '}
                    <strong>{BUSINESS_INFO.phoneFormatted}</strong> on WhatsApp, or call us directly.
                  </p>
                  <div className="flex flex-wrap gap-3 justify-center">
                    <a
                      href={buildSubmittedWhatsAppUrl(submittedData)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold text-sm px-6 py-3 rounded-xl transition-colors"
                    >
                      <FaWhatsapp className="w-4 h-4" /> Send on WhatsApp Now
                    </a>
                    <button
                      onClick={() => setSubmittedData(null)}
                      className="btn-secondary text-sm px-5 py-3"
                    >
                      New Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <h2 className="text-white font-extrabold text-xl mb-1">
                    Quick Combo Enquiry
                  </h2>
                  <p className="text-gray-400 text-sm mb-6">
                    Pick a combo or describe your home/shop backup need — we&apos;ll prepare a ready WhatsApp message for you.
                  </p>

                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-gray-300 text-xs font-semibold mb-1.5">
                          Full Name <span className="text-red-400">*</span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Your name"
                          className={inputClass('name')}
                        />
                        {errors.name && (
                          <p className="text-red-400 text-xs mt-1">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-gray-300 text-xs font-semibold mb-1.5">
                          Mobile Number <span className="text-red-400">*</span>
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="10-digit mobile number"
                          maxLength={10}
                          className={inputClass('phone')}
                        />
                        {errors.phone && (
                          <p className="text-red-400 text-xs mt-1">{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-gray-300 text-xs font-semibold mb-1.5">
                        Select Combo Offer (Optional)
                      </label>
                      <select
                        name="combo"
                        value={form.combo}
                        onChange={handleChange}
                        className={inputClass('combo')}
                      >
                        <option value="">-- Choose a combo offer --</option>
                        {COMBO_OFFERS.map((c) => (
                          <option key={c.id} value={`${c.shortTitle} (${c.capacity}) — ${c.priceLabel}`}>
                            {c.shortTitle} ({c.capacity}) — {c.priceLabel}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-gray-300 text-xs font-semibold mb-1.5">
                        Your Requirement / Message
                      </label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={4}
                        placeholder="e.g., Need backup for 3 fans, 4 lights, Wi-Fi in Godadra..."
                        className={`${inputClass('message')} resize-none`}
                      />
                      {errors.message && (
                        <p className="text-red-400 text-xs mt-1">{errors.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary w-full text-sm py-3.5"
                    >
                      {loading ? 'Preparing...' : 'Continue to WhatsApp Enquiry'}
                    </button>
                  </form>
                </>
              )}
            </motion.div>

            {/* Map */}
            <div className="bg-navy-800 border border-navy-700 rounded-2xl overflow-hidden">
              <div className="px-5 py-3.5 border-b border-navy-700 flex items-center justify-between gap-2">
                <h3 className="text-white font-bold text-sm flex items-center gap-2">
                  <FaMapMarkerAlt className="w-4 h-4 text-electric-400" />
                  Godadra, Surat — Near Madhav Shopping Center
                </h3>
                <a
                  href={BUSINESS_INFO.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-electric-400 hover:underline whitespace-nowrap"
                >
                  Directions
                </a>
              </div>
              <div className="h-72 bg-navy-900">
                <iframe
                  src={BUSINESS_INFO.mapEmbedUrl}
                  title="Mahadev Inverter and Battery Godadra Surat Location"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
