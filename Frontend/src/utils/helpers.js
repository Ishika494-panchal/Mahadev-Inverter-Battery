import { WHATSAPP_NUMBER, BUSINESS_INFO } from '../data/products';

/**
 * Build a WhatsApp enquiry URL for a combo or individual product
 * @param {Object} product
 * @returns {string} WhatsApp URL
 */
export const buildWhatsAppUrl = (product) => {
  const categoryLabel =
    product.category === 'combo'
      ? 'Combo Offer'
      : product.category === 'inverter'
      ? 'Inverter'
      : 'Battery';

  const lines = [
    `Hello ${BUSINESS_INFO.name}! I would like to enquire about:`,
    ``,
    `*Type:* ${categoryLabel}`,
    `*Product:* ${product.name}`,
    `*Brand:* ${product.brand}${product.inverterBrand && product.inverterBrand !== product.brand ? ` + ${product.inverterBrand}` : ''}`,
    product.capacity ? `*Capacity:* ${product.capacity}` : null,
    product.priceLabel ? `*Offer Price:* ${product.priceLabel}` : null,
    product.batteryWarranty ? `*Battery Warranty:* ${product.batteryWarranty}` : null,
    product.inverterWarranty ? `*Inverter Warranty:* ${product.inverterWarranty}` : null,
    product.loadCapacity ? `*Load Capacity:* ${product.loadCapacity}` : null,
    ``,
    `Please confirm availability and installation details.`,
  ].filter((line) => line !== null);

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
};

/**
 * Build a general WhatsApp enquiry URL
 * @param {string} [customText]
 * @returns {string} WhatsApp URL
 */
export const buildGeneralWhatsAppUrl = (customText) => {
  const message =
    customText ||
    `Hello ${BUSINESS_INFO.name}! I saw your combo offers on your website and would like to enquire about inverter & battery power backup options for my home/shop/office.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

/**
 * Truncate text to a specified length
 */
export const truncate = (str, maxLen = 100) => {
  if (!str) return '';
  return str.length > maxLen ? str.slice(0, maxLen) + '...' : str;
};

/**
 * Filter products based on selected filters
 */
export const filterProducts = (products, { category, brand, search }) => {
  return products.filter((p) => {
    const matchCategory = !category || p.category === category;
    const matchBrand =
      !brand ||
      p.brand.toLowerCase().includes(brand.toLowerCase()) ||
      (p.inverterBrand && p.inverterBrand.toLowerCase().includes(brand.toLowerCase()));
    const q = search?.trim().toLowerCase() || '';
    const matchSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.inverterBrand?.toLowerCase().includes(q) ||
      p.capacity?.toLowerCase().includes(q) ||
      p.technology?.toLowerCase().includes(q) ||
      p.priceLabel?.toLowerCase().includes(q) ||
      p.loadCapacity?.toLowerCase().includes(q) ||
      p.shortTitle?.toLowerCase().includes(q);
    return matchCategory && matchBrand && matchSearch;
  });
};
