"use client";

import { useEffect } from "react";

export function ErrorSuppressor() {
  useEffect(() => {
    const originalError = console.error;
    console.error = (...args) => {
      const msg = args[0];
      if (
        typeof msg === "string" &&
        (msg.includes("initCoreHelpers") || msg.includes("grecaptcha"))
      ) {
        return;
      }
      originalError.apply(console, args);
    };

    const errorHandler = (e: ErrorEvent) => {
      if (
        e.message.includes("initCoreHelpers") ||
        e.message.includes("grecaptcha")
      ) {
        e.preventDefault();
        e.stopPropagation();
        return true; // Prevent default error handling
      }
    };

    window.addEventListener("error", errorHandler, true);

    return () => {
      console.error = originalError;
      window.removeEventListener("error", errorHandler, true);
    };
  }, []);

  return null;
}
