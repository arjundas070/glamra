export const generateWhatsAppUrl = (
  phoneNumber: string,
  message?: string
): string => {
  const cleanNumber = phoneNumber.replace(/\D/g, '');
  const baseUrl = `https://wa.me/${cleanNumber}`;
  return message ? `${baseUrl}?text=${encodeURIComponent(message)}` : baseUrl;
};

export const generateProductOrderMessage = (productName: string): string => {
  return `Hello Glamra,

I'm interested in the following product:

Product: ${productName}

Can you please share availability and pricing?

Thank you.`;
};

export const generateContactMessage = (
  name: string,
  phone: string,
  message: string
): string => {
  return `Hello Glamra,

My name is ${name}.
Phone: ${phone}

${message}

Thank you.`;
};

export const formatPrice = (price: number): string => {
  return `QAR ${price.toFixed(0)}`;
};

export const slugify = (text: string): string => {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
};

export const formatDate = (date: string): string => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};
