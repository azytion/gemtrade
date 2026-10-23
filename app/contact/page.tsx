import { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "VIP Concierge & Private Viewings | Azytion GemTrade",
  description: "Contact the Azytion GemTrade international concierge desk. Inquire about high-value acquisitions, arrange private freeport viewings, or speak with our certified gemologists.",
  openGraph: {
    title: "VIP Concierge & Private Viewings | Azytion GemTrade",
    description: "Global Trade Desks in Colombo, Geneva, Bangkok, and Dubai.",
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
