"use client";

import { Toaster } from "react-hot-toast";

export default function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 3500,
        style: {
          background: "#0B192C",
          color: "#FFFFFF",
          border: "1px solid rgba(197, 158, 63, 0.4)",
          borderRadius: "14px",
          fontSize: "13px",
          fontWeight: 500,
          boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.25)",
        },
        success: {
          iconTheme: {
            primary: "#C59E3F",
            secondary: "#0B192C",
          },
        },
      }}
    />
  );
}
