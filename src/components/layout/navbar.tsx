"use client";

import * as React from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useSession, signOut } from "next-auth/react";
import {
  ShoppingBag,
  User,
  Menu,
  X,
  Sun,
  Moon,
  ArrowRight,
  Globe,
  LogIn,
  LogOut,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/brand-logo";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart-store";
import { useCurrencyStore } from "@/store/currency-store";
import {
  useLanguageStore,
  type SupportedLanguage,
} from "@/store/language-store";
import { DICTIONARY } from "@/lib/i18n";
import type { SupportedCurrency } from "@/lib/currency";
import { AnimatePresence, motion } from "framer-motion";

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const { data: session, status } = useSession();
  const [mounted, setMounted] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const items = useCartStore((s) => s.items);
  const setCartOpen = useCartStore((s) => s.setOpen);
  const { currency, setCurrency } = useCurrencyStore();
  const { lang, setLang } = useLanguageStore();

  const t = DICTIONARY[lang].nav;
  const totalCount = items.reduce((acc, i) => acc + i.quantity, 0);

  const isLoggedIn = status === "authenticated" && Boolean(session?.user);
  const isAdmin = (session?.user as { role?: string } | undefined)?.role === "ADMIN";
  const accountHref = !isLoggedIn ? "/login" : isAdmin ? "/admin" : "/cuenta";
  const accountLabel = !isLoggedIn
    ? lang === "en"
      ? "Sign In"
      : "Iniciar Sesión"
    : t.account;

  const navLinks = [
    { href: "/catalogo", label: t.catalog },
    { href: "/catalogo?categoria=ia-copilotos", label: t.ai },
    { href: "/catalogo?categoria=streaming-media", label: t.streaming },
    { href: "/catalogo?categoria=diseno-creatividad", label: t.design },
    { href: "/#como-funciona", label: t.howItWorks },
  ];

  React.useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6 min-w-0">
          <BrandLogo />
          <nav
            className="hidden lg:flex items-center gap-4 xl:gap-5"
            aria-label="Navegación principal"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Selector de Idioma ES / EN */}
          <div className="relative flex items-center">
            <Globe className="pointer-events-none absolute left-2 sm:left-2.5 h-3.5 w-3.5 text-[#739AF9]" />
            <select
              value={lang}
              onChange={(e) => {
                const nextLang = e.target.value as SupportedLanguage;
                setLang(nextLang);
                if (nextLang === "en") {
                  setCurrency("USD", false);
                }
              }}
              aria-label="Seleccionar idioma"
              className="h-8 sm:h-9 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] pl-6 sm:pl-7 pr-2 font-mono text-[11px] sm:text-xs text-[var(--text-primary)] focus:border-[#739AF9] focus:outline-none cursor-pointer"
            >
              <option value="es">ES</option>
              <option value="en">EN</option>
            </select>
          </div>

          {/* Selector de Moneda PEN / USD */}
          <select
            value={currency === "PEN" || currency === "USD" ? currency : "PEN"}
            onChange={(e) =>
              setCurrency(e.target.value as SupportedCurrency, true)
            }
            aria-label="Seleccionar moneda"
            className="h-8 sm:h-9 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] px-2 sm:px-2.5 font-mono text-[11px] sm:text-xs text-[var(--text-primary)] focus:border-[#739AF9] focus:outline-none cursor-pointer"
          >
            <option value="PEN">PEN</option>
            <option value="USD">USD</option>
          </select>

          {/* Toggle Tema */}
          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] cursor-pointer"
              aria-label="Cambiar tema claro/oscuro"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          )}

          {/* Botón Carrito */}
          <button
            onClick={() => setCartOpen(true)}
            className="relative flex h-8 sm:h-9 items-center gap-1.5 sm:gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] px-2.5 sm:px-3 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] cursor-pointer"
            aria-label={t.cart}
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden md:inline">{t.cart}</span>
            {totalCount > 0 && (
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--cta-bg)] px-1 font-mono text-[10px] font-bold text-[var(--cta-fg)]">
                {totalCount}
              </span>
            )}
          </button>

          {/* Acceso visible en Móvil (Iniciar Sesión / Cuenta / Admin) */}
          <Link
            href={accountHref}
            aria-label={accountLabel}
            title={accountLabel}
            className="flex sm:hidden h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#739AF9] to-[#4B74E6] text-white shadow-[0_0_14px_rgba(115,154,249,0.3)]"
          >
            {isLoggedIn ? (
              <User className="h-4 w-4" />
            ) : (
              <LogIn className="h-4 w-4" />
            )}
          </Link>

          {/* Acceso en Tablet/Desktop */}
          <Button
            variant="default"
            size="sm"
            className="hidden sm:inline-flex"
            asChild
          >
            <Link href={accountHref}>
              {isLoggedIn ? (
                <User className="h-3.5 w-3.5" />
              ) : (
                <LogIn className="h-3.5 w-3.5" />
              )}
              {accountLabel}
            </Link>
          </Button>

          {/* Hamburguesa SOLO en Celular / Tablet (< lg) */}
          <button
            onClick={() => setMobileOpen((p) => !p)}
            className="flex lg:hidden h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-primary)] cursor-pointer"
            aria-label="Menú móvil"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Menú Móvil Fluido */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] lg:hidden"
          >
            <div className="flex flex-col space-y-1 px-4 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--surface)] hover:text-[var(--text-primary)]"
                >
                  {link.label}
                </Link>
              ))}

              <div className="mt-2 border-t border-[var(--border-subtle)] pt-3 space-y-2">
                {!isLoggedIn ? (
                  <div className="grid grid-cols-2 gap-2">
                    <Button size="sm" asChild>
                      <Link href="/login" onClick={() => setMobileOpen(false)}>
                        <LogIn className="h-3.5 w-3.5" />
                        {lang === "en" ? "Sign In" : "Iniciar Sesión"}
                      </Link>
                    </Button>
                    <Button variant="outline" size="sm" asChild>
                      <Link href="/registro" onClick={() => setMobileOpen(false)}>
                        {lang === "en" ? "Register" : "Registrarse"}
                      </Link>
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Link
                      href={accountHref}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between rounded-xl border border-[#739AF9]/40 bg-[var(--surface)] px-3 py-2.5 text-sm font-semibold text-[var(--text-primary)]"
                    >
                      <span>{t.vault}</span>
                      <ArrowRight className="h-4 w-4 text-[#739AF9]" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        signOut({ callbackUrl: "/" });
                      }}
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-red-400 cursor-pointer"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      {lang === "en" ? "Sign Out" : "Cerrar Sesión"}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
