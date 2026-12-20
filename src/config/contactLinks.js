export function createContactLinks(phone) {
  const normalizedPhone = String(phone || '').trim();
  const telPhone = normalizedPhone.replace(/[^\d+]/g, '');
  let whatsappNumber = normalizedPhone.replace(/\D/g, '');

  if (whatsappNumber.length === 10) whatsappNumber = '91' + whatsappNumber;

  return {
    tel: telPhone ? 'tel:' + telPhone : '',
    whatsapp: whatsappNumber ? 'https://wa.me/' + whatsappNumber : '',
  };
}