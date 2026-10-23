"use client";

import React, { createContext, useContext, useState } from "react";
import WhatsAppModal, { StoneInfo } from "@/components/ui/WhatsAppModal";

interface WhatsAppContextType {
  openWhatsApp: (params?: { message?: string; stone?: StoneInfo }) => void;
  closeWhatsApp: () => void;
}

const WhatsAppContext = createContext<WhatsAppContextType | null>(null);

export function WhatsAppProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState<string>("");
  const [stone, setStone] = useState<StoneInfo | undefined>(undefined);

  const openWhatsApp = (params?: { message?: string; stone?: StoneInfo }) => {
    setMessage(params?.message || "Hello Azytion GemTrade Concierge,\n\nI would like to inquire about certified gemstones and trading services.");
    setStone(params?.stone);
    setIsOpen(true);
  };

  const closeWhatsApp = () => {
    setIsOpen(false);
  };

  return (
    <WhatsAppContext.Provider value={{ openWhatsApp, closeWhatsApp }}>
      {children}
      <WhatsAppModal
        isOpen={isOpen}
        onClose={closeWhatsApp}
        message={message}
        stone={stone}
      />
    </WhatsAppContext.Provider>
  );
}

export function useWhatsApp() {
  const context = useContext(WhatsAppContext);
  if (!context) {
    throw new Error("useWhatsApp must be used within a WhatsAppProvider");
  }
  return context;
}
