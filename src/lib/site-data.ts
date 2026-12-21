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
    seeHowItWorks: string;
    heroHighlights: { value: string; label: string }[];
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
    names: ["Home", "Villa partners", "Corporate & mastermind", "Yoga, fitness & private", "Logistics & gear", "Our team", "Contact"],
    tags: [
      "Bali retreat operations center",
      "White-label villa retreat ops",
      "Company & mastermind retreats in Bali",
      "Private, yoga, fitness & health groups",
      "End-to-end schedules, food & gear",
      "Dedicated Bali project managers",
      "Budget-first Bali retreat quotes",
    ],
    titles: [
      ["Your Bali retreat,", "run from start to finish."],
      ["Your villa brand.", "Our Bali operations."],
      ["Company & mastermind", "retreats in Bali."],
      ["Yoga, fitness &", "private retreats in Bali."],
      ["Places, food, cars &", "gear in one plan."],
      ["First on site.", "Last to leave."],
      ["Share your budget.", "We build the plan."],
    ],
    jumps: [
      ["Villa spaces", "Retreat types", "How we run ops", "Bali locations"],
      ["White-label", "Guest services", "Operations", "Pilot process"],
      ["The venue", "Three-day agenda", "Formats", "Reporting & ops"],
      ["The setting", "Group types", "Privacy", "Day or stay"],
      ["Day schedule", "Full logistics", "Villa layouts"],
      ["Roles & PM", "Standards", "Villa staff"],
      ["What to share", "Next steps", "Service areas"],
    ],
    ui: {
      skip: "Skip to content",
      menu: "Main",
      open: "Open menu",
      close: "Close menu",
      touch: "Get a quote",
      villaManagers: "For villa managers",
      explore: "Explore",
      exploreGuide: "this guide",
      exploreRetreats: "retreat ops",
      home: "Home",
      crumb: "Breadcrumb",
      onThisPage: "On this page",
      faq: "FAQ",
      find: "Built for any retreat group",
      gather: "Your Bali operations center",
      faqLabel: "Frequently asked questions",
      faqTitle: "Good to",
      faqTitleEm: "know.",
      days: "Itinerary days",
      day: "Day",
      place: "Denpasar, Bali",
      pricing: "Budgets",
      compare: "Compare ways to run a retreat",
      bpJump: "Brief builder",
      coords: "8.68° S, 115.23° E",
      footerLine:
        "Your on-the-ground retreat operations center in Bali. White-label planning, project management, food, transport and full logistics.",
      office: "Bali office",
      footerNav: "Footer",
      privacy: "Privacy & imagery",
      privacyText:
        'When you send the enquiry form, your name, email, phone number, villa details, budget notes, group details and message reach our Denpasar office at Jl. Tukad Barito Timur III No.16, Panjer, Denpasar Selatan, so we can reply. We use those details only to discuss your retreat. WhatsApp messages you choose to send are covered by WhatsApp’s <a href="https://www.whatsapp.com/legal/privacy-policy" rel="noreferrer">privacy policy</a>. To ask for a copy of your details, or to have them deleted, call or WhatsApp +62 896-7407-2020, or write to hello@retreatpartners.id. Photographs on this site are AI-generated editorial visualisations of villa settings and activities in Bali. They show the kind of space a programme can occupy, and they are not pictures of a confirmed guest property. Guests arrange their own accommodation unless villa matching is requested.',
      top: "Back to top",
      waChat: "Chat on WhatsApp",
      waUs: "WhatsApp us",
      call: "Call",
      reach: "Call or WhatsApp Retreat Partners",
      waAria: "Write to Retreat Partners on WhatsApp",
      callAria: "Call Retreat Partners at ",
      waText:
        "[Retreat Partners] Hi Retreat Partners (retreatpartners.id), I'm planning a retreat in Bali and looking for an operations partner. Type: not sure yet. Guests: not sure yet. Target budget (food/staff/total): not sure yet. Dates/area: not sure yet.",
      formType: "Who are you planning for?",
      formOptions: [
        "Yoga, fitness or wellness host",
        "Mastermind or coaching group",
        "Studio or gym",
        "Travel agency",
        "Company offsite",
        "Villa partner",
        "Private group",
        "General enquiry",
      ],
      formName: "Your name",
      formEmail: "Email",
      formPhone: "Phone / WhatsApp",
      optional: "optional",
      required: "required",
      phonePh: "+62 or your country code",
      area: "Villa name or area in Bali",
      areaPh: "e.g. Ubud, Canggu, or help us match",
      dates: "Preferred dates",
      datesPh: "Dates or month",
      guests: "Paying guests (6–25)",
      guestsPh: "6 to 25",
      notes: "What do you need us to organize?",
      notesPh: "Share your group type, food or staff budget, cars, laptops/AV, and villa status",
      website: "Website",
      formNote:
        "We’ll email the Retreat Partners Denpasar desk with these details. Dietary needs are welcome. Please keep medical details and sensitive guest information out of this first message. You can also write on WhatsApp or call ",
      send: "Send retreat brief",
      lang: "Language",
      seeHowItWorks: "See how we operate",
      heroHighlights: [
        { value: "White-label", label: "We work under your brand" },
        { value: "1 PM", label: "Dedicated lead & reporting" },
        { value: "Any budget", label: "Food, staff & full-ops packages" },
      ],
    },
  },
  id: {
    lang: "id",
    og: "id_ID",
    ogAlt: "en_US",
    prefix: "/id",
    pages: pagesId,
    routes: routesId,
    names: ["Beranda", "Partner vila", "Korporat & mastermind", "Yoga, fitness & pribadi", "Logistik & gear", "Tim kami", "Kontak"],
    tags: [
      "Pusat operasional retreat Bali",
      "Operasional vila white-label",
      "Retreat perusahaan & mastermind Bali",
      "Grup pribadi, yoga, fitness & sehat",
      "Jadwal, makan, mobil & peralatan",
      "Manajer proyek khusus di Bali",
      "Penawaran sesuai budget Anda",
    ],
    titles: [
      ["Retreat Bali Anda,", "dijalankan dari awal sampai akhir."],
      ["Merek vila Anda.", "Operasional Bali kami."],
      ["Retreat perusahaan &", "mastermind di Bali."],
      ["Yoga, fitness &", "retreat pribadi di Bali."],
      ["Tempat, makan, mobil &", "gear dalam satu rencana."],
      ["Pertama tiba.", "Terakhir pulang."],
      ["Bagikan budget Anda.", "Kami susun rencananya."],
    ],
    jumps: [
      ["Ruang vila", "Jenis retreat", "Operasional kami", "Lokasi Bali"],
      ["White-label", "Layanan tamu", "Operasional", "Uji coba"],
      ["Tempat", "Agenda tiga hari", "Format", "Laporan & ops"],
      ["Suasana", "Jenis grup", "Privasi", "Hari atau inap"],
      ["Jadwal hari", "Logistik lengkap", "Tata letak vila"],
      ["Peran & PM", "Standar kami", "Staf vila"],
      ["Yang perlu dibagikan", "Langkah berikutnya", "Area layanan"],
    ],
    ui: {
      skip: "Lewati ke konten",
      menu: "Utama",
      open: "Buka menu",
      close: "Tutup menu",
      touch: "Minta penawaran",
      villaManagers: "Untuk pengelola vila",
      explore: "Jelajahi",
      exploreGuide: "panduan ini",
      exploreRetreats: "operasional",
      home: "Beranda",
      crumb: "Jejak navigasi",
      onThisPage: "Di halaman ini",
      faq: "Tanya jawab",
      find: "Untuk semua jenis grup retreat",
      gather: "Pusat operasional Anda di Bali",
      faqLabel: "Pertanyaan yang sering diajukan",
      faqTitle: "Perlu",
      faqTitleEm: "diketahui.",
      days: "Hari itinerary",
      day: "Hari",
      place: "Denpasar, Bali",
      pricing: "Budget",
      compare: "Bandingkan cara menjalankan retreat",
      bpJump: "Builder brief",
      coords: "8.68° S, 115.23° E",
      footerLine:
        "Pusat operasional retreat Anda di lapangan di Bali. Perencanaan white-label, manajer proyek, makanan, transportasi, dan logistik lengkap.",
      office: "Kantor Bali",
      footerNav: "Footer",
      privacy: "Privasi & gambar",
      privacyText:
        'Jika Anda mengirim formulir, nama, email, nomor telepon, detail vila, catatan budget, detail kelompok, dan pesan Anda sampai di kantor kami di Jl. Tukad Barito Timur III No.16, Panjer, Denpasar Selatan, agar kami dapat membalas. Kami memakai detail itu hanya untuk membahas retreat Anda. Pesan WhatsApp yang Anda pilih untuk dikirim mengikuti <a href="https://www.whatsapp.com/legal/privacy-policy" rel="noreferrer">kebijakan privasi</a> WhatsApp. Untuk meminta salinan data Anda, atau meminta penghapusan, telepon atau WhatsApp +62 896-7407-2020, atau tulis ke hello@retreatpartners.id. Foto di situs ini adalah visualisasi editorial buatan AI tentang suasana vila dan aktivitas di Bali. Gambar itu menunjukkan jenis ruang yang dapat dipakai sebuah program, dan bukan foto properti tamu yang sudah dikonfirmasi. Tamu mengatur akomodasi sendiri kecuali meminta bantuan pencocokan vila.',
      top: "Kembali ke atas",
      waChat: "Chat di WhatsApp",
      waUs: "WhatsApp kami",
      call: "Telepon",
      reach: "Telepon atau WhatsApp Retreat Partners",
      waAria: "Tulis kepada Retreat Partners di WhatsApp",
      callAria: "Telepon Retreat Partners di ",
      waText:
        "[Retreat Partners] Halo Retreat Partners (retreatpartners.id), saya merencanakan retreat di Bali dan mencari mitra operasional. Jenis grup: belum pasti. Tamu: belum pasti. Target budget (makan/staf/total): belum pasti. Tanggal/area: belum pasti.",
      formType: "Untuk siapa Anda merencanakan?",
      formOptions: [
        "Host yoga, fitness atau wellness",
        "Grup mastermind atau coaching",
        "Studio atau gym",
        "Agen perjalanan",
        "Offsite perusahaan",
        "Mitra vila",
        "Kelompok pribadi",
        "Pertanyaan umum",
      ],
      formName: "Nama Anda",
      formEmail: "Email",
      formPhone: "Telepon / WhatsApp",
      optional: "opsional",
      required: "wajib",
      phonePh: "+62 atau kode negara Anda",
      area: "Nama vila atau area di Bali",
      areaPh: "mis. Ubud, Canggu, atau bantu cocokkan",
      dates: "Tanggal yang diinginkan",
      datesPh: "Tanggal atau bulan",
      guests: "Tamu yang membayar (6–25)",
      guestsPh: "6 sampai 25",
      notes: "Apa yang perlu kami atur?",
      notesPh: "Bagikan jenis grup, budget makan atau staf, mobil, laptop/AV, dan status vila",
      website: "Situs web",
      formNote:
        "Kami akan mengirim detail ini ke kantor Retreat Partners Denpasar melalui email. Kebutuhan diet boleh disebutkan. Mohon jangan sertakan detail medis dan informasi tamu yang sensitif dalam pesan pertama ini. Anda juga dapat menulis di WhatsApp atau menelepon ",
      send: "Kirim brief retreat",
      lang: "Bahasa",
      seeHowItWorks: "Lihat cara kerja kami",
      heroHighlights: [
        { value: "White-label", label: "Bekerja di bawah nama Anda" },
        { value: "1 PM", label: "Manajer proyek & laporan jelas" },
        { value: "Sesuai budget", label: "Paket makan, staf & operasional" },
      ],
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
      ? "Retreat Partners adalah pusat operasional retreat white-label di Bali untuk perusahaan, mastermind, yoga, fitness, kesehatan, mitra vila, dan kelompok pribadi. Anda memimpin grup di bawah nama Anda sendiri. Kami mengelola pencocokan vila, mobil, transfer bandara, chef pribadi, pelatih, perlengkapan termasuk laptop dan AV, laporan harian, dan paket sesuai budget Anda dari kantor Denpasar."
      : "Retreat Partners is Bali's on-the-ground white-label retreat operations center for companies, masterminds, yoga, fitness, health groups, villa managers and private retreats. You lead the group under your brand. We run villa matching, cars, airport transfers, private chefs, coaches, equipment including laptops and AV, dedicated project-manager reporting, and budget-fit packages from our Denpasar office.";
  const disambiguating =
    lang === "id"
      ? "Retreat Partners (retreatpartners.id), yang berbasis di Denpasar, adalah pusat operasional retreat vila pribadi di Bali. Perusahaan ini tidak berafiliasi dengan Bali Retreat Partners (baliretreatpartners.com)."
      : "Retreat Partners (retreatpartners.id), based in Denpasar, is a private-villa retreat operations center in Bali. It is not affiliated with Bali Retreat Partners (baliretreatpartners.com).";
  const knowsAbout =
    lang === "id"
      ? [
          "Operasional retreat Bali",
          "Manajemen retreat white-label",
          "Offsite perusahaan di Bali",
          "Retreat mastermind di Bali",
          "Logistik retreat yoga dan fitness",
          "Koordinasi retreat vila pribadi",
          "Perencanaan anggaran retreat",
          "Transportasi grup dan peralatan AV di Bali",
        ]
      : [
          "Bali retreat operations",
          "White-label retreat management",
          "Corporate offsites in Bali",
          "Mastermind retreats in Bali",
          "Yoga and fitness retreat logistics",
          "Health and private villa retreat coordination",
          "Retreat budget planning",
          "Group transport, catering and AV equipment in Bali",
        ];
  const org = {
    "@type": ["Organization", "LocalBusiness"],
    "@id": `${base}/#company`,
    name: "Retreat Partners",
    url: `${base}/`,
    description: orgDescription,
    disambiguatingDescription: disambiguating,
    knowsAbout,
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
          ? "Pusat operasional retreat white-label di Bali"
          : "Bali white-label retreat operations center",
      serviceType:
        lang === "id"
          ? "Operasional retreat white-label, logistik, dan manajemen proyek di Bali"
          : "White-label retreat operations, ground logistics and project management in Bali",
      provider: identity,
      areaServed: { "@type": "Place", name: "Bali, Indonesia" },
      url,
      description: p.description,
      audience:
        lang === "id"
          ? [
              { "@type": "BusinessAudience", name: "Pengelola vila, pemilik estate, dan agen perjalanan" },
              { "@type": "BusinessAudience", name: "Perusahaan, tim kepemimpinan, dan penyelenggara mastermind" },
              { "@type": "Audience", name: "Host yoga, fitness, kesehatan, keluarga, dan kelompok pribadi" },
            ]
          : [
              { "@type": "BusinessAudience", name: "Villa managers, estate owners and travel agencies" },
              { "@type": "BusinessAudience", name: "Companies, leadership teams and mastermind organizers" },
              { "@type": "Audience", name: "Yoga, fitness, health hosts, families and private groups" },
            ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: lang === "id" ? "Layanan Operasional Retreat Partners" : "Retreat Partners operations services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              provider: identity,
              areaServed: "Bali, Indonesia",
              serviceType: lang === "id" ? "Operasional retreat vila white-label" : "White-label villa retreat operations",
              description: L.pages[1].description,
              name: lang === "id" ? "Operasional retreat vila white-label" : "White-label villa retreat operations",
              url: base + L.routes[1],
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              provider: identity,
              areaServed: "Bali, Indonesia",
              serviceType: lang === "id" ? "Offsite perusahaan dan retreat mastermind di Bali" : "Corporate offsites and mastermind retreats in Bali",
              description: L.pages[2].description,
              name: lang === "id" ? "Offsite perusahaan dan retreat mastermind di Bali" : "Corporate offsites and mastermind retreats in Bali",
              url: base + L.routes[2],
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              provider: identity,
              areaServed: "Bali, Indonesia",
              serviceType: lang === "id" ? "Retreat yoga, fitness, kesehatan, dan pribadi di Bali" : "Private, yoga, fitness and health retreats in Bali",
              description: L.pages[3].description,
              name: lang === "id" ? "Retreat yoga, fitness, kesehatan, dan pribadi di Bali" : "Private, yoga, fitness and health retreats in Bali",
              url: base + L.routes[3],
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              provider: identity,
              areaServed: "Bali, Indonesia",
              serviceType: lang === "id" ? "Logistik retreat Bali, makanan, mobil, dan peralatan" : "Bali retreat logistics, food, cars and equipment",
              description: L.pages[4].description,
              name: lang === "id" ? "Logistik retreat Bali, makanan, mobil, dan peralatan" : "Bali retreat logistics, food, cars and equipment",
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
            "Operasional retreat vila white-label",
            "Offsite perusahaan dan retreat mastermind di Bali",
            "Retreat yoga, fitness, kesehatan, dan pribadi di Bali",
            "Logistik retreat Bali, makanan, mobil, dan peralatan",
          ]
        : [
            "White-label villa retreat operations",
            "Corporate offsites and mastermind retreats in Bali",
            "Private, yoga, fitness and health retreats in Bali",
            "Bali retreat logistics, food, cars and equipment",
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
