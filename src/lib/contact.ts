// ============================================================
// Configuración central de contacto y pagos.
// Edita estos valores cuando tengas los enlaces definitivos.
// ============================================================

// WhatsApp en formato internacional sin "+" ni espacios.
export const WHATSAPP_NUMBER = "573186815200";

// Usuario de Instagram (sin @). Cuando lo tengas, reemplaza aquí.
// Si lo dejas vacío, los botones de Instagram usarán el enlace genérico.
export const INSTAGRAM_USER: string = "";

// Enlace de pago externo (Wompi, Mercado Pago, Bold, PayPal, etc.).
// Déjalo vacío hasta tenerlo: mientras tanto el botón "Pagar" redirige a WhatsApp.
export const PAYMENT_LINK: string = "";

// ----- Helpers -----
export const waLink = (message?: string) => {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
};

export const igLink = () =>
  INSTAGRAM_USER ? `https://instagram.com/${INSTAGRAM_USER}` : "https://instagram.com";

export const igHandle = () => (INSTAGRAM_USER ? `@${INSTAGRAM_USER}` : "Instagram");

// Devuelve el enlace de pago si está configurado, o un fallback a WhatsApp
// con un mensaje pre-armado del pedido.
export const checkoutLink = (message?: string) =>
  PAYMENT_LINK && PAYMENT_LINK.length > 0 ? PAYMENT_LINK : waLink(message);
