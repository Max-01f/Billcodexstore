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

async function main() {
  console.log("Iniciando seed real de BillCodex (20 productos)...");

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
        "Suites de diseño gráfico, edición de video profesional y herramientas UI/UX.",
      icon: "PenTool",
      sortOrder: 3,
    },
    {
      name: "Educación, Productividad y Seguridad",
      slug: "educacion-productividad-seguridad",
      description:
        "Cursos certificados, idiomas y VPN de alta velocidad para tu privacidad.",
      icon: "ShieldCheck",
      sortOrder: 4,
    },
  ];

  const categoryMap: Record<string, string> = {};
  for (const cat of categoriesData) {
    const record = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: cat,
      create: cat,
    });
    categoryMap[cat.slug] = record.id;
  }

  // Desactivar antiguas categorías que no están en las 4 principales
  await prisma.category.updateMany({
    where: { slug: { notIn: categoriesData.map((c) => c.slug) } },
    data: { isActive: false },
  });

  // 3. Catálogo Real de 20 Productos BillCodex (Precios base en PEN)
  const productsData = [
    // === IA ===
    {
      name: "ChatGPT (OpenAI)",
      slug: "chatgpt-openai",
      images: ["/logos/chatgpt-plus.svg"],
      categorySlug: "ia-copilotos",
      isFeatured: true,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 1,
      platformBadge: "OpenAI",
      popularityScore: 100,
      shortDescription:
        "Acceso a ChatGPT Plus, Go y Business con GPT-4o, análisis avanzado de datos, generación de imágenes y voz.",
      description:
        "Potencia tu productividad con nuestros planes oficiales de ChatGPT (OpenAI) adaptados a tu presupuesto: desde cuentas compartidas o privadas hasta espacios ChatGPT Business directamente en tu correo.",
      activationSteps: [
        "Privada/Go: Inicia sesión con el correo, clave y código 2FA entregados (graba pantalla en el primer ingreso).",
        "En cuenta privada: cambia el 2FA dentro de la misma sesión sin cerrar sesión.",
        "Business en tu correo: acepta la invitación oficial enviada directamente a tu email.",
      ],
      warrantyTerms:
        "Cuenta Privada/Compartida: garantía de 24 horas (hasta 3 días en compartida). Business y Go: 7 días.",
      variants: [
        { name: "ChatGPT Plus — 1 Mes (Cuenta Privada)", accountType: AccountType.PRIVATE, durationDays: 30, price: 25.0, sku: "BC-CGPT-PRIV-1M" },
        { name: "ChatGPT Plus — 1 Mes (Cuenta Compartida)", accountType: AccountType.SHARED, durationDays: 30, price: 10.0, sku: "BC-CGPT-SHR-1M" },
        { name: "ChatGPT Business — 1 Espacio en tu Correo (1 Mes)", accountType: AccountType.PRIVATE, durationDays: 30, price: 20.0, sku: "BC-CGPT-BIZ-1M" },
        { name: "ChatGPT Business Admin — 5 Espacios (1 Mes)", accountType: AccountType.PRIVATE, durationDays: 30, price: 65.0, sku: "BC-CGPT-ADM-1M" },
        { name: "ChatGPT Go — 3 Meses", accountType: AccountType.PRIVATE, durationDays: 90, price: 30.0, sku: "BC-CGPT-GO-3M" },
      ],
    },
    {
      name: "Google Gemini AI",
      slug: "google-gemini-ai",
      images: ["/images/products/gemini.png"],
      categorySlug: "ia-copilotos",
      isFeatured: true,
      deliveryType: DeliveryType.MANUAL,
      warrantyDays: 5,
      platformBadge: "Google AI",
      popularityScore: 96,
      shortDescription:
        "Gemini AI Pro y Plus con almacenamiento masivo en Google Drive (hasta 5 TB) y créditos Flow mensuales.",
      description:
        "El ecosistema de inteligencia artificial de Google integrado con Drive y herramientas creativas. Disponible en modalidad asistida en tu cuenta sin tarjeta, enlace de canje 12 meses o cuenta lista con 5 TB.",
      activationSteps: [
        "Gemini AI Pro 3 Meses: activación asistida completa en tu cuenta sin requerir tarjeta.",
        "Gemini Plus 12 Meses + 400GB: canjea el enlace en tu cuenta definitiva con tarjeta propia (1 solo intento).",
        "Google AI Pro + 5 TB: ingresa con Gmail, clave, recuperación y 2FA sin cerrar el perfil de pagos.",
      ],
      warrantyTerms:
        "Pro 3M en tu cuenta: 5 días de garantía de activación. Enlace 12M: 12 horas. Cuenta lista 5 TB: 24 horas de acceso.",
      variants: [
        { name: "Gemini AI Pro — 3 Meses (En tu cuenta, SIN tarjeta)", accountType: AccountType.PRIVATE, durationDays: 90, price: 18.0, sku: "BC-GEM-PRO-3M" },
        { name: "Gemini AI Plus — 12 Meses + 400GB Drive (Requiere tarjeta)", accountType: AccountType.LICENSE_KEY, durationDays: 365, price: 22.0, sku: "BC-GEM-PLUS-12M" },
        { name: "Google AI Pro + 5 TB Drive — 3 Meses (Cuenta Lista)", accountType: AccountType.PRIVATE, durationDays: 90, price: 42.0, sku: "BC-GEM-5TB-3M" },
      ],
    },
    {
      name: "ElevenReader Ultra — 12 Meses",
      slug: "elevenreader-ultra",
      images: ["/images/products/elevenreader.png"],
      categorySlug: "ia-copilotos",
      isFeatured: true,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      platformBadge: "ElevenLabs",
      popularityScore: 94,
      shortDescription:
        "Texto a voz ilimitado en PDFs y libros, +1,000 voces IA en +30 idiomas y 20h de audiolibros al mes.",
      description:
        "Convierte cualquier documento, artículo o libro en audio hiperrealista. Se entrega enlace oficial para iniciar sesión con tu propia cuenta de ElevenReader sin tarjeta requerida y con escucha offline.",
      activationSteps: [
        "Abre el enlace oficial entregado dentro de los primeros 7 días tras la compra.",
        "Inicia sesión con tu propia cuenta de ElevenReader (no requiere tarjeta).",
        "Disfruta 12 meses de lectura ilimitada y voces premium.",
      ],
      warrantyTerms: "Garantía de 7 días para canje y activación del enlace oficial.",
      variants: [
        { name: "Plan 12 Meses (Clave/Enlace Global)", accountType: AccountType.LICENSE_KEY, durationDays: 365, price: 20.0, sku: "BC-11R-12M" },
      ],
    },
    {
      name: "Extensión Audio Capture para ElevenReader",
      slug: "extension-audio-capture-elevenreader",
      images: ["/images/products/audio-capture.png"],
      categorySlug: "ia-copilotos",
      isFeatured: true,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      platformBadge: "Exclusivo BillCodex",
      popularityScore: 95,
      shortDescription:
        "Extensión exclusiva de BillCodex que captura y descarga el audio interno de ElevenReader (+24h continuas).",
      description:
        "Desarrollada exclusivamente por BillCodex. Captura y descarga únicamente el audio interno de la pestaña de ElevenReader mientras realizas otras tareas en tu PC, sin grabar micrófono ni otros videos.",
      activationSteps: [
        "Descarga e instala la extensión en tu navegador siguiendo la guía incluida.",
        "Abre ElevenReader en una pestaña y activa la captura inteligente.",
        "Exporta el audio limpio en segundo plano sin límites de tiempo.",
      ],
      warrantyTerms: "Pago único de por vida con soporte técnico directo de BillCodex incluido.",
      variants: [
        { name: "Licencia De Por Vida (Pago Único)", accountType: AccountType.LICENSE_KEY, durationDays: 3650, price: 15.0, sku: "BC-AUDCAP-LIFE" },
      ],
    },
    {
      name: "Grok + Cursor Premium — 14 Días",
      slug: "grok-cursor-premium",
      images: ["/images/products/grok-cursor.png"],
      categorySlug: "ia-copilotos",
      isFeatured: false,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 1,
      platformBadge: "xAI & Cursor",
      popularityScore: 89,
      shortDescription:
        "Acceso combinado a Grok (Chat, voz e Imagine) y Cursor Premium para programación asistida por 14 días.",
      description:
        "Combo ideal para desarrolladores y creadores: utiliza Grok con voz e Imagine junto al editor inteligente Cursor Premium durante 14 días.",
      activationSteps: [
        "Inicia sesión con el correo y contraseña entregados (recomendado uso web).",
        "Solo está permitido cambiar la contraseña; no alteres el correo ni la cuenta vinculada.",
      ],
      warrantyTerms: "Garantía de reemplazo de 12 horas desde la entrega.",
      variants: [
        { name: "Acceso 14 Días (Cuenta)", accountType: AccountType.PRIVATE, durationDays: 14, price: 38.0, sku: "BC-GROK-CUR-14D" },
      ],
    },
    {
      name: "Muse AI — 31B Tokens",
      slug: "muse-ai-31b-tokens",
      images: ["/images/products/muse-ai.png"],
      categorySlug: "ia-copilotos",
      isFeatured: false,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 1,
      platformBadge: "Muse AI",
      popularityScore: 84,
      shortDescription:
        "Cuenta lista con 31B de tokens que nunca expiran para crear imágenes, videos y contenido con IA.",
      description:
        "Genera imágenes y videos con inteligencia artificial sin preocuparte por fechas de caducidad. Incluye acceso completo al correo asociado.",
      activationSteps: [
        "Ingresa con las credenciales de la cuenta y correo entregados.",
        "Verifica tu saldo de 31B tokens sin vencimiento y comienza a crear.",
      ],
      warrantyTerms: "Garantía de 24 horas para verificación de acceso.",
      variants: [
        { name: "Cuenta Lista (Tokens sin vencimiento)", accountType: AccountType.PRIVATE, durationDays: 365, price: 12.0, sku: "BC-MUSE-31B" },
      ],
    },
    {
      name: "Gamma Pro — 12 Meses",
      slug: "gamma-pro-12-meses",
      images: ["/images/products/gamma.png"],
      categorySlug: "ia-copilotos",
      isFeatured: false,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      platformBadge: "Gamma",
      popularityScore: 83,
      shortDescription:
        "Cupón oficial para activar 12 meses de Gamma Pro en tu propia cuenta y crear presentaciones con IA.",
      description:
        "Diseña presentaciones, documentos y sitios web profesionales en segundos con Gamma Pro. Se entrega cupón oficial para canjear directamente en tu cuenta.",
      activationSteps: [
        "Canjea el cupón oficial en tu cuenta de Gamma antes de los 7 días.",
        "Al finalizar el canje, vincula una tarjeta propia o virtual para activar el año.",
      ],
      warrantyTerms: "Garantía de 7 días sobre el cupón oficial.",
      variants: [
        { name: "Cupón Oficial 12 Meses (En tu cuenta)", accountType: AccountType.LICENSE_KEY, durationDays: 365, price: 215.0, sku: "BC-GAMMA-12M" },
      ],
    },

    // === STREAMING ===
    {
      name: "Netflix Premium 4K UHD",
      slug: "netflix-premium-4k",
      images: ["/images/products/netflix.png"],
      categorySlug: "streaming-media",
      isFeatured: true,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      platformBadge: "4K Ultra HD",
      popularityScore: 98,
      shortDescription:
        "Perfil privado exclusivo (con tu nombre y PIN) en cuenta 4K UHD. Sin VPN en Perú y +130 países.",
      description:
        "Disfruta de series y películas en resolución 4K Ultra HD con tu propio perfil privado y PIN. Acceso sencillo por correo con código OTP para hasta 2 dispositivos registrados (1 pantalla simultánea).",
      activationSteps: [
        "Ingresa el correo entregado y solicita el código OTP para iniciar sesión.",
        "Accede únicamente a tu perfil asignado con tu PIN.",
      ],
      warrantyTerms: "Garantía de 7 días con soporte rápido vía WhatsApp.",
      variants: [
        { name: "Perfil Privado — 1 Mes (4K Ultra HD)", accountType: AccountType.SHARED, durationDays: 30, price: 18.0, sku: "BC-NFLX-1M" },
      ],
    },
    {
      name: "Spotify Premium",
      slug: "spotify-premium",
      images: ["/images/products/spotify.png"],
      categorySlug: "streaming-media",
      isFeatured: true,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 3,
      platformBadge: "Audio Hi-Fi",
      popularityScore: 93,
      shortDescription:
        "Música sin anuncios, descargas offline y saltos ilimitados en cuenta individual lista.",
      description:
        "Escucha tu música y podcasts favoritos sin interrupciones publicitarias, con calidad máxima y modo offline.",
      activationSteps: [
        "Inicia sesión en la app de Spotify con el correo y contraseña entregados.",
        "Descarga tus playlists para escuchar sin conexión.",
      ],
      warrantyTerms: "Garantía de 3 días ante cualquier inconveniente inicial.",
      variants: [
        { name: "Cuenta Individual — 1 Mes", accountType: AccountType.PRIVATE, durationDays: 30, price: 10.0, sku: "BC-SPOT-1M" },
        { name: "Cuenta Individual — 3 Meses", accountType: AccountType.PRIVATE, durationDays: 90, price: 17.0, sku: "BC-SPOT-3M" },
      ],
    },
    {
      name: "YouTube Premium Familiar",
      slug: "youtube-premium-familiar",
      images: ["/images/products/youtube.png"],
      categorySlug: "streaming-media",
      isFeatured: true,
      deliveryType: DeliveryType.MANUAL,
      warrantyDays: 7,
      platformBadge: "YouTube + Music",
      popularityScore: 95,
      shortDescription:
        "Activación en tu propio correo Gmail dentro de 24h: YouTube sin anuncios, descargas y YouTube Music.",
      description:
        "Activa YouTube Premium directamente en tu cuenta personal de Gmail mediante invitación familiar. Incluye guía clara en caso de error de país (cerrar perfil de pagos Google).",
      activationSteps: [
        "Envíanos tu correo Gmail tras realizar la compra por WhatsApp.",
        "Acepta la invitación familiar dentro de las 24h (si aparece error de país, te guiamos para cerrar tu perfil de pagos).",
        "No te salgas del grupo familiar para mantener activa tu garantía.",
      ],
      warrantyTerms: "Garantía de 7 días manteniendo la permanencia en el grupo familiar.",
      variants: [
        { name: "1 Mes (En tu propio Gmail)", accountType: AccountType.PRIVATE, durationDays: 30, price: 12.0, sku: "BC-YT-1M" },
        { name: "3 Meses (En tu propio Gmail)", accountType: AccountType.PRIVATE, durationDays: 90, price: 30.0, sku: "BC-YT-3M" },
        { name: "6 Meses (En tu propio Gmail)", accountType: AccountType.PRIVATE, durationDays: 180, price: 55.0, sku: "BC-YT-6M" },
        { name: "12 Meses (En tu propio Gmail)", accountType: AccountType.PRIVATE, durationDays: 365, price: 95.0, sku: "BC-YT-12M" },
      ],
    },
    {
      name: "Amazon Prime Video — 6 Meses",
      slug: "amazon-prime-video-6-meses",
      images: ["/images/products/prime-video.png"],
      categorySlug: "streaming-media",
      isFeatured: false,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      platformBadge: "Prime Video",
      popularityScore: 86,
      shortDescription:
        "Cuenta privada exclusiva por 6 meses para Smart TV, PC, Android e iOS con acceso al correo Outlook.",
      description:
        "Disfruta de series originales, estrenos y deportes en Prime Video durante 6 meses completos con cuenta privada.",
      activationSteps: [
        "Inicia sesión en Prime Video y en Outlook usando las mismas credenciales entregadas.",
        "No cambies el correo asociado para conservar tu garantía.",
      ],
      warrantyTerms: "Garantía de 7 días.",
      variants: [
        { name: "Cuenta Privada — 6 Meses", accountType: AccountType.PRIVATE, durationDays: 180, price: 20.0, sku: "BC-PRIME-6M" },
      ],
    },
    {
      name: "Crunchyroll Mega Fan",
      slug: "crunchyroll-mega-fan",
      images: ["/images/products/crunchyroll.png"],
      categorySlug: "streaming-media",
      isFeatured: false,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      platformBadge: "Anime HD",
      popularityScore: 88,
      shortDescription:
        "Anime sin anuncios en simulcast desde Japón. Elige entre Perfil Privado 1 Mes o Cuenta Completa 12 Meses.",
      description:
        "Accede al catálogo más grande de anime en HD sin publicidad. Disponible en perfil privado renovable o cuenta privada anual completa con acceso al correo.",
      activationSteps: [
        "Ingresa con las credenciales entregadas en tu TV, consola o móvil.",
        "En plan anual, valida el acceso al correo Hotmail entregado.",
      ],
      warrantyTerms: "Perfil 1 Mes: garantía de 7 días. Cuenta 12 Meses: verificación al entregar (24h).",
      variants: [
        { name: "Perfil Privado — 1 Mes (Renovable)", accountType: AccountType.SHARED, durationDays: 30, price: 8.0, sku: "BC-CRUNCHY-1M" },
        { name: "Cuenta Privada Completa — 12 Meses", accountType: AccountType.PRIVATE, durationDays: 365, price: 60.0, sku: "BC-CRUNCHY-12M" },
      ],
    },

    // === DISEÑO, VIDEO Y CREATIVIDAD ===
    {
      name: "Canva Pro Edu (En tu correo)",
      slug: "canva-pro-edu",
      images: ["/images/products/canva.png"],
      categorySlug: "diseno-creatividad",
      isFeatured: true,
      deliveryType: DeliveryType.MANUAL,
      warrantyDays: 365,
      platformBadge: "Garantía 1 Año",
      popularityScore: 99,
      shortDescription:
        "Activación directa por invitación en tu propio correo. Único producto con Garantía Completa de 1 Año.",
      description:
        "Desbloquea millones de plantillas premium, removedor de fondos, kit de marca y herramientas IA directamente en tu cuenta personal de Canva.",
      activationSteps: [
        "Indícanos tu correo de Canva al confirmar tu compra por WhatsApp.",
        "Acepta la invitación enviada a tu email y disfruta todas las funciones Pro al instante.",
      ],
      warrantyTerms:
        "Único producto con Garantía Completa de 1 Año (aplica tanto en el plan de 1 año como en el de 2 años).",
      variants: [
        { name: "Plan 1 Año (Invitación a tu correo)", accountType: AccountType.PRIVATE, durationDays: 365, price: 7.0, sku: "BC-CANVA-1Y" },
        { name: "Plan 2 Años (Invitación a tu correo)", accountType: AccountType.PRIVATE, durationDays: 730, price: 10.0, sku: "BC-CANVA-2Y" },
      ],
    },
    {
      name: "CapCut Pro Individual — 1 Mes",
      slug: "capcut-pro-1-mes",
      images: ["/images/products/capcut.png"],
      categorySlug: "diseno-creatividad",
      isFeatured: true,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      platformBadge: "Edición Pro",
      popularityScore: 92,
      shortDescription:
        "Todas las funciones Pro, efectos IA y exportación sin marca de agua (29-30 días) en hasta 2 dispositivos.",
      description:
        "Edita videos profesionales para TikTok, Reels y YouTube con transiciones, subtítulos automáticos y efectos Pro sin marca de agua.",
      activationSteps: [
        "Inicia sesión con el correo y contraseña de CapCut entregados (incluye clave del correo).",
        "Úsalo en máximo 2 dispositivos para conservar la garantía.",
      ],
      warrantyTerms: "Garantía de 7 días respetando el límite de 2 dispositivos.",
      variants: [
        { name: "Cuenta Individual — 1 Mes", accountType: AccountType.PRIVATE, durationDays: 30, price: 14.0, sku: "BC-CAPCUT-1M" },
      ],
    },
    {
      name: "Adobe Creative Cloud & Express",
      slug: "adobe-creative-cloud",
      images: ["/images/products/adobe.png"],
      categorySlug: "diseno-creatividad",
      isFeatured: true,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      platformBadge: "Adobe Oficial",
      popularityScore: 94,
      shortDescription:
        "Desde Adobe Express hasta Creative Cloud All Apps (20 apps + 4,000 créditos IA) en planes de 1, 4 y 12 meses.",
      description:
        "El estándar mundial del diseño, fotografía y video: Photoshop, Illustrator, Premiere Pro, After Effects, Firefly IA y Adobe Express con canje oficial.",
      activationSteps: [
        "Creative Cloud 1 Mes (Clave Global): canjea en redeem.adobe.com usando una cuenta personal nueva sin instalaciones previas no oficiales (1 PC activo a la vez).",
        "Adobe Express / CC 4M y 12M: sigue las credenciales o enlace entregado en tu compra.",
      ],
      warrantyTerms:
        "Express 4M/12M y CC 12M: garantía de 7 días. Creative Cloud 1M y Pro 4M: garantía de activación de 24 horas.",
      variants: [
        { name: "Adobe Express — 4 Meses", accountType: AccountType.PRIVATE, durationDays: 120, price: 10.0, sku: "BC-ADBE-EXP-4M" },
        { name: "Adobe Express — 12 Meses", accountType: AccountType.PRIVATE, durationDays: 365, price: 16.0, sku: "BC-ADBE-EXP-12M" },
        { name: "Adobe Creative Cloud — 1 Mes (Clave Global)", accountType: AccountType.LICENSE_KEY, durationDays: 30, price: 89.0, sku: "BC-ADBE-CC-1M" },
        { name: "Adobe Creative Cloud Pro — 4 Meses", accountType: AccountType.PRIVATE, durationDays: 120, price: 125.0, sku: "BC-ADBE-CC-4M" },
        { name: "Adobe Creative Cloud — 12 Meses", accountType: AccountType.PRIVATE, durationDays: 365, price: 560.0, sku: "BC-ADBE-CC-12M" },
      ],
    },
    {
      name: "Figma Education — 2 Años",
      slug: "figma-education-2-anos",
      images: ["/images/products/figma.png"],
      categorySlug: "diseno-creatividad",
      isFeatured: false,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      platformBadge: "UI/UX Pro",
      popularityScore: 87,
      shortDescription:
        "Proyectos y archivos ilimitados con funciones Pro/Education por 2 años + acceso al correo Outlook.",
      description:
        "Diseña interfaces, prototipos y sistemas de diseño sin límites de archivos ni editores durante 2 años completos.",
      activationSteps: [
        "Ingresa a Figma y Outlook con las mismas credenciales entregadas.",
        "Activa la verificación en dos pasos (2FA) tras tu primer ingreso.",
      ],
      warrantyTerms: "Garantía de 7 días.",
      variants: [
        { name: "Cuenta Completa — 2 Años", accountType: AccountType.PRIVATE, durationDays: 730, price: 29.0, sku: "BC-FIGMA-2Y" },
      ],
    },
    {
      name: "Picsart Pro — 6 Meses",
      slug: "picsart-pro-6-meses",
      images: ["/images/products/picsart.png"],
      categorySlug: "diseno-creatividad",
      isFeatured: false,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      platformBadge: "Diseño IA",
      popularityScore: 82,
      shortDescription:
        "Clave digital global por 6 meses con 200 créditos IA mensuales, sin tarjeta requerida.",
      description:
        "Edición rápida de fotos, diseño para redes y herramientas generativas con 200 créditos IA cada mes.",
      activationSteps: [
        "Canjea tu clave digital global dentro de las 48 horas posteriores a la compra.",
        "No requiere vincular tarjeta bancaria.",
      ],
      warrantyTerms: "Garantía de 7 días.",
      variants: [
        { name: "Clave Digital Global — 6 Meses", accountType: AccountType.LICENSE_KEY, durationDays: 180, price: 28.0, sku: "BC-PICSART-6M" },
      ],
    },

    // === EDUCACIÓN, PRODUCTIVIDAD Y SEGURIDAD ===
    {
      name: "Coursera Premium Org — 12 Meses",
      slug: "coursera-premium-org",
      images: ["/images/products/coursera.png"],
      categorySlug: "educacion-productividad-seguridad",
      isFeatured: true,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 1,
      platformBadge: "Certificados",
      popularityScore: 90,
      shortDescription:
        "Acceso por 12 meses a cursos y certificados oficiales gratis a tu propio nombre.",
      description:
        "Aprende con universidades y empresas líderes obteniendo certificados verificados con tu nombre completo durante todo un año.",
      activationSteps: [
        "Inicia sesión con el correo, contraseña y código 2FA entregados.",
        "Vincula tu Gmail propio y cambia la contraseña/2FA al ingresar (no cambies el correo principal).",
      ],
      warrantyTerms: "Garantía de 24 horas para verificación de ingreso y configuración.",
      variants: [
        { name: "Cuenta Org+ — 12 Meses", accountType: AccountType.PRIVATE, durationDays: 365, price: 28.0, sku: "BC-COURSERA-12M" },
      ],
    },
    {
      name: "Duolingo Super — 2 Meses",
      slug: "duolingo-super-2-meses",
      images: ["/images/products/duolingo.png"],
      categorySlug: "educacion-productividad-seguridad",
      isFeatured: false,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      platformBadge: "Idiomas",
      popularityScore: 85,
      shortDescription:
        "Activación directa en tu cuenta sin tarjeta: vidas infinitas, repasos ilimitados y cero anuncios.",
      description:
        "Acelera tu aprendizaje de idiomas con Duolingo Super directamente en tu cuenta personal.",
      activationSteps: [
        "Canjea el código o enlace promocional siguiendo la guía rápida (no requiere tarjeta).",
        "En caso de restricción regional, utiliza temporalmente VPN en India solo para reclamar.",
      ],
      warrantyTerms: "Garantía de 24h de canje / 7 días.",
      variants: [
        { name: "Código / Enlace Promo — 2 Meses", accountType: AccountType.LICENSE_KEY, durationDays: 60, price: 9.0, sku: "BC-DUO-2M" },
      ],
    },
    {
      name: "NordVPN Premium — 1 Mes",
      slug: "nordvpn-premium-1-mes",
      images: ["/images/products/nordvpn.png"],
      categorySlug: "educacion-productividad-seguridad",
      isFeatured: false,
      deliveryType: DeliveryType.AUTO,
      warrantyDays: 7,
      platformBadge: "Ciberseguridad",
      popularityScore: 86,
      shortDescription:
        "Suscripción individual privada por 30 días (1 usuario por cuenta, máxima velocidad y privacidad).",
      description:
        "Protege tu conexión con cifrado avanzado y accede a miles de servidores globales de alta velocidad sin registros.",
      activationSteps: [
        "Descarga la app oficial de NordVPN en tu dispositivo.",
        "Inicia sesión con las credenciales privadas entregadas.",
      ],
      warrantyTerms: "Garantía de 7 días.",
      variants: [
        { name: "Cuenta Privada — 30 Días", accountType: AccountType.PRIVATE, durationDays: 30, price: 12.0, sku: "BC-NORD-1M" },
      ],
    },
  ];

  const validSlugs = productsData.map((p) => p.slug);

  // Desactivar productos anteriores de prueba que no pertenecen al catálogo real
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

    // Desactivar variantes viejas que ya no estén en el listado
    const keepSkus = item.variants.map((v) => v.sku);
    await prisma.productVariant.updateMany({
      where: {
        productId: product.id,
        OR: [{ sku: null }, { sku: { notIn: keepSkus } }],
      },
      data: { isActive: false },
    });

    for (let i = 0; i < item.variants.length; i++) {
      const v = item.variants[i];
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
          sortOrder: i + 1,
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
          sortOrder: i + 1,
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
