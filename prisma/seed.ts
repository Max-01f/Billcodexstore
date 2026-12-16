import {
  PrismaClient,
  UserRole,
  DeliveryType,
  AccountType,
  DiscountType,
} from "@prisma/client";
import bcrypt from "bcryptjs";
import crypto from "crypto";

const prisma = new PrismaClient();

function encryptCredential(plainText: string) {
  const keyHex = process.env.VAULT_ENCRYPTION_KEY || process.env.ENCRYPTION_KEY;
  if (!keyHex || keyHex.length !== 64) {
    throw new Error(
      "VAULT_ENCRYPTION_KEY / ENCRYPTION_KEY must be a 64-char hex string."
    );
  }
  const key = Buffer.from(keyHex, "hex");
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const encrypted = Buffer.concat([
    cipher.update(plainText, "utf8"),
    cipher.final(),
  ]);
  const authTag = cipher.getAuthTag();

  return {
    credentialData: encrypted.toString("base64"),
    iv: iv.toString("base64"),
    authTag: authTag.toString("base64"),
  };
}

interface SeedProduct {
  name: string;
  slug: string;
  categorySlug: string;
  platformBadge: string;
  images: string[];
  bannerImage: string | null;
  deliveryType: DeliveryType;
  warrantyDays: number;
  isFeatured: boolean;
  popularityScore: number;
  shortDescription: string;
  description: string;
  activationSteps: string[];
  warrantyTerms: string;
  variant: {
    name: string;
    accountType: AccountType;
    durationDays: number;
    price: number;
    sku: string;
  };
}

async function main() {
  console.log("Iniciando seed real de BillCodex (47 productos)...");

  // 1. Mantener ÚNICAMENTE un administrador real: admin@billcodex.com
  await prisma.user.deleteMany({
    where: {
      role: UserRole.ADMIN,
      email: { not: "admin@billcodex.com" },
    },
  });

  const adminPasswordHash = await bcrypt.hash("BillCodexAdmin2026!", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@billcodex.com" },
    update: { role: UserRole.ADMIN },
    create: {
      name: "Admin BillCodex",
      email: "admin@billcodex.com",
      emailVerified: new Date(),
      passwordHash: adminPasswordHash,
      role: UserRole.ADMIN,
      currency: "PEN",
    },
  });

  // 2. Categorías Reales de BillCodex
  const categoriesData = [
    {
      name: "Inteligencia Artificial",
      slug: "ia-copilotos",
      description:
        "Modelos de lenguaje, voz IA, generación visual y copilotos de programación.",
      icon: "Sparkles",
      sortOrder: 1,
    },
    {
      name: "Streaming y Entretenimiento",
      slug: "streaming-media",
      description:
        "Series, películas 4K UHD, anime y música sin anuncios en tus dispositivos.",
      icon: "Play",
      sortOrder: 2,
    },
    {
      name: "Diseño, Video y Creatividad",
      slug: "diseno-creatividad",
      description:
        "Suites de diseño gráfico, edición de video, fotografía y herramientas UI/UX.",
      icon: "PenTool",
      sortOrder: 3,
    },
    {
      name: "Educación, Productividad y VPN",
      slug: "educacion-productividad-seguridad",
      description:
        "Cursos certificados, idiomas, productividad y VPN de alta velocidad.",
      icon: "ShieldCheck",
      sortOrder: 4,
    },
  ];

  const categoryMap: Record<string, string> = {};
  for (const cat of categoriesData) {
    const record = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {
        name: cat.name,
        description: cat.description,
        icon: cat.icon,
        sortOrder: cat.sortOrder,
        isActive: true,
      },
      create: cat,
    });
    categoryMap[cat.slug] = record.id;
  }

  // 3. Catálogo completo de 47 productos individuales de BillCodex
  const productsData: SeedProduct[] = [
    // 01
    {
      name: "ChatGPT Plus 1 Mes — Cuenta Privada",
      slug: "chatgpt-plus-1-mes-privada",
      categorySlug: "ia-copilotos",
      platformBadge: "IA · OpenAI",
      images: ["/logos/chatgpt-plus.svg"],
      bannerImage: null,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 1,
      isFeatured: true,
      popularityScore: 100,
      shortDescription:
        "Cuenta privada de ChatGPT Plus por 1 mes. Acceso inmediato con correo, contraseña y código 2FA.",
      description:
        "Entregamos los datos para ingresar a una cuenta privada de ChatGPT Plus por 1 mes. No incluye acceso al correo original, por lo que no se garantiza cambio de correo o contraseña. Verifica el acceso apenas recibas tus credenciales.",
      activationSteps: [
        "Antes de iniciar sesión por primera vez, graba tu pantalla completa (incluyendo si aparece algún error de código, 2FA o contraseña).",
        "Ingresa apenas recibas los datos. Si ocurre algún inconveniente al entrar, avísanos dentro de los primeros 20 minutos adjuntando la grabación completa.",
        "Verifica que el plan Plus esté activo correctamente.",
        "En esa misma sesión, actualiza el 2FA sin cerrar sesión previamente.",
      ],
      warrantyTerms:
        "Garantía de 24 horas para soporte de primer ingreso con grabación de pantalla.",
      variant: {
        name: "1 Mes — Cuenta Privada",
        accountType: AccountType.PRIVATE,
        durationDays: 30,
        price: 25.0,
        sku: "BC-01-GPT-PRIV-1M",
      },
    },
    // 02
    {
      name: "Spotify Premium 3 Meses — Cuenta Completa",
      slug: "spotify-premium-3-meses",
      categorySlug: "streaming-media",
      platformBadge: "Streaming",
      images: ["/images/products/spotify.png"],
      bannerImage: "/banners/spotify-premium-desktop.webp",
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 3,
      isFeatured: true,
      popularityScore: 95,
      shortDescription:
        "Cuenta Spotify Premium por 3 meses con correo y contraseña. Música sin anuncios y descargas offline.",
      description:
        "Disfruta de Spotify Premium durante 3 meses con acceso completo: escucha música sin anuncios, descarga tus playlists favoritas para modo offline y salta canciones sin límites.",
      activationSteps: [
        "Recibe el correo y contraseña de tu cuenta Spotify Premium.",
        "Inicia sesión en la app o web de Spotify apenas recibas los datos.",
        "Comprueba que el estado muestre Premium activo y disfruta sin anuncios.",
      ],
      warrantyTerms:
        "Garantía de 3 días ante fallos de acceso inicial.",
      variant: {
        name: "3 Meses — Acceso Completo",
        accountType: AccountType.PRIVATE,
        durationDays: 90,
        price: 12.0,
        sku: "BC-02-SPOTIFY-3M",
      },
    },
    // 03
    {
      name: "Figma Education 1 Año — Educación Superior",
      slug: "figma-education-1-ano",
      categorySlug: "diseno-creatividad",
      platformBadge: "Diseño UI/UX",
      images: ["/images/products/figma.png"],
      bannerImage: "/banners/figma-education-desktop.webp",
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      isFeatured: false,
      popularityScore: 86,
      shortDescription:
        "Figma Education por 1 año con archivos y proyectos ilimitados, 3,000 créditos IA/mes y Figma Make.",
      description:
        "Entregamos el correo, la contraseña y una guía clara para acceder a Figma Education por 1 año. Incluye archivos y proyectos ilimitados, historial sin límite, herramientas de IA con 3,000 créditos mensuales y Figma Make.",
      activationSteps: [
        "Recibe el correo, contraseña y guía de acceso entregada por BillCodex.",
        "Inicia sesión en Figma con los datos proporcionados siguiendo la guía.",
        "Verifica que el plan Education esté activo en tu espacio de trabajo.",
      ],
      warrantyTerms:
        "Garantía de 7 días para activación y verificación del plan.",
      variant: {
        name: "1 Año — Educación Superior",
        accountType: AccountType.PRIVATE,
        durationDays: 365,
        price: 25.0,
        sku: "BC-03-FIGMA-1Y",
      },
    },
    // 04
    {
      name: "Figma Education 2 Años — Educación Superior",
      slug: "figma-education-2-anos",
      categorySlug: "diseno-creatividad",
      platformBadge: "Diseño UI/UX",
      images: ["/images/products/figma.png"],
      bannerImage: "/banners/figma-education-desktop.webp",
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      isFeatured: true,
      popularityScore: 89,
      shortDescription:
        "Cuenta Outlook para Figma Education por 2 años con funciones Premium y proyectos ilimitados.",
      description:
        "Te entregamos una cuenta Outlook completa para ingresar a Figma Education por 2 años. El mismo correo y contraseña funcionan tanto para Outlook como para Figma, con funciones Premium y proyectos ilimitados.",
      activationSteps: [
        "Recibe el correo y la contraseña de Outlook.",
        "Usa esos mismos datos para iniciar sesión en Figma.",
        "En la configuración inicial, selecciona Figma Education.",
        "Activa la verificación en dos pasos (2FA) para proteger tu cuenta y confirma que Premium esté activo.",
      ],
      warrantyTerms:
        "Garantía de 7 días cumpliendo las recomendaciones de seguridad.",
      variant: {
        name: "2 Años — Educación Superior",
        accountType: AccountType.PRIVATE,
        durationDays: 730,
        price: 35.0,
        sku: "BC-04-FIGMA-2Y",
      },
    },
    // 05
    {
      name: "Muse AI — Cuenta Lista con 31B Tokens",
      slug: "muse-ai-31b-tokens",
      categorySlug: "ia-copilotos",
      platformBadge: "IA · Generación",
      images: ["/images/products/muse-ai.png"],
      bannerImage: "/banners/muse-ai-mascota-desktop.webp",
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 1,
      isFeatured: false,
      popularityScore: 82,
      shortDescription:
        "Cuenta Muse AI lista para usar con 31B tokens sin fecha de vencimiento y acceso completo al correo.",
      description:
        "Recibe una cuenta Muse AI lista con 31B de tokens que nunca expiran y acceso completo al correo asociado. Ideal para crear imágenes, videos y contenido con inteligencia artificial.",
      activationSteps: [
        "Recibe los datos de acceso de Muse AI y del correo completo.",
        "Ingresa apenas recibas la cuenta.",
        "Verifica que el saldo refleje los 31B tokens disponibles.",
        "Cambia las contraseñas o activa la seguridad disponible para proteger tu cuenta.",
      ],
      warrantyTerms: "Garantía de 24 horas para verificación de acceso y saldo.",
      variant: {
        name: "31B Tokens — Sin Vencimiento",
        accountType: AccountType.PRIVATE,
        durationDays: 365,
        price: 15.0,
        sku: "BC-05-MUSE-31B",
      },
    },
    // 06
    {
      name: "Muse AI — Cuenta Lista con 1B Tokens",
      slug: "muse-ai-1b-tokens",
      categorySlug: "ia-copilotos",
      platformBadge: "IA · Generación",
      images: ["/images/products/muse-ai.png"],
      bannerImage: "/banners/muse-ai-mascota-desktop.webp",
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 1,
      isFeatured: false,
      popularityScore: 72,
      shortDescription:
        "Cuenta Muse AI lista para usar con 1B tokens sin vencimiento y acceso completo al correo.",
      description:
        "Cuenta Muse AI económica lista para usar con 1B de tokens sin fecha de vencimiento y acceso total al correo vinculado para generar imágenes y videos con IA.",
      activationSteps: [
        "Recibe las credenciales de Muse AI y del correo asociado.",
        "Inicia sesión apenas recibas los datos.",
        "Comprueba que tengas 1B tokens disponibles.",
        "Cambia las claves para resguardar tu acceso.",
      ],
      warrantyTerms: "Garantía de 24 horas para verificación de acceso.",
      variant: {
        name: "1B Tokens — Sin Vencimiento",
        accountType: AccountType.PRIVATE,
        durationDays: 365,
        price: 5.0,
        sku: "BC-06-MUSE-1B",
      },
    },
    // 07
    {
      name: "Muse AI — Cuenta Lista con 2B Tokens",
      slug: "muse-ai-2b-tokens",
      categorySlug: "ia-copilotos",
      platformBadge: "IA · Generación",
      images: ["/images/products/muse-ai.png"],
      bannerImage: "/banners/muse-ai-mascota-desktop.webp",
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 1,
      isFeatured: false,
      popularityScore: 74,
      shortDescription:
        "Cuenta Muse AI lista para usar con 2B tokens sin vencimiento y acceso completo al correo.",
      description:
        "Cuenta Muse AI lista para usar con 2B de tokens sin fecha de expiración y acceso al correo asociado para generar imágenes, videos y contenido creativo con IA.",
      activationSteps: [
        "Recibe las credenciales de Muse AI y del correo completo.",
        "Ingresa apenas recibas la cuenta.",
        "Confirma que cuentes con 2B tokens.",
        "Actualiza la contraseña para cuidar la cuenta y el correo.",
      ],
      warrantyTerms: "Garantía de 24 horas para verificación de acceso.",
      variant: {
        name: "2B Tokens — Sin Vencimiento",
        accountType: AccountType.PRIVATE,
        durationDays: 365,
        price: 6.0,
        sku: "BC-07-MUSE-2B",
      },
    },
    // 08
    {
      name: "Netflix Premium 4K UHD 1 Mes — Perfil Privado",
      slug: "netflix-premium-4k-1-mes",
      categorySlug: "streaming-media",
      platformBadge: "4K Ultra HD",
      images: ["/images/products/netflix.png"],
      bannerImage: "/banners/netflix-catalogo-desktop.webp",
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      isFeatured: true,
      popularityScore: 98,
      shortDescription:
        "Perfil privado de Netflix Premium 4K por 1 mes con nombre y PIN. Sin VPN en Perú.",
      description:
        "Disfruta series y películas en 4K Ultra HD con tu perfil privado exclusivo (con nombre y PIN). Puedes mantener la sesión abierta en hasta 2 dispositivos y reproducir en 1 pantalla a la vez. No requiere VPN en Perú.",
      activationSteps: [
        "Recibe el correo de acceso, el nombre de tu perfil y tu PIN.",
        "Ingresa a Netflix con ese correo.",
        "Introduce el código de verificación que llega al correo asignado.",
        "Selecciona únicamente tu perfil e ingresa tu PIN.",
        "Recuerda: máximo 2 equipos registrados y 1 reproducción simultánea.",
      ],
      warrantyTerms:
        "Garantía de 7 días respetando el uso de un solo perfil y 1 pantalla simultánea.",
      variant: {
        name: "1 Mes — Perfil Privado 4K",
        accountType: AccountType.PRIVATE,
        durationDays: 30,
        price: 15.0,
        sku: "BC-08-NETFLIX-1M",
      },
    },
    // 09
    {
      name: "CapCut Pro 1 Mes — Cuenta Individual",
      slug: "capcut-pro-1-mes",
      categorySlug: "diseno-creatividad",
      platformBadge: "Edición de Video",
      images: ["/images/products/capcut.png"],
      bannerImage: "/banners/capcut-pro-editor-desktop.webp",
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      isFeatured: true,
      popularityScore: 91,
      shortDescription:
        "Cuenta individual CapCut Pro por 29 a 30 días. Incluye correo y claves. Máximo 2 equipos.",
      description:
        "Accede a todas las funciones de CapCut Pro sin marca de agua, plantillas y efectos premium durante 29 a 30 días. Se entrega correo, contraseña de CapCut y contraseña del correo. Uso máximo en 2 dispositivos.",
      activationSteps: [
        "Recibe el correo, la contraseña de CapCut y la contraseña del correo.",
        "Inicia sesión en CapCut y verifica que la insignia Pro esté activa.",
        "No inicies sesión en más de 2 dispositivos.",
        "Guarda bien tus credenciales y no las compartas.",
      ],
      warrantyTerms:
        "Garantía de 7 días cumpliendo el límite máximo de 2 equipos.",
      variant: {
        name: "1 Mes — Cuenta Individual",
        accountType: AccountType.PRIVATE,
        durationDays: 30,
        price: 10.0,
        sku: "BC-09-CAPCUT-PRO-1M",
      },
    },
    // 10
    {
      name: "Duolingo Super 2 Meses — Enlace de Canje",
      slug: "duolingo-super-2-meses",
      categorySlug: "educacion-productividad-seguridad",
      platformBadge: "Idiomas",
      images: ["/images/products/duolingo.png"],
      bannerImage: "/banners/duolingo-super-lily-desktop.webp",
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      isFeatured: false,
      popularityScore: 84,
      shortDescription:
        "Enlace para activar Duolingo Super por 2 meses en tu propia cuenta sin tarjeta.",
      description:
        "Activa Duolingo Super por 2 meses directamente en tu cuenta personal sin necesidad de registrar tarjeta. Disfruta lecciones sin anuncios, vidas ilimitadas y práctica personalizada.",
      activationSteps: [
        "Inicia sesión en tu cuenta de Duolingo desde el navegador y déjala abierta.",
        "Abre el enlace entregado por BillCodex en otra pestaña del mismo navegador.",
        "Pulsa 'Claim Offer' para reclamar la promoción.",
        "Verifica que Duolingo Super quede activo por 2 meses.",
        "Si el enlace muestra restricción de país, usa una VPN de Chrome en India y vuelve a abrirlo.",
      ],
      warrantyTerms: "Garantía de 7 días para canje y activación correcta.",
      variant: {
        name: "2 Meses — Enlace en tu Cuenta",
        accountType: AccountType.LICENSE_KEY,
        durationDays: 60,
        price: 8.0,
        sku: "BC-10-DUOLINGO-2M",
      },
    },
    // 11
    {
      name: "Amazon Prime Video 6 Meses — Cuenta Privada",
      slug: "amazon-prime-video-6-meses",
      categorySlug: "streaming-media",
      platformBadge: "Streaming",
      images: ["/images/products/prime-video.png"],
      bannerImage: "/banners/prime-video-desktop.webp",
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      isFeatured: false,
      popularityScore: 85,
      shortDescription:
        "Cuenta privada de Amazon Prime Video por 6 meses con acceso a Outlook. No cambiar correo.",
      description:
        "Disfruta películas, series y estrenos exclusivos en Amazon Prime Video por 6 meses con una cuenta privada. Las mismas credenciales sirven para Prime Video y Outlook. No cambies el correo de la cuenta.",
      activationSteps: [
        "Recibe el correo y la contraseña de tu cuenta privada.",
        "Inicia sesión en Prime Video y confirma que la suscripción esté activa.",
        "Si necesitas revisar códigos o correos, entra a Outlook con los mismos datos.",
        "No cambies el correo principal de la cuenta.",
      ],
      warrantyTerms:
        "Garantía de 7 días siempre que no se modifique el correo de la cuenta.",
      variant: {
        name: "6 Meses — Cuenta Privada",
        accountType: AccountType.PRIVATE,
        durationDays: 180,
        price: 20.0,
        sku: "BC-11-PRIME-6M",
      },
    },
    // 12
    {
      name: "Coursera Premium Org+ 12 Meses — Cuenta Lista",
      slug: "coursera-premium-org-12-meses",
      categorySlug: "educacion-productividad-seguridad",
      platformBadge: "Educación",
      images: ["/images/products/coursera.png"],
      bannerImage: "/banners/coursera-premium-desktop.webp",
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 1,
      isFeatured: false,
      popularityScore: 83,
      shortDescription:
        "Cuenta Coursera Premium Org+ por 12 meses con acceso a cursos y certificados a tu nombre.",
      description:
        "Entregamos el correo, contraseña y clave 2FA de una cuenta Coursera Premium Org+ por 12 meses. Lleva cursos de universidades top y obtén certificados oficiales a tu propio nombre (no incluye bandeja de entrada del correo).",
      activationSteps: [
        "Recibe el correo, contraseña, clave 2FA y enlace de acceso entregados.",
        "Genera tu código 2FA temporal usando cualquier generador TOTP compatible (ej. 2fa.live).",
        "Inicia sesión en Coursera, vincula tu Gmail propio, cambia la contraseña y configura tu propio 2FA.",
        "No cambies el correo principal de la cuenta.",
      ],
      warrantyTerms:
        "Garantía de 24 horas para ingreso inicial y verificación de plan Org+.",
      variant: {
        name: "12 Meses — Cuenta Org+",
        accountType: AccountType.PRIVATE,
        durationDays: 365,
        price: 30.0,
        sku: "BC-12-COURSERA-12M",
      },
    },
    // 13
    {
      name: "Surfshark VPN Premium 2 Meses",
      slug: "surfshark-vpn-2-meses",
      categorySlug: "educacion-productividad-seguridad",
      platformBadge: "VPN · Seguridad",
      images: ["/images/products/surfshark.svg"],
      bannerImage: null,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      isFeatured: false,
      popularityScore: 80,
      shortDescription:
        "Cuenta Surfshark VPN Premium por 2 meses para usar en 15 a 20 dispositivos y +100 países.",
      description:
        "Navega de forma privada y segura con Surfshark VPN Premium por 2 meses. Conéctate desde 15 a 20 equipos y elige servidores en más de 100 países.",
      activationSteps: [
        "Recibe el correo y la contraseña de Surfshark.",
        "Inicia sesión en la app de Surfshark y verifica que Premium esté activo.",
        "Elige el país o servidor deseado y activa la VPN.",
        "No excedas el límite de 20 equipos conectados.",
      ],
      warrantyTerms:
        "Garantía de 7 días respetando el máximo de 20 dispositivos.",
      variant: {
        name: "2 Meses — Premium",
        accountType: AccountType.SHARED,
        durationDays: 60,
        price: 15.0,
        sku: "BC-13-SURFSHARK-2M",
      },
    },
    // 14
    {
      name: "Grok Plus 1 Mes — Cuenta Privada",
      slug: "grok-plus-1-mes",
      categorySlug: "ia-copilotos",
      platformBadge: "IA · xAI",
      images: ["/images/products/grok-cursor.png"],
      bannerImage: "/banners/grok-cursor-premium-desktop.webp",
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 1,
      isFeatured: true,
      popularityScore: 88,
      shortDescription:
        "Cuenta privada de Grok Plus por 1 mes con Grok Chat, voz, Imagine, Build y API.",
      description:
        "Accede a Grok Plus durante 1 mes completo en una cuenta privada. Incluye Grok Chat, modo de voz, Imagine, Build y acceso al uso de la API de Grok.",
      activationSteps: [
        "Recibe el correo y la contraseña de tu cuenta.",
        "Inicia sesión en Grok y comprueba que el plan Plus esté activo.",
        "Solo está permitido cambiar la contraseña.",
        "No cambies el correo, usuario, cuenta de X vinculada ni otros datos.",
      ],
      warrantyTerms:
        "Garantía de 24 horas cumpliendo las reglas de no modificar datos vinculados.",
      variant: {
        name: "1 Mes — Cuenta Privada",
        accountType: AccountType.PRIVATE,
        durationDays: 30,
        price: 25.0,
        sku: "BC-14-GROK-PLUS-1M",
      },
    },
    // 15
    {
      name: "Adobe Express Premium 12 Meses — Enlace de Canje",
      slug: "adobe-express-12-meses",
      categorySlug: "diseno-creatividad",
      platformBadge: "Diseño · Adobe",
      images: ["/images/products/adobe.png"],
      bannerImage: "/banners/adobe-creative-cloud-desktop.webp",
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      isFeatured: false,
      popularityScore: 84,
      shortDescription:
        "Enlace de canje para activar Adobe Express Premium por 12 meses en tu propia cuenta sin tarjeta.",
      description:
        "Activa Adobe Express Premium durante 12 meses directamente en tu propia cuenta mediante un enlace oficial de canje. No necesitas registrar tarjeta y normalmente no requiere VPN.",
      activationSteps: [
        "Abre el enlace de canje entregado por BillCodex.",
        "Inicia sesión con el correo de la cuenta donde deseas activar Adobe Express Premium.",
        "Verifica que el plan Premium quede activo por 12 meses.",
        "Si aparece error de región, activa una VPN de India y vuelve a abrir el enlace.",
      ],
      warrantyTerms: "Garantía de 7 días para canje y activación.",
      variant: {
        name: "12 Meses — Enlace de Canje",
        accountType: AccountType.LICENSE_KEY,
        durationDays: 365,
        price: 8.0,
        sku: "BC-15-ADOBE-EXP-12M",
      },
    },
    // 16
    {
      name: "ChatGPT Go 3 Meses — Cuenta Lista",
      slug: "chatgpt-go-3-meses",
      categorySlug: "ia-copilotos",
      platformBadge: "IA · OpenAI",
      images: ["/logos/chatgpt-plus.svg"],
      bannerImage: null,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      isFeatured: false,
      popularityScore: 85,
      shortDescription:
        "Cuenta lista para usar con ChatGPT Go activo por 3 meses, contraseña y 2FA actualizables.",
      description:
        "Entregamos el correo, la contraseña y el 2FA de una cuenta con el plan ChatGPT Go activo por 3 meses. Puedes cambiar la contraseña y actualizar el 2FA al ingresar para proteger tu acceso.",
      activationSteps: [
        "Recibe el correo, la contraseña y el código/clave 2FA.",
        "Inicia sesión en ChatGPT y verifica que el plan Go esté activo.",
        "Cambia la contraseña y actualiza el 2FA apenas ingreses.",
        "Guarda tus nuevas credenciales en un lugar seguro.",
      ],
      warrantyTerms: "Garantía de 7 días desde la entrega.",
      variant: {
        name: "3 Meses — Cuenta Lista",
        accountType: AccountType.PRIVATE,
        durationDays: 90,
        price: 30.0,
        sku: "BC-16-GPT-GO-3M",
      },
    },
    // 17
    {
      name: "Grok + Cursor Premium 14 Días — Cuenta Personal",
      slug: "grok-cursor-premium-14-dias",
      categorySlug: "ia-copilotos",
      platformBadge: "IA · Código",
      images: ["/images/products/grok-cursor.png"],
      bannerImage: "/banners/grok-cursor-premium-desktop.webp",
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 1,
      isFeatured: false,
      popularityScore: 81,
      shortDescription:
        "Cuenta personal combinada con Grok y Cursor Premium por 14 días. Uso web recomendado.",
      description:
        "Combo ideal para desarrollo y creación con IA: acceso combinado a Grok y Cursor Premium por 14 días en cuenta personal. Para generación de imágenes y videos se recomienda usar la versión web.",
      activationSteps: [
        "Recibe el correo y la contraseña de la cuenta.",
        "Ingresa a las páginas web de Grok y Cursor y verifica ambos accesos.",
        "Solo puedes cambiar la contraseña.",
        "No alteres el correo, usuario, conexión con X ni canceles la suscripción.",
      ],
      warrantyTerms:
        "Garantía de reemplazo de 24 horas (verificación inicial al recibir).",
      variant: {
        name: "14 Días — Cuenta Personal",
        accountType: AccountType.PRIVATE,
        durationDays: 14,
        price: 35.0,
        sku: "BC-17-GROK-CUR-14D",
      },
    },
    // 18
    {
      name: "Grok Plus + Cursor 1 Mes — Cuenta Personal",
      slug: "grok-plus-cursor-1-mes",
      categorySlug: "ia-copilotos",
      platformBadge: "IA · Código",
      images: ["/images/products/grok-cursor.png"],
      bannerImage: "/banners/grok-cursor-premium-desktop.webp",
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 1,
      isFeatured: true,
      popularityScore: 87,
      shortDescription:
        "Cuenta personal con Grok Plus (Chat, voz, Imagine, Build) + Cursor por 1 mes.",
      description:
        "Disfruta de Grok Plus y Cursor juntos por 1 mes completo en una cuenta personal. Incluye Grok Chat, voz, Imagine, Build y programación asistida con Cursor.",
      activationSteps: [
        "Recibe el correo y la contraseña de acceso.",
        "Ingresa a Grok y a Cursor para confirmar ambos accesos.",
        "Solo puedes modificar la contraseña.",
        "No cambies el correo, usuario ni los métodos de inicio vinculados.",
      ],
      warrantyTerms:
        "Garantía de 24 horas respetando las condiciones de uso.",
      variant: {
        name: "1 Mes — Cuenta Personal",
        accountType: AccountType.PRIVATE,
        durationDays: 30,
        price: 30.0,
        sku: "BC-18-GROK-CUR-1M",
      },
    },
    // 19
    {
      name: "Canva Business 3 Meses — Cupón Individual",
      slug: "canva-business-3-meses",
      categorySlug: "diseno-creatividad",
      platformBadge: "Diseño Gráfico",
      images: ["/images/products/canva.png"],
      bannerImage: null,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      isFeatured: true,
      popularityScore: 90,
      shortDescription:
        "Código individual para activar Canva Business por 3 meses en tu propia cuenta (requiere tarjeta).",
      description:
        "Entregamos un código oficial para activar Canva Business por 3 meses directamente en tu propia cuenta de Canva. No es una cuenta pre-creada; al canjear, Canva solicitará registrar una tarjeta.",
      activationSteps: [
        "Inicia sesión en tu cuenta de Canva donde deseas activar el plan.",
        "Ingresa el código promocional entregado por BillCodex.",
        "Registra una tarjeta cuando Canva te lo solicite para completar el canje.",
        "Verifica que Canva Business quede activo por 3 meses.",
      ],
      warrantyTerms: "Garantía de 7 días sobre el cupón de activación.",
      variant: {
        name: "3 Meses — Cupón Individual",
        accountType: AccountType.LICENSE_KEY,
        durationDays: 90,
        price: 18.0,
        sku: "BC-19-CANVA-BIZ-3M",
      },
    },
    // 20
    {
      name: "ElevenReader Ultra 12 Meses — Clave Digital Global",
      slug: "elevenreader-ultra-12-meses",
      categorySlug: "ia-copilotos",
      platformBadge: "IA · Voz",
      images: ["/images/products/audio-capture.png"],
      bannerImage: "/banners/elevenreader-ultra-desktop.webp",
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      isFeatured: false,
      popularityScore: 84,
      shortDescription:
        "Clave digital global para activar ElevenReader Ultra por 12 meses. Escucha PDFs, libros y artículos.",
      description:
        "Recibe una clave digital global para activar ElevenReader Ultra por 12 meses. Convierte PDFs, libros, documentos y artículos en audio con cientos de voces e idiomas. Canjear dentro de los 7 días posteriores a la compra.",
      activationSteps: [
        "Ingresa a la página oficial de canje: https://elevenreader.io/partner/telekom?a=en",
        "Introduce la clave digital entregada por BillCodex.",
        "Completa los pasos de activación en pantalla con tu cuenta.",
        "Canjea dentro de los 7 días y verifica que Ultra esté activo.",
      ],
      warrantyTerms:
        "Garantía de 7 días para el canje de la clave digital global.",
      variant: {
        name: "12 Meses — Clave Global",
        accountType: AccountType.LICENSE_KEY,
        durationDays: 365,
        price: 15.0,
        sku: "BC-20-ELEVEN-12M",
      },
    },
    // 21
    {
      name: "Picsart Pro 6 Meses — Clave Digital Global",
      slug: "picsart-pro-6-meses",
      categorySlug: "diseno-creatividad",
      platformBadge: "Edición de Fotos",
      images: ["/images/products/picsart.png"],
      bannerImage: "/banners/picsart-pro-desktop.webp",
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      isFeatured: false,
      popularityScore: 79,
      shortDescription:
        "Clave global de Picsart Pro por 6 meses con 200 créditos de IA al mes. Canjear dentro de 48h.",
      description:
        "Obtén una clave digital global para activar Picsart Pro durante 6 meses, incluyendo 200 créditos mensuales de IA para edición de fotos, fondos y diseño. Debes canjear la clave dentro de las 48 horas posteriores a la compra.",
      activationSteps: [
        "Entra a la página oficial: https://picsart.com/magenta-moments/",
        "Ingresa la clave digital entregada.",
        "Finaliza el proceso siguiendo los pasos indicados en la web.",
        "Realiza el canje dentro de las 48 horas y confirma tus créditos Pro e IA.",
      ],
      warrantyTerms:
        "Garantía de 7 días (canje obligatorio dentro de las primeras 48 horas).",
      variant: {
        name: "6 Meses — Clave Global",
        accountType: AccountType.LICENSE_KEY,
        durationDays: 180,
        price: 25.0,
        sku: "BC-21-PICSART-6M",
      },
    },
    // 22
    {
      name: "iLovePDF Premium 1 Año — Cuenta Lista",
      slug: "ilovepdf-premium-1-ano",
      categorySlug: "educacion-productividad-seguridad",
      platformBadge: "Productividad",
      images: ["/images/products/ilovepdf.png"],
      bannerImage: "/banners/ilovepdf-desktop.webp",
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      isFeatured: false,
      popularityScore: 78,
      shortDescription:
        "Cuenta lista iLovePDF Premium por 1 año. Puedes cambiar contraseña, vincular Google o activar 2FA.",
      description:
        "Te entregamos el correo y la contraseña de una cuenta iLovePDF Premium activa por 1 año para unir, dividir, comprimir y convertir PDFs sin límites. No incluye bandeja del correo, pero puedes cambiar contraseña, vincular Google o agregar 2FA.",
      activationSteps: [
        "Recibe el correo y la contraseña de iLovePDF.",
        "Inicia sesión en iLovePDF y verifica que Premium esté activo.",
        "Cambia la contraseña para proteger tu acceso.",
        "Opcionalmente vincula tu cuenta Google o activa 2FA.",
      ],
      warrantyTerms: "Garantía de 7 días desde la entrega.",
      variant: {
        name: "1 Año — Cuenta Lista",
        accountType: AccountType.PRIVATE,
        durationDays: 365,
        price: 12.0,
        sku: "BC-22-ILOVEPDF-1Y",
      },
    },
    // 23
    {
      name: "YouTube Premium Familiar 1 Mes — En tu Propio Gmail",
      slug: "youtube-premium-familiar-1-mes",
      categorySlug: "streaming-media",
      platformBadge: "YouTube + Music",
      images: ["/images/products/youtube.png"],
      bannerImage: "/banners/youtube-premium-desktop.webp",
      deliveryType: DeliveryType.MANUAL,
      warrantyDays: 7,
      isFeatured: true,
      popularityScore: 93,
      shortDescription:
        "Activamos YouTube Premium por 1 mes en tu propio Gmail mediante grupo familiar (hasta 24h).",
      description:
        "Disfruta YouTube sin anuncios y YouTube Music directamente en tu propio Gmail por 1 mes mediante invitación a grupo familiar. Activación dentro de 24 horas. Este plan de 1 mes no es renovable en el mismo Gmail.",
      activationSteps: [
        "Envíanos tu correo Gmail al realizar el pedido por WhatsApp.",
        "Espera nuestra confirmación de envío de invitación (toma hasta 24 horas).",
        "Busca la invitación en tu bandeja de Gmail y acéptala.",
        "Si no aparece el correo, entra a g.co/yourfamily con tu Gmail y pulsa Join.",
        "Si sale error de país, cierra tu perfil de pagos de Google y vuelve a intentar.",
      ],
      warrantyTerms:
        "Garantía de 7 días. Plan de 1 mes no renovable en el mismo Gmail.",
      variant: {
        name: "1 Mes — En tu Gmail",
        accountType: AccountType.PRIVATE,
        durationDays: 30,
        price: 10.0,
        sku: "BC-23-YT-FAM-1M",
      },
    },
    // 24
    {
      name: "YouTube Premium Familiar 3 Meses — En tu Propio Gmail",
      slug: "youtube-premium-familiar-3-meses",
      categorySlug: "streaming-media",
      platformBadge: "YouTube + Music",
      images: ["/images/products/youtube.png"],
      bannerImage: "/banners/youtube-premium-desktop.webp",
      deliveryType: DeliveryType.MANUAL,
      warrantyDays: 7,
      isFeatured: false,
      popularityScore: 86,
      shortDescription:
        "YouTube Premium por 3 meses en tu propio Gmail. Invitación rápida en 5 a 15 minutos.",
      description:
        "Activamos YouTube Premium en tu mismo Gmail por 3 meses como miembro de grupo familiar. Cada mes recibes una nueva invitación para mantener el servicio continuo sin perder tu cuenta.",
      activationSteps: [
        "Envíanos tu Gmail al confirmar el pedido (usarás ese mismo correo los 3 meses).",
        "Recibe la invitación en 5 a 15 minutos.",
        "Si Google lo solicita, usa VPN de Vietnam o cierra tu perfil de pagos de Google.",
        "Ingresa a g.co/yourfamily y acepta la invitación.",
        "Cada mes sal del grupo anterior únicamente cuando recibas el aviso de fin y la nueva invitación.",
      ],
      warrantyTerms:
        "Garantía de 7 días manteniendo el mismo Gmail sin salir antes de tiempo.",
      variant: {
        name: "3 Meses — En tu Gmail",
        accountType: AccountType.PRIVATE,
        durationDays: 90,
        price: 28.0,
        sku: "BC-24-YT-FAM-3M",
      },
    },
    // 25
    {
      name: "YouTube Premium Familiar 6 Meses — En tu Propio Gmail",
      slug: "youtube-premium-familiar-6-meses",
      categorySlug: "streaming-media",
      platformBadge: "YouTube + Music",
      images: ["/images/products/youtube.png"],
      bannerImage: "/banners/youtube-premium-desktop.webp",
      deliveryType: DeliveryType.MANUAL,
      warrantyDays: 7,
      isFeatured: false,
      popularityScore: 83,
      shortDescription:
        "YouTube Premium por 6 meses en tu propio Gmail con renovación mensual de grupo.",
      description:
        "Mantén YouTube sin anuncios y YouTube Music durante 6 meses en tu propio Gmail. Cada mes te enviamos la nueva invitación de grupo familiar para continuidad total.",
      activationSteps: [
        "Envíanos tu Gmail (se usará el mismo correo durante los 6 meses).",
        "La invitación llega en 5 a 15 minutos.",
        "Si es necesario, cierra tu perfil de pagos de Google o usa VPN de Vietnam.",
        "Entra a g.co/yourfamily y acepta la invitación.",
        "Cada mes espera la nueva invitación antes de salir del grupo anterior.",
      ],
      warrantyTerms:
        "Garantía de 7 días cumpliendo las indicaciones de grupo familiar.",
      variant: {
        name: "6 Meses — En tu Gmail",
        accountType: AccountType.PRIVATE,
        durationDays: 180,
        price: 50.0,
        sku: "BC-25-YT-FAM-6M",
      },
    },
    // 26
    {
      name: "YouTube Premium Familiar 1 Año — En tu Propio Gmail",
      slug: "youtube-premium-familiar-1-ano",
      categorySlug: "streaming-media",
      platformBadge: "YouTube + Music",
      images: ["/images/products/youtube.png"],
      bannerImage: "/banners/youtube-premium-desktop.webp",
      deliveryType: DeliveryType.MANUAL,
      warrantyDays: 7,
      isFeatured: false,
      popularityScore: 87,
      shortDescription:
        "YouTube Premium por 1 año completo en tu propio Gmail con soporte directo BillCodex.",
      description:
        "Activamos YouTube Premium por 12 meses en tu propio Gmail como miembro familiar. Disfruta videos sin publicidad, reproducción en segundo plano y YouTube Music todo el año.",
      activationSteps: [
        "Envíanos tu Gmail al realizar la compra (usarás el mismo correo todo el año).",
        "La primera invitación llega en 5 a 15 minutos.",
        "Si tu cuenta lo pide, cierra tu perfil de pagos de Google o usa VPN de Vietnam.",
        "Ingresa a g.co/yourfamily y acepta la invitación.",
        "Cada mes espera nuestro aviso y nueva invitación para cambiar de grupo.",
      ],
      warrantyTerms:
        "Garantía de 7 días siguiendo las indicaciones de grupo familiar.",
      variant: {
        name: "1 Año — En tu Gmail",
        accountType: AccountType.PRIVATE,
        durationDays: 365,
        price: 85.0,
        sku: "BC-26-YT-FAM-1Y",
      },
    },
    // 27
    {
      name: "Notion Plus Education 1 Año — Cuenta Lista",
      slug: "notion-plus-education-1-ano",
      categorySlug: "educacion-productividad-seguridad",
      platformBadge: "Productividad",
      images: ["/images/products/notion.svg"],
      bannerImage: null,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      isFeatured: false,
      popularityScore: 82,
      shortDescription:
        "Cuenta Notion Plus Education por 1 año con Hotmail incluido. Puedes cambiar el correo.",
      description:
        "Entregamos el correo, contraseña de Hotmail y contraseña de Notion para usar Notion Plus Education por 1 año completo. Puedes cambiar el correo y proteger la seguridad de tu cuenta al ingresar.",
      activationSteps: [
        "Recibe el correo, la contraseña de Hotmail y la contraseña de Notion.",
        "Ingresa primero a outlook.com con las credenciales de Hotmail.",
        "Luego inicia sesión en Notion con el mismo correo y la contraseña de Notion.",
        "Verifica que Plus Education esté activo y resguarda tus accesos.",
      ],
      warrantyTerms: "Garantía de 7 días desde la entrega.",
      variant: {
        name: "1 Año — Cuenta Lista",
        accountType: AccountType.PRIVATE,
        durationDays: 365,
        price: 15.0,
        sku: "BC-27-NOTION-1Y",
      },
    },
    // 28
    {
      name: "Notion Plus Education 2 Años — Cuenta Lista",
      slug: "notion-plus-education-2-anos",
      categorySlug: "educacion-productividad-seguridad",
      platformBadge: "Productividad",
      images: ["/images/products/notion.svg"],
      bannerImage: null,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      isFeatured: false,
      popularityScore: 80,
      shortDescription:
        "Cuenta Notion Plus Education por 2 años con 2FA. No borrar el espacio de trabajo ni cambiar correo.",
      description:
        "Recibe el correo, contraseña y 2FA de una cuenta Notion Plus Education activa por 2 años. Puedes cambiar la contraseña, pero no el correo ni el 2FA ni borrar el espacio de trabajo donde reside el plan.",
      activationSteps: [
        "Recibe el correo, la contraseña y el 2FA.",
        "Inicia sesión en Notion e introduce el código 2FA cuando sea solicitado.",
        "Verifica que Plus Education esté activo.",
        "No cambies el correo ni el 2FA, y no elimines el espacio de trabajo activo.",
      ],
      warrantyTerms:
        "Garantía de 7 días manteniendo intacto el espacio de trabajo y correo.",
      variant: {
        name: "2 Años — Cuenta Lista",
        accountType: AccountType.PRIVATE,
        durationDays: 730,
        price: 45.0,
        sku: "BC-28-NOTION-2Y",
      },
    },
    // 29
    {
      name: "HBO Max Estándar 1 Mes — Perfil",
      slug: "hbo-max-estandar-1-mes",
      categorySlug: "streaming-media",
      platformBadge: "Streaming",
      images: ["/images/products/hbomax.png"],
      bannerImage: "/banners/hbo-max-catalogo-desktop.webp",
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      isFeatured: false,
      popularityScore: 83,
      shortDescription:
        "Perfil de HBO Max Estándar por 1 mes con entrega inmediata y opción de renovación.",
      description:
        "Disfruta de series, películas y estrenos en HBO Max Estándar por 1 mes con tu propio perfil asignado. Entrega inmediata y posibilidad de renovar antes de finalizar el mes.",
      activationSteps: [
        "Recibe los datos de acceso y el nombre de tu perfil.",
        "Inicia sesión en Max / HBO Max y elige únicamente tu perfil.",
        "Verifica que reproduzca correctamente apenas lo recibas.",
        "Si deseas renovar, contáctanos antes de terminar tu período.",
      ],
      warrantyTerms: "Garantía de 7 días usando únicamente el perfil asignado.",
      variant: {
        name: "1 Mes — Perfil Estándar",
        accountType: AccountType.PRIVATE,
        durationDays: 30,
        price: 8.0,
        sku: "BC-29-HBOMAX-STD-1M",
      },
    },
    // 30
    {
      name: "HBO Max Platino 1 Mes — Perfil",
      slug: "hbo-max-platino-1-mes",
      categorySlug: "streaming-media",
      platformBadge: "4K · Platino",
      images: ["/images/products/hbomax.png"],
      bannerImage: "/banners/hbo-max-catalogo-desktop.webp",
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      isFeatured: true,
      popularityScore: 88,
      shortDescription:
        "Perfil de HBO Max Platino por 1 mes en máxima calidad con entrega inmediata.",
      description:
        "Accede al plan Platino de HBO Max por 1 mes con calidad superior, audio inmersivo y tu perfil asignado. Entrega inmediata y renovación disponible.",
      activationSteps: [
        "Recibe los datos de acceso y tu perfil.",
        "Ingresa a la plataforma y selecciona únicamente el perfil asignado.",
        "Comprueba la reproducción apenas recibas el acceso.",
        "Si deseas renovar, escríbenos antes de terminar el mes.",
      ],
      warrantyTerms: "Garantía de 7 días usando únicamente tu perfil asignado.",
      variant: {
        name: "1 Mes — Perfil Platino",
        accountType: AccountType.PRIVATE,
        durationDays: 30,
        price: 10.0,
        sku: "BC-30-HBOMAX-PLT-1M",
      },
    },
    // 31
    {
      name: "Disney+ Premium Sin ESPN 1 Mes — Perfil",
      slug: "disney-plus-sin-espn-1-mes",
      categorySlug: "streaming-media",
      platformBadge: "Streaming",
      images: ["/images/products/disney.png"],
      bannerImage: "/banners/disney-plus-desktop.webp",
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      isFeatured: true,
      popularityScore: 89,
      shortDescription:
        "Perfil de Disney+ Premium (sin ESPN) por 1 mes. Catálogo completo de Disney, Pixar, Marvel y Star Wars.",
      description:
        "Entregamos los datos de acceso y un perfil de Disney+ Premium por 1 mes. Este plan no incluye ESPN. Puedes consultar por renovación antes de que finalice tu mes.",
      activationSteps: [
        "Recibe las credenciales de acceso y tu perfil.",
        "Ingresa a Disney+ y elige exclusivamente tu perfil.",
        "Verifica la reproducción apenas recibas los datos.",
        "Si quieres renovar, avísanos antes de que termine tu período.",
      ],
      warrantyTerms: "Garantía de 7 días usando exclusivamente tu perfil.",
      variant: {
        name: "1 Mes — Perfil (Sin ESPN)",
        accountType: AccountType.PRIVATE,
        durationDays: 30,
        price: 10.0,
        sku: "BC-31-DISNEY-1M",
      },
    },
    // 32
    {
      name: "Prime Video 1 Mes — Perfil No Renovable",
      slug: "prime-video-1-mes-perfil",
      categorySlug: "streaming-media",
      platformBadge: "Streaming",
      images: ["/images/products/prime-video.png"],
      bannerImage: "/banners/prime-video-desktop.webp",
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      isFeatured: false,
      popularityScore: 84,
      shortDescription:
        "Perfil económico de Prime Video por 1 mes (plan no renovable al finalizar el mes).",
      description:
        "Accede a un perfil de Amazon Prime Video por 1 mes a precio económico. Este perfil no se puede renovar una vez culminado el mes.",
      activationSteps: [
        "Recibe los datos de acceso y tu perfil.",
        "Inicia sesión y selecciona únicamente el perfil asignado.",
        "Confirma que el contenido reproduzca sin problemas.",
        "Ten en cuenta que este perfil no es renovable al terminar el mes.",
      ],
      warrantyTerms: "Garantía de 7 días usando únicamente el perfil asignado.",
      variant: {
        name: "1 Mes — Perfil No Renovable",
        accountType: AccountType.PRIVATE,
        durationDays: 30,
        price: 6.0,
        sku: "BC-32-PRIME-PERF-1M",
      },
    },
    // 33
    {
      name: "Paramount+ Premium 1 Mes — Perfil",
      slug: "paramount-plus-1-mes",
      categorySlug: "streaming-media",
      platformBadge: "Streaming",
      images: ["/images/products/paramount.svg"],
      bannerImage: null,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      isFeatured: false,
      popularityScore: 76,
      shortDescription:
        "Perfil de Paramount+ Premium por 1 mes con entrega inmediata y opción a renovación.",
      description:
        "Disfruta de estrenos, series originales y cine en Paramount+ Premium por 1 mes con tu perfil asignado. Entrega inmediata.",
      activationSteps: [
        "Recibe los datos de acceso y tu perfil.",
        "Entra a Paramount+ y selecciona solo el perfil entregado.",
        "Verifica que funcione correctamente apenas lo recibas.",
        "Si deseas renovar, consulta antes de que termine el mes.",
      ],
      warrantyTerms: "Garantía de 7 días usando únicamente tu perfil.",
      variant: {
        name: "1 Mes — Perfil",
        accountType: AccountType.PRIVATE,
        durationDays: 30,
        price: 8.0,
        sku: "BC-33-PARAMOUNT-1M",
      },
    },
    // 34
    {
      name: "Paramount+ Premium 3 Meses — Perfil",
      slug: "paramount-plus-3-meses",
      categorySlug: "streaming-media",
      platformBadge: "Streaming",
      images: ["/images/products/paramount.svg"],
      bannerImage: null,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      isFeatured: false,
      popularityScore: 75,
      shortDescription:
        "Perfil de Paramount+ Premium por 3 meses con entrega inmediata y ahorro trimestral.",
      description:
        "Ahorra con el plan trimestral de Paramount+ Premium: 3 meses continuos en tu perfil asignado con entrega inmediata.",
      activationSteps: [
        "Recibe los datos de acceso y tu perfil.",
        "Ingresa y selecciona únicamente tu perfil.",
        "Verifica la reproducción apenas lo recibas.",
        "Consulta por renovación antes de terminar los 3 meses.",
      ],
      warrantyTerms: "Garantía de 7 días usando únicamente tu perfil.",
      variant: {
        name: "3 Meses — Perfil",
        accountType: AccountType.PRIVATE,
        durationDays: 90,
        price: 22.0,
        sku: "BC-34-PARAMOUNT-3M",
      },
    },
    // 35
    {
      name: "Apple TV+ con MLS y F1 1 Mes — Perfil",
      slug: "apple-tv-mls-f1-1-mes-perfil",
      categorySlug: "streaming-media",
      platformBadge: "Apple TV+ · Deportes",
      images: ["/images/products/appletv.svg"],
      bannerImage: null,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      isFeatured: false,
      popularityScore: 79,
      shortDescription:
        "Perfil de Apple TV+ con MLS y Fórmula 1 por 1 mes. Entrega inmediata.",
      description:
        "Disfruta de series originales Apple Originals, además de transmisiones de MLS y F1 en Apple TV+ por 1 mes mediante tu perfil asignado.",
      activationSteps: [
        "Recibe las credenciales de acceso y tu perfil.",
        "Inicia sesión y selecciona únicamente el perfil que te entregamos.",
        "Verifica la reproducción apenas recibas los datos.",
        "Consulta por renovación antes de concluir el mes.",
      ],
      warrantyTerms: "Garantía de 7 días usando únicamente el perfil asignado.",
      variant: {
        name: "1 Mes — Perfil",
        accountType: AccountType.PRIVATE,
        durationDays: 30,
        price: 6.0,
        sku: "BC-35-APPLETV-P-1M",
      },
    },
    // 36
    {
      name: "Apple TV+ con MLS y F1 3 Meses — Perfil",
      slug: "apple-tv-mls-f1-3-meses-perfil",
      categorySlug: "streaming-media",
      platformBadge: "Apple TV+ · Deportes",
      images: ["/images/products/appletv.svg"],
      bannerImage: null,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      isFeatured: false,
      popularityScore: 77,
      shortDescription:
        "Perfil de Apple TV+ con MLS y F1 por 3 meses. Entrega inmediata.",
      description:
        "Accede durante 3 meses a Apple TV+ con MLS y F1 incluidos en un perfil asignado con entrega inmediata.",
      activationSteps: [
        "Recibe los datos de acceso y tu perfil.",
        "Inicia sesión y elige solo el perfil entregado.",
        "Comprueba que todo cargue correctamente al recibirlo.",
        "Pregunta antes de terminar el trimestre si deseas renovar.",
      ],
      warrantyTerms: "Garantía de 7 días usando únicamente tu perfil.",
      variant: {
        name: "3 Meses — Perfil",
        accountType: AccountType.PRIVATE,
        durationDays: 90,
        price: 15.0,
        sku: "BC-36-APPLETV-P-3M",
      },
    },
    // 37
    {
      name: "Apple TV+ con MLS y F1 1 Mes — Cuenta Completa",
      slug: "apple-tv-mls-f1-1-mes-completa",
      categorySlug: "streaming-media",
      platformBadge: "Apple TV+ · Cuenta Completa",
      images: ["/images/products/appletv.svg"],
      bannerImage: null,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      isFeatured: false,
      popularityScore: 78,
      shortDescription:
        "Cuenta completa de Apple TV+ con MLS y F1 por 1 mes. Entrega inmediata.",
      description:
        "Obtén una cuenta completa de Apple TV+ con MLS y Fórmula 1 incluidos por 1 mes para usarla con total comodidad.",
      activationSteps: [
        "Recibe las credenciales de la cuenta completa.",
        "Ingresa y verifica que la suscripción esté activa apenas la recibas.",
        "Guarda tus datos en un lugar seguro.",
        "Si deseas renovar, consúltanos antes de finalizar el mes.",
      ],
      warrantyTerms: "Garantía de 7 días.",
      variant: {
        name: "1 Mes — Cuenta Completa",
        accountType: AccountType.PRIVATE,
        durationDays: 30,
        price: 12.0,
        sku: "BC-37-APPLETV-C-1M",
      },
    },
    // 38
    {
      name: "Apple TV+ con MLS y F1 3 Meses — Cuenta Completa",
      slug: "apple-tv-mls-f1-3-meses-completa",
      categorySlug: "streaming-media",
      platformBadge: "Apple TV+ · Cuenta Completa",
      images: ["/images/products/appletv.svg"],
      bannerImage: null,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      isFeatured: false,
      popularityScore: 76,
      shortDescription:
        "Cuenta completa de Apple TV+ con MLS y F1 por 3 meses. Entrega inmediata.",
      description:
        "Cuenta completa de Apple TV+ con MLS y F1 durante 3 meses continuos. Entrega inmediata y renovación disponible.",
      activationSteps: [
        "Recibe los datos de la cuenta completa.",
        "Inicia sesión y confirma que el servicio esté activo.",
        "Guarda bien tus credenciales.",
        "Consulta por renovación antes de terminar los 3 meses.",
      ],
      warrantyTerms: "Garantía de 7 días.",
      variant: {
        name: "3 Meses — Cuenta Completa",
        accountType: AccountType.PRIVATE,
        durationDays: 90,
        price: 30.0,
        sku: "BC-38-APPLETV-C-3M",
      },
    },
    // 39
    {
      name: "ViX Premium 1 Mes — Perfil",
      slug: "vix-premium-1-mes",
      categorySlug: "streaming-media",
      platformBadge: "Streaming",
      images: ["/images/products/vix.svg"],
      bannerImage: null,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      isFeatured: false,
      popularityScore: 74,
      shortDescription:
        "Perfil de ViX Premium por 1 mes con novelas, series, cine y deportes en vivo.",
      description:
        "Accede a todo el entretenimiento en español de ViX Premium por 1 mes con tu perfil asignado y entrega inmediata.",
      activationSteps: [
        "Recibe los datos de acceso y tu perfil.",
        "Ingresa a ViX y elige únicamente tu perfil.",
        "Verifica que puedas reproducir sin inconvenientes.",
        "Avísanos antes de terminar el mes si deseas renovar.",
      ],
      warrantyTerms: "Garantía de 7 días usando únicamente el perfil asignado.",
      variant: {
        name: "1 Mes — Perfil",
        accountType: AccountType.PRIVATE,
        durationDays: 30,
        price: 8.0,
        sku: "BC-39-VIX-1M",
      },
    },
    // 40
    {
      name: "ViX Premium 3 Meses — Perfil",
      slug: "vix-premium-3-meses",
      categorySlug: "streaming-media",
      platformBadge: "Streaming",
      images: ["/images/products/vix.svg"],
      bannerImage: null,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      isFeatured: false,
      popularityScore: 73,
      shortDescription:
        "Perfil de ViX Premium por 3 meses con entrega inmediata y ahorro trimestral.",
      description:
        "Disfruta 3 meses continuos de ViX Premium en tu perfil asignado con entrega inmediata.",
      activationSteps: [
        "Recibe los datos de acceso y tu perfil.",
        "Ingresa a ViX y selecciona solo tu perfil.",
        "Verifica la reproducción apenas lo recibas.",
        "Pregunta por renovación antes de concluir tu período.",
      ],
      warrantyTerms: "Garantía de 7 días usando únicamente tu perfil.",
      variant: {
        name: "3 Meses — Perfil",
        accountType: AccountType.PRIVATE,
        durationDays: 90,
        price: 20.0,
        sku: "BC-40-VIX-3M",
      },
    },
    // 41
    {
      name: "Viki Rakuten 1 Mes — Cuenta Compartida",
      slug: "viki-rakuten-1-mes",
      categorySlug: "streaming-media",
      platformBadge: "Doramas & Asia",
      images: ["/images/products/viki.svg"],
      bannerImage: null,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 3,
      isFeatured: false,
      popularityScore: 75,
      shortDescription:
        "Cuenta compartida de Viki Rakuten por 1 mes para ver doramas y series asiáticas en HD.",
      description:
        "Entregamos los datos de una cuenta compartida de Viki Rakuten por 1 mes. Ideal para disfrutar doramas, películas y programas asiáticos sin anuncios (cuenta compartida, no exclusiva).",
      activationSteps: [
        "Recibe los datos de la cuenta compartida.",
        "Ingresa a Viki Rakuten y comprueba que el plan esté activo.",
        "Respeta que la cuenta es compartida y no cambies credenciales.",
        "Si deseas renovar, consulta antes de que termine el mes.",
      ],
      warrantyTerms: "Garantía de 3 días respetando las reglas de uso compartido.",
      variant: {
        name: "1 Mes — Cuenta Compartida",
        accountType: AccountType.SHARED,
        durationDays: 30,
        price: 8.0,
        sku: "BC-41-VIKI-1M",
      },
    },
    // 42
    {
      name: "Viki Rakuten 3 Meses — Cuenta Compartida",
      slug: "viki-rakuten-3-meses",
      categorySlug: "streaming-media",
      platformBadge: "Doramas & Asia",
      images: ["/images/products/viki.svg"],
      bannerImage: null,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 3,
      isFeatured: false,
      popularityScore: 73,
      shortDescription:
        "Cuenta compartida de Viki Rakuten por 3 meses para ver doramas y estrenos asiáticos.",
      description:
        "Disfruta 3 meses de Viki Rakuten en modalidad de cuenta compartida. No modifiques contraseñas ni ajustes de la cuenta.",
      activationSteps: [
        "Recibe las credenciales de la cuenta compartida.",
        "Inicia sesión y verifica que el servicio esté activo.",
        "No cambies claves ni datos de la cuenta compartida.",
        "Consulta por renovación antes de terminar el período.",
      ],
      warrantyTerms: "Garantía de 3 días respetando las reglas de uso compartido.",
      variant: {
        name: "3 Meses — Cuenta Compartida",
        accountType: AccountType.SHARED,
        durationDays: 90,
        price: 20.0,
        sku: "BC-42-VIKI-3M",
      },
    },
    // 43
    {
      name: "Peacock IP USA 3 Meses — Perfil",
      slug: "peacock-ip-usa-3-meses-perfil",
      categorySlug: "streaming-media",
      platformBadge: "Streaming · IP USA",
      images: ["/images/products/peacock.svg"],
      bannerImage: null,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      isFeatured: false,
      popularityScore: 72,
      shortDescription:
        "Perfil de Peacock IP USA por 3 meses. Sigue las indicaciones de acceso para versión USA.",
      description:
        "Entregamos los datos de acceso y un perfil de Peacock IP USA por 3 meses. Al ser la versión IP USA, sigue las indicaciones de conexión que te entregamos para ingresar sin problemas.",
      activationSteps: [
        "Recibe las credenciales de acceso y tu perfil.",
        "Inicia sesión y elige únicamente el perfil entregado.",
        "Sigue las indicaciones de entrega para ingresar con IP USA.",
        "Verifica la reproducción apenas recibas el acceso.",
      ],
      warrantyTerms: "Garantía de 7 días usando únicamente tu perfil.",
      variant: {
        name: "3 Meses — Perfil IP USA",
        accountType: AccountType.PRIVATE,
        durationDays: 90,
        price: 20.0,
        sku: "BC-43-PEACOCK-P-3M",
      },
    },
    // 44
    {
      name: "Peacock IP USA 6 Meses — Perfil",
      slug: "peacock-ip-usa-6-meses-perfil",
      categorySlug: "streaming-media",
      platformBadge: "Streaming · IP USA",
      images: ["/images/products/peacock.svg"],
      bannerImage: null,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      isFeatured: false,
      popularityScore: 71,
      shortDescription:
        "Perfil de Peacock IP USA por 6 meses siguiendo las indicaciones para versión USA.",
      description:
        "Perfil asignado de Peacock IP USA durante 6 meses continuos. Sigue las instrucciones de entrega para conectarte a la versión estadounidense.",
      activationSteps: [
        "Recibe los datos de acceso y tu perfil.",
        "Entra y selecciona solo tu perfil asignado.",
        "Sigue las indicaciones para acceder con IP USA.",
        "Verifica que reproduzca correctamente al recibirlo.",
      ],
      warrantyTerms: "Garantía de 7 días usando únicamente tu perfil.",
      variant: {
        name: "6 Meses — Perfil IP USA",
        accountType: AccountType.PRIVATE,
        durationDays: 180,
        price: 35.0,
        sku: "BC-44-PEACOCK-P-6M",
      },
    },
    // 45
    {
      name: "Peacock IP USA 12 Meses — Cuenta Completa",
      slug: "peacock-ip-usa-12-meses-completa",
      categorySlug: "streaming-media",
      platformBadge: "Streaming · IP USA",
      images: ["/images/products/peacock.svg"],
      bannerImage: null,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      isFeatured: false,
      popularityScore: 74,
      shortDescription:
        "Cuenta completa de Peacock IP USA por 12 meses. Acceso anual completo.",
      description:
        "Recibe una cuenta completa de Peacock IP USA por 12 meses para disfrutar de todo su catálogo de series, cine y deportes estadounidenses.",
      activationSteps: [
        "Recibe los datos de la cuenta completa.",
        "Inicia sesión y confirma que el plan esté activo.",
        "Sigue las indicaciones de acceso para versión IP USA.",
        "Guarda bien tus credenciales.",
      ],
      warrantyTerms: "Garantía de 7 días.",
      variant: {
        name: "12 Meses — Cuenta Completa",
        accountType: AccountType.PRIVATE,
        durationDays: 365,
        price: 50.0,
        sku: "BC-45-PEACOCK-C-12M",
      },
    },
    // 46
    {
      name: "CapCut Ultra 1 Mes — Cuenta Privada (53,000 Créditos IA)",
      slug: "capcut-ultra-1-mes",
      categorySlug: "diseno-creatividad",
      platformBadge: "Edición de Video · IA",
      images: ["/images/products/capcut.png"],
      bannerImage: "/banners/capcut-ultra-1mes-desktop.webp",
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      isFeatured: true,
      popularityScore: 92,
      shortDescription:
        "Cuenta privada CapCut Ultra por 29-30 días con 53,000 créditos de IA. Correo y clave cambiables.",
      description:
        "Entregamos el correo y la contraseña de una cuenta privada de CapCut Ultra por 29 a 30 días equipada con 53,000 créditos de Inteligencia Artificial. Puedes cambiar tanto el correo como la contraseña por los tuyos.",
      activationSteps: [
        "Recibe el correo y la contraseña inicial de la cuenta.",
        "Ingresa a CapCut y verifica que el plan Ultra y los 53,000 créditos de IA estén activos.",
        "Cambia el correo y la contraseña por los tuyos propios.",
        "Guarda tus nuevas credenciales en un lugar seguro.",
      ],
      warrantyTerms:
        "Garantía de 7 días para verificación inicial del plan Ultra y los 53,000 créditos IA.",
      variant: {
        name: "1 Mes — Cuenta Privada 53K IA",
        accountType: AccountType.PRIVATE,
        durationDays: 30,
        price: 100.0,
        sku: "BC-46-CAPCUT-ULTRA-1M",
      },
    },
    // 47
    {
      name: "ChatGPT Plus Compartido — Cuenta Compartida",
      slug: "chatgpt-plus-compartido",
      categorySlug: "ia-copilotos",
      platformBadge: "IA · Económico",
      images: ["/logos/chatgpt-plus.svg"],
      bannerImage: null,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 3,
      isFeatured: true,
      popularityScore: 94,
      shortDescription:
        "Acceso económico a ChatGPT Plus en cuenta compartida con soporte de código al ingresar.",
      description:
        "Te entregamos el correo y la contraseña para ingresar a una cuenta compartida de ChatGPT Plus. Si al entrar solicita un código de verificación, envíanos una foto clara de esa pantalla por WhatsApp y te facilitamos el código.",
      activationSteps: [
        "Recibe el correo y la contraseña de la cuenta compartida.",
        "Inicia sesión en ChatGPT con esos datos.",
        "Si pide código de verificación, envíanos una captura clara por WhatsApp.",
        "Introduce el código que te enviaremos para completar el ingreso.",
        "No cambies el correo ni la contraseña, ya que la cuenta es compartida.",
      ],
      warrantyTerms:
        "Garantía de 3 días respetando la regla de no cambiar correo ni contraseña.",
      variant: {
        name: "1 Mes — Cuenta Compartida",
        accountType: AccountType.SHARED,
        durationDays: 30,
        price: 10.0,
        sku: "BC-47-GPT-SHARED-1M",
      },
    },
  ];

  const validSlugs = productsData.map((p) => p.slug);

  // Desactivar productos anteriores que no pertenecen a esta lista de 47 productos
  await prisma.product.updateMany({
    where: { slug: { notIn: validSlugs } },
    data: { isActive: false, isFeatured: false },
  });

  for (const item of productsData) {
    const product = await prisma.product.upsert({
      where: { slug: item.slug },
      update: {
        name: item.name,
        shortDescription: item.shortDescription,
        description: item.description,
        images: item.images,
        bannerImage: item.bannerImage,
        categoryId: categoryMap[item.categorySlug],
        isFeatured: item.isFeatured,
        isActive: true,
        deliveryType: item.deliveryType,
        warrantyDays: item.warrantyDays,
        platformBadge: item.platformBadge,
        popularityScore: item.popularityScore,
        activationSteps: item.activationSteps,
        warrantyTerms: item.warrantyTerms,
      },
      create: {
        name: item.name,
        slug: item.slug,
        shortDescription: item.shortDescription,
        description: item.description,
        images: item.images,
        bannerImage: item.bannerImage,
        categoryId: categoryMap[item.categorySlug],
        isFeatured: item.isFeatured,
        isActive: true,
        deliveryType: item.deliveryType,
        warrantyDays: item.warrantyDays,
        platformBadge: item.platformBadge,
        popularityScore: item.popularityScore,
        activationSteps: item.activationSteps,
        warrantyTerms: item.warrantyTerms,
      },
    });

    const v = item.variant;
    await prisma.productVariant.updateMany({
      where: {
        productId: product.id,
        OR: [{ sku: null }, { sku: { not: v.sku } }],
      },
      data: { isActive: false },
    });

    const variant = await prisma.productVariant.upsert({
      where: { sku: v.sku },
      update: {
        productId: product.id,
        name: v.name,
        accountType: v.accountType,
        durationDays: v.durationDays,
        price: v.price,
        compareAtPrice: null,
        isActive: true,
        sortOrder: 1,
      },
      create: {
        productId: product.id,
        name: v.name,
        accountType: v.accountType,
        durationDays: v.durationDays,
        price: v.price,
        compareAtPrice: null,
        sku: v.sku,
        isActive: true,
        sortOrder: 1,
      },
    });

    const existingStock = await prisma.digitalInventory.count({
      where: { variantId: variant.id, isSold: false },
    });
    if (existingStock === 0 && item.deliveryType === DeliveryType.AUTO) {
      const encrypted = encryptCredential(
        `${v.sku}-STOCK-LISTO | soporte@billcodex.com`
      );
      await prisma.digitalInventory.create({
        data: {
          variantId: variant.id,
          credentialData: encrypted.credentialData,
          iv: encrypted.iv,
          authTag: encrypted.authTag,
          isSold: false,
        },
      });
    }
  }

  // 4. Cupón de bienvenida
  await prisma.coupon.upsert({
    where: { code: "BILLCODEX10" },
    update: {},
    create: {
      code: "BILLCODEX10",
      description: "10% de descuento de bienvenida en toda la tienda",
      discountType: DiscountType.PERCENTAGE,
      value: 10,
      maxUses: 500,
      isActive: true,
    },
  });

  console.log(
    `Seed completado. Único Admin: ${admin.email} | Productos reales activos: ${productsData.length}`
  );
}

main()
  .catch((e) => {
    console.error("Error en seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
