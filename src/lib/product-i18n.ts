import type { SupportedLanguage } from "@/store/language-store";

export interface ProductTranslation {
  name: string;
  platformBadge?: string;
  shortDescription: string;
  description: string;
  activationSteps: string[];
  warrantyTerms: string;
}

const PRODUCT_EN: Record<string, ProductTranslation> = {
  "chatgpt-openai": {
    name: "ChatGPT (OpenAI)",
    platformBadge: "OpenAI",
    shortDescription:
      "Access ChatGPT Plus, Go, and Business with GPT-4o, advanced data analysis, image generation, and voice.",
    description:
      "Boost your productivity with our official ChatGPT (OpenAI) plans tailored to your budget: from shared or private accounts to ChatGPT Business seats directly on your own email.",
    activationSteps: [
      "Private/Go: Sign in with the provided email, password, and 2FA code (record your screen on first login).",
      "On Private accounts: update 2FA inside the same active session without logging out.",
      "Business on your email: accept the official invite sent directly to your inbox.",
    ],
    warrantyTerms:
      "Private/Shared: 24-hour warranty (up to 3 days on Shared). Business & Go: 7-day warranty.",
  },
  "google-gemini-ai": {
    name: "Google Gemini AI",
    platformBadge: "Google AI",
    shortDescription:
      "Gemini AI Pro & Plus with massive Google Drive storage (up to 5 TB) and monthly Flow credits.",
    description:
      "Google's AI ecosystem integrated with Drive and creative tools. Available as assisted activation on your account without a card, 12-month redeem link, or ready-to-use 5 TB account.",
    activationSteps: [
      "Gemini AI Pro 3 Months: full assisted activation on your account with no card required.",
      "Gemini Plus 12 Months + 400GB: redeem the link on your permanent account with your own card (1 attempt).",
      "Google AI Pro + 5 TB: sign in with Gmail, password, recovery, and 2FA without closing the payment profile.",
    ],
    warrantyTerms:
      "Pro 3M on your account: 5-day activation warranty. 12M link: 12 hours. Ready 5 TB account: 24-hour access warranty.",
  },
  "elevenreader-ultra": {
    name: "ElevenReader Ultra — 12 Months",
    platformBadge: "ElevenLabs",
    shortDescription:
      "Unlimited text-to-speech for PDFs & books, 1,000+ AI voices in 30+ languages, and 20h/mo audiobooks.",
    description:
      "Turn any document, article, or book into ultra-realistic audio. Official sign-in link delivered for your own ElevenReader account with no card required and offline listening.",
    activationSteps: [
      "Open the official link delivered within 7 days of purchase.",
      "Sign in with your own ElevenReader account (no card required).",
      "Enjoy 12 months of unlimited reading and premium voices.",
    ],
    warrantyTerms: "7-day warranty for official link redemption and activation.",
  },
  "extension-audio-capture-elevenreader": {
    name: "Audio Capture Extension for ElevenReader",
    platformBadge: "BillCodex Exclusive",
    shortDescription:
      "Exclusive BillCodex extension that captures and downloads ElevenReader internal audio (24h+ continuous).",
    description:
      "Developed exclusively by BillCodex. Captures and downloads only the internal audio from the ElevenReader tab while you work on other tasks, without recording microphone or other videos.",
    activationSteps: [
      "Download and install the extension in your browser following the included guide.",
      "Open ElevenReader in a tab and enable smart audio capture.",
      "Export clean audio in the background with no time limits.",
    ],
    warrantyTerms:
      "One-time lifetime payment with direct BillCodex technical support included.",
  },
  "grok-cursor-premium": {
    name: "Grok + Cursor Premium — 14 Days",
    platformBadge: "xAI & Cursor",
    shortDescription:
      "Combined access to Grok (Chat, voice & Imagine) and Cursor Premium AI coding editor for 14 days.",
    description:
      "Ideal combo for developers and creators: use Grok with voice & Imagine alongside the Cursor Premium AI editor for 14 days.",
    activationSteps: [
      "Sign in with the provided email and password (web usage recommended).",
      "Only password changes are allowed; do not alter the email or linked account.",
    ],
    warrantyTerms: "12-hour replacement warranty from delivery.",
  },
  "muse-ai-31b-tokens": {
    name: "Muse AI — 31B Tokens",
    platformBadge: "Muse AI",
    shortDescription:
      "Ready-to-use account with 31B non-expiring tokens to generate AI images, videos, and content.",
    description:
      "Generate AI images and videos without worrying about expiration dates. Includes full access to the associated email.",
    activationSteps: [
      "Sign in using the provided account and email credentials.",
      "Verify your 31B non-expiring token balance and start creating.",
    ],
    warrantyTerms: "24-hour warranty for access verification.",
  },
  "gamma-pro-12-meses": {
    name: "Gamma Pro — 12 Months",
    platformBadge: "Gamma",
    shortDescription:
      "Official coupon to activate 12 months of Gamma Pro on your own account and create AI presentations.",
    description:
      "Design professional presentations, documents, and websites in seconds with Gamma Pro. Official coupon delivered to redeem directly on your account.",
    activationSteps: [
      "Redeem the official coupon on your Gamma account within 7 days.",
      "At checkout completion, link your own or virtual card to activate the annual plan.",
    ],
    warrantyTerms: "7-day warranty on the official coupon.",
  },
  "netflix-premium-4k": {
    name: "Netflix Premium 4K UHD",
    platformBadge: "4K Ultra HD",
    shortDescription:
      "Exclusive private profile (with your name & PIN) on a 4K UHD account. No VPN needed in 130+ countries.",
    description:
      "Enjoy series and movies in 4K Ultra HD with your own private profile and PIN. Easy email sign-in with OTP code for up to 2 registered devices (1 concurrent screen).",
    activationSteps: [
      "Enter the provided email and request the OTP code to sign in.",
      "Use only your assigned profile with your PIN.",
    ],
    warrantyTerms: "7-day warranty with fast WhatsApp support.",
  },
  "spotify-premium": {
    name: "Spotify Premium",
    platformBadge: "Hi-Fi Audio",
    shortDescription:
      "Ad-free music, offline downloads, and unlimited skips on a ready-to-use individual account.",
    description:
      "Listen to your favorite music and podcasts without ads, in top audio quality and offline mode.",
    activationSteps: [
      "Sign in to the Spotify app with the provided email and password.",
      "Download your playlists for offline listening.",
    ],
    warrantyTerms: "3-day warranty against any initial access issue.",
  },
  "youtube-premium-familiar": {
    name: "YouTube Premium Family",
    platformBadge: "YouTube + Music",
    shortDescription:
      "Activated on your own Gmail within 24h: ad-free YouTube, offline downloads, and YouTube Music.",
    description:
      "Activate YouTube Premium directly on your personal Gmail via family invite. Includes clear guide if a country mismatch appears (closing Google payment profile).",
    activationSteps: [
      "Send us your Gmail address after confirming your purchase on WhatsApp.",
      "Accept the family invite within 24h (if a country error appears, we guide you to close your payment profile).",
      "Do not leave the family group to keep your warranty active.",
    ],
    warrantyTerms: "7-day warranty while remaining in the family group.",
  },
  "amazon-prime-video-6-meses": {
    name: "Amazon Prime Video — 6 Months",
    platformBadge: "Prime Video",
    shortDescription:
      "Exclusive private account for 6 months on Smart TV, PC, Android & iOS with Outlook email access.",
    description:
      "Enjoy original series, movies, and live sports on Prime Video for 6 full months with a private account.",
    activationSteps: [
      "Sign in to Prime Video and Outlook using the same provided credentials.",
      "Do not change the associated email to keep your warranty.",
    ],
    warrantyTerms: "7-day warranty.",
  },
  "crunchyroll-mega-fan": {
    name: "Crunchyroll Mega Fan",
    platformBadge: "HD Anime",
    shortDescription:
      "Ad-free anime simulcasts from Japan. Choose between 1-Month Private Profile or 12-Month Full Account.",
    description:
      "Access the largest HD anime catalog ad-free. Available as a renewable private profile or a full 12-month private account with email access.",
    activationSteps: [
      "Sign in with the provided credentials on your TV, console, or mobile.",
      "On the annual plan, verify access to the provided Hotmail inbox.",
    ],
    warrantyTerms:
      "1-Month Profile: 7-day warranty. 12-Month Account: verify on delivery (24h).",
  },
  "canva-pro-edu": {
    name: "Canva Pro Edu (On your email)",
    platformBadge: "1-Year Warranty",
    shortDescription:
      "Direct activation by invite on your own email. Only product with a Full 1-Year Warranty.",
    description:
      "Unlock millions of premium templates, background remover, brand kit, and AI tools directly on your personal Canva account.",
    activationSteps: [
      "Share your Canva email with us when confirming on WhatsApp.",
      "Accept the email invite and unlock all Pro features instantly.",
    ],
    warrantyTerms:
      "Only product with a Full 1-Year Warranty (applies to both the 1-year and 2-year plans).",
  },
  "capcut-pro-1-mes": {
    name: "CapCut Pro Individual — 1 Month",
    platformBadge: "Pro Editing",
    shortDescription:
      "All Pro features, AI effects, and watermark-free exports (29-30 days) on up to 2 devices.",
    description:
      "Edit pro videos for TikTok, Reels, and YouTube with transitions, auto captions, and Pro effects without watermarks.",
    activationSteps: [
      "Sign in with the provided CapCut email and password (email password included).",
      "Use on a maximum of 2 devices to keep your warranty valid.",
    ],
    warrantyTerms: "7-day warranty respecting the 2-device limit.",
  },
  "adobe-creative-cloud": {
    name: "Adobe Creative Cloud & Express",
    platformBadge: "Official Adobe",
    shortDescription:
      "From Adobe Express to Creative Cloud All Apps (20 apps + 4,000 AI credits) in 1, 4 & 12-month plans.",
    description:
      "The global standard for design, photo, and video: Photoshop, Illustrator, Premiere Pro, After Effects, Firefly AI, and Adobe Express.",
    activationSteps: [
      "Creative Cloud 1 Month (Global Key): redeem at redeem.adobe.com on a fresh personal account with no prior cracked installs (1 active PC at a time).",
      "Adobe Express / CC 4M & 12M: follow the credentials or link delivered with your order.",
    ],
    warrantyTerms:
      "Express 4M/12M & CC 12M: 7-day warranty. Creative Cloud 1M & Pro 4M: 24-hour activation warranty.",
  },
  "figma-education-2-anos": {
    name: "Figma Education — 2 Years",
    platformBadge: "UI/UX Pro",
    shortDescription:
      "Unlimited projects and files with Pro/Education features for 2 years + Outlook email access.",
    description:
      "Design interfaces, prototypes, and design systems with unlimited files and editors for 2 full years.",
    activationSteps: [
      "Sign in to Figma and Outlook with the same provided credentials.",
      "Enable two-factor authentication (2FA) after your first login.",
    ],
    warrantyTerms: "7-day warranty.",
  },
  "picsart-pro-6-meses": {
    name: "Picsart Pro — 6 Months",
    platformBadge: "AI Design",
    shortDescription:
      "6-month global digital key with 200 monthly AI credits, no card required.",
    description:
      "Fast photo editing, social media design, and generative AI tools with 200 monthly credits.",
    activationSteps: [
      "Redeem your global digital key within 48 hours of purchase.",
      "No bank card required.",
    ],
    warrantyTerms: "7-day warranty.",
  },
  "coursera-premium-org": {
    name: "Coursera Premium Org — 12 Months",
    platformBadge: "Certificates",
    shortDescription:
      "12-month access to official courses and free verified certificates in your own name.",
    description:
      "Learn from top universities and companies while earning verified certificates in your full name for an entire year.",
    activationSteps: [
      "Sign in with the provided email, password, and 2FA code.",
      "Link your personal Gmail and change password/2FA on login (do not change the primary email).",
    ],
    warrantyTerms: "24-hour warranty for login and setup verification.",
  },
  "duolingo-super-2-meses": {
    name: "Duolingo Super — 2 Months",
    platformBadge: "Languages",
    shortDescription:
      "Direct activation on your account with no card: unlimited hearts, reviews, and zero ads.",
    description:
      "Accelerate your language learning with Duolingo Super directly on your personal account.",
    activationSteps: [
      "Redeem the promo code or link following the quick guide (no card required).",
      "If region-locked, temporarily use an India VPN only to claim.",
    ],
    warrantyTerms: "24h redemption / 7-day warranty.",
  },
  "nordvpn-premium-1-mes": {
    name: "NordVPN Premium — 1 Month",
    platformBadge: "Cybersecurity",
    shortDescription:
      "30-day private individual subscription (1 user per account, top speed and privacy).",
    description:
      "Protect your connection with advanced encryption and access thousands of high-speed global servers with zero logs.",
    activationSteps: [
      "Download the official NordVPN app on your device.",
      "Sign in with the provided private credentials.",
    ],
    warrantyTerms: "7-day warranty.",
  },
};

export function translateProduct(
  slug: string,
  fallback: ProductTranslation,
  lang: SupportedLanguage
): ProductTranslation {
  if (lang === "es") return fallback;
  return PRODUCT_EN[slug] ?? fallback;
}

export function translateVariantName(
  name: string,
  lang: SupportedLanguage
): string {
  if (lang === "es") return name;
  return name
    .replace(/Cuenta Privada Completa/g, "Full Private Account")
    .replace(/Cuenta Privada/g, "Private Account")
    .replace(/Cuenta Compartida/g, "Shared Account")
    .replace(/Cuenta Individual/g, "Individual Account")
    .replace(/Cuenta Completa/g, "Full Account")
    .replace(/Cuenta Lista/g, "Ready Account")
    .replace(/Perfil Privado/g, "Private Profile")
    .replace(/1 Espacio en tu Correo/g, "1 Seat on your Email")
    .replace(/5 Espacios/g, "5 Seats")
    .replace(/En tu propio Gmail/g, "On your own Gmail")
    .replace(/En tu cuenta, SIN tarjeta/g, "On your account, NO card")
    .replace(/En tu cuenta/g, "On your account")
    .replace(/Requiere tarjeta/g, "Card required")
    .replace(/Invitación a tu correo/g, "Invite to your email")
    .replace(/Clave\/Enlace Global/g, "Global Key/Link")
    .replace(/Clave Digital Global/g, "Global Digital Key")
    .replace(/Clave Global/g, "Global Key")
    .replace(/Cupón Oficial/g, "Official Coupon")
    .replace(/Código \/ Enlace Promo/g, "Promo Code / Link")
    .replace(/Licencia De Por Vida \(Pago Único\)/g, "Lifetime License (One-Time)")
    .replace(/Tokens sin vencimiento/g, "Non-expiring tokens")
    .replace(/Renovable/g, "Renewable")
    .replace(/Acceso (\d+) Días \(Cuenta\)/g, "$1-Day Access (Account)")
    .replace(/(\d+) Meses/g, "$1 Months")
    .replace(/(\d+) Mes/g, "$1 Month")
    .replace(/(\d+) Años/g, "$1 Years")
    .replace(/(\d+) Año/g, "$1 Year")
    .replace(/(\d+) Días/g, "$1 Days")
    .replace(/Plan /g, "Plan ")
    .replace(/Cuenta /g, "Account ");
}
