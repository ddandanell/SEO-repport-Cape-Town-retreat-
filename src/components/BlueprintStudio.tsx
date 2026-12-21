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
    eyebrow: "Bali Retreat Operations Brief Builder",
    titleA: "Plan the retreat",
    titleEm: "we will run under your brand.",
    intro:
      "You lead the group. Retreat Partners is your white-label operations center in Bali. Pick your retreat type, group size, focus and add-ons below to generate a clear brief covering villas, cars, private chefs, coaches, laptops, AV, gear and PM reporting. Share your food budget or staff budget and we calculate the strongest package inside it.",
    organiserLabel: "Who are you planning for?",
    groupLabel: "How many guests?",
    focusLabel: "What kind of retreat?",
    lengthLabel: "How long?",
    addonsLabel: "Operations, gear & add-ons",
    addonsNote: "Calculated around your budget. No fixed public prices.",
    specLabels: ["Who runs the day", "Villa spaces that fit the group", "Reporting & preparation"],
    timelineTitle: "A sample full-ops day",
    quoteNote:
      "We work under your name as your on-the-ground partner. Every quote splits food, staff, transport, gear and PM operations clearly.",
    villaNote:
      "No villa booked yet? We work with villa management companies across Bali to match properties for 6 to 25 guests.",
    companyNote:
      "Retreat Partners, Denpasar, Bali. Office: Jl. Tukad Barito Timur III No.16, Panjer, Denpasar Selatan, Kota Denpasar, Bali 80226. WhatsApp or phone +62 896-7407-2020. Email hello@retreatpartners.id. English and Indonesian.",
    waBtn: "Send this brief on WhatsApp",
    contactLink: "Or open in the budget quote form",
    waPrefix: "[Retreat Partners] Hi Retreat Partners (retreatpartners.id), I need Bali retreat operations under my brand: ",
    waSuffix: ". Target budget (food/staff/total): to share. Please send the next step.",
    noneSelected: "None selected",
    groups: [
      {
        k: "small" as const,
        team: "Dedicated Bali PM backed by setup crew, drivers, trainers and kitchen support",
        space: "One shaded pavilion, quiet room and main dining terrace",
      },
      {
        k: "mid" as const,
        team: "Dedicated Bali PM backed by operations crew, transport team, coaches and private kitchen",
        space: "Main lawn, shaded deck, meeting room and lounge",
      },
      {
        k: "large" as const,
        team: "Senior PM backed by full on-site crew, drivers, tech/AV support, coaches and kitchen team",
        space: "Full estate lawn, two decks, enclosed room and service kitchen",
      },
    ],
    lengths: [
      { k: "day" as const, ops: "Site check report, live run sheet and post-day wrap-up" },
      { k: "three" as const, ops: "Site check, daily run sheets, morning/evening PM updates and budget log" },
      { k: "five" as const, ops: "Full stay plan, villa staff brief, daily PM reports and final reconciliation" },
    ],
    focuses: [
      {
        k: "exec" as const,
        flow: [
          ["06:45", "PM pre-arrival check", "Floor, power, Wi-Fi, laptops, screens and coffee station verified before guests wake."],
          ["07:30", "Optional movement session", "Strength or yoga on the shaded deck, timed before strategy starts."],
          ["09:30", "Leadership strategy block", "Quiet enclosed room with tested AV, flipcharts and refreshments."],
          ["12:30", "Chef lunch & real rest", "Dietary-matched lunch followed by protected pool or call time."],
          ["18:00", "Dinner & PM daily report", "Private chef dinner or booked car convoy, plus next-day schedule recap."],
        ],
      },
      {
        k: "mastermind" as const,
        flow: [
          ["07:00", "First on site & tech check", "PM confirms acoustic privacy, large screen, adapters, microphones and backup power."],
          ["08:30", "Chef breakfast & quiet start", "Balanced morning table served at your group's pace with zero rush."],
          ["10:00", "Founder roundtable & hot-seats", "Closed-door working block with discreet staff access and drink refills."],
          ["14:00", "Breakouts & recovery window", "Pairs move to shaded lounges or private rooms while cars wait for optional outings."],
          ["19:00", "Curated dinner & wrap recap", "Private dinner on site or reserved restaurant transfer, plus daily PM update."],
        ],
      },
      {
        k: "perf" as const,
        flow: [
          ["06:30", "Gear setup & surface check", "PM places portable weights, bands, mats and cold water on safe shaded ground."],
          ["07:15", "Strength & conditioning", "Structured group training led by your host or PersonalFitness.id coaches."],
          ["08:45", "High-protein chef breakfast", "Fresh plates served immediately after training through myCHEF."],
          ["11:00", "Mobility clinic & recovery", "Small-group technique session, pool rest or coordinated ice/massage time."],
          ["18:00", "Group dinner & pack-down", "Evening recovery meal, gear cleared cleanly and next-day report sent."],
        ],
      },
      {
        k: "rest" as const,
        flow: [
          ["07:00", "Quiet pavilion prep", "PM verifies dry floors, clean mats, bolsters, blocks and calm bedroom zones."],
          ["07:45", "Morning yoga & breathwork", "Unhurried guided practice suited to mixed levels under morning shade."],
          ["09:15", "Healthy chef breakfast", "Plant-based, gluten-free or custom dietary plates paced to your group."],
          ["12:00", "Pool, shade & real rest", "Unscheduled recovery hours or private car trips to beaches and markets."],
          ["18:00", "Sunset dinner & close", "Long-table dinner in the garden and final villa check after pack-down."],
        ],
      },
    ],
  },
  id: {
    eyebrow: "Builder Brief Operasional Retreat Bali",
    titleA: "Rencanakan retreat",
    titleEm: "yang kami jalankan di bawah nama Anda.",
    intro:
      "Anda memimpin grup. Retreat Partners adalah pusat operasional white-label Anda di Bali. Pilih jenis retreat, ukuran grup, fokus, dan tambahan di bawah untuk membuat brief jelas mencakup vila, mobil, chef pribadi, pelatih, laptop, AV, gear, dan laporan PM. Bagikan budget makan atau staf Anda agar kami hitung paket terbaiknya.",
    organiserLabel: "Untuk siapa Anda merencanakan?",
    groupLabel: "Berapa tamu?",
    focusLabel: "Jenis retreat?",
    lengthLabel: "Berapa lama?",
    addonsLabel: "Operasional, gear & tambahan",
    addonsNote: "Dihitung sesuai budget Anda. Tidak ada harga tetap publik.",
    specLabels: ["Tim yang menjalankan hari", "Ruang vila yang cocok", "Laporan & persiapan"],
    timelineTitle: "Contoh satu hari operasional penuh",
    quoteNote:
      "Kami bekerja di bawah nama Anda sebagai mitra lapangan. Setiap penawaran merinci makan, staf, transportasi, gear, dan operasional PM dengan jelas.",
    villaNote:
      "Belum memesan vila? Kami bekerja dengan pengelola vila di Bali untuk mencocokkan properti bagi 6 sampai 25 tamu.",
    companyNote:
      "Retreat Partners, Denpasar, Bali. Kantor: Jl. Tukad Barito Timur III No.16, Panjer, Denpasar Selatan, Kota Denpasar, Bali 80226. WhatsApp atau telepon +62 896-7407-2020. Email hello@retreatpartners.id. Bahasa Indonesia dan Inggris.",
    waBtn: "Kirim brief ini di WhatsApp",
    contactLink: "Atau buka di formulir budget",
    waPrefix: "[Retreat Partners] Halo Retreat Partners (retreatpartners.id), saya butuh operasional retreat Bali di bawah merek saya: ",
    waSuffix: ". Target budget (makan/staf/total): akan dibagikan. Mohon kirim langkah berikutnya.",
    noneSelected: "Belum dipilih",
    groups: [
      {
        k: "small" as const,
        team: "PM Bali khusus didukung kru penyiapan, sopir, pelatih, dan tim dapur",
        space: "Satu paviliun teduh, ruang tenang, dan teras makan utama",
      },
      {
        k: "mid" as const,
        team: "PM Bali khusus didukung kru lapangan, tim transportasi, pelatih, dan dapur pribadi",
        space: "Halaman utama, dek teduh, ruang rapat, dan lounge",
      },
      {
        k: "large" as const,
        team: "PM senior didukung kru penuh, sopir, dukungan tech/AV, pelatih, dan tim dapur",
        space: "Halaman estate penuh, dua dek, ruang tertutup, dan dapur layanan",
      },
    ],
    lengths: [
      { k: "day" as const, ops: "Laporan cek lokasi, jadwal langsung, dan ringkasan akhir hari" },
      { k: "three" as const, ops: "Cek lokasi, jadwal harian, laporan pagi/sore PM, dan catatan budget" },
      { k: "five" as const, ops: "Rencana menginap penuh, brief staf vila, laporan harian PM, dan rekonsiliasi akhir" },
    ],
    focuses: [
      {
        k: "exec" as const,
        flow: [
          ["06:45", "Cek pra-kedatangan oleh PM", "Lantai, listrik, Wi-Fi, laptop, layar, dan stasiun kopi dicek sebelum tamu bangun."],
          ["07:30", "Sesi gerak opsional", "Latihan kekuatan atau yoga di dek teduh sebelum sesi strategi dimulai."],
          ["09:30", "Blok strategi pimpinan", "Ruang tertutup tenang dengan AV teruji, flipchart, dan minuman segar."],
          ["12:30", "Makan siang chef & istirahat", "Menu sesuai diet diikuti jeda kolam atau panggilan telepon tenang."],
          ["18:00", "Makan malam & laporan PM", "Makan malam chef pribadi atau mobil terpesan, plus ringkasan jadwal esok hari."],
        ],
      },
      {
        k: "mastermind" as const,
        flow: [
          ["07:00", "Tiba pertama & cek teknologi", "PM memastikan privasi akustik, layar besar, adaptor, mikrofon, dan cadangan listrik."],
          ["08:30", "Sarapan chef & pagi tenang", "Sajian pagi seimbang mengikuti ritme grup tanpa terburu-buru."],
          ["10:00", "Meja bundar founder & hot-seat", "Sesi kerja tertutup dengan akses staf terbatas dan isi ulang minuman tenang."],
          ["14:00", "Breakout & waktu pemulihan", "Diskusi kelompok kecil di ruang teduh sementara mobil siap untuk agenda luar."],
          ["19:00", "Makan malam & laporan harian", "Makan malam privat atau transfer restoran terpesan, ditutup pembaruan PM."],
        ],
      },
      {
        k: "perf" as const,
        flow: [
          ["06:30", "Setup alat & cek permukaan", "PM menata beban portabel, band, matras, dan air dingin di area teduh aman."],
          ["07:15", "Latihan kekuatan & kondisi", "Sesi grup terstruktur bersama host Anda atau pelatih PersonalFitness.id."],
          ["08:45", "Sarapan tinggi protein chef", "Hidangan segar disajikan segera setelah latihan melalui myCHEF."],
          ["11:00", "Klinik mobilitas & pemulihan", "Sesi teknik kecil, istirahat kolam, atau waktu pemulihan terjadwal."],
          ["18:00", "Makan malam & beres gear", "Makan malam pemulihan, seluruh gear diangkat rapi, dan laporan esok dikirim."],
        ],
      },
      {
        k: "rest" as const,
        flow: [
          ["07:00", "Penyiapan paviliun tenang", "PM mengecek lantai kering, matras bersih, bolster, balok, dan area kamar tenang."],
          ["07:45", "Yoga pagi & pernapasan", "Latihan terpandu santai untuk berbagai level di bawah naungan pagi."],
          ["09:15", "Sarapan sehat chef pribadi", "Menu nabati, bebas gluten, atau diet khusus sesuai tempo grup Anda."],
          ["12:00", "Kolam, teduh & istirahat nyata", "Waktu luang penuh atau perjalanan mobil pribadi ke pantai dan pasar."],
          ["18:00", "Makan malam senja & tutup", "Makan malam meja panjang di taman dan cek akhir vila seusai acara."],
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
