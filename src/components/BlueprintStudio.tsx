"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Calendar, Compass, Users } from "lucide-react";
import { BorderBeam } from "@/components/ui/border-beam";
import Magnet from "@/components/Magnet";
import { SectionEyebrow, WhatsAppIcon } from "@/components/BrandPrimitives";
import { cn } from "@/lib/utils";
import {
  ADDON_KEYS,
  ADDON_LABELS,
  BLUEPRINT_ORGANISER_KEYS,
  FOCUS_LABELS,
  GROUP_KEYS,
  GROUP_LABELS,
  LENGTH_KEYS,
  LENGTH_LABELS,
  FOCUS_KEYS,
  ORGANISER_LABELS,
  buildContactQuery,
  withContactQuery,
  type AddonKey,
  type FocusKey,
  type GroupKey,
  type LengthKey,
  type OrganiserKey,
} from "@/lib/enquiry-options";

interface BlueprintStudioProps {
  lang: "en" | "id";
  contactHref: string;
}

const DATA = {
  en: {
    eyebrow: "Live Villa Retreat Blueprint",
    titleA: "Plan the retreat",
    titleEm: "you will lead.",
    intro:
      "You lead the retreat and bring your group. Retreat Partners is your on-the-ground operational partner in Bali. We coordinate private chefs, trainers, transport, and on-site support so the days run smoothly. If you have not booked a villa yet, we can help match a location for 6 to 25 guests. Every quote shows what's included and what's extra.",
    organiserLabel: "Who are you planning for?",
    groupLabel: "How many guests?",
    focusLabel: "What kind of retreat?",
    lengthLabel: "How long?",
    addonsLabel: "Add-ons",
    addonsNote: "Agreed per booking. No prices here.",
    specLabels: ["Who supports the day", "Villa spaces that fit the group", "How we prepare the stay"],
    timelineTitle: "A sample day",
    quoteNote:
      "You stay the host of the retreat. We coordinate the Bali operations behind it. Every quote shows what's included and what's extra.",
    villaNote:
      "No villa booked yet? We work with villa management companies across Bali and can help match a space that fits a small, medium, or larger group of 6 to 25 guests.",
    companyNote:
      "Retreat Partners is based in Denpasar, Bali. Office: Jl. Tukad Barito Timur III No.16, Panjer, Denpasar Selatan, Kota Denpasar, Bali 80226. WhatsApp or phone +62 896-7407-2020. Email hello@retreatpartners.id. We reply in English and Indonesian.",
    briefLabel: "Your brief",
    addonCount: (n: number) => (n === 1 ? "1 add-on" : `${n} add-ons`),
    waBtn: "Send this brief on WhatsApp",
    contactLink: "Or send via the contact form",
    waPrefix: "[Retreat Partners] Hi Retreat Partners (retreatpartners.id), I would like to plan a Bali villa retreat: ",
    waSuffix: ". Please share the next planning step.",
    noneSelected: "None selected",
    groups: [
      {
        k: "small" as const,
        team: "Lead coordinator backed by our Bali operations team, trainers and kitchen support",
        space: "One shaded pavilion and the main dining terrace",
      },
      {
        k: "mid" as const,
        team: "Dedicated lead coordinator backed by our Bali operations team, trainers and private kitchen team",
        space: "Main lawn, shaded deck and a quieter lounge",
      },
      {
        k: "large" as const,
        team: "Lead coordinator backed by our full on-site team, trainers, facilitators and kitchen team",
        space: "Full estate lawn, two decks and the service kitchen",
      },
    ],
    lengths: [
      { k: "day" as const, ops: "Villa walkthrough before arrival, then a live plan for the day" },
      { k: "three" as const, ops: "Villa walkthrough, a daily plan, and an evening reset" },
      { k: "five" as const, ops: "A full stay plan, a brief for villa staff, and a daily check-in" },
    ],
    focuses: [
      {
        k: "exec" as const,
        flow: [
          ["07:00", "Breathwork & guided movement", "Private session on the shaded deck before peak sun."],
          ["08:30", "Private chef breakfast", "Fresh table service timed to the exact end of morning movement."],
          ["10:00", "Leadership working session", "Quiet enclosed room set up with refreshments, with no travel between venues."],
          ["13:00", "Long-table villa lunch", "Unhurried mid-day service with open pool and garden time."],
          ["17:30", "Recovery and evening dinner", "Guided mobility session followed by a private chef dinner on the terrace."],
        ],
      },
      {
        k: "perf" as const,
        flow: [
          ["06:45", "Strength & conditioning", "Structured lawn session led by private Bali coaches."],
          ["08:30", "Recovery breakfast by private chef", "High-protein seasonal plates served straight after training."],
          ["10:30", "Mobility & technique clinic", "Small-group movement lab on the shaded pavilion."],
          ["13:30", "Villa lunch and pool recovery", "Dedicated mid-day rest, with no travel between venues."],
          ["17:00", "Evening wind-down and dinner", "Guided breathwork followed by a relaxed group dinner."],
        ],
      },
      {
        k: "rest" as const,
        flow: [
          ["07:30", "Unhurried morning yoga", "Slow guided flow and breathwork on the shaded deck."],
          ["09:00", "Private chef breakfast", "Warm plates, local fruit, and coffee at your group pace."],
          ["11:30", "Open garden & recovery hours", "Unscheduled pool time, reading, or coordinated spa care."],
          ["14:00", "Shaded pavilion lunch", "Light seasonal dishes served beside the pool terrace."],
          ["18:00", "Dusk long-table dinner", "Multi-course private chef dinner lit across the garden."],
        ],
      },
    ],
  },
  id: {
    eyebrow: "Studio Rancangan Retreat Vila",
    titleA: "Rencanakan retreat",
    titleEm: "yang akan Anda pimpin.",
    intro:
      "Anda memimpin retreat dan membawa kelompok Anda. Retreat Partners adalah mitra operasional Anda di lapangan di Bali. Kami mengoordinasikan chef pribadi, pelatih, transportasi, dan dukungan di lokasi agar hari-hari berjalan lancar. Jika vila belum dipesan, kami dapat membantu mencocokkan lokasi untuk 6 sampai 25 tamu. Setiap penawaran menunjukkan apa yang termasuk dan apa yang ekstra.",
    organiserLabel: "Untuk siapa Anda merencanakan?",
    groupLabel: "Berapa tamu?",
    focusLabel: "Retreat seperti apa?",
    lengthLabel: "Berapa lama?",
    addonsLabel: "Tambahan",
    addonsNote: "Disepakati per pemesanan. Tidak ada harga di sini.",
    specLabels: ["Siapa yang mendukung hari itu", "Ruang vila yang cocok untuk kelompok", "Cara kami menyiapkan masa inap"],
    timelineTitle: "Contoh satu hari",
    quoteNote:
      "Anda tetap menjadi tuan rumah retreat. Kami mengoordinasikan operasional Bali di belakangnya. Setiap penawaran menunjukkan apa yang termasuk dan apa yang ekstra.",
    villaNote:
      "Belum memesan vila? Kami bekerja dengan beberapa perusahaan pengelola vila di Bali dan dapat membantu mencocokkan ruang yang cocok untuk kelompok kecil, sedang, atau lebih besar, 6 sampai 25 tamu.",
    companyNote:
      "Retreat Partners berbasis di Denpasar, Bali. Kantor: Jl. Tukad Barito Timur III No.16, Panjer, Denpasar Selatan, Kota Denpasar, Bali 80226. WhatsApp atau telepon +62 896-7407-2020. Email hello@retreatpartners.id. Kami membalas dalam bahasa Inggris dan Indonesia.",
    briefLabel: "Brief Anda",
    addonCount: (n: number) => (n === 1 ? "1 tambahan" : `${n} tambahan`),
    waBtn: "Kirim brief ini di WhatsApp",
    contactLink: "Atau lengkapi formulir kontak",
    waPrefix: "[Retreat Partners] Halo Retreat Partners (retreatpartners.id), saya ingin merancang retreat vila: ",
    waSuffix: ". Mohon bantu langkah perencanaan berikutnya.",
    noneSelected: "Belum dipilih",
    groups: [
      {
        k: "small" as const,
        team: "Koordinator utama didukung tim operasional Bali, pelatih, dan dukungan dapur",
        space: "Satu paviliun teduh dan teras makan utama",
      },
      {
        k: "mid" as const,
        team: "Koordinator utama didukung tim operasional Bali, pelatih, dan tim dapur pribadi",
        space: "Halaman utama, dek teduh, dan ruang duduk yang lebih tenang",
      },
      {
        k: "large" as const,
        team: "Koordinator utama didukung tim lengkap di lokasi, pelatih, fasilitator, dan tim dapur",
        space: "Halaman estate penuh, dua dek, dan dapur layanan",
      },
    ],
    lengths: [
      { k: "day" as const, ops: "Cek vila sebelum tamu tiba, lalu rencana langsung untuk hari itu" },
      { k: "three" as const, ops: "Cek vila, rencana harian, dan reset di sore hari" },
      { k: "five" as const, ops: "Rencana menginap penuh, brief staf vila, dan cek harian" },
    ],
    focuses: [
      {
        k: "exec" as const,
        flow: [
          ["07:00", "Latihan mobilitas & napas", "Sesi privat di dek teduh sebelum matahari tinggi."],
          ["08:30", "Sarapan chef pribadi", "Hidangan segar tersaji tepat waktu di meja utama."],
          ["10:00", "Sesi strategi kepemimpinan", "Ruang tenang berpendingin dengan jeda kopi dan air kelapa."],
          ["13:00", "Makan siang meja panjang", "Menu ringan dan waktu lapang di sekitar kolam."],
          ["17:30", "Pemulihan & makan malam senja", "Peregangan sore diikuti santapan chef pribadi di taman."],
        ],
      },
      {
        k: "perf" as const,
        flow: [
          ["06:45", "Latihan kekuatan & kondisi", "Sesi terstruktur di halaman vila bersama pelatih privat."],
          ["08:30", "Sarapan pemulihan chef pribadi", "Menu tinggi protein dan buah lokal disajikan langsung."],
          ["10:30", "Workshop gerak & postur", "Klinik teknik kelompok kecil di paviliun teduh."],
          ["13:30", "Makan siang dan istirahat kolam", "Jeda pemulihan di vila, tanpa perlu pindah tempat."],
          ["17:00", "Pemulihan napas & makan malam", "Sesi pendinginan terpandu sebelum makan malam meja panjang."],
        ],
      },
      {
        k: "rest" as const,
        flow: [
          ["07:30", "Yoga lambat di dek teduh", "Gerakan tenang dan pernapasan mengikuti angin pagi."],
          ["09:00", "Sarapan santai chef pribadi", "Sajian hangat dan kopi Bali tanpa jadwal terburu-buru."],
          ["11:30", "Sesi pemulihan & waktu bebas", "Waktu tenang di kolam, baca, atau pijat terkoordinasi."],
          ["14:00", "Makan siang taman", "Hidangan musiman ringan di bawah naungan paviliun."],
          ["18:00", "Makan malam meja panjang senja", "Menu chef pribadi beberapa hidangan di teras vila."],
        ],
      },
    ],
  },
} as const;

export function BlueprintStudio({ lang, contactHref }: BlueprintStudioProps) {
  const cfg = DATA[lang];
  const prefersReduced = useReducedMotion();
  const [organiserKey, setOrganiserKey] = useState<OrganiserKey>("host");
  const [groupKey, setGroupKey] = useState<GroupKey>("mid");
  const [focusKey, setFocusKey] = useState<FocusKey>("exec");
  const [lengthKey, setLengthKey] = useState<LengthKey>("three");
  const [addons, setAddons] = useState<AddonKey[]>([]);

  const organiserItems = BLUEPRINT_ORGANISER_KEYS.map((k) => ({
    k,
    label: ORGANISER_LABELS[lang][k],
  }));
  const groupItems = GROUP_KEYS.map((k) => ({ k, label: GROUP_LABELS[lang][k] }));
  const focusItems = FOCUS_KEYS.map((k) => ({ k, label: FOCUS_LABELS[lang][k] }));
  const lengthItems = LENGTH_KEYS.map((k) => ({ k, label: LENGTH_LABELS[lang][k] }));

  const g = cfg.groups.find((item) => item.k === groupKey) || cfg.groups[1];
  const f = cfg.focuses.find((item) => item.k === focusKey) || cfg.focuses[0];
  const length = cfg.lengths.find((item) => item.k === lengthKey) || cfg.lengths[1];
  const addonLabels = addons.map((key) => ADDON_LABELS[lang][key]);
  const briefSummary = [
    ORGANISER_LABELS[lang][organiserKey],
    GROUP_LABELS[lang][groupKey],
    LENGTH_LABELS[lang][lengthKey],
    cfg.addonCount(addons.length),
  ].join(" · ");

  const waMsg = useMemo(() => {
    const extras = addonLabels.length ? addonLabels.join("; ") : cfg.noneSelected;
    if (lang === "id") {
      return `${cfg.waPrefix}untuk ${ORGANISER_LABELS.id[organiserKey]}, ${GROUP_LABELS.id[groupKey]}, fokus ${FOCUS_LABELS.id[focusKey]}, lama ${LENGTH_LABELS.id[lengthKey]}, tambahan: ${extras}${cfg.waSuffix}`;
    }
    return `${cfg.waPrefix}planning for ${ORGANISER_LABELS.en[organiserKey]}, ${GROUP_LABELS.en[groupKey]}, focus ${FOCUS_LABELS.en[focusKey]}, length ${LENGTH_LABELS.en[lengthKey]}, add-ons: ${extras}${cfg.waSuffix}`;
  }, [addonLabels, cfg, focusKey, groupKey, lang, lengthKey, organiserKey]);

  const waHref = `https://wa.me/6289674072020?text=${encodeURIComponent(waMsg)}`;
  const contactBriefHref = withContactQuery(
    contactHref,
    buildContactQuery({
      organiser: organiserKey,
      group: groupKey,
      focus: focusKey,
      length: lengthKey,
      addons,
    })
  );

  const renderRadioPills = <T extends string>(
    name: string,
    items: readonly { k: T; label: string }[],
    active: T,
    onChange: (k: T) => void
  ) => (
    <div role="radiogroup" aria-label={name} className="flex flex-wrap gap-2.5">
      {items.map((it, idx) => {
        const checked = it.k === active;
        return (
          <button
            key={it.k}
            type="button"
            role="radio"
            aria-checked={checked}
            onClick={() => onChange(it.k)}
            onKeyDown={(e) => {
              if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
              e.preventDefault();
              const delta = e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 1;
              const next = items[(idx + delta + items.length) % items.length];
              onChange(next.k);
            }}
            className={cn(
              "inline-flex min-h-[44px] items-center justify-center rounded-full border px-4 py-2 text-[13.5px] font-medium transition-[background-color,color,border-color,transform,box-shadow] duration-200 active:scale-[0.97] sm:text-[14px]",
              checked
                ? "border-[#d6e69c] bg-[#d6e69c] font-semibold text-[#0b1511] shadow-[0_8px_22px_-6px_rgba(214,230,156,0.42)]"
                : "border-[#f2ede4]/20 bg-[#0b1511]/55 text-[#f2ede4] hover:border-[#d6e69c]/60 hover:bg-[#193128]"
            )}
          >
            {it.label}
          </button>
        );
      })}
    </div>
  );

  const toggleAddon = (key: AddonKey) => {
    setAddons((current) =>
      current.includes(key) ? current.filter((item) => item !== key) : ADDON_KEYS.filter((item) => item === key || current.includes(item))
    );
  };

  return (
    <section
      id="blueprint"
      className="rp-grain rp-dark-surface border-y border-[#f2ede4]/12 bg-[#0b1511] py-[var(--section-py)] text-[#f2ede4]"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 68% 52% at 86% 12%, rgba(33,68,54,0.34) 0%, transparent 72%), radial-gradient(ellipse 52% 42% at 8% 88%, rgba(28,56,44,0.28) 0%, transparent 72%)",
      }}
    >
      <div className="rp-wrap">
        <div className="mb-10 grid items-end gap-6 border-b border-[#f2ede4]/14 pb-8 lg:mb-14 lg:grid-cols-[1.25fr_0.95fr] lg:gap-16 lg:pb-10">
          <div>
            <SectionEyebrow dark ruled>
              {cfg.eyebrow}
            </SectionEyebrow>
            <h2 className="text-[#f2ede4]">
              {cfg.titleA} <em className="text-[#e8f3bd] italic">{cfg.titleEm}</em>
            </h2>
          </div>
          <p className="max-w-[52ch] text-[16px] leading-[1.6] text-[#cfc7ba] lg:text-[17px]">
            {cfg.intro}
          </p>
        </div>

        <div className="grid items-start gap-7 lg:grid-cols-[0.92fr_1.18fr] lg:gap-10">
          <div className="relative overflow-hidden rounded-2xl border border-[#f2ede4]/16 bg-gradient-to-b from-[#162a22]/90 to-[#10201a]/90 p-5 shadow-[var(--shadow-lg)] sm:p-7">
            <BorderBeam
              size={140}
              duration={10}
              colorFrom="#d6e69c"
              colorTo="#2d5a47"
              borderWidth={1.5}
              className="opacity-75"
            />
            <div className="relative z-10 flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <span className="rp-label text-[10.5px] text-[#d6e69c]">{cfg.organiserLabel}</span>
                {renderRadioPills(cfg.organiserLabel, organiserItems, organiserKey, setOrganiserKey)}
              </div>
              <div className="flex flex-col gap-3">
                <span className="rp-label text-[10.5px] text-[#d6e69c]">{cfg.groupLabel}</span>
                {renderRadioPills(cfg.groupLabel, groupItems, groupKey, setGroupKey)}
              </div>
              <div className="flex flex-col gap-3">
                <span className="rp-label text-[10.5px] text-[#d6e69c]">{cfg.focusLabel}</span>
                {renderRadioPills(cfg.focusLabel, focusItems, focusKey, setFocusKey)}
              </div>
              <div className="flex flex-col gap-3">
                <span className="rp-label text-[10.5px] text-[#d6e69c]">{cfg.lengthLabel}</span>
                {renderRadioPills(cfg.lengthLabel, lengthItems, lengthKey, setLengthKey)}
              </div>
            </div>
          </div>

          <div aria-live="polite" className="flex flex-col gap-6">
            <div className="grid gap-3.5 sm:grid-cols-3">
              {[
                { icon: Users, label: cfg.specLabels[0], text: g.team },
                { icon: Compass, label: cfg.specLabels[1], text: g.space },
                { icon: Calendar, label: cfg.specLabels[2], text: length.ops },
              ].map(({ icon: Icon, label, text }) => (
                <div
                  key={label}
                  className="flex flex-col gap-2.5 rounded-xl border border-[#f2ede4]/14 bg-[#13251e]/75 p-4"
                >
                  <div className="flex items-center gap-2 text-[#d6e69c]">
                    <Icon className="h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                    <span className="rp-label text-[10px]">{label}</span>
                  </div>
                  <strong className="text-[14.5px] leading-[1.42] font-medium text-[#f2ede4]">
                    {text}
                  </strong>
                </div>
              ))}
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-[#f2ede4]/14 bg-[#0f1d18]/85 p-5 sm:p-7">
              <span className="rp-label mb-4 text-[10.5px] text-[#d6e69c]">
                {cfg.timelineTitle}
              </span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.ol
                  key={`${groupKey}-${focusKey}-${lengthKey}`}
                  initial={prefersReduced ? false : { opacity: 0.4, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="divide-y divide-[#f2ede4]/12"
                >
                  {f.flow.map(([time, title, desc]) => (
                    <li
                      key={time}
                      className="grid grid-cols-[56px_minmax(0,1fr)] items-baseline gap-4 py-3.5 first:pt-1 last:pb-1 sm:grid-cols-[68px_minmax(0,1fr)]"
                    >
                      <span className="font-mono text-[13px] font-semibold tracking-[0.04em] text-[#e8f3bd] tabular-nums">
                        {time}
                      </span>
                      <div>
                        <strong className="mb-0.5 block font-serif text-[18px] leading-[1.25] font-normal text-[#f2ede4]">
                          {title}
                        </strong>
                        <p className="text-[14.5px] leading-[1.52] text-[#cfc7ba]">{desc}</p>
                      </div>
                    </li>
                  ))}
                </motion.ol>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="mt-7 rounded-2xl border border-[#f2ede4]/16 bg-[#13251e]/75 p-5 sm:p-7">
          <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <span className="rp-label text-[10.5px] text-[#d6e69c]">{cfg.addonsLabel}</span>
            <p className="text-[13.5px] text-[#cfc7ba]">{cfg.addonsNote}</p>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {ADDON_KEYS.map((key) => {
              const checked = addons.includes(key);
              return (
                <label
                  key={key}
                  data-checked={checked ? "true" : "false"}
                  className={cn(
                    "rp-addon-row flex min-h-[48px] cursor-pointer items-start gap-3 rounded-xl border px-3.5 py-3 text-[14px] leading-[1.4]",
                    checked
                      ? "border-[#d6e69c] bg-[#d6e69c]/12 text-[#f2ede4]"
                      : "border-[#f2ede4]/16 bg-[#0b1511]/40 text-[#f2ede4] hover:border-[#d6e69c]/50"
                  )}
                >
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={checked}
                    onChange={() => toggleAddon(key)}
                  />
                  <span className="rp-addon-check mt-0.5" aria-hidden="true">
                    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
                      <path
                        d="M3.5 8.2 6.4 11l6.1-6.4"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span>{ADDON_LABELS[lang][key]}</span>
                </label>
              );
            })}
          </div>
        </div>

        <p
          className="mt-6 rounded-xl border border-[#f2ede4]/14 bg-[#13251e]/75 px-4 py-3 text-[14.5px] leading-[1.5] text-[#f2ede4]"
          aria-live="polite"
        >
          <span className="font-semibold text-[#d6e69c]">{cfg.briefLabel}: </span>
          {briefSummary}
        </p>

        <div className="mt-5 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
          <Magnet padding={40} magnetStrength={4} maxOffset={7} wrapperClassName="w-full sm:w-auto">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex min-h-[52px] w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-[#d6e69c] px-6 py-3 text-[15px] font-semibold text-[#0b1511] no-underline shadow-[0_10px_28px_-8px_rgba(214,230,156,0.4)] transition-[background-color,transform] duration-200 hover:bg-[#e8f3bd] active:scale-[0.97] sm:w-auto"
            >
              <WhatsAppIcon className="h-[18px] w-[18px]" />
              <span>{cfg.waBtn}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </a>
          </Magnet>

          <a
            href={contactBriefHref}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 text-[14.5px] font-medium text-[#f2ede4] underline decoration-[#f2ede4]/45 underline-offset-[6px] transition-colors hover:text-[#e8f3bd] hover:decoration-[#e8f3bd]"
          >
            <span>{cfg.contactLink}</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
        <div className="mt-5 grid gap-3 text-[14.5px] leading-[1.55] text-[#cfc7ba]">
          <p className="max-w-[62ch]">{cfg.quoteNote}</p>
          <p className="max-w-[62ch]">{cfg.villaNote}</p>
          <p className="max-w-[68ch]">{cfg.companyNote}</p>
        </div>
      </div>
    </section>
  );
}
