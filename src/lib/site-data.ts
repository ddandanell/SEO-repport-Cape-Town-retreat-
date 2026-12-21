import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";

export type Lang = "en" | "id";

export interface ContentBlock {
  type: "p" | "h3" | "ul" | "ol";
  text?: string;
  items?: string[];
}

export interface ContentSection {
  title: string;
  blocks: ContentBlock[];
}

export interface CompareTable {
  title: string;
  headers: string[];
  rows: string[][];
  note: string;
}

export interface SampleDay {
  label: string;
  items: { time: string; title: string }[];
  link: string;
  href: string;
}

export interface ScopeInfo {
  title: string;
  intro: string;
  items: string[];
  outro: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface PageContent {
  slug: string;
  title: string;
  description: string;
  h1: string;
  cta: string;
  faqTitle?: string;
  intro: string[];
  sections: ContentSection[];
  compare?: CompareTable;
  sampleDay?: SampleDay;
  scope?: ScopeInfo;
  faq: FaqItem[];
  closing: {
    title: string;
    text: string;
  };
}

export interface ShotMeta {
  file: string;
  alt: string;
  altId?: string;
  width: number;
  height: number;
  mobile?: string;
}

const rootDir = process.cwd();
const readJson = <T,>(file: string): T =>
  JSON.parse(fs.readFileSync(path.join(rootDir, file), "utf8")) as T;

export const pages = readJson<PageContent[]>("content.json");
export const pagesId = readJson<PageContent[]>("content.id.json");
export const images = readJson<ShotMeta[][]>("photography.json");
export const routes = pages.map((p) => (p.slug ? `/${p.slug}/` : "/"));
export const routesId = pagesId.map((p) => (p.slug ? `/id/${p.slug}/` : "/id/"));

export const markSvgRaw = fs
  .readFileSync(path.join(rootDir, "web/assets/mark.svg"), "utf8")
  .replace("#173d32", "currentColor")
  .replace("<svg ", '<svg aria-hidden="true" ');

export const PHONE = "+62 896-7407-2020";
export const TEL_HREF = "tel:+6289674072020";
export const DESK_ADDRESS =
  "Jl. Tukad Barito Timur III No.16, Panjer, Denpasar Selatan, Kota Denpasar, Bali 80226, Indonesia";
export const EMAIL = "hello@retreatpartners.id";
export const MAIL_HREF =
  "mailto:hello@retreatpartners.id?subject=%5BRetreat%20Partners%5D%20Bali%20Retreat%20Inquiry";

export const ANCHORS = [
  ["setting", "experiences", "operations", "locations"],
  ["white-label", "services", "management", "pilot"],
  ["venue", "agenda", "formats", "planning"],
  ["setting", "groups", "privacy", "options"],
  ["schedule", "activities", "weather"],
  ["roles", "standards", "staff"],
  ["guide", "next", "areas"],
] as const;

export interface LocaleConfig {
  lang: Lang;
  og: string;
  ogAlt: string;
  prefix: string;
  pages: PageContent[];
  routes: string[];
  names: string[];
  tags: string[];
  titles: [string, string][];
  jumps: string[][];
  ui: {
    skip: string;
    menu: string;
    open: string;
    close: string;
    touch: string;
    villaManagers: string;
    explore: string;
    exploreGuide: string;
    exploreRetreats: string;
    home: string;
    crumb: string;
    onThisPage: string;
    faq: string;
    find: string;
    gather: string;
    faqLabel: string;
    faqTitle: string;
    faqTitleEm: string;
    days: string;
    day: string;
    place: string;
    pricing: string;
    compare: string;
    bpJump: string;
    coords: string;
    footerLine: string;
    office: string;
    footerNav: string;
    privacy: string;
    privacyText: string;
    top: string;
    waChat: string;
    waUs: string;
    call: string;
    reach: string;
    waAria: string;
    callAria: string;
    waText: string;
    formType: string;
    formOptions: string[];
    formName: string;
    formEmail: string;
    formPhone: string;
    optional: string;
    required: string;
    phonePh: string;
    area: string;
    areaPh: string;
    dates: string;
    datesPh: string;
    guests: string;
    guestsPh: string;
    notes: string;
    notesPh: string;
    website: string;
    formNote: string;
    send: string;
    lang: string;
  };
}

export const LOCALES: Record<Lang, LocaleConfig> = {
  en: {
    lang: "en",
    og: "en_US",
    ogAlt: "id_ID",
    prefix: "",
    pages,
    routes,
    names: ["Home", "Villa partners", "Corporate retreats", "Private retreats", "Programmes", "Our team", "Contact"],
    tags: [
      "Custom villa retreats in Bali",
      "For villa owners and partners",
      "For companies and teams",
      "For friends, families, and hosts",
      "Custom for 6 to 25 guests",
      "Hands-on in Bali",
      "Talk with our Bali team",
    ],
    titles: [
      ["Custom retreats", "in Bali."],
      ["Your villa.", "A full retreat."],
      ["Bring your team", "to Bali."],
      ["Your people.", "Your villa."],
      ["Made around", "your group."],
      ["We love", "this work."],
      ["Tell us what", "you want."],
    ],
    jumps: [
      ["Villa spaces", "Ways to retreat", "How we work", "Bali locations"],
      ["White label", "Guest services", "Operations", "Pilot process"],
      ["The venue", "Three-day agenda", "Formats", "Planning"],
      ["The setting", "Your group", "Privacy", "Day or stay"],
      ["Day schedule", "Activities", "Villa layouts"],
      ["Your team", "Our standards", "Villa staff"],
      ["What to share", "Next steps", "Service areas"],
    ],
    ui: {
      skip: "Skip to content",
      menu: "Main",
      open: "Open menu",
      close: "Close menu",
      touch: "Get in touch",
      villaManagers: "Trusted by Bali villa management companies",
      explore: "Explore",
      exploreGuide: "this guide",
      exploreRetreats: "retreats",
      home: "Home",
      crumb: "Breadcrumb",
      onThisPage: "On this page",
      faq: "FAQ",
      find: "Find your retreat",
      gather: "How we support your retreat",
      faqLabel: "Frequently asked questions",
      faqTitle: "Good to",
      faqTitleEm: "know.",
      days: "Itinerary days",
      day: "Day",
      place: "Denpasar, Bali",
      pricing: "Pricing",
      compare: "How retreats run",
      bpJump: "Blueprint",
      coords: "8.68° S, 115.23° E",
      footerLine: "Your on-the-ground operational partner in Bali.",
      office: "Bali office",
      footerNav: "Footer",
      privacy: "Privacy & imagery",
      privacyText:
        'When you send the enquiry form, your name, email, phone number, villa details, group details and message reach our Denpasar office at Jl. Tukad Barito Timur III No.16, Panjer, Denpasar Selatan, so we can reply. We use those details only to discuss your retreat. WhatsApp messages you choose to send are covered by WhatsApp’s <a href="https://www.whatsapp.com/legal/privacy-policy" rel="noreferrer">privacy policy</a>. To ask for a copy of your details, or to have them deleted, call or WhatsApp +62 896-7407-2020, or write to hello@retreatpartners.id. Photographs on this site are AI-generated editorial visualisations of villa settings and activities in Bali. They show the kind of space a programme can occupy, and they are not pictures of a confirmed guest property. Guests arrange their own accommodation.',
      top: "Back to top",
      waChat: "Chat on WhatsApp",
      waUs: "WhatsApp us",
      call: "Call",
      reach: "Call or WhatsApp Retreat Partners",
      waAria: "Write to Retreat Partners on WhatsApp",
      callAria: "Call Retreat Partners at ",
      waText:
        "[Retreat Partners] Hi Retreat Partners (retreatpartners.id), I'm interested in planning a villa retreat in Bali. Date: not sure yet. Guests: not sure yet. Area: not sure yet. I'd like help choosing the right setup and getting pricing.",
      formType: "Who are you planning for?",
      formOptions: ["Retreat host or teacher", "Studio or gym", "Travel agency", "Company offsite", "Villa partner", "Private group", "General enquiry"],
      formName: "Your name",
      formEmail: "Email",
      formPhone: "Phone / WhatsApp",
      optional: "optional",
      required: "required",
      phonePh: "+62 or your country code",
      area: "Villa name or area in Bali",
      areaPh: "e.g. Ubud or still deciding",
      dates: "Preferred dates",
      datesPh: "Dates or month",
      guests: "Paying guests (6–25)",
      guestsPh: "6 to 25",
      notes: "What matters most to you?",
      notesPh: "Tell us about the group, the space, and your plans",
      website: "Website",
      formNote:
        "We’ll email the Retreat Partners team with these details. Dietary needs are welcome. Please keep medical details and sensitive guest information out of this first message. You can also write on WhatsApp or call ",
      send: "Send inquiry",
      lang: "Language",
    },
  },
  id: {
    lang: "id",
    og: "id_ID",
    ogAlt: "en_US",
    prefix: "/id",
    pages: pagesId,
    routes: routesId,
    names: ["Beranda", "Partner vila", "Corporate retreat", "Retreat pribadi", "Program", "Tim kami", "Kontak"],
    tags: [
      "Retreat vila custom di Bali",
      "Untuk pemilik dan mitra vila",
      "Untuk perusahaan dan tim",
      "Untuk sahabat, keluarga, dan tuan rumah",
      "Custom untuk 6 sampai 25 tamu",
      "Turun langsung di Bali",
      "Bicara dengan tim Bali kami",
    ],
    titles: [
      ["Retreat custom", "di Bali."],
      ["Vila Anda.", "Retreat lengkap."],
      ["Ajak tim Anda", "ke Bali."],
      ["Orang Anda.", "Vila Anda."],
      ["Dibuat untuk", "grup Anda."],
      ["Kami suka", "kerja ini."],
      ["Ceritakan apa", "yang Anda mau."],
    ],
    jumps: [
      ["Ruang vila", "Cara retreat", "Cara kami bekerja", "Lokasi Bali"],
      ["White label", "Layanan tamu", "Operasional", "Proses uji coba"],
      ["Tempat", "Agenda tiga hari", "Format", "Perencanaan"],
      ["Suasana", "Kelompok Anda", "Privasi", "Hari atau inap"],
      ["Jadwal hari", "Aktivitas", "Tata letak vila"],
      ["Tim Anda", "Standar kami", "Staf vila"],
      ["Yang perlu dibagikan", "Langkah berikutnya", "Area layanan"],
    ],
    ui: {
      skip: "Lewati ke konten",
      menu: "Utama",
      open: "Buka menu",
      close: "Tutup menu",
      touch: "Hubungi kami",
      villaManagers: "Dipercaya perusahaan manajemen vila di Bali",
      explore: "Jelajahi",
      exploreGuide: "panduan ini",
      exploreRetreats: "retreat",
      home: "Beranda",
      crumb: "Jejak navigasi",
      onThisPage: "Di halaman ini",
      faq: "Tanya jawab",
      find: "Temukan retreat Anda",
      gather: "Cara kami mendukung retreat Anda",
      faqLabel: "Pertanyaan yang sering diajukan",
      faqTitle: "Perlu",
      faqTitleEm: "diketahui.",
      days: "Hari itinerary",
      day: "Hari",
      place: "Denpasar, Bali",
      pricing: "Harga",
      compare: "Cara retreat berjalan",
      bpJump: "Rancangan",
      coords: "8.68° S, 115.23° E",
      footerLine: "Mitra operasional Anda di lapangan di Bali.",
      office: "Kantor Bali",
      footerNav: "Footer",
      privacy: "Privasi & gambar",
      privacyText:
        'Jika Anda mengirim formulir, nama, email, nomor telepon, detail vila, detail kelompok, dan pesan Anda sampai di kantor kami di Jl. Tukad Barito Timur III No.16, Panjer, Denpasar Selatan, agar kami dapat membalas. Kami memakai detail itu hanya untuk membahas retreat Anda. Pesan WhatsApp yang Anda pilih untuk dikirim mengikuti <a href="https://www.whatsapp.com/legal/privacy-policy" rel="noreferrer">kebijakan privasi</a> WhatsApp. Untuk meminta salinan data Anda, atau meminta penghapusan, telepon atau WhatsApp +62 896-7407-2020, atau tulis ke hello@retreatpartners.id. Foto di situs ini adalah visualisasi editorial buatan AI tentang suasana vila dan aktivitas di Bali. Gambar itu menunjukkan jenis ruang yang dapat dipakai sebuah program, dan bukan foto properti tamu yang sudah dikonfirmasi. Tamu mengatur akomodasi sendiri.',
      top: "Kembali ke atas",
      waChat: "Chat di WhatsApp",
      waUs: "WhatsApp kami",
      call: "Telepon",
      reach: "Telepon atau WhatsApp Retreat Partners",
      waAria: "Tulis kepada Retreat Partners di WhatsApp",
      callAria: "Telepon Retreat Partners di ",
      waText:
        "[Retreat Partners] Halo Retreat Partners (retreatpartners.id), saya tertarik merencanakan retreat vila di Bali. Tanggal: belum pasti. Jumlah tamu: belum pasti. Area: belum pasti. Saya ingin bantuan memilih pengaturan yang tepat dan mendapatkan harga.",
      formType: "Untuk siapa Anda merencanakan?",
      formOptions: ["Penyelenggara atau guru retreat", "Studio atau gym", "Agen perjalanan", "Offsite perusahaan", "Mitra vila", "Kelompok pribadi", "Pertanyaan umum"],
      formName: "Nama Anda",
      formEmail: "Email",
      formPhone: "Telepon / WhatsApp",
      optional: "opsional",
      required: "wajib",
      phonePh: "+62 atau kode negara Anda",
      area: "Nama vila atau area di Bali",
      areaPh: "mis. Ubud atau masih memilih",
      dates: "Tanggal yang diinginkan",
      datesPh: "Tanggal atau bulan",
      guests: "Tamu yang membayar (6–25)",
      guestsPh: "6 sampai 25",
      notes: "Apa yang paling penting bagi Anda?",
      notesPh: "Ceritakan kelompok, ruang, dan rencana Anda",
      website: "Situs web",
      formNote:
        "Kami akan mengirim detail ini ke tim Retreat Partners melalui email. Kebutuhan diet boleh disebutkan. Mohon jangan sertakan detail medis dan informasi tamu yang sensitif dalam pesan pertama ini. Anda juga dapat menulis di WhatsApp atau menelepon ",
      send: "Kirim pertanyaan",
      lang: "Bahasa",
    },
  },
};

export const sectionOrder = (i: number): number[] =>
  i === 0 ? [1, 0, 2, 3] : pages[i].sections.map((_, j) => j);

export const storyImageIndex = (i: number, j: number): number =>
  [
    [4, 0, 0, 0],
    [1, 0, 2, 0],
    [1, 0, 2, 0],
    [1, 0, 2, 0],
    [1, 2, 0],
    [1, 0, 2],
    [0, 1, 0],
  ][i][j] ?? 0;

export function getSiteBase(): string {
  const origin = process.env.NEXT_PUBLIC_SITE_ORIGIN || "https://www.retreatpartners.id";
  return origin.replace(/\/$/, "");
}

export function isLiveBuild(): boolean {
  return process.env.NEXT_PUBLIC_IS_LIVE === "1";
}

export function urlForCta(i: number, lang: Lang): string {
  const L = LOCALES[lang];
  const contact = `${L.prefix}/contact/`;
  return i === 6 ? "#brief" : `${contact}${i > 0 && i < 4 ? `#${L.pages[i].slug}` : ""}`;
}

export function waHrefFor(lang: Lang): string {
  return `https://wa.me/6289674072020?text=${encodeURIComponent(LOCALES[lang].ui.waText)}`;
}

const esc = (s: string) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

export const plainText = (s: string) =>
  s.replace(/\*\*/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

export function formatInlineHtml(s: string, pageIndex?: number, lang: Lang = "en"): string {
  const L = LOCALES[lang];
  const contactHref = `${L.prefix}/contact/`;
  const target = pageIndex !== undefined ? urlForCta(pageIndex, lang) : contactHref;
  const html = esc(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
    .replace(/\[([^\]]+)\]\((\/[a-z0-9./?#-]*|tel:\+?[0-9]+|mailto:[^)\s]+)\)/g, '<a href="$2">$1</a>');
  return pageIndex !== undefined ? html.replaceAll(`href="${contactHref}"`, `href="${target}"`) : html;
}

export function parseTimelineItem(s: string): { time: string; title: string; body: string } | null {
  const match = s.match(/^\*\*(.+?) · (.+?)\.\*\* (.+)$/);
  if (!match) return null;
  return { time: match[1], title: match[2], body: match[3] };
}

export function groupBlocksByH3(blocks: ContentBlock[]): ContentBlock[][] {
  const out: ContentBlock[][] = [[]];
  for (const b of blocks) {
    if (b.type === "h3") out.push([]);
    out[out.length - 1].push(b);
  }
  return out;
}

export function buildStructuredData(i: number, lang: Lang): Record<string, unknown> {
  const base = getSiteBase();
  const L = LOCALES[lang];
  const p = L.pages[i];
  const url = base + L.routes[i];
  const image = `${base}/assets/${images[i][0].file}`;
  const languages = ["English", "Indonesian"];
  const orgDescription =
    lang === "id"
      ? "Retreat Partners adalah mitra operasional di lapangan di Bali bagi penyelenggara retreat. Klien memimpin retreat dan membawa kelompoknya. Kami mengoordinasikan mitra spesialis untuk chef pribadi, pelatih, transportasi, logistik, dan pencocokan vila. Kantor kami di Denpasar."
      : "Retreat Partners is the on-the-ground operational partner in Bali for retreat organisers. The client leads the retreat and brings the group. We coordinate specialist partners for private chefs, trainers, transport, logistics and villa matching. Our office is in Denpasar.";
  const disambiguating =
    lang === "id"
      ? "Retreat Partners (retreatpartners.id), yang berbasis di Denpasar, merencanakan retreat vila pribadi. Perusahaan ini tidak berafiliasi dengan Bali Retreat Partners (baliretreatpartners.com)."
      : "Retreat Partners (retreatpartners.id), based in Denpasar, plans private-villa retreats. It is not affiliated with Bali Retreat Partners (baliretreatpartners.com).";
  const org = {
    "@type": ["Organization", "LocalBusiness"],
    "@id": `${base}/#company`,
    name: "Retreat Partners",
    url: `${base}/`,
    description: orgDescription,
    disambiguatingDescription: disambiguating,
    telephone: PHONE,
    email: EMAIL,
    image: `${base}/assets/${images[0][0].file}`,
    logo: `${base}/assets/mark.svg`,
    areaServed: ["Canggu", "Pererenan", "Seminyak", "Ubud", "Uluwatu", "Sanur", "Nusa Dua"],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. Tukad Barito Timur III No.16, Panjer, Denpasar Selatan",
      addressLocality: "Denpasar",
      addressRegion: "Bali",
      postalCode: "80226",
      addressCountry: "ID",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: PHONE,
      email: EMAIL,
      contactType: "customer service",
      areaServed: "ID",
      availableLanguage: languages,
    },
  };
  const identity = { "@id": org["@id"] };
  const pageNode: Record<string, unknown> = {
    "@type": i === 6 ? "ContactPage" : i === 5 ? "AboutPage" : "WebPage",
    "@id": `${url}#page`,
    name: p.title,
    description: p.description,
    url,
    inLanguage: L.lang,
    isPartOf: { "@id": `${base}/#website` },
    primaryImageOfPage: { "@type": "ImageObject", url: image },
    publisher: identity,
  };
  const graph: Record<string, unknown>[] = [org, pageNode];
  if (!i) {
    const planningId = `${base}${lang === "id" ? "/id/" : "/"}#retreat-planning`;
    pageNode.about = { "@id": planningId };
    graph.push({
      "@type": "Service",
      "@id": planningId,
      name:
        lang === "id"
          ? "Perencanaan dan operasional retreat vila pribadi di Bali"
          : "Bali private-villa retreat planning and operations",
      serviceType:
        lang === "id"
          ? "Perencanaan retreat dan operasional retreat di lokasi"
          : "Retreat planning and on-site retreat operations",
      provider: identity,
      areaServed: { "@type": "Place", name: "Bali, Indonesia" },
      url,
      description: p.description,
      audience:
        lang === "id"
          ? [
              { "@type": "BusinessAudience", name: "Pengelola vila dan pemilik estate" },
              { "@type": "BusinessAudience", name: "Perusahaan dan tim kepemimpinan" },
              { "@type": "Audience", name: "Keluarga, sahabat, dan kelompok pribadi" },
            ]
          : [
              { "@type": "BusinessAudience", name: "Villa managers and estate owners" },
              { "@type": "BusinessAudience", name: "Companies and leadership teams" },
              { "@type": "Audience", name: "Families, friends and private groups" },
            ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: lang === "id" ? "Program Retreat Partners" : "Retreat Partners programmes",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              provider: identity,
              areaServed: "Bali, Indonesia",
              serviceType: lang === "id" ? "Paket wellness vila dengan nama Anda" : "Villa wellness packages under your name",
              description: L.pages[1].description,
              name: lang === "id" ? "Paket wellness vila dengan nama Anda" : "Villa wellness packages under your name",
              url: base + L.routes[1],
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              provider: identity,
              areaServed: "Bali, Indonesia",
              serviceType: lang === "id" ? "Corporate retreat di vila pribadi" : "Corporate retreats at a private villa",
              description: L.pages[2].description,
              name: lang === "id" ? "Corporate retreat di vila pribadi" : "Corporate retreats at a private villa",
              url: base + L.routes[2],
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              provider: identity,
              areaServed: "Bali, Indonesia",
              serviceType: lang === "id" ? "Wellness retreat pribadi di vila Bali" : "Private wellness retreats in Bali villas",
              description: L.pages[3].description,
              name: lang === "id" ? "Wellness retreat pribadi di vila Bali" : "Private wellness retreats in Bali villas",
              url: base + L.routes[3],
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              provider: identity,
              areaServed: "Bali, Indonesia",
              serviceType: lang === "id" ? "Hari wellness di dalam vila" : "In-villa wellness days",
              description: L.pages[4].description,
              name: lang === "id" ? "Hari wellness di dalam vila" : "In-villa wellness days",
              url: base + L.routes[4],
            },
          },
        ],
      },
      inLanguage: L.lang,
    });
    graph.push({
      "@type": "WebSite",
      "@id": `${base}/#website`,
      name: org.name,
      url: `${base}/`,
      inLanguage: languages,
      publisher: identity,
    });
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#questions`,
      inLanguage: L.lang,
      mainEntity: p.faq.map(({ q, a }) => ({
        "@type": "Question",
        name: plainText(q),
        acceptedAnswer: { "@type": "Answer", text: plainText(a) },
      })),
    });
  }
  if (i) {
    const breadcrumbRef = { "@id": `${url}#trail` };
    pageNode.breadcrumb = breadcrumbRef;
    graph.push({
      "@type": "BreadcrumbList",
      ...breadcrumbRef,
      inLanguage: L.lang,
      itemListElement: [0, i].map((n, j) => ({
        "@type": "ListItem",
        position: j + 1,
        name: L.names[n],
        item: base + L.routes[n],
      })),
    });
  }
  if (i > 0 && i < 5) {
    const serviceRef = { "@id": `${url}#service` };
    pageNode.mainEntity = serviceRef;
    const serviceTypes =
      lang === "id"
        ? [
            "Paket wellness vila dengan nama Anda",
            "Corporate retreat di vila pribadi",
            "Wellness retreat pribadi di vila Bali",
            "Hari wellness di dalam vila",
          ]
        : [
            "Villa wellness packages under your name",
            "Corporate retreats at a private villa",
            "Private wellness retreats in Bali villas",
            "In-villa wellness days",
          ];
    graph.push({
      "@type": "Service",
      ...serviceRef,
      name: p.title.split(" |")[0],
      serviceType: serviceTypes[i - 1],
      provider: identity,
      areaServed: "Bali, Indonesia",
      url,
      description: p.description,
      inLanguage: L.lang,
    });
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#questions`,
      inLanguage: L.lang,
      mainEntity: p.faq.map(({ q, a }) => ({
        "@type": "Question",
        name: plainText(q),
        acceptedAnswer: { "@type": "Answer", text: plainText(a) },
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

export function buildPageMetadata(i: number, lang: Lang): Metadata {
  const base = getSiteBase();
  const live = isLiveBuild();
  const L = LOCALES[lang];
  const p = L.pages[i];
  const url = base + L.routes[i];
  const enUrl = base + routes[i];
  const idUrl = base + routesId[i];
  const image = `${base}/assets/${images[i][0].file}`;
  const heroAlt = lang === "id" && images[i][0].altId ? images[i][0].altId : images[i][0].alt;

  return {
    title: p.title,
    description: p.description,
    alternates: {
      canonical: url,
      languages: {
        en: enUrl,
        id: idUrl,
        "x-default": enUrl,
      },
    },
    robots: live ? undefined : { index: false, follow: false },
    openGraph: {
      siteName: "Retreat Partners",
      type: "website",
      locale: L.og,
      alternateLocale: [L.ogAlt],
      title: p.title,
      description: p.description,
      url,
      images: [{ url: image, alt: heroAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: p.title,
      description: p.description,
      images: [image],
    },
    icons: {
      icon: "/assets/mark.svg",
    },
  };
}
