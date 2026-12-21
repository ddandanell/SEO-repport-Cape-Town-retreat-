export type EnquiryLang = "en" | "id";

export const ORGANISER_KEYS = [
  "host",
  "studio",
  "agency",
  "company",
  "villa",
  "private",
  "general",
] as const;

export const BLUEPRINT_ORGANISER_KEYS = [
  "host",
  "studio",
  "agency",
  "company",
  "villa",
  "private",
] as const;

export const GROUP_KEYS = ["small", "mid", "large"] as const;
export const FOCUS_KEYS = ["exec", "perf", "rest"] as const;
export const LENGTH_KEYS = ["day", "three", "five"] as const;

export const ADDON_KEYS = [
  "villa-match",
  "chef-meals",
  "plant-based",
  "snacks-lunches",
  "welcome-farewell",
  "cooking-market",
  "transfers",
  "bed-map",
  "call-room",
  "activities",
  "coordinator-rain",
  "white-label",
] as const;

export const DEPOSIT_KEYS = ["yes", "taking", "planning"] as const;
export const BOOKED_KEYS = ["nothing", "match", "villa", "flights", "almost"] as const;
export const MEAL_KEYS = ["breakfasts", "lunches", "dinners", "plant-based", "allergies"] as const;
export const ROOM_KEYS = ["separate", "twin", "private", "mix"] as const;

export type OrganiserKey = (typeof ORGANISER_KEYS)[number];
export type GroupKey = (typeof GROUP_KEYS)[number];
export type FocusKey = (typeof FOCUS_KEYS)[number];
export type LengthKey = (typeof LENGTH_KEYS)[number];
export type AddonKey = (typeof ADDON_KEYS)[number];
export type DepositKey = (typeof DEPOSIT_KEYS)[number];
export type BookedKey = (typeof BOOKED_KEYS)[number];
export type MealKey = (typeof MEAL_KEYS)[number];
export type RoomKey = (typeof ROOM_KEYS)[number];

type Labels<K extends string> = Record<EnquiryLang, Record<K, string>>;

export const ORGANISER_LABELS: Labels<OrganiserKey> = {
  en: {
    host: "Retreat host or teacher",
    studio: "Studio or gym",
    agency: "Travel agency",
    company: "Company offsite",
    villa: "Villa partner",
    private: "Private group",
    general: "General enquiry",
  },
  id: {
    host: "Penyelenggara atau guru retreat",
    studio: "Studio atau gym",
    agency: "Agen perjalanan",
    company: "Offsite perusahaan",
    villa: "Mitra vila",
    private: "Kelompok pribadi",
    general: "Pertanyaan umum",
  },
};

export const GROUP_LABELS: Labels<GroupKey> = {
  en: {
    small: "6 to 10 guests",
    mid: "11 to 18 guests",
    large: "19 to 25 guests",
  },
  id: {
    small: "6 hingga 10 tamu",
    mid: "11 hingga 18 tamu",
    large: "19 hingga 25 tamu",
  },
};

export const GROUP_GUEST_HINT: Record<GroupKey, string> = {
  small: "8",
  mid: "14",
  large: "22",
};

export const FOCUS_LABELS: Labels<FocusKey> = {
  en: {
    exec: "Executive Offsite",
    perf: "Performance & Training",
    rest: "Restorative & Culinary",
  },
  id: {
    exec: "Offsite Eksekutif",
    perf: "Performa & Latihan",
    rest: "Restoratif & Kuliner",
  },
};

export const LENGTH_LABELS: Labels<LengthKey> = {
  en: {
    day: "One day",
    three: "3-day retreat",
    five: "5-day stay",
  },
  id: {
    day: "Satu hari",
    three: "Retreat 3 hari",
    five: "Menginap 5 hari",
  },
};

export const ADDON_LABELS: Labels<AddonKey> = {
  en: {
    "villa-match": "Villa and location matching for 6 to 25 guests",
    "chef-meals": "Private chef meals picked meal by meal",
    "plant-based": "Vegetarian & plant-based menus",
    "snacks-lunches": "Post-session snacks & packed lunches",
    "welcome-farewell": "Welcome & farewell dinners",
    "cooking-market": "Cooking class & local market visit",
    transfers: "Airport transfers & day-trip transport",
    "bed-map": "Bed map & first-day guest guide",
    "call-room": "Quiet call room & meeting setup check",
    activities: "Team & group activities",
    "coordinator-rain": "Agreed on-site coordinator hours & rain plan",
    "white-label": "White-label / forwardable version for agencies & villa managers",
  },
  id: {
    "villa-match": "Pencocokan vila dan lokasi untuk 6 sampai 25 tamu",
    "chef-meals": "Makan chef pribadi dipilih per waktu makan",
    "plant-based": "Menu vegetarian & nabati",
    "snacks-lunches": "Camilan setelah sesi & bekal makan siang",
    "welcome-farewell": "Makan malam sambutan & perpisahan",
    "cooking-market": "Kelas memasak & kunjungan pasar lokal",
    transfers: "Antar-jemput bandara & transportasi wisata harian",
    "bed-map": "Peta tempat tidur & panduan tamu hari pertama",
    "call-room": "Ruang telepon tenang & cek setup rapat",
    activities: "Aktivitas tim & kelompok",
    "coordinator-rain": "Jam koordinator di lokasi yang disepakati & rencana hujan",
    "white-label": "Versi white-label / yang bisa diteruskan untuk agen & pengelola vila",
  },
};

export const DEPOSIT_LABELS: Labels<DepositKey> = {
  en: {
    yes: "Yes",
    taking: "Taking bookings now",
    planning: "Still planning",
  },
  id: {
    yes: "Ya",
    taking: "Sedang menerima pemesanan",
    planning: "Masih merencanakan",
  },
};

export const BOOKED_LABELS: Labels<BookedKey> = {
  en: {
    nothing: "Nothing yet",
    match: "Need help matching a villa",
    villa: "Villa booked",
    flights: "Flights or dates set",
    almost: "Almost everything",
  },
  id: {
    nothing: "Belum ada",
    match: "Perlu bantuan mencocokkan vila",
    villa: "Vila sudah dipesan",
    flights: "Penerbangan atau tanggal sudah ditetapkan",
    almost: "Hampir semuanya",
  },
};

export const MEAL_LABELS: Labels<MealKey> = {
  en: {
    breakfasts: "Breakfasts",
    lunches: "Lunches",
    dinners: "Dinners",
    "plant-based": "Vegetarian / plant-based",
    allergies: "Allergies",
  },
  id: {
    breakfasts: "Sarapan",
    lunches: "Makan siang",
    dinners: "Makan malam",
    "plant-based": "Vegetarian / nabati",
    allergies: "Alergi",
  },
};

export const ROOM_LABELS: Labels<RoomKey> = {
  en: {
    separate: "Separate beds",
    twin: "Twin share",
    private: "Private rooms",
    mix: "A mix",
  },
  id: {
    separate: "Tempat tidur terpisah",
    twin: "Berbagi kamar twin",
    private: "Kamar pribadi",
    mix: "Campuran",
  },
};

export const HASH_ORGANISER: Record<string, OrganiserKey> = {
  "#villa-partners": "villa",
  "#corporate-retreats": "company",
  "#private-wellness-retreats": "private",
};

export function isKey<T extends string>(value: string, keys: readonly T[]): value is T {
  return (keys as readonly string[]).includes(value);
}

export function parseAddonKeys(value: string | null | undefined): AddonKey[] {
  if (!value) return [];
  const seen = new Set<AddonKey>();
  for (const part of value.split(",")) {
    const key = part.trim();
    if (isKey(key, ADDON_KEYS)) seen.add(key);
  }
  return ADDON_KEYS.filter((key) => seen.has(key));
}

export function labelFor<K extends string>(
  lang: EnquiryLang,
  labels: Labels<K>,
  key: string,
  fallback = ""
): string {
  return (labels[lang] as Record<string, string>)[key] || fallback;
}

export function buildContactQuery(params: {
  organiser?: string;
  group?: string;
  focus?: string;
  length?: string;
  addons?: readonly string[];
}): string {
  const search = new URLSearchParams();
  if (params.organiser) search.set("organiser", params.organiser);
  if (params.group) search.set("group", params.group);
  if (params.focus) search.set("focus", params.focus);
  if (params.length) search.set("length", params.length);
  if (params.addons?.length) search.set("addons", params.addons.join(","));
  const qs = search.toString();
  return qs ? `?${qs}` : "";
}

export function withContactQuery(contactHref: string, query: string): string {
  if (!query) return contactHref;
  const [path, hash] = contactHref.split("#");
  const base = path.includes("?") ? path.slice(0, path.indexOf("?")) : path;
  return `${base}${query}${hash ? `#${hash}` : ""}`;
}
