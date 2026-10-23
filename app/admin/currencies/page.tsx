"use client";

import { useState, useEffect, useCallback } from "react";
import {
  DollarSign, Plus, Edit2, Trash2, Save, X, RefreshCw, Check,
  Star, AlertCircle, ArrowUpDown, Calculator,
} from "lucide-react";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";

interface Currency {
  id: number;
  code: string;
  name: string;
  symbol: string;
  rate: number;
  isBase: boolean;
  isActive: boolean;
  updatedAt?: string;
}

const inputCls = "w-full px-3 py-2 bg-[#060F1A] text-white border border-slate-700/80 rounded-xl text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-all placeholder:text-slate-500";
const labelCls = "block text-[10.5px] font-bold text-slate-300 uppercase tracking-wider mb-1.5";

const DEFAULT_CURRENCIES: Omit<Currency, "id" | "updatedAt">[] = [
  { code: "USD", name: "US Dollar",         symbol: "$",    rate: 1,      isBase: true,  isActive: true },
  { code: "EUR", name: "Euro",              symbol: "€",    rate: 0.92,   isBase: false, isActive: true },
  { code: "GBP", name: "British Pound",     symbol: "£",    rate: 0.79,   isBase: false, isActive: true },
  { code: "LKR", name: "Sri Lankan Rupee",  symbol: "Rs",   rate: 300,    isBase: false, isActive: true },
  { code: "AED", name: "UAE Dirham",        symbol: "AED",  rate: 3.67,   isBase: false, isActive: true },
  { code: "CHF", name: "Swiss Franc",       symbol: "CHF",  rate: 0.90,   isBase: false, isActive: true },
  { code: "SGD", name: "Singapore Dollar",  symbol: "S$",   rate: 1.34,   isBase: false, isActive: true },
];

function DeleteModal({ name, onConfirm, onCancel }: { name: string; onConfirm: () => void; onCancel: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onCancel}
    >
      <motion.div
        initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }}
        className="bg-[#0B192C] border border-slate-700 rounded-2xl p-6 max-w-sm w-full shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <div className="w-12 h-12 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Trash2 size={22} className="text-red-400" />
        </div>
        <h3 className="font-semibold text-white text-center mb-2">Remove Currency?</h3>
        <p className="text-white/40 text-sm text-center mb-6 leading-relaxed">
          &ldquo;<span className="text-white/70">{name}</span>&rdquo; will be removed. Base currencies cannot be deleted.
        </p>
        <div className="flex gap-3">
          <button onClick={onCancel} className="flex-1 border border-white/8 text-white/50 hover:text-white hover:border-white/20 font-semibold py-2.5 rounded-xl text-sm transition-all">
            Cancel
          </button>
          <button onClick={onConfirm} className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-2.5 rounded-xl text-sm transition-all">
            Remove
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function AddEditModal({
  currency,
  onClose,
  onSave,
}: {
  currency?: Partial<Currency>;
  onClose: () => void;
  onSave: (data: any) => void;
}) {
  const isEdit = !!currency?.id;
  const [form, setForm] = useState({
    code: currency?.code || "",
    name: currency?.name || "",
    symbol: currency?.symbol || "",
    rate: currency?.rate?.toString() || "1",
    isBase: currency?.isBase || false,
    isActive: currency?.isActive !== undefined ? currency.isActive : true,
  });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.code || !form.name || !form.symbol || !form.rate) {
      toast.error("All fields are required");
      return;
    }
    const rateNum = parseFloat(form.rate);
    if (isNaN(rateNum) || rateNum <= 0) {
      toast.error("Rate must be a positive number");
      return;
    }
    setSaving(true);
    await onSave({
      ...form,
      code: form.code.toUpperCase().trim(),
      rate: rateNum,
    });
    setSaving(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95 }}
        className="bg-[#0B192C] border border-slate-700 rounded-2xl p-6 max-w-md w-full shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="font-bold text-white">{isEdit ? "Edit Currency" : "Add New Currency"}</h3>
            <p className="text-white/30 text-xs mt-0.5">Set manual exchange rate against USD base</p>
          </div>
          <button onClick={onClose} className="p-1.5 text-white/30 hover:text-white rounded-lg transition-colors">
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Currency Code *</label>
              <input
                type="text" value={form.code}
                onChange={e => setForm(p => ({ ...p, code: e.target.value.toUpperCase() }))}
                placeholder="USD" maxLength={5} className={inputCls}
                disabled={isEdit}
              />
            </div>
            <div>
              <label className={labelCls}>Symbol *</label>
              <input
                type="text" value={form.symbol}
                onChange={e => setForm(p => ({ ...p, symbol: e.target.value }))}
                placeholder="$" maxLength={10} className={inputCls}
              />
            </div>
          </div>
          <div>
            <label className={labelCls}>Currency Name *</label>
            <input
              type="text" value={form.name}
              onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
              placeholder="US Dollar" className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>
              Exchange Rate (1 USD = ? {form.code || "CCY"}) *
            </label>
            <input
              type="number" value={form.rate} step="0.0001" min="0.0001"
              onChange={e => setForm(p => ({ ...p, rate: e.target.value }))}
              placeholder="1.0000" className={inputCls}
            />
            {form.rate && !isNaN(parseFloat(form.rate)) && parseFloat(form.rate) > 0 && (
              <p className="text-[11px] text-gold/60 mt-1">
                Preview: $1,000 USD = {form.symbol}{(1000 * parseFloat(form.rate)).toLocaleString("en-US", { maximumFractionDigits: 2 })} {form.code}
              </p>
            )}
          </div>
          <div className="flex items-center gap-4 pt-1">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox" checked={form.isActive}
                onChange={e => setForm(p => ({ ...p, isActive: e.target.checked }))}
                className="w-4 h-4 rounded accent-gold"
              />
              <span className="text-sm text-white/60">Active</span>
            </label>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 border border-white/8 text-white/50 hover:text-white font-semibold py-2.5 rounded-xl text-sm transition-all">
              Cancel
            </button>
            <button
              type="submit" disabled={saving}
              className="flex-1 bg-gold hover:bg-gold/90 text-[#151518] font-bold py-2.5 rounded-xl text-sm transition-all flex items-center justify-center gap-2"
            >
              {saving ? <RefreshCw size={14} className="animate-spin" /> : <Save size={14} />}
              {saving ? "Saving…" : isEdit ? "Update Rate" : "Add Currency"}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}

export default function AdminCurrenciesPage() {
  const [currencies, setCurrencies] = useState<Currency[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editCurrency, setEditCurrency] = useState<Currency | null>(null);
  const [deleteCurrency, setDeleteCurrency] = useState<Currency | null>(null);
  const [previewAmount, setPreviewAmount] = useState("1000");

  const fetchCurrencies = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/currencies", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setCurrencies(Array.isArray(data) ? data : []);
      } else {
        toast.error("Failed to load currencies");
      }
    } catch {
      toast.error("Failed to load currencies");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchCurrencies(); }, [fetchCurrencies]);

  const handleSave = async (data: any) => {
    const isEdit = !!(editCurrency?.id);
    try {
      const res = await fetch("/api/currencies", {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(isEdit ? { id: editCurrency!.id, ...data } : data),
      });
      const json = await res.json();
      if (!res.ok) { toast.error(json.error || "Failed to save"); return; }
      toast.success(isEdit ? "Exchange rate updated!" : "Currency added!");
      setShowAddModal(false);
      setEditCurrency(null);
      fetchCurrencies();
    } catch {
      toast.error("Network error");
    }
  };

  const handleDelete = async () => {
    if (!deleteCurrency) return;
    try {
      const res = await fetch(`/api/currencies?id=${deleteCurrency.id}`, { method: "DELETE" });
      const json = await res.json();
      if (!res.ok) { toast.error(json.error || "Failed to delete"); return; }
      toast.success(`${deleteCurrency.code} removed`);
      setDeleteCurrency(null);
      fetchCurrencies();
    } catch {
      toast.error("Network error");
    }
  };

  const handleToggleActive = async (c: Currency) => {
    try {
      const res = await fetch("/api/currencies", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: c.id, is_active: !c.isActive }),
      });
      if (res.ok) {
        toast.success(`${c.code} ${!c.isActive ? "activated" : "deactivated"}`);
        fetchCurrencies();
      }
    } catch { toast.error("Network error"); }
  };

  const previewNum = parseFloat(previewAmount) || 1000;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-white tracking-tight">Currencies & Exchange Rates</h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-0.5">Set manual rates for buyer-facing price conversions. Base currency is USD.</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-gradient-to-r from-[#C59E3F] to-[#DFC27F] hover:from-[#DFC27F] hover:to-[#C59E3F] text-[#0B192C] font-bold px-4 py-2.5 rounded-xl text-sm transition-all shadow-md shadow-gold/20 cursor-pointer"
        >
          <Plus size={16} />
          Add Currency
        </button>
      </div>

      {/* Live Conversion Preview */}
      <div className="bg-[#0B192C] rounded-2xl border border-slate-800 shadow-md p-5">
        <div className="flex items-center gap-2 mb-4">
          <Calculator size={15} className="text-gold" />
          <h3 className="font-semibold text-white text-sm">Live Conversion Preview</h3>
          <span className="text-[10px] text-white/30">Enter any USD amount to preview all conversions</span>
        </div>
        <div className="flex items-center gap-3 mb-4">
          <span className="text-white/40 text-sm font-mono">$</span>
          <input
            type="number"
            value={previewAmount}
            onChange={e => setPreviewAmount(e.target.value)}
            className="w-40 px-3 py-2 bg-black/40 text-white border border-white/10 rounded-xl text-sm outline-none focus:border-gold/40 font-mono"
            placeholder="1000"
          />
          <span className="text-white/40 text-sm">USD</span>
        </div>
        {currencies.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
            {currencies.filter(c => c.isActive).map(c => (
              <div key={c.id} className="p-3 rounded-xl bg-black/20 border border-white/5">
                <span className="text-[10px] text-white/30 block">{c.name}</span>
                <span className="font-mono text-sm font-bold text-white">
                  {c.symbol}{(previewNum * c.rate).toLocaleString("en-US", { maximumFractionDigits: 2 })}
                </span>
                <span className="text-[10px] text-gold/50">{c.code} (×{c.rate})</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Currencies Table */}
      <div className="bg-[#0B192C] rounded-2xl border border-slate-800 shadow-md overflow-hidden">
        <div className="p-5 border-b border-white/5 flex items-center justify-between">
          <h3 className="font-semibold text-white text-sm">All Currencies ({currencies.length})</h3>
          <button onClick={fetchCurrencies} className="text-white/30 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/5">
            <RefreshCw size={14} />
          </button>
        </div>

        {loading ? (
          <div className="p-12 text-center">
            <RefreshCw size={24} className="animate-spin text-gold/50 mx-auto mb-3" />
            <p className="text-white/30 text-sm">Loading currencies…</p>
          </div>
        ) : currencies.length === 0 ? (
          <div className="p-12 text-center">
            <DollarSign size={32} className="text-white/10 mx-auto mb-3" />
            <p className="text-white/30 text-sm">No currencies configured yet.</p>
            <button onClick={() => setShowAddModal(true)} className="mt-3 text-gold text-sm hover:underline">
              Add your first currency →
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left text-[10px] font-bold text-white/30 uppercase tracking-widest px-5 py-3">Code</th>
                  <th className="text-left text-[10px] font-bold text-white/30 uppercase tracking-widest px-4 py-3">Currency</th>
                  <th className="text-left text-[10px] font-bold text-white/30 uppercase tracking-widest px-4 py-3">Symbol</th>
                  <th className="text-right text-[10px] font-bold text-white/30 uppercase tracking-widest px-4 py-3">Rate (per 1 USD)</th>
                  <th className="text-left text-[10px] font-bold text-white/30 uppercase tracking-widest px-4 py-3">Status</th>
                  <th className="text-right text-[10px] font-bold text-white/30 uppercase tracking-widest px-5 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {currencies.map((c, i) => (
                  <motion.tr
                    key={c.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="border-b border-white/3 hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-white text-sm">{c.code}</span>
                        {c.isBase && (
                          <span className="px-1.5 py-0.5 rounded-md bg-gold/15 text-gold text-[9px] font-bold uppercase tracking-wider flex items-center gap-1">
                            <Star size={8} /> Base
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-white/60 text-sm">{c.name}</td>
                    <td className="px-4 py-3.5 font-mono text-white/70 text-sm">{c.symbol}</td>
                    <td className="px-4 py-3.5 text-right">
                      <span className="font-mono font-bold text-white text-sm">{c.rate.toFixed(4)}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <button
                        onClick={() => !c.isBase && handleToggleActive(c)}
                        disabled={c.isBase}
                        className={`flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full transition-colors ${
                          c.isActive
                            ? "bg-emerald-500/12 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20"
                            : "bg-white/5 text-white/30 border border-white/10 hover:bg-white/10"
                        } ${c.isBase ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
                      >
                        {c.isActive ? <Check size={10} /> : <X size={10} />}
                        {c.isActive ? "Active" : "Inactive"}
                      </button>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setEditCurrency(c)}
                          className="p-1.5 text-white/30 hover:text-gold hover:bg-gold/8 rounded-lg transition-colors"
                          title="Edit rate"
                        >
                          <Edit2 size={14} />
                        </button>
                        {!c.isBase && (
                          <button
                            onClick={() => setDeleteCurrency(c)}
                            className="p-1.5 text-white/30 hover:text-red-400 hover:bg-red-500/8 rounded-lg transition-colors"
                            title="Remove currency"
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Info Banner */}
      <div className="p-4 rounded-2xl bg-blue-500/5 border border-blue-500/15 flex items-start gap-3">
        <AlertCircle size={16} className="text-blue-400 shrink-0 mt-0.5" />
        <div>
          <p className="text-sm text-white/60 leading-relaxed">
            <strong className="text-white/80">How exchange rates work:</strong> All gemstone prices are stored in USD. When a buyer selects a different currency, the price is automatically converted using <strong className="text-gold">Price × Rate</strong>. For example, if a gemstone is listed at $5,000 USD and LKR rate is 300, the buyer sees Rs 1,500,000.
          </p>
        </div>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {(showAddModal || editCurrency) && (
          <AddEditModal
            currency={editCurrency || undefined}
            onClose={() => { setShowAddModal(false); setEditCurrency(null); }}
            onSave={handleSave}
          />
        )}
        {deleteCurrency && (
          <DeleteModal
            name={`${deleteCurrency.name} (${deleteCurrency.code})`}
            onConfirm={handleDelete}
            onCancel={() => setDeleteCurrency(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
