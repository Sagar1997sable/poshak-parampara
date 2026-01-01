export const openWhatsApp = (message) => {
  const phone = "91XXXXXXXXXX"; // ← replace with your number
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
};
