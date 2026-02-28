import { FaWhatsapp } from "react-icons/fa";

export default function FloatingWhatsAppButton() {
  const whatsappNumber = "917660952680";
  const defaultMessage = "Hi, I need help with a custom Shopify section.";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(defaultMessage)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-5 bottom-5 z-[60] h-12 w-12 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:bg-[#1fba57] transition-colors"
      title="Chat on WhatsApp"
    >
      <FaWhatsapp className="text-[26px]" />
    </a>
  );
}
