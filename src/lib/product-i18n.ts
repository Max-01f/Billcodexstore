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
  "chatgpt-plus-1-mes-privada": {
    name: "ChatGPT Plus 1 Month — Private Account",
    platformBadge: "AI · OpenAI",
    shortDescription:
      "Private ChatGPT Plus account for 1 month. Instant access with email, password, and 2FA code.",
    description:
      "We deliver login credentials for a private ChatGPT Plus account for 1 month. Original email inbox is not included, so email/password changes are not guaranteed. Verify access right upon delivery.",
    activationSteps: [
      "Before signing in for the first time, record your full screen (including any code, 2FA, or password prompt).",
      "Sign in as soon as you receive the credentials. Report any initial login issue within 20 minutes with the full screen recording.",
      "Verify that the Plus plan is active.",
      "Update 2FA inside the same active session without logging out first.",
    ],
    warrantyTerms:
      "24-hour warranty for first login support with full screen recording.",
  },
  "spotify-premium-3-meses": {
    name: "Spotify Premium 3 Months — Full Account",
    platformBadge: "Streaming",
    shortDescription:
      "Spotify Premium account for 3 months with email and password. Ad-free music & offline downloads.",
    description:
      "Enjoy 3 months of Spotify Premium with full access: ad-free streaming, offline downloads, and unlimited skips.",
    activationSteps: [
      "Receive your Spotify Premium email and password.",
      "Sign in to the Spotify app or web player upon delivery.",
      "Verify Premium status and enjoy ad-free music.",
    ],
    warrantyTerms: "3-day warranty against initial access issues.",
  },
  "figma-education-1-ano": {
    name: "Figma Education 1 Year — Higher Education",
    platformBadge: "UI/UX Design",
    shortDescription:
      "1-year Figma Education plan with unlimited files & projects, 3,000 AI credits/mo, and Figma Make.",
    description:
      "We deliver email, password, and a clear guide for 1 year of Figma Education. Includes unlimited files and projects, unlimited version history, 3,000 monthly AI credits, and Figma Make.",
    activationSteps: [
      "Receive the email, password, and setup guide from BillCodex.",
      "Sign in to Figma following the included steps.",
      "Verify that your Education plan is active.",
    ],
    warrantyTerms: "7-day warranty for plan activation and verification.",
  },
  "figma-education-2-anos": {
    name: "Figma Education 2 Years — Higher Education",
    platformBadge: "UI/UX Design",
    shortDescription:
      "Outlook account for 2-year Figma Education with Premium features and unlimited projects.",
    description:
      "We deliver a full Outlook account to access Figma Education for 2 years. The same email and password work for both Outlook and Figma.",
    activationSteps: [
      "Receive the Outlook email and password.",
      "Use the same credentials to sign in to Figma.",
      "Select Figma Education during initial setup.",
      "Enable 2FA to protect your account and verify Premium status.",
    ],
    warrantyTerms: "7-day warranty when following security guidelines.",
  },
  "muse-ai-31b-tokens": {
    name: "Muse AI — Ready Account with 31B Tokens",
    platformBadge: "AI · Generation",
    shortDescription:
      "Ready-to-use Muse AI account with 31B non-expiring tokens and full email access.",
    description:
      "Get a ready-to-use Muse AI account with 31B non-expiring tokens and full access to the associated email to create AI images, videos, and more.",
    activationSteps: [
      "Receive Muse AI and full email credentials.",
      "Sign in immediately upon delivery.",
      "Confirm your 31B token balance is available.",
      "Update passwords or enable security settings.",
    ],
    warrantyTerms: "24-hour warranty for access and balance verification.",
  },
  "muse-ai-1b-tokens": {
    name: "Muse AI — Ready Account with 1B Tokens",
    platformBadge: "AI · Generation",
    shortDescription:
      "Ready-to-use Muse AI account with 1B non-expiring tokens and full email access.",
    description:
      "Budget-friendly ready Muse AI account with 1B non-expiring tokens and full email access for generating AI images and videos.",
    activationSteps: [
      "Receive Muse AI and email credentials.",
      "Sign in upon delivery and verify your 1B tokens.",
      "Change passwords to secure your access.",
    ],
    warrantyTerms: "24-hour warranty for access verification.",
  },
  "muse-ai-2b-tokens": {
    name: "Muse AI — Ready Account with 2B Tokens",
    platformBadge: "AI · Generation",
    shortDescription:
      "Ready-to-use Muse AI account with 2B non-expiring tokens and full email access.",
    description:
      "Ready-to-use Muse AI account with 2B non-expiring tokens and full email access for AI image and video creation.",
    activationSteps: [
      "Receive Muse AI and full email credentials.",
      "Sign in upon delivery and confirm your 2B tokens.",
      "Update passwords to protect your account.",
    ],
    warrantyTerms: "24-hour warranty for access verification.",
  },
  "netflix-premium-4k-1-mes": {
    name: "Netflix Premium 4K UHD 1 Month — Private Profile",
    platformBadge: "4K Ultra HD",
    shortDescription:
      "Private 4K UHD Netflix profile for 1 month with name and PIN. No VPN needed in Peru.",
    description:
      "Watch series and movies in 4K Ultra HD on your own private profile with name and PIN. Keep signed in on up to 2 devices, watching 1 screen at a time.",
    activationSteps: [
      "Receive the login email, your profile name, and your PIN.",
      "Sign in to Netflix and enter the verification code sent to that email.",
      "Select only your assigned profile and enter your PIN.",
      "Remember: max 2 registered devices, 1 concurrent stream.",
    ],
    warrantyTerms: "7-day warranty when using only your assigned profile.",
  },
  "capcut-pro-1-mes": {
    name: "CapCut Pro 1 Month — Individual Account",
    platformBadge: "Video Editing",
    shortDescription:
      "Individual CapCut Pro account for 29-30 days with email & password access. Max 2 devices.",
    description:
      "Unlock all CapCut Pro features, watermark-free exports, and premium effects for 29-30 days. Includes CapCut & email credentials for up to 2 devices.",
    activationSteps: [
      "Receive the email, CapCut password, and email password.",
      "Sign in to CapCut and confirm Pro status.",
      "Do not sign in on more than 2 devices.",
    ],
    warrantyTerms: "7-day warranty within the 2-device limit.",
  },
  "duolingo-super-2-meses": {
    name: "Duolingo Super 2 Months — Redeem Link",
    platformBadge: "Languages",
    shortDescription:
      "Redeem link to activate Duolingo Super for 2 months on your own account with no card.",
    description:
      "Activate Duolingo Super directly on your personal account without a card. Enjoy ad-free lessons, unlimited hearts, and personalized practice.",
    activationSteps: [
      "Sign in to your Duolingo account in the browser and leave it open.",
      "Open the delivered link in another tab and click 'Claim Offer'.",
      "If region-locked, temporarily use an India VPN in Chrome and retry.",
    ],
    warrantyTerms: "7-day warranty for proper redemption and activation.",
  },
  "amazon-prime-video-6-meses": {
    name: "Amazon Prime Video 6 Months — Private Account",
    platformBadge: "Streaming",
    shortDescription:
      "Private Amazon Prime Video account for 6 months with Outlook access. Do not change email.",
    description:
      "Stream movies and series on Amazon Prime Video for 6 months on a private account. Same credentials work for Prime Video and Outlook.",
    activationSteps: [
      "Receive the email and password.",
      "Sign in to Prime Video and verify the active subscription.",
      "Use the same credentials on Outlook if needed; do not change the email.",
    ],
    warrantyTerms: "7-day warranty provided the account email is not changed.",
  },
  "coursera-premium-org-12-meses": {
    name: "Coursera Premium Org+ 12 Months — Ready Account",
    platformBadge: "Education",
    shortDescription:
      "12-month Coursera Premium Org+ account with courses and certificates in your own name.",
    description:
      "We deliver email, password, and 2FA key for a 12-month Coursera Premium Org+ account. Earn verified certificates in your own name.",
    activationSteps: [
      "Receive the email, password, 2FA key, and login link.",
      "Generate your 2FA code using any standard TOTP tool (e.g. 2fa.live).",
      "Link your personal Gmail, change password, and set your own 2FA (keep primary email unchanged).",
    ],
    warrantyTerms: "24-hour warranty for initial login and Org+ verification.",
  },
  "surfshark-vpn-2-meses": {
    name: "Surfshark VPN Premium 2 Months",
    platformBadge: "VPN · Security",
    shortDescription:
      "Surfshark VPN Premium account for 2 months across 15-20 devices and 100+ countries.",
    description:
      "Browse privately and securely with Surfshark VPN Premium for 2 months on 15 to 20 devices with servers in 100+ countries.",
    activationSteps: [
      "Receive the Surfshark email and password.",
      "Sign in and verify Premium status.",
      "Pick any server and connect (max 20 devices).",
    ],
    warrantyTerms: "7-day warranty within the 20-device limit.",
  },
  "grok-plus-1-mes": {
    name: "Grok Plus 1 Month — Private Account",
    platformBadge: "AI · xAI",
    shortDescription:
      "Private Grok Plus account for 1 month with Grok Chat, voice, Imagine, Build, and API.",
    description:
      "Access Grok Plus for 1 full month on a private account including Chat, Voice, Imagine, Build, and API usage.",
    activationSteps: [
      "Sign in with the provided email and password.",
      "Only password changes are permitted; do not alter email, username, or linked X account.",
    ],
    warrantyTerms: "24-hour warranty following account rules.",
  },
  "adobe-express-12-meses": {
    name: "Adobe Express Premium 12 Months — Redeem Link",
    platformBadge: "Design · Adobe",
    shortDescription:
      "Redeem link for 12 months of Adobe Express Premium on your own account, no card needed.",
    description:
      "Activate 12 months of Adobe Express Premium directly on your personal account via official redeem link with no card required.",
    activationSteps: [
      "Open the delivered redeem link and sign in with your target email.",
      "Verify 12 months of Premium are active.",
      "If a region error appears, use an India VPN and reload the link.",
    ],
    warrantyTerms: "7-day warranty for redemption and activation.",
  },
  "chatgpt-go-3-meses": {
    name: "ChatGPT Go 3 Months — Ready Account",
    platformBadge: "AI · OpenAI",
    shortDescription:
      "Ready-to-use account with ChatGPT Go active for 3 months, updatable password & 2FA.",
    description:
      "We deliver email, password, and 2FA for a 3-month ChatGPT Go account. Update password and 2FA upon login to secure your access.",
    activationSteps: [
      "Sign in to ChatGPT with the provided email, password, and 2FA.",
      "Verify ChatGPT Go is active and update your password & 2FA.",
    ],
    warrantyTerms: "7-day warranty from delivery.",
  },
  "grok-cursor-premium-14-dias": {
    name: "Grok + Cursor Premium 14 Days — Personal Account",
    platformBadge: "AI · Coding",
    shortDescription:
      "Personal account combining Grok and Cursor Premium for 14 days. Web usage recommended.",
    description:
      "Combined access to Grok and Cursor Premium for 14 days on a personal account. Web versions recommended for images and video.",
    activationSteps: [
      "Sign in to Grok and Cursor web with the provided email and password.",
      "Only password changes are allowed; do not cancel the subscription or change email.",
    ],
    warrantyTerms: "24-hour replacement warranty.",
  },
  "grok-plus-cursor-1-mes": {
    name: "Grok Plus + Cursor 1 Month — Personal Account",
    platformBadge: "AI · Coding",
    shortDescription:
      "Personal account with Grok Plus (Chat, voice, Imagine, Build) + Cursor for 1 month.",
    description:
      "Get Grok Plus and Cursor together for 1 full month on a personal account.",
    activationSteps: [
      "Sign in to Grok and Cursor to verify both accesses.",
      "Only password changes are allowed; keep email and linked logins intact.",
    ],
    warrantyTerms: "24-hour warranty following usage rules.",
  },
  "canva-business-3-meses": {
    name: "Canva Business 3 Months — Individual Coupon",
    platformBadge: "Graphic Design",
    shortDescription:
      "Individual coupon code to activate Canva Business for 3 months on your own account (card required).",
    description:
      "Official coupon code to activate Canva Business for 3 months on your own Canva account. Canva will ask for a card during activation.",
    activationSteps: [
      "Sign in to your Canva account and enter the delivered code.",
      "Add a card when prompted by Canva to complete the 3-month activation.",
    ],
    warrantyTerms: "7-day warranty on the activation coupon.",
  },
  "elevenreader-ultra-12-meses": {
    name: "ElevenReader Ultra 12 Months — Global Digital Key",
    platformBadge: "AI · Voice",
    shortDescription:
      "Global digital key for 12 months of ElevenReader Ultra. Listen to PDFs, books & articles.",
    description:
      "Global key to activate ElevenReader Ultra for 12 months. Redeem within 7 days of purchase.",
    activationSteps: [
      "Visit https://elevenreader.io/partner/telekom?a=en and enter your key.",
      "Complete activation within 7 days and verify Ultra status.",
    ],
    warrantyTerms: "7-day warranty for global key redemption.",
  },
  "picsart-pro-6-meses": {
    name: "Picsart Pro 6 Months — Global Digital Key",
    platformBadge: "Photo Editing",
    shortDescription:
      "Global key for 6 months of Picsart Pro with 200 monthly AI credits. Redeem within 48h.",
    description:
      "Global digital key for 6 months of Picsart Pro plus 200 monthly AI credits. Must be redeemed within 48 hours of purchase.",
    activationSteps: [
      "Visit https://picsart.com/magenta-moments/ and enter your key within 48h.",
      "Complete the steps and verify Pro + AI credits.",
    ],
    warrantyTerms: "7-day warranty (must redeem within 48 hours).",
  },
  "ilovepdf-premium-1-ano": {
    name: "iLovePDF Premium 1 Year — Ready Account",
    platformBadge: "Productivity",
    shortDescription:
      "Ready 1-year iLovePDF Premium account. Change password, link Google, or add 2FA.",
    description:
      "1-year iLovePDF Premium account to merge, split, compress, and convert PDFs without limits.",
    activationSteps: [
      "Sign in with the provided email and password.",
      "Change password, link Google, or enable 2FA as desired.",
    ],
    warrantyTerms: "7-day warranty from delivery.",
  },
  "youtube-premium-familiar-1-mes": {
    name: "YouTube Premium Family 1 Month — On Your Gmail",
    platformBadge: "YouTube + Music",
    shortDescription:
      "1-month YouTube Premium activated on your own Gmail via family group (within 24h).",
    description:
      "Ad-free YouTube and YouTube Music on your own Gmail for 1 month via family invite. Non-renewable on the same Gmail.",
    activationSteps: [
      "Send us your Gmail on WhatsApp when ordering.",
      "Wait up to 24h for the invite and accept it in your Gmail or at g.co/yourfamily.",
      "If a country error appears, close your Google payments profile and retry.",
    ],
    warrantyTerms: "7-day warranty. 1-month plan is not renewable on the same Gmail.",
  },
  "youtube-premium-familiar-3-meses": {
    name: "YouTube Premium Family 3 Months — On Your Gmail",
    platformBadge: "YouTube + Music",
    shortDescription:
      "3 months of YouTube Premium on your own Gmail. Fast invite in 5-15 minutes.",
    description:
      "YouTube Premium on your own Gmail for 3 months via monthly family group invites.",
    activationSteps: [
      "Send your Gmail (same email used for all 3 months).",
      "Accept the invite at g.co/yourfamily within 5-15 minutes.",
      "Each month, leave the old group only after receiving the new invite.",
    ],
    warrantyTerms: "7-day warranty keeping the same Gmail.",
  },
  "youtube-premium-familiar-6-meses": {
    name: "YouTube Premium Family 6 Months — On Your Gmail",
    platformBadge: "YouTube + Music",
    shortDescription:
      "6 months of YouTube Premium on your own Gmail with monthly family renewal.",
    description:
      "6 months of ad-free YouTube & YouTube Music on your own Gmail.",
    activationSteps: [
      "Send your Gmail (same email used for 6 months).",
      "Accept the invite at g.co/yourfamily (5-15 mins).",
      "Wait for each monthly invite before leaving the previous group.",
    ],
    warrantyTerms: "7-day warranty following family group guidelines.",
  },
  "youtube-premium-familiar-1-ano": {
    name: "YouTube Premium Family 1 Year — On Your Gmail",
    platformBadge: "YouTube + Music",
    shortDescription:
      "Full 1-year YouTube Premium on your own Gmail with direct BillCodex support.",
    description:
      "12 months of YouTube Premium and YouTube Music on your personal Gmail.",
    activationSteps: [
      "Send your Gmail (same email used all year).",
      "Accept the invite at g.co/yourfamily within 5-15 minutes.",
      "Follow monthly group switch instructions when notified.",
    ],
    warrantyTerms: "7-day warranty following family group guidelines.",
  },
  "notion-plus-education-1-ano": {
    name: "Notion Plus Education 1 Year — Ready Account",
    platformBadge: "Productivity",
    shortDescription:
      "1-year Notion Plus Education account with Hotmail included. Email can be changed.",
    description:
      "Includes Hotmail and Notion credentials for 1 year of Notion Plus Education.",
    activationSteps: [
      "Sign in to outlook.com first, then sign in to Notion.",
      "Verify Plus Education is active and secure your account.",
    ],
    warrantyTerms: "7-day warranty from delivery.",
  },
  "notion-plus-education-2-anos": {
    name: "Notion Plus Education 2 Years — Ready Account",
    platformBadge: "Productivity",
    shortDescription:
      "2-year Notion Plus Education account with 2FA. Do not delete the workspace or change email.",
    description:
      "2-year Notion Plus Education account with email, password, and 2FA.",
    activationSteps: [
      "Sign in to Notion with the provided credentials and 2FA code.",
      "You may change password, but do not change email/2FA or delete the active workspace.",
    ],
    warrantyTerms: "7-day warranty keeping workspace and email intact.",
  },
  "hbo-max-estandar-1-mes": {
    name: "HBO Max Standard 1 Month — Profile",
    platformBadge: "Streaming",
    shortDescription:
      "1-month HBO Max Standard profile with instant delivery and renewal option.",
    description:
      "Watch series and movies on HBO Max Standard for 1 month on your assigned profile.",
    activationSteps: [
      "Sign in with the delivered credentials and select only your assigned profile.",
      "Contact us before the month ends if you wish to renew.",
    ],
    warrantyTerms: "7-day warranty using only your assigned profile.",
  },
  "hbo-max-platino-1-mes": {
    name: "HBO Max Platinum 1 Month — Profile",
    platformBadge: "4K · Platinum",
    shortDescription:
      "1-month HBO Max Platinum profile in top quality with instant delivery.",
    description:
      "Enjoy HBO Max Platinum for 1 month on your assigned profile.",
    activationSteps: [
      "Sign in and select only your assigned profile.",
      "Verify playback upon delivery.",
    ],
    warrantyTerms: "7-day warranty using only your assigned profile.",
  },
  "disney-plus-sin-espn-1-mes": {
    name: "Disney+ Premium (No ESPN) 1 Month — Profile",
    platformBadge: "Streaming",
    shortDescription:
      "1-month Disney+ Premium profile (without ESPN). Disney, Pixar, Marvel & Star Wars.",
    description:
      "Access Disney+ Premium (no ESPN) for 1 month on your assigned profile.",
    activationSteps: [
      "Sign in with the delivered credentials and choose only your profile.",
      "Verify playback right away.",
    ],
    warrantyTerms: "7-day warranty using only your assigned profile.",
  },
  "prime-video-1-mes-perfil": {
    name: "Prime Video 1 Month — Non-Renewable Profile",
    platformBadge: "Streaming",
    shortDescription:
      "Budget 1-month Prime Video profile (non-renewable at the end of the month).",
    description:
      "1-month Amazon Prime Video profile at an unbeatable price (non-renewable).",
    activationSteps: [
      "Sign in and select only your assigned profile.",
      "Note that this profile cannot be renewed after 1 month.",
    ],
    warrantyTerms: "7-day warranty using only your assigned profile.",
  },
  "paramount-plus-1-mes": {
    name: "Paramount+ Premium 1 Month — Profile",
    platformBadge: "Streaming",
    shortDescription:
      "1-month Paramount+ Premium profile with instant delivery and renewal option.",
    description:
      "Stream Paramount+ Premium for 1 month on your assigned profile.",
    activationSteps: [
      "Sign in and select only your assigned profile.",
      "Verify playback upon delivery.",
    ],
    warrantyTerms: "7-day warranty using only your assigned profile.",
  },
  "paramount-plus-3-meses": {
    name: "Paramount+ Premium 3 Months — Profile",
    platformBadge: "Streaming",
    shortDescription:
      "3-month Paramount+ Premium profile with instant delivery and quarterly savings.",
    description:
      "3 continuous months of Paramount+ Premium on your assigned profile.",
    activationSteps: [
      "Sign in and select only your assigned profile.",
      "Verify playback upon delivery.",
    ],
    warrantyTerms: "7-day warranty using only your assigned profile.",
  },
  "apple-tv-mls-f1-1-mes-perfil": {
    name: "Apple TV+ with MLS & F1 1 Month — Profile",
    platformBadge: "Apple TV+ · Sports",
    shortDescription:
      "1-month Apple TV+ profile including MLS and Formula 1. Instant delivery.",
    description:
      "Watch Apple Originals, MLS, and F1 on Apple TV+ for 1 month on your assigned profile.",
    activationSteps: [
      "Sign in and select only your assigned profile.",
      "Verify playback upon delivery.",
    ],
    warrantyTerms: "7-day warranty using only your assigned profile.",
  },
  "apple-tv-mls-f1-3-meses-perfil": {
    name: "Apple TV+ with MLS & F1 3 Months — Profile",
    platformBadge: "Apple TV+ · Sports",
    shortDescription:
      "3-month Apple TV+ profile including MLS and F1. Instant delivery.",
    description:
      "3 months of Apple TV+ with MLS & F1 on your assigned profile.",
    activationSteps: [
      "Sign in and select only your assigned profile.",
      "Verify playback upon delivery.",
    ],
    warrantyTerms: "7-day warranty using only your assigned profile.",
  },
  "apple-tv-mls-f1-1-mes-completa": {
    name: "Apple TV+ with MLS & F1 1 Month — Full Account",
    platformBadge: "Apple TV+ · Full Account",
    shortDescription:
      "1-month full Apple TV+ account with MLS and F1 included. Instant delivery.",
    description:
      "Full Apple TV+ account with MLS and Formula 1 for 1 month.",
    activationSteps: [
      "Sign in with the full account credentials and verify active status.",
    ],
    warrantyTerms: "7-day warranty.",
  },
  "apple-tv-mls-f1-3-meses-completa": {
    name: "Apple TV+ with MLS & F1 3 Months — Full Account",
    platformBadge: "Apple TV+ · Full Account",
    shortDescription:
      "3-month full Apple TV+ account with MLS and F1 included. Instant delivery.",
    description:
      "Full Apple TV+ account with MLS & F1 for 3 continuous months.",
    activationSteps: [
      "Sign in with the full account credentials and save them safely.",
    ],
    warrantyTerms: "7-day warranty.",
  },
  "vix-premium-1-mes": {
    name: "ViX Premium 1 Month — Profile",
    platformBadge: "Streaming",
    shortDescription:
      "1-month ViX Premium profile with series, movies, novellas, and live sports.",
    description:
      "Enjoy ViX Premium in Spanish for 1 month on your assigned profile.",
    activationSteps: [
      "Sign in and select only your assigned profile.",
      "Verify playback right away.",
    ],
    warrantyTerms: "7-day warranty using only your assigned profile.",
  },
  "vix-premium-3-meses": {
    name: "ViX Premium 3 Months — Profile",
    platformBadge: "Streaming",
    shortDescription:
      "3-month ViX Premium profile with instant delivery and quarterly savings.",
    description:
      "3 continuous months of ViX Premium on your assigned profile.",
    activationSteps: [
      "Sign in and select only your assigned profile.",
      "Verify playback right away.",
    ],
    warrantyTerms: "7-day warranty using only your assigned profile.",
  },
  "viki-rakuten-1-mes": {
    name: "Viki Rakuten 1 Month — Shared Account",
    platformBadge: "K-Dramas & Asia",
    shortDescription:
      "1-month shared Viki Rakuten account for Asian dramas and shows in HD.",
    description:
      "Shared Viki Rakuten account for 1 month. Do not change passwords or settings.",
    activationSteps: [
      "Sign in with the shared account credentials.",
      "Do not modify the password or account details.",
    ],
    warrantyTerms: "3-day warranty following shared account rules.",
  },
  "viki-rakuten-3-meses": {
    name: "Viki Rakuten 3 Months — Shared Account",
    platformBadge: "K-Dramas & Asia",
    shortDescription:
      "3-month shared Viki Rakuten account for Asian dramas and premieres.",
    description:
      "3 months of Viki Rakuten on a shared account. Do not modify credentials.",
    activationSteps: [
      "Sign in with the shared account credentials.",
      "Do not modify password or account details.",
    ],
    warrantyTerms: "3-day warranty following shared account rules.",
  },
  "peacock-ip-usa-3-meses-perfil": {
    name: "Peacock IP USA 3 Months — Profile",
    platformBadge: "Streaming · IP USA",
    shortDescription:
      "3-month Peacock IP USA profile. Follow the included USA IP connection steps.",
    description:
      "Peacock IP USA profile for 3 months. Follow the delivered USA IP instructions to sign in.",
    activationSteps: [
      "Sign in using your assigned profile following the IP USA instructions.",
      "Verify playback upon delivery.",
    ],
    warrantyTerms: "7-day warranty using only your assigned profile.",
  },
  "peacock-ip-usa-6-meses-perfil": {
    name: "Peacock IP USA 6 Months — Profile",
    platformBadge: "Streaming · IP USA",
    shortDescription:
      "6-month Peacock IP USA profile following USA IP access guidelines.",
    description:
      "6 continuous months of Peacock IP USA on your assigned profile.",
    activationSteps: [
      "Sign in using your assigned profile following the IP USA instructions.",
      "Verify playback upon delivery.",
    ],
    warrantyTerms: "7-day warranty using only your assigned profile.",
  },
  "peacock-ip-usa-12-meses-completa": {
    name: "Peacock IP USA 12 Months — Full Account",
    platformBadge: "Streaming · IP USA",
    shortDescription:
      "12-month full Peacock IP USA account. Complete annual US catalog access.",
    description:
      "Full Peacock IP USA account for 12 months.",
    activationSteps: [
      "Sign in with the full account credentials following the IP USA instructions.",
    ],
    warrantyTerms: "7-day warranty.",
  },
  "capcut-ultra-1-mes": {
    name: "CapCut Ultra 1 Month — Private Account (53,000 AI Credits)",
    platformBadge: "Video Editing · AI",
    shortDescription:
      "Private CapCut Ultra account for 29-30 days with 53,000 AI credits. Email & password changeable.",
    description:
      "Private CapCut Ultra account for 29-30 days loaded with 53,000 AI credits. You can change both email and password to your own.",
    activationSteps: [
      "Sign in to CapCut and verify Ultra + 53,000 AI credits are active.",
      "Change email and password to your own and save them safely.",
    ],
    warrantyTerms: "7-day warranty for initial Ultra & 53,000 AI credit verification.",
  },
  "chatgpt-plus-compartido": {
    name: "ChatGPT Plus Shared — Shared Account",
    platformBadge: "AI · Budget",
    shortDescription:
      "Budget ChatGPT Plus shared account with quick WhatsApp code support on login.",
    description:
      "Shared ChatGPT Plus account. If prompted for a login verification code, send us a clear screenshot on WhatsApp and we will provide the code.",
    activationSteps: [
      "Sign in with the shared email and password.",
      "If a verification code is requested, send a clear screenshot on WhatsApp.",
      "Do not change email or password since this is a shared account.",
    ],
    warrantyTerms: "3-day warranty provided email/password are not altered.",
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
    .replace(/Cuenta Privada 53K IA/g, "Private Account 53K AI")
    .replace(/Cuenta Privada/g, "Private Account")
    .replace(/Cuenta Compartida/g, "Shared Account")
    .replace(/Cuenta Individual/g, "Individual Account")
    .replace(/Cuenta Completa/g, "Full Account")
    .replace(/Cuenta Personal/g, "Personal Account")
    .replace(/Cuenta Lista/g, "Ready Account")
    .replace(/Cuenta Org\+/g, "Org+ Account")
    .replace(/Educación Superior/g, "Higher Education")
    .replace(/Perfil Privado 4K/g, "4K Private Profile")
    .replace(/Perfil No Renovable/g, "Non-Renewable Profile")
    .replace(/Perfil Estándar/g, "Standard Profile")
    .replace(/Perfil Platino/g, "Platinum Profile")
    .replace(/Perfil \(Sin ESPN\)/g, "Profile (No ESPN)")
    .replace(/Perfil IP USA/g, "IP USA Profile")
    .replace(/Perfil/g, "Profile")
    .replace(/Acceso Completo/g, "Full Access")
    .replace(/Enlace en tu Cuenta/g, "Link on your Account")
    .replace(/Enlace de Canje/g, "Redeem Link")
    .replace(/En tu Gmail/g, "On your Gmail")
    .replace(/Cupón Individual/g, "Individual Coupon")
    .replace(/Clave Global/g, "Global Key")
    .replace(/Sin Vencimiento/g, "Non-Expiring")
    .replace(/(\d+) Meses/g, "$1 Months")
    .replace(/(\d+) Mes/g, "$1 Month")
    .replace(/(\d+) Años/g, "$1 Years")
    .replace(/(\d+) Año/g, "$1 Year")
    .replace(/(\d+) Días/g, "$1 Days");
}
