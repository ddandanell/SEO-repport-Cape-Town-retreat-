import Link from "next/link";
import { Anchor, ArrowRight, CheckCircle2, ClipboardCheck, UtensilsCrossed } from "lucide-react";
import { SectionEyebrow } from "@/components/BrandPrimitives";

interface ConceptStory {
  index: string;
  badge: string;
  meta: string;
  title: string;
  challenge: string;
  builtLabel: string;
  deliverables: string[];
  outcome: string;
  icon: "restaurant" | "yacht";
}

const DATA = {
  en: {
    eyebrow: "How we build a retreat concept",
    titleA: "From a rough idea",
    titleEm: "to land, sea and table.",
    intro:
      "You do not need a finished itinerary before reaching out. Tell us your goal, guest count and budget. We design the concept, match the venues, cars, boats, food, tech and crew, and run the entire operation under your brand. Below are two illustrative concept blueprints showing how our Denpasar team puts a full Bali programme together.",
    steps: [
      { n: "01", title: "Goal & budget", desc: "Share your group type, dates, food budget, staff cap and rough vision." },
      { n: "02", title: "Concept design", desc: "We map villas, boats, restaurants, routes and daily pacing around Bali traffic." },
      { n: "03", title: "Full setup", desc: "Chefs, coaches, cars, laptops, AV, mats and backup rain rooms booked in one plan." },
      { n: "04", title: "PM & reporting", desc: "First on site, last to leave, with daily updates and clean final reconciliation." },
    ],
    stories: [
      {
        index: "01",
        badge: "Illustrative Concept Blueprint · Culinary & Hospitality",
        meta: "Ubud & Seminyak · 18 Guests · 4 Days · Company & Culinary Team",
        title: "Multi-Venue Restaurant Group & Culinary Leadership Retreat",
        challenge:
          "A growing restaurant group wanted four days in Bali combining morning executive strategy, local market and farm sourcing, private chef tasting labs, and evening dining transfers without their leadership team spending hours coordinating vans, kitchens or AV.",
        builtLabel: "What our Bali operations center built",
        deliverables: [
          "Matched a 9-bedroom Ubud estate with an enclosed, air-conditioned strategy pavilion and tested 2 large monitors, laptops, HDMI adapters and backup Wi-Fi.",
          "Coordinated morning market visits, culinary prep stations and dietary-tracked tasting menus with myCHEF inside a fixed per-day food budget.",
          "Scheduled 3 staggered private vans for Seminyak restaurant study dinners with realistic Bali traffic buffers and late-night return drivers.",
          "Placed 1 dedicated PM first on site at 06:30 and last to leave at 22:00, sending daily run-sheet updates and one final itemized budget report.",
        ],
        outcome:
          "Leadership stayed 100% present in strategy and culinary sessions while every transfer, kitchen handover and budget line ran on schedule under their own company brand.",
        icon: "restaurant" as const,
      },
      {
        index: "02",
        badge: "Illustrative Concept Blueprint · Land & Sea Mastermind",
        meta: "Benoa Harbour & Uluwatu · 14 Guests · 3 Days · Founder Mastermind",
        title: "Private Yacht Charter & Cliffside Villa Mastermind",
        challenge:
          "A founder mastermind wanted an unforgettable Bali format pairing two days of closed-door hot-seats in Uluwatu with a full-day private yacht charter, requiring strict NDA privacy, seamless harbour transfers, onboard catering and recovery timing.",
        builtLabel: "What our Bali operations center built",
        deliverables: [
          "Paired a private Uluwatu cliffside villa (enclosed boardroom, acoustic check, NDA staff briefing) with a full-day private yacht charter departing Benoa Harbour.",
          "Organized morning strength and mobility with PersonalFitness.id before boarding, plus private cars straight to the harbour pier with zero wait time.",
          "Supplied onboard myCHEF provisioning, cold recovery drinks, allergy-safe lunch service, towels and shaded deck setup for afternoon mastermind circles at sea.",
          "Delivered white-label welcome packs, airport pickups from DPS, backup AV for villa sessions and a 48-hour post-retreat budget reconciliation.",
        ],
        outcome:
          "Fourteen founders experienced a high-privacy land-and-sea Bali retreat carrying only the host's mastermind brand, with zero vendor friction.",
        icon: "yacht" as const,
      },
    ] as ConceptStory[],
    cta: "Build a concept like this for your group",
    ctaHref: "/contact/",
  },
  id: {
    eyebrow: "Cara kami membangun konsep retreat",
    titleA: "Dari ide awal",
    titleEm: "hingga darat, laut, dan meja makan.",
    intro:
      "Anda tidak perlu membawa jadwal jadi sebelum menghubungi kami. Bagikan tujuan, jumlah tamu, dan target budget Anda. Kami merancang konsep, mencocokkan vila, mobil, kapal, makanan, teknologi, dan kru, lalu menjalankan seluruh operasional di bawah merek Anda. Berikut dua cetak biru konsep ilustratif cara tim Denpasar kami menyusun program Bali.",
    steps: [
      { n: "01", title: "Tujuan & budget", desc: "Bagikan jenis grup, tanggal, budget makan, batas staf, dan gambaran kasar." },
      { n: "02", title: "Desain konsep", desc: "Kami memetakan vila, kapal, restoran, rute, dan ritme harian mengikuti lalu lintas Bali." },
      { n: "03", title: "Penyiapan lengkap", desc: "Chef, pelatih, mobil, laptop, AV, matras, dan ruang hujan dikunci dalam satu rencana." },
      { n: "04", title: "PM & pelaporan", desc: "Pertama tiba, terakhir pulang, dengan pembaruan harian dan rekonsiliasi akhir." },
    ],
    stories: [
      {
        index: "01",
        badge: "Cetak Biru Konsep Ilustratif · Kuliner & Restoran",
        meta: "Ubud & Seminyak · 18 Tamu · 4 Hari · Tim Perusahaan & Kuliner",
        title: "Retreat Kepemimpinan Grup Restoran & Lab Kuliner",
        challenge:
          "Sebuah grup restoran menginginkan empat hari di Bali yang memadukan strategi eksekutif pagi, kunjungan pasar dan kebun lokal, lab uji rasa chef pribadi, serta makan malam di Seminyak tanpa pimpinan tim sibuk mengurus van, dapur, atau AV.",
        builtLabel: "Yang dibangun pusat operasional Bali kami",
        deliverables: [
          "Mencocokkan estate 9 kamar di Ubud dengan paviliun rapat ber-AC tertutup dan menguji 2 monitor besar, laptop, adaptor HDMI, serta cadangan Wi-Fi.",
          "Mengoordinasikan kunjungan pasar pagi, stasiun persiapan kuliner, dan menu tasting sesuai catatan diet bersama myCHEF di dalam batas budget makan harian.",
          "Menjadwalkan 3 mobil van bertahap untuk makan malam studi restoran di Seminyak dengan jeda macet Bali yang realistis dan sopir pulang malam.",
          "Menempatkan 1 PM khusus pertama tiba pukul 06.30 dan terakhir pulang pukul 22.00, mengirim laporan harian serta satu laporan rekonsiliasi budget akhir.",
        ],
        outcome:
          "Tim pimpinan fokus penuh pada strategi dan sesi kuliner sementara setiap perpindahan, dapur, dan pos anggaran berjalan tepat waktu di bawah merek perusahaan mereka.",
        icon: "restaurant" as const,
      },
      {
        index: "02",
        badge: "Cetak Biru Konsep Ilustratif · Mastermind Darat & Laut",
        meta: "Pelabuhan Benoa & Uluwatu · 14 Tamu · 3 Hari · Mastermind Pendiri",
        title: "Charter Yacht Pribadi & Mastermind Vila Tebing",
        challenge:
          "Sebuah mastermind pendiri menginginkan format Bali berkesan yang memadukan dua hari sesi tertutup di Uluwatu dengan charter yacht pribadi sehari penuh, membutuhkan privasi NDA ketat, transfer pelabuhan rapi, katering kapal, dan waktu pemulihan.",
        builtLabel: "Yang dibangun pusat operasional Bali kami",
        deliverables: [
          "Memadukan vila tebing pribadi di Uluwatu (ruang rapat tertutup, cek akustik, brief staf NDA) dengan charter yacht pribadi seharian dari Pelabuhan Benoa.",
          "Mengatur sesi kekuatan dan mobilitas pagi bersama PersonalFitness.id sebelum berangkat, diikuti mobil pribadi langsung ke dermaga tanpa menunggu.",
          "Menyediakan perbekalan myCHEF di atas kapal, minuman pemulihan, makan siang aman alergi, handuk, dan tata dek teduh untuk diskusi mastermind di laut.",
          "Menyiapkan paket sambutan white-label, jemputan bandara DPS, cadangan AV di vila, serta rekonsiliasi anggaran 48 jam setelah acara selesai.",
        ],
        outcome:
          "Empat belas pendiri menikmati retreat darat-dan-laut berprivasi tinggi hanya membawa merek mastermind tuan rumah, tanpa gesekan vendor.",
        icon: "yacht" as const,
      },
    ] as ConceptStory[],
    cta: "Bangun konsep seperti ini untuk grup Anda",
    ctaHref: "/id/contact/",
  },
} as const;

export function ConceptStoriesSection({ lang }: { lang: "en" | "id" }) {
  const cfg = DATA[lang];

  return (
    <section
      id="concepts"
      className="rp-grain rp-dark-surface border-y border-[#f2ede4]/12 bg-[#0b1511] py-[var(--section-py)] text-[#f2ede4]"
    >
      <div className="rp-wrap">
        <div className="mb-10 grid items-end gap-6 border-b border-[#f2ede4]/14 pb-8 lg:mb-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <SectionEyebrow dark ruled>
              {cfg.eyebrow}
            </SectionEyebrow>
            <h2 className="text-[#f6f2ea]">
              {cfg.titleA} <em className="text-[#e8f3bd] italic">{cfg.titleEm}</em>
            </h2>
          </div>
          <p className="max-w-[54ch] text-[16px] leading-[1.64] text-[#cfc7ba]">
            {cfg.intro}
          </p>
        </div>

        {/* 4-step concept-to-execution bar */}
        <div className="mb-10 grid gap-3 sm:grid-cols-2 lg:mb-12 lg:grid-cols-4">
          {cfg.steps.map((step) => (
            <div
              key={step.n}
              className="rounded-xl border border-[#f2ede4]/14 bg-[#12241d]/80 p-5"
            >
              <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#d6e69c]">
                {step.n}
              </span>
              <h3 className="mt-2 font-serif text-[21px] leading-snug text-[#f6f2ea]">
                {step.title}
              </h3>
              <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[#cfc7ba]">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Two realistic concept blueprints: Restaurant Group & Yacht + Villa */}
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          {cfg.stories.map((story) => {
            const Icon = story.icon === "restaurant" ? UtensilsCrossed : Anchor;
            return (
              <article
                key={story.index}
                className="flex h-full flex-col justify-between rounded-2xl border border-[#f2ede4]/16 bg-[#11241d]/75 p-6 shadow-[var(--shadow-lg)] sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f2ede4]/12 pb-4">
                    <span className="inline-flex items-center gap-2 font-mono text-[10.5px] font-semibold tracking-[0.14em] text-[#d6e69c] uppercase">
                      <Icon className="h-4 w-4 shrink-0" strokeWidth={1.7} aria-hidden="true" />
                      <span>{story.badge}</span>
                    </span>
                    <span className="font-serif text-[22px] text-[#e8f3bd] italic">
                      {story.index}
                    </span>
                  </div>

                  <p className="mt-4 font-mono text-[11px] tracking-[0.08em] text-[#cfc7ba] uppercase">
                    {story.meta}
                  </p>

                  <h3 className="mt-2 font-serif text-[26px] leading-[1.18] font-[360] text-[#f6f2ea] sm:text-[30px]">
                    {story.title}
                  </h3>

                  <p className="mt-3 text-[15.5px] leading-[1.6] text-[#e9e3d8]">
                    {story.challenge}
                  </p>

                  <p className="mt-5 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#d6e69c] uppercase">
                    {story.builtLabel}
                  </p>

                  <ul className="mt-3 space-y-2.5">
                    {story.deliverables.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-[14.5px] leading-[1.55] text-[#cfc7ba]"
                      >
                        <CheckCircle2
                          className="mt-1 h-4 w-4 shrink-0 text-[#d6e69c]"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 rounded-xl border border-[#d6e69c]/24 bg-[#0b1511]/70 p-4">
                  <div className="flex items-start gap-2.5 text-[14px] leading-[1.52] text-[#e8f3bd]">
                    <ClipboardCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#d6e69c]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>{story.outcome}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-9 flex justify-start">
          <Link
            href={cfg.ctaHref}
            className="group inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full bg-[#d6e69c] px-7 py-3 text-[15px] font-semibold text-[#0b1511] no-underline shadow-[0_12px_30px_-8px_rgba(214,230,156,0.4)] transition-[background-color,transform] duration-200 hover:bg-[#e8f3bd] active:scale-[0.97]"
          >
            <span>{cfg.cta}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
