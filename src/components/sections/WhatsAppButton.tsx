import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { RESTAURANT_DATA } from '@/data/restaurant';

export const WhatsAppButton = () => {
  return (
    <motion.a
      href={`https://wa.me/${RESTAURANT_DATA.contact.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-[90] w-14 h-14 bg-[#25D366] text-white rounded-full shadow-2xl flex items-center justify-center transition-shadow hover:shadow-[0_20px_50px_rgba(37,211,102,0.4)]"
      title="Chat on WhatsApp"
    >
      <MessageCircle size={30} fill="currentColor" />
      <motion.div
        animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0, 0.3] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 bg-[#25D366] rounded-full -z-10"
      />
    </motion.a>
  );
};
