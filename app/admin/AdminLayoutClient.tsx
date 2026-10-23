"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import {
  LayoutDashboard, Package, FolderOpen, MessageSquare,
  Settings, LogOut, Menu, X, Image as ImageIcon,
  ChevronRight, ExternalLink, DollarSign, Quote, Star,
  Search, Bell,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Toaster } from "react-hot-toast";

const navItems = [
  { href: "/admin/dashboard",    label: "Dashboard",           icon: LayoutDashboard, badge: null },
  { href: "/admin/products",     label: "Gemstones / Lots",    icon: Package,         badge: null },
  { href: "/admin/categories",   label: "Gem Categories",      icon: FolderOpen,      badge: null },
  { href: "/admin/currencies",   label: "Currencies & Rates",  icon: DollarSign,      badge: null },
  { href: "/admin/testimonials", label: "Testimonials",        icon: Quote,           badge: null },
  { href: "/admin/inquiries",    label: "Inquiries & Consign", icon: MessageSquare,   badge: null },
  { href: "/admin/settings",     label: "Platform Settings",   icon: Settings,        badge: null },
];

function SidebarContent({ pathname, onLinkClick, onLogout }: {
  pathname: string;
  onLinkClick?: () => void;
  onLogout: () => void;
}) {
  return (
    <div className="flex flex-col h-full bg-[#0B192C] text-white">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-slate-800 shrink-0">
        <Link href="/admin/dashboard" className="flex items-center gap-3 group" onClick={onLinkClick}>
          <div className="w-10 h-10 rounded-xl overflow-hidden bg-white border border-slate-200 p-0.5 flex items-center justify-center shadow-xs group-hover:border-gold transition-colors shrink-0">
            <img
              src="/azytion-logo.png"
              alt="Azytion GemTrade"
              className="w-full h-full object-contain"
              onError={(e) => { (e.target as HTMLImageElement).src = "/logo.png"; }}
            />
          </div>
          <div className="flex flex-col">
            <div className="flex items-baseline tracking-tight">
              <span className="font-sans text-sm font-black text-white leading-none">AZYTION</span>
              <span className="font-sans text-sm font-bold text-gold ml-1 leading-none">GEMTRADE</span>
            </div>
            <span className="text-[9px] font-semibold text-slate-400 uppercase tracking-widest leading-tight mt-1">
              Admin Vault Console
            </span>
          </div>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold px-3 mb-2">Vault Management</p>
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onLinkClick}
              className={cn(
                "relative flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 group",
                isActive
                  ? "bg-gold/15 text-gold shadow-sm border border-gold/30"
                  : "text-slate-300 hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon size={16} className={cn("relative z-10 shrink-0", isActive ? "text-gold" : "text-slate-400 group-hover:text-gold")} />
              <span className="relative z-10 flex-1">{item.label}</span>
              {item.badge && (
                <span className="relative z-10 px-1.5 py-0.5 bg-rose-500 text-white text-[9px] font-bold rounded-full">
                  {item.badge}
                </span>
              )}
              {isActive && <ChevronRight size={13} className="relative z-10 ml-auto text-gold" />}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="px-3 py-4 border-t border-slate-800 space-y-1 shrink-0 bg-[#060F1A]/50">
        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-gold hover:bg-white/5 transition-all"
        >
          <ExternalLink size={16} className="text-slate-400" />
          <span>View Public Marketplace</span>
        </Link>
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-rose-400 hover:bg-rose-500/10 transition-all cursor-pointer"
        >
          <LogOut size={16} className="text-slate-400" />
          <span>Exit Console</span>
        </button>
      </div>
    </div>
  );
}

export default function AdminLayoutClient({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (pathname === "/admin/login" || pathname === "/admin") {
    return <>{children}</>;
  }

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // ignore
    }
    router.push("/admin/login");
    router.refresh();
  };

  const currentPage = navItems.find(n => pathname === n.href || pathname.startsWith(n.href + "/"));
  const currentLabel = currentPage?.label || "Admin Panel";

  return (
    <div className="flex min-h-screen bg-[#07111E] font-sans">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col fixed top-0 left-0 z-30 w-64 h-screen bg-[#0B192C] border-r border-slate-800">
        <SidebarContent pathname={pathname} onLogout={handleLogout} />
      </aside>

      {/* Mobile backdrop */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 z-40 bg-black/75 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", bounce: 0, duration: 0.3 }}
            className="lg:hidden fixed top-0 left-0 z-50 w-72 h-screen bg-[#0B192C] border-r border-slate-800 flex flex-col"
          >
            <button
              onClick={() => setSidebarOpen(false)}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>
            <SidebarContent pathname={pathname} onLinkClick={() => setSidebarOpen(false)} onLogout={handleLogout} />
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Container */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="sticky top-0 z-20 flex items-center gap-3 h-16 px-4 lg:px-6 bg-[#0B192C]/95 backdrop-blur-md border-b border-slate-800">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
          >
            <Menu size={20} />
          </button>

          {/* Page title with app font-serif */}
          <div className="flex items-center gap-2.5">
            {currentPage && <currentPage.icon size={17} className="text-gold" />}
            <h1 className="font-serif font-bold text-white text-base tracking-tight">{currentLabel}</h1>
          </div>

          <div className="flex items-center gap-2.5 ml-auto">
            {/* View live website */}
            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-gold hover:bg-gold/10 transition-all border border-slate-700/80 bg-[#060F1A]"
            >
              <ExternalLink size={12} className="text-gold" />
              <span className="hidden sm:inline">Storefront</span>
            </Link>

            {/* Admin Avatar */}
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-gold to-[#8A681F] flex items-center justify-center text-[#0B192C] text-xs font-black shadow-sm">
              AZ
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 p-4 lg:p-7 bg-[#07111E]">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>

        <footer className="px-6 py-3.5 border-t border-slate-800 bg-[#0B192C]">
          <p className="text-[11px] text-slate-400 text-center font-mono">
            Azytion GemTrade · Certified Gemstone Marketplace · Admin Console v1.0
          </p>
        </footer>

        {/* Unified Toast notification styled with app navy & gold */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3500,
            style: {
              background: "#0B192C",
              color: "#FAF9F5",
              borderRadius: "14px",
              fontWeight: "600",
              fontSize: "13px",
              border: "1px solid rgba(197, 158, 63, 0.35)",
              boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
            },
          }}
        />
      </div>
    </div>
  );
}
