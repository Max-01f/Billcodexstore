"use client";

import Link from "next/link";
import { Zap, ShieldCheck, CreditCard, Headphones } from "lucide-react";
import { ToolLogo } from "@/components/ui/tool-logo";
import { useLanguageStore } from "@/store/language-store";
import { DICTIONARY } from "@/lib/i18n";

const MARQUEE_TOOLS = [
  { name: "ChatGPT Plus", logo: "/logos/chatgpt-plus.svg" },
  { name: "Google Gemini AI", logo: "/images/products/gemini.png" },
  { name: "ElevenReader Ultra", logo: "/images/products/elevenreader.png" },
  { name: "Grok + Cursor", logo: "/images/products/grok-cursor.png" },
  { name: "Gamma Pro", logo: "/images/products/gamma.png" },
  { name: "Netflix 4K", logo: "/images/products/netflix.png" },
  { name: "Spotify Premium", logo: "/images/products/spotify.png" },
  { name: "YouTube Premium", logo: "/images/products/youtube.png" },
  { name: "Prime Video", logo: "/images/products/prime-video.png" },
  { name: "Crunchyroll", logo: "/images/products/crunchyroll.png" },
  { name: "Canva Pro Edu", logo: "/images/products/canva.png" },
  { name: "CapCut Pro", logo: "/images/products/capcut.png" },
  { name: "Adobe Creative Cloud", logo: "/images/products/adobe.png" },
  { name: "Figma Education", logo: "/images/products/figma.png" },
  { name: "Picsart Pro", logo: "/images/products/picsart.png" },
  { name: "Coursera Org+", logo: "/images/products/coursera.png" },
  { name: "Duolingo Super", logo: "/images/products/duolingo.png" },
  { name: "NordVPN", logo: "/images/products/nordvpn.png" },
];

export function TrustBarMarquee() {
  const lang = useLanguageStore((s) => s.lang);
  const t = DICTIONARY[lang].trust;

  return (
    <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { icon: Zap, label: t.instant },
            { icon: ShieldCheck, label: t.warranty },
            { icon: CreditCard, label: t.payments },
            { icon: Headphones, label: t.support },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)]/80 px-3 py-2.5 text-xs font-mono text-[var(--text-secondary)]"
              >
                <Icon className="h-3.5 w-3.5 shrink-0 text-[#739AF9]" />
                <span className="truncate">{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="relative overflow-hidden border-t border-[var(--border-subtle)] py-4">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[var(--bg-secondary)] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[var(--bg-secondary)] to-transparent" />
        <div className="animate-marquee items-center">
          {[...MARQUEE_TOOLS, ...MARQUEE_TOOLS].map((tool, idx) => (
            <Link
              key={`${tool.name}-${idx}`}
              href={`/catalogo?q=${encodeURIComponent(tool.name.split(" ")[0])}`}
              className="mx-4 inline-flex items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[#739AF9] hover:text-[var(--text-primary)]"
            >
              <ToolLogo
                src={tool.logo}
                alt={tool.name}
                size="sm"
                className="h-6 w-6 p-0.5 rounded-md border-0 bg-transparent shadow-none"
              />
              <span>{tool.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
