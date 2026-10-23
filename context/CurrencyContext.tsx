"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

export type CurrencyCode = string;

export interface CurrencyItem {
  id: number;
  code: string;
  name: string;
  symbol: string;
  rate: number;
  isBase?: boolean;
  isActive?: boolean;
}

interface CurrencyContextType {
  currency: string;
  setCurrency: (c: string) => void;
  formatPrice: (amountUSD: number | string | undefined | null) => string;
  rates: Record<string, number>;
  symbols: Record<string, string>;
  currenciesList: CurrencyItem[];
  refreshCurrencies: () => Promise<void>;
}

const DEFAULT_CURRENCIES: CurrencyItem[] = [
  { id: 1, code: "USD", name: "US Dollar", symbol: "$", rate: 1.0, isBase: true, isActive: true },
  { id: 2, code: "EUR", name: "Euro", symbol: "€", rate: 0.92, isBase: false, isActive: true },
  { id: 3, code: "GBP", name: "British Pound", symbol: "£", rate: 0.79, isBase: false, isActive: true },
  { id: 4, code: "LKR", name: "Sri Lankan Rupee", symbol: "Rs ", rate: 300.0, isBase: false, isActive: true },
  { id: 5, code: "AED", name: "UAE Dirham", symbol: "AED ", rate: 3.67, isBase: false, isActive: true },
];

const DEFAULT_RATES: Record<string, number> = {
  USD: 1.0,
  EUR: 0.92,
  GBP: 0.79,
  LKR: 300.0,
  AED: 3.67,
};

const DEFAULT_SYMBOLS: Record<string, string> = {
  USD: "$",
  EUR: "€",
  GBP: "£",
  LKR: "Rs ",
  AED: "AED ",
};

const CurrencyContext = createContext<CurrencyContextType | null>(null);

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<string>("USD");
  const [currenciesList, setCurrenciesList] = useState<CurrencyItem[]>(DEFAULT_CURRENCIES);
  const [rates, setRates] = useState<Record<string, number>>(DEFAULT_RATES);
  const [symbols, setSymbols] = useState<Record<string, string>>(DEFAULT_SYMBOLS);

  const fetchCurrencies = useCallback(async () => {
    try {
      const res = await fetch("/api/currencies");
      if (res.ok) {
        const data: CurrencyItem[] = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          const activeOnly = data.filter((c) => c.isActive !== false);
          setCurrenciesList(activeOnly);

          const newRates: Record<string, number> = {};
          const newSymbols: Record<string, string> = {};

          data.forEach((c) => {
            newRates[c.code] = Number(c.rate) || 1;
            newSymbols[c.code] = c.symbol || c.code;
          });

          setRates(newRates);
          setSymbols(newSymbols);
        }
      }
    } catch {
      // Fallback safely to defaults
    }
  }, []);

  useEffect(() => {
    fetchCurrencies();
    const saved = localStorage.getItem("gemtrade_currency");
    if (saved) {
      setCurrencyState(saved);
    }
  }, [fetchCurrencies]);

  const setCurrency = (c: string) => {
    setCurrencyState(c);
    localStorage.setItem("gemtrade_currency", c);
  };

  const formatPrice = (amountUSD: number | string | undefined | null): string => {
    if (amountUSD === undefined || amountUSD === null || amountUSD === "") {
      return "Price on Request";
    }
    const val = typeof amountUSD === "string" ? parseFloat(amountUSD) : amountUSD;
    if (isNaN(val)) return "Price on Request";

    const currentRate = rates[currency] !== undefined ? rates[currency] : 1;
    const converted = val * currentRate;
    const sym = symbols[currency] || (currency + " ");

    return `${sym}${Math.round(converted).toLocaleString("en-US")}`;
  };

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency,
        formatPrice,
        rates,
        symbols,
        currenciesList,
        refreshCurrencies: fetchCurrencies,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    return {
      currency: "USD",
      setCurrency: () => {},
      formatPrice: (val: any) => (val ? `$${Number(val).toLocaleString()}` : "Price on Request"),
      rates: DEFAULT_RATES,
      symbols: DEFAULT_SYMBOLS,
      currenciesList: DEFAULT_CURRENCIES,
      refreshCurrencies: async () => {},
    };
  }
  return ctx;
}
