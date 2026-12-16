import type { SupportedLanguage } from "@/store/language-store";

export const DICTIONARY = {
  es: {
    nav: {
      catalog: "Catálogo",
      ai: "Inteligencia Artificial",
      streaming: "Streaming",
      design: "Diseño & Video",
      howItWorks: "Cómo Funciona",
      cart: "Carrito",
      account: "Mi Cuenta",
      vault: "Mi Cuenta / Bóveda",
    },
    trust: {
      instant: "Entrega Inmediata",
      warranty: "Garantía 24h a 7 días",
      payments: "Yape, Plin, PayPal & Tarjeta",
      support: "Soporte WhatsApp",
    },
    home: {
      featuredEyebrow: "Catálogo Destacado",
      featuredTitle: "Herramientas & Licencias Premium",
      viewFullCatalog: "Ver catálogo completo",
      allTab: "Todos",
      noProductsInCat: "No hay productos en esta categoría todavía.",
    },
    card: {
      inStock: "En stock",
      outOfStock: "Agotado",
      instant: "Instantánea",
      assisted: "Asistida",
      acquire: "Adquirir",
      addToCart: "Agregar al carrito",
      noVariants: "Sin variantes",
    },
    product: {
      home: "Inicio",
      selectedPrice: "PRECIO DEL PLAN SELECCIONADO",
      available: "Disponible",
      outOfStockShort: "Sin stock",
      choosePlan: "Elige tu variante / duración",
      days: "días",
      acquireWhatsApp: "Adquirir por WhatsApp",
      addToCart: "Agregar al Carrito",
      descriptionTitle: "Descripción General",
      activationTitle: "Instrucciones de Activación",
      warrantyTitle: "Términos de Garantía",
      relatedTitle: "También te puede interesar",
      supportWhatsApp: "Soporte WhatsApp",
      tabIncluded: "Qué incluye",
      tabDelivery: "Entrega y Activación",
      tabWarranty: "Condiciones y Garantía",
      clickToZoom: "Clic para ampliar",
      officialOffer: "PRODUCTO DIGITAL VERIFICADO",
      durationLabel: "Duración",
      deliveryAutoLabel: "Entrega Digital Rápida",
      deliveryManualLabel: "Activación Asistida",
      tabVideo: "Video Demo",
      demoVideoTitle: "Demostración de la herramienta",
    },
    cart: {
      title: "Tu Carrito",
      emptyTitle: "Tu carrito está vacío",
      emptyDesc:
        "Explora nuestras licencias digitales y suscripciones premium con entrega inmediata.",
      explore: "Explorar Catálogo",
      couponPlaceholder: "Código de cupón (ej. BILLCODEX10)",
      apply: "Aplicar",
      subtotal: "Subtotal",
      discount: "Descuento",
      total: "Total",
      checkoutWhatsApp: "Completar pedido por WhatsApp",
      checkoutWeb: "Pagar en web / Subir comprobante",
    },
    howItWorks: {
      eyebrow: "Flujo sin fricción",
      title: "¿Cómo funciona BillCodex?",
      subtitle:
        "Infraestructura optimizada para que obtengas tus herramientas digitales en minutos, con respaldo directo.",
      step1Title: "Elige tu herramienta y plan",
      step1Desc:
        "Selecciona el servicio, duración y modalidad: cuenta privada, compartida, invitación a tu correo o licencia.",
      step2Title: "Confirma por WhatsApp o Web",
      step2Desc:
        "Paga en Soles (PEN vía Yape / Plin / Transferencia) o Dólares (USD) con atención inmediata al +51 926 011 983.",
      step3Title: "Recibe tu acceso y soporte",
      step3Desc:
        "Obtén tus credenciales o activación rápida con instrucciones claras y cobertura de garantía vigente.",
      bento1Tag: "ESTADO DE ENTREGA",
      bento1Status: "Bóveda Digital · Entrega Rápida",
      bento1Title: "Activación Segura y Sin Intermediarios",
      bento1Desc:
        "Cada licencia, invitación o cuenta se entrega verificada con guía paso a paso para evitar bloqueos.",
      bento2Title: "Garantía Real y Transparente",
      bento2Desc:
        "Cada producto indica su cobertura exacta (desde 24 horas hasta 7 días, o 1 año en Canva Pro Edu) con soporte directo por WhatsApp.",
    },
    faq: {
      eyebrow: "Transparencia Total",
      title: "Preguntas Frecuentes",
      items: [
        {
          question: "¿Cómo compro una herramienta o suscripción en BillCodex?",
          answer:
            "Elige el producto y plan que deseas y haz clic en 'Adquirir por WhatsApp'. Se abrirá un chat directo al +51 926 011 983 con tu pedido listo para coordinar el pago por Yape, Plin, transferencia o PayPal.",
        },
        {
          question: "¿Qué monedas y métodos de pago aceptan?",
          answer:
            "Aceptamos Soles Peruanos (PEN vía Yape, Plin o transferencia) y Dólares (USD vía PayPal/Binance/tarjeta). Puedes cambiar la moneda desde la barra superior.",
        },
        {
          question: "¿Qué cobertura de garantía tienen los productos?",
          answer:
            "Cada producto muestra su garantía real en la ficha: desde 12h/24 horas hasta 7 días según el servicio, y 1 año completo en Canva Pro Edu. Si hay algún fallo dentro del plazo, te atendemos por WhatsApp.",
        },
        {
          question: "¿Cuál es la diferencia entre Cuenta Privada, Compartida o en tu Correo?",
          answer:
            "En tu propio correo recibes una invitación oficial directamente en tu cuenta personal. Cuenta Privada es de uso exclusivo para ti, y Cuenta Compartida ofrece acceso económico bajo las reglas indicadas.",
        },
      ],
    },
    footer: {
      desc: "Tu bóveda digital de confianza para herramientas de IA, streaming, diseño, educación y seguridad con entrega rápida.",
      catalogCol: "Catálogo",
      platformCol: "Plataforma",
      legalCol: "Legal & Garantías",
      terms: "Términos y Condiciones",
      privacy: "Política de Privacidad",
      refunds: "Política de Reembolsos y Garantías",
      support: "Soporte 24/7",
      copyright: "© 2026 BillCodex. Todos los derechos reservados.",
      developedBy: "Desarrollado por",
    },
  },
  en: {
    nav: {
      catalog: "Catalog",
      ai: "Artificial Intelligence",
      streaming: "Streaming",
      design: "Design & Video",
      howItWorks: "How It Works",
      cart: "Cart",
      account: "My Account",
      vault: "My Account / Vault",
    },
    trust: {
      instant: "Fast Delivery",
      warranty: "24h to 7-Day Warranty",
      payments: "Yape, Plin, PayPal & Card",
      support: "WhatsApp Support",
    },
    home: {
      featuredEyebrow: "Featured Catalog",
      featuredTitle: "Premium Digital Tools & Licenses",
      viewFullCatalog: "View full catalog",
      allTab: "All",
      noProductsInCat: "No products in this category yet.",
    },
    card: {
      inStock: "In stock",
      outOfStock: "Out of stock",
      instant: "Instant",
      assisted: "Assisted",
      acquire: "Buy now",
      addToCart: "Add to cart",
      noVariants: "No variants",
    },
    product: {
      home: "Home",
      selectedPrice: "SELECTED PLAN PRICE",
      available: "Available",
      outOfStockShort: "Out of stock",
      choosePlan: "Choose your plan / duration",
      days: "days",
      acquireWhatsApp: "Buy via WhatsApp",
      addToCart: "Add to Cart",
      descriptionTitle: "Overview",
      activationTitle: "Activation Instructions",
      warrantyTitle: "Warranty Terms",
      relatedTitle: "You may also like",
      supportWhatsApp: "WhatsApp Support",
      tabIncluded: "What's Included",
      tabDelivery: "Delivery & Activation",
      tabWarranty: "Warranty & Terms",
      clickToZoom: "Click to zoom",
      officialOffer: "VERIFIED DIGITAL PRODUCT",
      durationLabel: "Duration",
      deliveryAutoLabel: "Fast Digital Delivery",
      deliveryManualLabel: "Assisted Activation",
      tabVideo: "Demo Video",
      demoVideoTitle: "Tool Demonstration",
    },
    cart: {
      title: "Your Cart",
      emptyTitle: "Your cart is empty",
      emptyDesc:
        "Explore our digital licenses and premium subscriptions with fast delivery.",
      explore: "Explore Catalog",
      couponPlaceholder: "Coupon code (e.g. BILLCODEX10)",
      apply: "Apply",
      subtotal: "Subtotal",
      discount: "Discount",
      total: "Total",
      checkoutWhatsApp: "Complete order on WhatsApp",
      checkoutWeb: "Pay on web / Upload receipt",
    },
    howItWorks: {
      eyebrow: "Frictionless Flow",
      title: "How does BillCodex work?",
      subtitle:
        "Streamlined infrastructure to get your digital tools in minutes with direct support.",
      step1Title: "Choose your tool & plan",
      step1Desc:
        "Pick the service, duration, and access type: private account, shared account, personal email invite, or license.",
      step2Title: "Confirm via WhatsApp or Web",
      step2Desc:
        "Pay in Peruvian Soles (PEN via Yape / Plin / Bank) or US Dollars (USD) with instant assistance at +51 926 011 983.",
      step3Title: "Receive access & support",
      step3Desc:
        "Get your credentials or activation with clear step-by-step instructions and active warranty coverage.",
      bento1Tag: "DELIVERY STATUS",
      bento1Status: "Digital Vault · Fast Delivery",
      bento1Title: "Secure Activation, Zero Middlemen",
      bento1Desc:
        "Every license, invite, or account is delivered verified with clear usage guidelines.",
      bento2Title: "Transparent Warranty Coverage",
      bento2Desc:
        "Each product states its exact warranty (24h up to 7 days, or 1 full year on Canva Pro Edu) with direct WhatsApp support.",
    },
    faq: {
      eyebrow: "Full Transparency",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "How do I buy a tool or subscription on BillCodex?",
          answer:
            "Select your product and plan, then click 'Buy via WhatsApp'. A direct chat to +51 926 011 983 opens with your order ready to complete via Yape, Plin, bank transfer, or PayPal.",
        },
        {
          question: "What currencies and payment methods do you accept?",
          answer:
            "We accept Peruvian Soles (PEN) and US Dollars (USD). You can switch currencies anytime from the top navbar.",
        },
        {
          question: "What warranty coverage do products include?",
          answer:
            "Each product clearly specifies its real warranty: from 12h/24 hours up to 7 days depending on the tool, and 1 full year on Canva Pro Edu.",
        },
        {
          question: "What is the difference between Private, Shared, and Personal Email Invite?",
          answer:
            "Personal Email Invite activates the plan directly on your own email. Private Account is exclusive to you, while Shared Account offers budget access under the stated usage rules.",
        },
      ],
    },
    footer: {
      desc: "Your trusted digital vault for AI tools, streaming, design, education, and security with fast delivery.",
      catalogCol: "Catalog",
      platformCol: "Platform",
      legalCol: "Legal & Warranties",
      terms: "Terms & Conditions",
      privacy: "Privacy Policy",
      refunds: "Refund & Warranty Policy",
      support: "24/7 Support",
      copyright: "© 2026 BillCodex. All rights reserved.",
      developedBy: "Developed by",
    },
  },
} as const;

export function formatWarrantyI18n(
  days: number,
  lang: SupportedLanguage = "es"
): string {
  if (lang === "en") {
    if (days <= 0) return "Verify on delivery";
    if (days === 1) return "24-hour warranty";
    if (days === 7) return "7-day warranty (1 week)";
    if (days >= 365) return "1-year warranty";
    return `${days}-day warranty`;
  }
  if (days <= 0) return "Verificación al entregar";
  if (days === 1) return "Garantía 24 horas";
  if (days === 7) return "Garantía 7 días (1 semana)";
  if (days >= 365) return "Garantía 1 año";
  return `Garantía ${days} días`;
}

// Traducciones ligeras para categorías por slug
export function translateCategoryName(
  slug: string,
  esName: string,
  lang: SupportedLanguage
): string {
  if (lang === "es") return esName;
  const map: Record<string, string> = {
    "ia-copilotos": "Artificial Intelligence",
    "streaming-media": "Streaming & Entertainment",
    "diseno-creatividad": "Design, Video & Creativity",
    "educacion-productividad-seguridad": "Education, Productivity & Security",
  };
  return map[slug] || esName;
}
