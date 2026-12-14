export function buildOrganizationJsonLd(appUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "BillCodex",
    url: appUrl,
    logo: `${appUrl}/brand/billcodex-logo.png`,
    sameAs: [
      process.env.NEXT_PUBLIC_TELEGRAM_URL || "https://t.me/billcodex",
    ],
  };
}

export function buildFaqJsonLd(
  items: { question: string; answer: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
