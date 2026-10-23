"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock, Mail, ArrowRight, Gem, ShieldCheck, Sparkles } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import { motion } from "framer-motion";

export default function AdminLoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email.trim() || !formData.password.trim()) {
      toast.error("Please enter both email and password");
      return;
    }
    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email.trim(),
          password: formData.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || "Invalid credentials. Please verify your email and password.");
        setIsLoading(false);
        return;
      }

      toast.success("Authentication verified. Entering vault console...");
      setTimeout(() => {
        window.location.href = "/admin/dashboard";
      }, 600);
    } catch {
      toast.error("Network connection error. Please try again.");
      setIsLoading(false);
    }
  };

  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
            /* Fix autofill colors & disable browser password reveal icon conflict */
            .admin-login-input:-webkit-autofill,
            .admin-login-input:-webkit-autofill:hover,
            .admin-login-input:-webkit-autofill:focus,
            .admin-login-input:-webkit-autofill:active {
              -webkit-box-shadow: 0 0 0 1000px #060F1A inset !important;
              -webkit-text-fill-color: #FFFFFF !important;
              caret-color: #FFFFFF !important;
              transition: background-color 5000s ease-in-out 0s;
            }
            .admin-login-input::-ms-reveal,
            .admin-login-input::-ms-clear {
              display: none !important;
            }
          `,
        }}
      />

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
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

      <div className="min-h-screen bg-[#060F1A] flex items-center justify-center p-4 sm:p-6 relative overflow-hidden font-sans [color-scheme:dark]">
        {/* ── Background Atmospheric Gradients ── */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Subtle geometric luxury grid */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: `linear-gradient(rgba(197,158,63,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(197,158,63,0.6) 1px, transparent 1px)`,
              backgroundSize: "72px 72px",
            }}
          />

          {/* Deep Imperial Navy center glow */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full opacity-60"
            style={{
              background: "radial-gradient(circle, #0B192C 0%, #060F1A 70%, transparent 100%)",
            }}
          />

          {/* Warm gold ambient aura top-right */}
          <div
            className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full opacity-30"
            style={{
              background: "radial-gradient(circle, rgba(197,158,63,0.25) 0%, transparent 70%)",
            }}
          />

          {/* Sapphire aura bottom-left */}
          <div
            className="absolute -bottom-32 -left-32 w-[550px] h-[550px] rounded-full opacity-25"
            style={{
              background: "radial-gradient(circle, rgba(30,62,98,0.4) 0%, transparent 70%)",
            }}
          />
        </div>

        {/* ── Center Login Card ── */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="relative w-full max-w-md z-10"
        >
          {/* Brand Header */}
          <div className="text-center mb-7">
            <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#0B192C] border border-[#D4AF37]/30 p-2 shadow-2xl shadow-[#D4AF37]/15 mb-4 group transition-transform hover:scale-105">
              <img
                src="/azytion-logo.png"
                alt="Azytion GemTrade"
                className="w-full h-full object-contain"
              />
            </div>

            <div>
              <div className="flex items-center justify-center gap-1.5 tracking-tight mb-1">
                <span className="font-sans text-2xl sm:text-3xl font-black text-white tracking-tight leading-none">
                  AZYTION
                </span>
                <span className="font-sans text-2xl sm:text-3xl font-black text-[#D4AF37] tracking-tight leading-none">
                  GEMTRADE
                </span>
              </div>
              <p className="text-[#D4AF37] text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] mt-1 text-slate-300">
                Global Gemstone Marketplace · Vault Admin
              </p>
            </div>
          </div>

          {/* Card Container */}
          <div className="bg-[#0B192C]/90 backdrop-blur-xl rounded-3xl border border-slate-700/80 shadow-2xl overflow-hidden relative">
            {/* Top gold accent line */}
            <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

            <div className="p-7 sm:p-9 space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Sparkles size={14} className="text-[#D4AF37]" />
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-white tracking-tight">
                    Exchange Console Access
                  </h2>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed font-normal">
                  Enter your verified administrator credentials to manage inventory, categories, currency rates, and client inquiries.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Email Address */}
                <div>
                  <label htmlFor="admin-email-input" className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-2">
                    Administrator Email
                  </label>
                  <div className="relative flex items-center">
                    <span className="absolute left-3.5 text-[#D4AF37]/70 pointer-events-none z-10">
                      <Mail size={17} />
                    </span>
                    <input
                      type="email"
                      id="admin-email-input"
                      name="email"
                      value={formData.email}
                      onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                      required
                      autoComplete="email"
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck={false}
                      placeholder="azytionlk@gmail.com"
                      className="admin-login-input w-full pl-11 pr-4 py-3.5 bg-[#060F1A] text-white border border-slate-700/80 rounded-xl text-base sm:text-sm font-medium outline-none transition-all placeholder:text-slate-500 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 focus:bg-[#071322]"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label htmlFor="admin-password-input" className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider">
                      Master Password
                    </label>
                  </div>
                  <div className="relative flex items-center">
                    <span className="absolute left-3.5 text-[#D4AF37]/70 pointer-events-none z-10">
                      <Lock size={17} />
                    </span>
                    <input
                      type={showPassword ? "text" : "password"}
                      id="admin-password-input"
                      name="password"
                      value={formData.password}
                      onChange={(e) => setFormData((p) => ({ ...p, password: e.target.value }))}
                      required
                      autoComplete="current-password"
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck={false}
                      placeholder="••••••••••••"
                      className="admin-login-input w-full pl-11 pr-12 py-3.5 bg-[#060F1A] text-white border border-slate-700/80 rounded-xl text-base sm:text-sm font-medium outline-none transition-all placeholder:text-slate-500 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 focus:bg-[#071322]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((p) => !p)}
                      className="absolute right-3.5 text-slate-400 hover:text-[#D4AF37] transition-colors p-1.5 rounded-lg hover:bg-white/5 cursor-pointer z-10"
                      tabIndex={-1}
                      title={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full relative overflow-hidden flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-xl font-bold text-sm text-[#0B192C] bg-gradient-to-r from-[#C59E3F] via-[#DFC27F] to-[#C59E3F] hover:from-[#DFC27F] hover:to-[#C59E3F] shadow-lg shadow-[#D4AF37]/25 hover:shadow-[#D4AF37]/40 transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-[#0B192C] border-t-transparent rounded-full animate-spin" />
                        <span>Verifying Security Token…</span>
                      </div>
                    ) : (
                      <>
                        <span>Sign In to Admin Console</span>
                        <ArrowRight size={16} />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>

            {/* Bottom Security Highlights */}
            <div className="px-7 sm:px-9 py-4 bg-[#060F1A]/90 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
              <div className="flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-emerald-400" />
                <span>256-bit Encrypted Session</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Gem size={13} className="text-[#D4AF37]" />
                <span>Certified Vault Access</span>
              </div>
            </div>
          </div>

          {/* Footer note */}
          <div className="text-center mt-6">
            <p className="text-slate-500 text-xs">
              © {new Date().getFullYear()} Azytion GemTrade. All rights reserved.
            </p>
          </div>
        </motion.div>
      </div>
    </>
  );
}
