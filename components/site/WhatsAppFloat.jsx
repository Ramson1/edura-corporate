"use client";

import { motion } from "framer-motion";
import { RiWhatsappLine } from "react-icons/ri";
import { whatsappUrl } from "../../lib/site";

export default function WhatsAppFloat() {
  return (
    <motion.a
      href={whatsappUrl("Hello Edura, I would like to speak with your team about my school.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Edura sales on WhatsApp"
      initial={{ opacity: 0, scale: 0.7, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 180, damping: 16 }}
      whileHover={{ scale: 1.06 }}
      className="whatsapp-float"
    >
      <span className="whatsapp-pulse" />
      <RiWhatsappLine />
      <span className="whatsapp-label">Talk to sales</span>
    </motion.a>
  );
}
