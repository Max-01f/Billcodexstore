"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SessionProvider } from "next-auth/react";
import { MotionConfig } from "framer-motion";
import { Toaster } from "sonner";
import { useCurrencyStore } from "@/store/currency-store";

function CurrencyAutoDetector() {
  const hasManualSelection = useCurrencyStore((s) => s.hasManualSelection);
  const setCurrency = useCurrencyStore((s) => s.setCurrency);

  React.useEffect(() => {
    if (hasManualSelection) return;

    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/geo", { cache: "no-store" });
        if (res.ok) {
          const data = (await res.json()) as {
            currency?: "PEN" | "USD" | null;
          };
          if (!cancelled && data.currency) {
            setCurrency(data.currency, false);
            return;
          }
        }
      } catch {
        // Fallback por zona horaria si no hay header CDN
      }

      if (cancelled) return;
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      if (tz === "America/Lima") {
        setCurrency("PEN", false);
      } else if (tz) {
        setCurrency("USD", false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [hasManualSelection, setCurrency]);

  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = React.useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange
    >
      <SessionProvider>
        <QueryClientProvider client={queryClient}>
          <MotionConfig
            reducedMotion="user"
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <CurrencyAutoDetector />
            {children}
            <Toaster
              position="bottom-right"
              toastOptions={{
                className:
                  "bg-[var(--surface)] text-[var(--text-primary)] border border-[var(--border-subtle)] rounded-xl font-sans",
              }}
            />
          </MotionConfig>
        </QueryClientProvider>
      </SessionProvider>
    </NextThemesProvider>
  );
}
