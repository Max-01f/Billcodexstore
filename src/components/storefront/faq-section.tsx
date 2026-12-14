"use client";

import * as React from "react";
import Image from "next/image";
import * as Accordion from "@radix-ui/react-accordion";
import { Plus, Minus } from "lucide-react";
import { buildFaqJsonLd } from "@/lib/seo";
import { useLanguageStore } from "@/store/language-store";
import { DICTIONARY } from "@/lib/i18n";

export function FaqSection() {
  const lang = useLanguageStore((s) => s.lang);
  const t = DICTIONARY[lang].faq;
  const faqJsonLd = buildFaqJsonLd([...DICTIONARY.es.faq.items]);

  return (
    <section
      id="faq"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20 sm:py-24"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-[#739AF9]">
            {t.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            {t.title}
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="flex justify-center lg:col-span-5">
            <div className="relative flex items-center justify-center p-6">
              <div className="pointer-events-none absolute inset-0 rounded-full bg-[#739AF9]/20 blur-3xl" />
              <Image
                src="/brand/billcodex-logo.png"
                alt="BillCodex"
                width={190}
                height={190}
                className="relative z-10 h-40 w-40 sm:h-48 sm:w-48 object-contain drop-shadow-[0_0_32px_rgba(115,154,249,0.35)]"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <Accordion.Root
              type="single"
              collapsible
              defaultValue="item-0"
              className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]"
            >
              {t.items.map((item, index) => (
                <Accordion.Item
                  key={item.question}
                  value={`item-${index}`}
                  className="py-5"
                >
                  <Accordion.Header>
                    <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 text-left text-base font-medium text-[var(--text-primary)] focus:outline-none cursor-pointer">
                      <span>{item.question}</span>
                      <span className="shrink-0 text-[var(--text-secondary)] group-data-[state=open]:hidden">
                        <Plus className="h-4 w-4" />
                      </span>
                      <span className="hidden shrink-0 text-[var(--text-primary)] group-data-[state=open]:inline">
                        <Minus className="h-4 w-4" />
                      </span>
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="pt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.answer}
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </div>
        </div>
      </div>
    </section>
  );
}
