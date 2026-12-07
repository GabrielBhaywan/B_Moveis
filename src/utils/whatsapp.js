import { COMPANY } from '../data/company';

export function buildWhatsAppUrl(customMessage) {
  const message = customMessage || COMPANY.defaultMessages.general;
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${COMPANY.contacts.whatsappNumber}?text=${encoded}`;
}

export function buildProductWhatsAppUrl(productName) {
  const message = `Olá! Acessei o site da B Móveis e gostaria de saber mais sobre o produto ${productName}.`;
  return buildWhatsAppUrl(message);
}

export function buildStoreWhatsAppUrl(storeLocation) {
  const message = `Olá! Gostaria de informações sobre a unidade ${storeLocation} da B Móveis.`;
  return buildWhatsAppUrl(message);
}
