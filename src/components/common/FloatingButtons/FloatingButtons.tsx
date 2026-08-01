"use client";

import {
  Phone,
  MessageCircle,
  Send,
} from "lucide-react";

import FloatingButton from "./FloatingButton";

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <FloatingButton
        href="tel:+380670000000"
        label="Телефон"
        icon={<Phone size={24} />}
      />

      <FloatingButton
        href="https://t.me/username"
        label="Telegram"
        icon={<Send size={24} />}
      />

      <FloatingButton
        href="https://wa.me/380670000000"
        label="WhatsApp"
        icon={<MessageCircle size={24} />}
      />

      <FloatingButton
        href="viber://chat?number=%2B380670000000"
        label="Viber"
        icon={<Phone size={24} />}
      />
    </div>
  );
}