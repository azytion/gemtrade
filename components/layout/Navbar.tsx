"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Diamond, Menu, X, Heart, Search, ChevronDown,
  Sparkles, Phone, Mail, Globe, ArrowRight, ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useWishlist } from "@/context/WishlistContext";
import { useCurrency, CurrencyCode } from "@/context/CurrencyContext";
import { useWhatsApp } from "@/context/WhatsAppContext";
import { GEMSTONE_CATEGORIES } from "@/lib/gemstones-data";
import SearchModal from "@/components/ui/SearchModal";

interface NavbarProps {
  initialCategories?: any[];
}

export default function Navbar({ initialCategories }: NavbarProps) {
  const pathname = usePathname();
  const [scrollY, setScrollY] = useState(0);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const { items: wishlistItems } = useWishlist();
  const { currency, setCurrency, currenciesList } = useCurrency();
  const { openWhatsApp } = useWhatsApp();

  const activeCurrencies = currenciesList && currenciesList.length > 0
    ? currenciesList.slice(0, 6).map((c) => c.code)
    : ["USD", "EUR", "GBP", "LKR", "AED"];

  const [categories, setCategories] = useState<any[]>(
    initialCategories && initialCategories.length > 0 ? initialCategories : GEMSTONE_CATEGORIES
  );

  const loadNavCategories = async () => {
    try {
      const res = await fetch("/api/categories", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setCategories(data);
        }
      }
    } catch (err) {
      console.error("Navbar categories fetch error:", err);
    }
  };

  useEffect(() => {
    if (!initialCategories || initialCategories.length === 0) {
      loadNavCategories();
    }
    window.addEventListener("focus", loadNavCategories);
    return () => window.removeEventListener("focus", loadNavCategories);
  }, [initialCategories]);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  // Keyboard shortcut Ctrl+K / Cmd+K for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Auto color detection: on homepage top (< 480px) the background is the dark hero
  const isHomePage = pathname === "/";
  const isDarkHero = isHomePage && scrollY < 480;

  return (
    <>
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} initialCategories={categories} />

      {/* ── Top Utility Bar: Deep Luxury Imperial Navy (#0B192C) ── */}
      <div className="bg-[#0B192C] text-white text-xs border-b border-slate-800/80 hidden sm:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between">
          {/* Left: Direct Support Phone Lines & WhatsApp modal trigger */}
          <div className="flex items-center space-x-6 text-slate-300">
            <button
              onClick={() => openWhatsApp()}
              className="flex items-center gap-1.5 hover:text-gold transition-colors cursor-pointer text-left"
              title="Select Azytion WhatsApp Line"
            >
              <Phone size={12} className="text-gold" />
              <span className="font-medium">+94 72 3344 070</span>
            </button>
            <button
              onClick={() => openWhatsApp()}
              className="hidden md:flex items-center gap-1.5 hover:text-gold transition-colors cursor-pointer text-left"
              title="Select Azytion WhatsApp Line"
            >
              <Phone size={12} className="text-gold" />
              <span className="font-medium">+94 75 533 1445</span>
            </button>
            <a
              href="mailto:azytionlk@gmail.com"
              className="hidden lg:flex items-center gap-1.5 hover:text-gold transition-colors"
            >
              <Mail size={12} className="text-gold" />
              <span>azytionlk@gmail.com</span>
            </a>
          </div>

          {/* Right: Launch Promo & Currency Selector */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-1.5 text-xs">
              <span className="px-2 py-0.5 rounded-full bg-gold/20 text-[#EBD8AC] text-[10px] font-bold uppercase tracking-wider border border-gold/30 flex items-center gap-1">
                <Sparkles size={10} className="text-gold" /> Launch Special
              </span>
              <span className="text-slate-300 text-[11px]">Free Listing for All Sellers</span>
            </div>

            <div className="h-3 w-px bg-slate-700 hidden sm:block" />

            {/* Currency Selector */}
            <div className="flex items-center gap-1">
              <Globe size={11} className="text-gold" />
              <div className="flex items-center space-x-1">
                {activeCurrencies.map((c) => (
                  <button
                    key={c}
                    onClick={() => setCurrency(c)}
                    className={cn(
                      "px-1.5 py-0.5 rounded text-[10px] font-bold transition-all cursor-pointer",
                      currency === c
                        ? "bg-gold text-[#0B192C]"
                        : "text-slate-400 hover:text-white"
                    )}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main Sticky Header: Dynamic Auto-Color Contrast ── */}
      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-300",
          isDarkHero
            ? "bg-slate-950/85 backdrop-blur-md border-b border-white/10 text-white shadow-lg"
            : "bg-white/95 backdrop-blur-md border-b border-slate-200 text-slate-900 shadow-xs"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between">
          {/* ── Brand Logo with Official User-Provided Azytion Mark & Compact Sleek Typography ── */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl overflow-hidden bg-white border border-slate-200 p-0.5 flex items-center justify-center shadow-xs group-hover:border-gold transition-colors shrink-0">
              <img
                src="/azytion-logo.png"
                alt="Azytion GemTrade"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-baseline tracking-tight">
                <span
                  className={cn(
                    "font-sans text-base sm:text-lg font-black leading-none transition-colors",
                    isDarkHero ? "text-white" : "text-slate-950"
                  )}
                >
                  AZYTION
                </span>
                <span className="font-sans text-base sm:text-lg font-bold text-gold ml-1 leading-none">
                  GEMTRADE
                </span>
              </div>
              <span
                className={cn(
                  "text-[9.5px] sm:text-[10px] font-semibold tracking-normal block leading-tight mt-0.5 transition-colors",
                  isDarkHero ? "text-slate-400" : "text-slate-500"
                )}
              >
                Global Gemstone Marketplace
              </span>
            </div>
          </Link>

          {/* ── Desktop Navigation Links ── */}
          <nav className="hidden lg:flex items-center space-x-1">
            {/* Marketplace Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("marketplace")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                href="/gemstones"
                className={cn(
                  "px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5",
                  pathname.startsWith("/gemstones")
                    ? "text-gold font-semibold"
                    : isDarkHero
                    ? "text-slate-200 hover:text-white"
                    : "text-slate-700 hover:text-[#0B192C]"
                )}
              >
                <span>Marketplace</span>
                <ChevronDown
                  size={13}
                  className={cn(
                    "transition-transform",
                    isDarkHero ? "text-slate-400" : "text-slate-500",
                    activeDropdown === "marketplace" ? "rotate-180 text-gold" : ""
                  )}
                />
              </Link>

              {activeDropdown === "marketplace" && (
                <div className="absolute top-full left-0 w-80 pt-2 z-50 animate-fade-in">
                  <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-2 space-y-1 text-slate-900">
                    <div className="px-3 py-2 border-b border-slate-100 mb-1 flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                        Precious Categories
                      </span>
                      <Link
                        href="/gemstones"
                        className="text-[10px] text-gold font-bold hover:underline"
                      >
                        View All Vault →
                      </Link>
                    </div>
                    {categories.map((cat) => (
                      <Link
                        key={cat.id || cat.slug}
                        href={`/gemstones?category=${cat.slug}`}
                        className="flex items-center justify-between px-3 py-2 rounded-xl text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0B192C] transition-colors"
                      >
                        <span className="flex items-center gap-2.5 font-medium">
                          <span>{cat.icon || "💎"}</span>
                          <span>{cat.name}</span>
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-semibold">
                          {cat.productCount ?? cat.product_count ?? 0}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* How It Works */}
            <Link
              href="/how-it-works"
              className={cn(
                "px-3.5 py-2 rounded-lg text-sm font-medium transition-colors",
                pathname === "/how-it-works"
                  ? "text-gold font-semibold"
                  : isDarkHero
                  ? "text-slate-200 hover:text-white"
                  : "text-slate-700 hover:text-[#0B192C]"
              )}
            >
              How It Works
            </Link>

            {/* Listing Plans */}
            <Link
              href="/pricing"
              className={cn(
                "px-3.5 py-2 rounded-lg text-sm font-medium transition-colors",
                pathname === "/pricing"
                  ? "text-gold font-semibold"
                  : isDarkHero
                  ? "text-slate-200 hover:text-white"
                  : "text-slate-700 hover:text-[#0B192C]"
              )}
            >
              Listing Plans
            </Link>

            {/* About */}
            <Link
              href="/about"
              className={cn(
                "px-3.5 py-2 rounded-lg text-sm font-medium transition-colors",
                pathname === "/about"
                  ? "text-gold font-semibold"
                  : isDarkHero
                  ? "text-slate-200 hover:text-white"
                  : "text-slate-700 hover:text-[#0B192C]"
              )}
            >
              About
            </Link>

            {/* Contact */}
            <Link
              href="/contact"
              className={cn(
                "px-3.5 py-2 rounded-lg text-sm font-medium transition-colors",
                pathname === "/contact"
                  ? "text-gold font-semibold"
                  : isDarkHero
                  ? "text-slate-200 hover:text-white"
                  : "text-slate-700 hover:text-[#0B192C]"
              )}
            >
              Contact
            </Link>
          </nav>

          {/* ── Right Actions: Search Icon Button, Wishlist, List a Gem CTA ── */}
          <div className="flex items-center gap-2.5">
            {/* Search Icon Button */}
            <button
              onClick={() => setSearchOpen(true)}
              className={cn(
                "w-9 h-9 sm:w-10 sm:h-10 rounded-xl border transition-colors flex items-center justify-center cursor-pointer shadow-xs",
                isDarkHero
                  ? "border-white/20 text-white hover:border-gold hover:bg-white/10"
                  : "border-slate-200 text-slate-700 hover:text-gold hover:border-gold hover:bg-slate-50"
              )}
              title="Search Gemstones (Ctrl + K)"
              aria-label="Open Search Panel"
            >
              <Search size={16} />
            </button>

            {/* Wishlist / Saved Lots */}
            <Link
              href="/wishlist"
              className={cn(
                "relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl border transition-colors flex items-center justify-center cursor-pointer shadow-xs",
                isDarkHero
                  ? "border-white/20 text-white hover:text-rose-400 hover:border-rose-400 hover:bg-white/10"
                  : "border-slate-200 text-slate-700 hover:text-rose-600 hover:border-rose-300 hover:bg-slate-50"
              )}
              title="Private Vault / Saved Lots"
              aria-label="Wishlist"
            >
              <Heart size={16} />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-600 text-white text-[9px] font-bold flex items-center justify-center">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            {/* Primary Action Button: "List a Gem (Free)" */}
            <button
              onClick={() => openWhatsApp({
                message: "Hello Azytion GemTrade Desk,\n\nI want to list my certified gemstones in the marketplace. Please guide me on sharing the gemological details, certificates, and photos for onboarding."
              })}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-[#0B192C] to-[#1E3E62] text-white hover:from-gold hover:to-[#B0892A] hover:text-slate-950 shadow-lg hover:shadow-gold/30 transition-all duration-300 border border-slate-700 hover:border-gold cursor-pointer group"
            >
              <Sparkles size={13} className="text-gold group-hover:text-slate-950 transition-colors" />
              <span>List a Gem (Free)</span>
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className={cn(
                "w-9 h-9 rounded-xl border lg:hidden flex items-center justify-center cursor-pointer transition-colors",
                isDarkHero
                  ? "border-white/20 text-white hover:bg-white/10"
                  : "border-slate-200 text-slate-700 hover:bg-slate-50"
              )}
              aria-label="Toggle navigation menu"
            >
              {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* ── Robust Mobile Drawer: Fixed Relative to Viewport with Independent Top Offset ── */}
      {isMobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 animate-fade-in">
          {/* Backdrop Overlay: Tap to close */}
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setIsMobileOpen(false)}
          />

          {/* Drawer Content */}
          <div className="fixed top-0 right-0 bottom-0 w-full max-w-xs sm:max-w-sm bg-white shadow-2xl z-50 flex flex-col justify-between overflow-y-auto border-l border-slate-200 p-5">
            <div className="space-y-4">
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <img src="/azytion-logo.png" alt="" className="w-7 h-7 object-contain" />
                  <span className="font-sans font-black text-sm text-slate-950">AZYTION</span>
                  <span className="font-sans font-bold text-sm text-gold">GEMTRADE</span>
                </div>
                <button
                  onClick={() => setIsMobileOpen(false)}
                  className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              {/* WhatsApp VIP Quick Choice */}
              <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200/80 space-y-1.5 text-xs">
                <div className="font-bold text-emerald-950 flex items-center justify-between">
                  <span>Azytion Concierge Lines</span>
                  <span className="px-1.5 py-0.2 rounded-full bg-emerald-200/70 text-emerald-900 text-[9px] font-bold">24/7 Desk</span>
                </div>
                <button
                  onClick={() => {
                    setIsMobileOpen(false);
                    openWhatsApp();
                  }}
                  className="w-full mt-1 py-2 px-3 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <Phone size={12} />
                  <span>Connect with WhatsApp Desks</span>
                </button>
              </div>

              {/* Currency Selector for Mobile */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                  <Globe size={13} className="text-gold" /> Currency
                </span>
                <div className="flex items-center gap-1">
                  {activeCurrencies.map((c) => (
                    <button
                      key={c}
                      onClick={() => setCurrency(c)}
                      className={cn(
                        "px-2 py-1 rounded text-xs font-bold transition-all cursor-pointer",
                        currency === c
                          ? "bg-slate-900 text-white"
                          : "text-slate-600 hover:text-slate-900 bg-white border border-slate-200"
                      )}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {/* Navigation Links */}
              <div className="space-y-1">
                <Link
                  href="/gemstones"
                  onClick={() => setIsMobileOpen(false)}
                  className="flex items-center justify-between p-3 rounded-xl text-sm font-semibold text-slate-900 hover:bg-slate-50"
                >
                  <span className="flex items-center gap-2.5">
                    <Diamond size={16} className="text-gold" />
                    <span>Explore Marketplace</span>
                  </span>
                  <ArrowRight size={14} className="text-slate-400" />
                </Link>

                <Link
                  href="/how-it-works"
                  onClick={() => setIsMobileOpen(false)}
                  className="block p-3 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  How It Works & Escrow
                </Link>

                <Link
                  href="/pricing"
                  onClick={() => setIsMobileOpen(false)}
                  className="block p-3 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Listing Plans & Duration
                </Link>

                <Link
                  href="/about"
                  onClick={() => setIsMobileOpen(false)}
                  className="block p-3 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  About Azytion GemTrade
                </Link>

                <Link
                  href="/contact"
                  onClick={() => setIsMobileOpen(false)}
                  className="block p-3 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  VIP Concierge & Contact
                </Link>
              </div>
            </div>

            {/* Bottom Action in Drawer */}
            <div className="pt-4 border-t border-slate-100 space-y-2">
              <button
                onClick={() => {
                  setIsMobileOpen(false);
                  openWhatsApp({
                    message: "Hello Azytion GemTrade Desk,\n\nI want to list my certified gemstones in the marketplace. Please guide me on sharing the gemological details, certificates, and photos for onboarding."
                  });
                }}
                className="w-full py-3 rounded-xl text-center text-xs font-bold bg-[#0B192C] text-white hover:bg-gold hover:text-slate-950 flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
              >
                <Sparkles size={14} className="text-gold" />
                <span>List a Gemstone (WhatsApp)</span>
              </button>
              <Link
                href="/sell"
                onClick={() => setIsMobileOpen(false)}
                className="block text-center text-[11px] text-slate-500 hover:text-slate-900 py-1"
              >
                Or view seller concierge guide & form →
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
