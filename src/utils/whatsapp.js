import { schoolInfo } from '../data/navigation';

export const buildWhatsAppUrl = (message, rawPhone = schoolInfo.whatsappPhone || '919670487829') => {
  const cleanPhone = (rawPhone || '919670487829').replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
};

export const openWhatsAppMessage = (message, rawPhone) => {
  const url = buildWhatsAppUrl(message, rawPhone);
  const popup = window.open(url, '_blank', 'noopener,noreferrer');
  if (!popup) {
    window.location.assign(url);
  }
  return url;
};
