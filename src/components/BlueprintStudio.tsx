"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Calendar, Compass, Users } from "lucide-react";
import { BorderBeam } from "@/components/ui/border-beam";
import Magnet from "@/components/Magnet";
import { SectionEyebrow, WhatsAppIcon } from "@/components/BrandPrimitives";
import { cn } from "@/lib/utils";

interface BlueprintStudioProps {
  lang: "en" | "id";
  contactHref: string;
}

const DATA = {
  en: {
    eyebrow: "Live Villa Retreat Blueprint",
    titleA: "Design your villa",
    titleEm: "running order.",
    intro:
      "Select your group size, focus, and cadence. Preview your on-site operations crew, villa footprint, and daily flow, then send the exact brief straight to our Denpasar desk.",
    groupLabel: "Group size",
    focusLabel: "Retreat focus",
    cadenceLabel: "Cadence",
    specLabels: ["On-site crew", "Villa footprint", "Planning cadence"],
    timelineTitle: "Sample day running order",
    waBtn: "Send this brief on WhatsApp",
    contactLink: "Or send via the contact form",
    waPrefix: "[Retreat Partners] Hi Retreat Partners (retreatpartners.id), I would like to plan a Bali villa retreat: ",
    waSuffix: ". Please share the next planning step.",
    groups: [
      { k: "small", label: "6 to 10 guests", team: "Lead coordinator backed by our Bali operations crew, trainers & kitchen support", space: "Single shaded bale & main dining terrace" },
      { k: "mid", label: "11 to 18 guests", team: "Dedicated lead coordinator backed by our Bali operations crew, trainers & private kitchen team", space: "Main lawn, shaded deck & breakout lounge" },
      { k: "large", label: "19 to 25 guests", team: "Lead coordinator backed by our full on-site crew, trainers, facilitators & kitchen team", space: "Full estate lawn, dual decks & service kitchen" },
    ],
    cadences: [
      { k: "day", label: "Single Day", ops: "Pre-arrival villa walkthrough + live day sheet" },
      { k: "three", label: "3-Day Retreat", ops: "Site walkthrough, daily call sheet & evening reset" },
      { k: "five", label: "5-Day Immersion", ops: "Full-week run sheet, villa staff brief & daily recalibration" },
    ],
    focuses: [
      {
        k: "exec",
        label: "Executive Offsite",
        flow: [
          ["07:00", "Breathwork & guided movement", "Private session on the shaded deck before peak sun."],
          ["08:30", "Private chef breakfast", "Fresh table service timed to the exact end of morning movement."],
          ["10:00", "Leadership strategy block", "Quiet enclosed salon set up with refreshments and zero transfers."],
          ["13:00", "Long-table villa lunch", "Unhurried mid-day service with open pool and garden time."],
          ["17:30", "Recovery & dusk dinner", "Guided mobility reset followed by a private chef dinner on the terrace."],
        ],
      },
      {
        k: "perf",
        label: "Performance & Training",
        flow: [
          ["06:45", "Strength & conditioning", "Structured lawn session led by private Bali coaches."],
          ["08:30", "Recovery breakfast by private chef", "High-protein seasonal plates served straight after training."],
          ["10:30", "Mobility & technique clinic", "Small-group movement lab on the shaded pavilion."],
          ["13:30", "Villa lunch & pool recovery", "Dedicated mid-day rest with zero road transfers."],
          ["17:00", "Down-regulation & evening table", "Guided breathwork reset followed by a relaxed group dinner."],
        ],
      },
      {
        k: "rest",
        label: "Restorative & Culinary",
        flow: [
          ["07:30", "Unhurried morning yoga", "Slow guided flow and breathwork on the shaded deck."],
          ["09:00", "Private chef breakfast", "Warm plates, local fruit, and coffee at your group pace."],
          ["11:30", "Open garden & recovery hours", "Unscheduled pool time, reading, or coordinated spa care."],
          ["14:00", "Shaded bale lunch", "Light seasonal dishes served beside the pool terrace."],
          ["18:00", "Dusk long-table dinner", "Multi-course private chef dinner lit across the garden."],
        ],
      },
    ],
  },
  id: {
    eyebrow: "Studio Rancangan Retreat Vila",
    titleA: "Rancang urutan hari",
    titleEm: "vila Anda.",
    intro:
      "Pilih ukuran grup, fokus, dan durasi. Lihat kru operasional di lokasi, pemetaan ruang vila, dan jadwal harian yang langsung siap dikirim ke meja Denpasar kami.",
    groupLabel: "Jumlah tamu",
    focusLabel: "Fokus program",
    cadenceLabel: "Durasi",
    specLabels: ["Kru di lokasi", "Tata ruang vila", "Ritme operasional"],
    timelineTitle: "Contoh urutan harian",
    waBtn: "Kirim brief ini di WhatsApp",
    contactLink: "Atau lengkapi formulir kontak",
    waPrefix: "[Retreat Partners] Halo Retreat Partners (retreatpartners.id), saya ingin merancang retreat vila: ",
    waSuffix: ". Mohon bantu langkah perencanaan berikutnya.",
    groups: [
      { k: "small", label: "6 hingga 10 tamu", team: "Koordinator utama didukung kru operasional Bali, pelatih & dukungan dapur", space: "Satu bale teduh & teras makan utama" },
      { k: "mid", label: "11 hingga 18 tamu", team: "Koordinator utama didukung kru operasional Bali, pelatih & tim dapur pribadi", space: "Halaman utama, dek teduh & ruang kerja tertutup" },
      { k: "large", label: "19 hingga 25 tamu", team: "Koordinator utama didukung kru lengkap di lokasi, pelatih, fasilitator & tim dapur", space: "Halaman estate penuh, dua dek & dapur layanan" },
    ],
    cadences: [
      { k: "day", label: "Satu Hari", ops: "Survei vila pra-acara + run sheet hari penuh" },
      { k: "three", label: "Retreat 3 Hari", ops: "Survei vila, run sheet harian & reset sore" },
      { k: "five", label: "Imersi 5 Hari", ops: "Jadwal mingguan penuh, brief staf vila & kalibrasi harian" },
    ],
    focuses: [
      {
        k: "exec",
        label: "Offsite Eksekutif",
        flow: [
          ["07:00", "Latihan mobilitas & napas", "Sesi privat di dek teduh sebelum matahari tinggi."],
          ["08:30", "Sarapan chef pribadi", "Hidangan segar tersaji tepat waktu di meja utama."],
          ["10:00", "Sesi strategi kepemimpinan", "Ruang tenang berpendingin dengan jeda kopi dan air kelapa."],
          ["13:00", "Makan siang meja panjang", "Menu ringan dan waktu lapang di sekitar kolam."],
          ["17:30", "Pemulihan & makan malam senja", "Peregangan sore diikuti santapan chef pribadi di taman."],
        ],
      },
      {
        k: "perf",
        label: "Performa & Latihan",
        flow: [
          ["06:45", "Latihan kekuatan & kondisi", "Sesi terstruktur di halaman vila bersama pelatih privat."],
          ["08:30", "Sarapan pemulihan chef pribadi", "Menu tinggi protein dan buah lokal disajikan langsung."],
          ["10:30", "Workshop gerak & postur", "Klinik teknik kelompok kecil di paviliun teduh."],
          ["13:30", "Makan siang & istirahat kolam", "Jeda pemulihan penuh tanpa perpindahan kendaraan."],
          ["17:00", "Pemulihan napas & makan malam", "Sesi pendinginan terpandu sebelum makan malam meja panjang."],
        ],
      },
      {
        k: "rest",
        label: "Restoratif & Kuliner",
        flow: [
          ["07:30", "Yoga lambat di dek teduh", "Gerakan tenang dan pernapasan mengikuti angin pagi."],
          ["09:00", "Sarapan santai chef pribadi", "Sajian hangat dan kopi Bali tanpa jadwal terburu-buru."],
          ["11:30", "Sesi pemulihan & waktu bebas", "Waktu tenang di kolam, baca, atau pijat terkoordinasi."],
          ["14:00", "Makan siang taman", "Hidangan musiman ringan di bawah naungan bale."],
          ["18:00", "Makan malam meja panjang senja", "Menu chef pribadi beberapa hidangan di teras vila."],
        ],
      },
    ],
  },
} as const;

/**
 * Upgraded Live Villa Retreat Blueprint Studio:
 * - Recipe #15: Magic UI BorderBeam perimeter light trace in warm lime & gilt
 * - Recipe #11: Motion AnimatePresence smooth state transitions
 * - Recipe #5: Magnetic WhatsApp brief CTA
 * - Default state renders directly in SSR HTML so JS-off sees full running order!
 */
export function BlueprintStudio({ lang, contactHref }: BlueprintStudioProps) {
  const cfg = DATA[lang];
  const prefersReduced = useReducedMotion();
  const [groupKey, setGroupKey] = useState("mid");
  const [focusKey, setFocusKey] = useState("exec");
  const [cadenceKey, setCadenceKey] = useState("three");

  const g = cfg.groups.find((item) => item.k === groupKey) || cfg.groups[1];
  const f = cfg.focuses.find((item) => item.k === focusKey) || cfg.focuses[0];
  const c = cfg.cadences.find((item) => item.k === cadenceKey) || cfg.cadences[1];

  const waMsg =
    lang === "id"
      ? `${cfg.waPrefix}${g.label}, fokus ${f.label}, durasi ${c.label}${cfg.waSuffix}`
      : `${cfg.waPrefix}${g.label}, focus ${f.label}, cadence ${c.label}${cfg.waSuffix}`;
  const waHref = `https://wa.me/6289674072020?text=${encodeURIComponent(waMsg)}`;

  const renderRadioPills = (
    name: string,
    items: readonly { k: string; label: string }[],
    active: string,
    onChange: (k: string) => void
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
          <p className="max-w-[48ch] text-[16px] leading-[1.6] text-[#cfc7ba] lg:text-[17px]">
            {cfg.intro}
          </p>
        </div>

        <div className="grid items-start gap-7 lg:grid-cols-[0.92fr_1.18fr] lg:gap-10">
          {/* Controls Panel */}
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
                <span className="rp-label text-[10.5px] text-[#d6e69c]">{cfg.groupLabel}</span>
                {renderRadioPills(cfg.groupLabel, cfg.groups, groupKey, setGroupKey)}
              </div>
              <div className="flex flex-col gap-3">
                <span className="rp-label text-[10.5px] text-[#d6e69c]">{cfg.focusLabel}</span>
                {renderRadioPills(cfg.focusLabel, cfg.focuses, focusKey, setFocusKey)}
              </div>
              <div className="flex flex-col gap-3">
                <span className="rp-label text-[10.5px] text-[#d6e69c]">{cfg.cadenceLabel}</span>
                {renderRadioPills(cfg.cadenceLabel, cfg.cadences, cadenceKey, setCadenceKey)}
              </div>
            </div>
          </div>

          {/* Live Readout Panel */}
          <div aria-live="polite" className="flex flex-col gap-6">
            <div className="grid gap-3.5 sm:grid-cols-3">
              {[
                { icon: Users, label: cfg.specLabels[0], text: g.team },
                { icon: Compass, label: cfg.specLabels[1], text: g.space },
                { icon: Calendar, label: cfg.specLabels[2], text: c.ops },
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
                  key={`${groupKey}-${focusKey}-${cadenceKey}`}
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

            <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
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
                href={contactHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 text-[14.5px] font-medium text-[#f2ede4] underline decoration-[#f2ede4]/45 underline-offset-[6px] transition-colors hover:text-[#e8f3bd] hover:decoration-[#e8f3bd]"
              >
                <span>{cfg.contactLink}</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
