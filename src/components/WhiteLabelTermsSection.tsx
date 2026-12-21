import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { SectionEyebrow } from "@/components/BrandPrimitives";

const TERMS = {
  en: {
    eyebrow: "Standard white-label commercial terms",
    title: "Built to protect your margin, brand and guests.",
    intro:
      "Normal hospitality practice for Bali villa managers, estates and travel agencies working with an operations partner. Agree terms once, then quote every guest smoothly under your own name.",
    cards: [
      {
        tag: "Option A · Recommended for Villa Managers",
        title: "Net Wholesale Rate (15%–25% Margin)",
        body: "We invoice your property or management company at net operating cost across food, staff, transport, gear and PM operations. Your concierge adds your standard 15%–25% hospitality markup on the guest-facing invoice.",
      },
      {
        tag: "Option B · Recommended for Travel Agencies",
        title: "Referral Commission (10%–15%)",
        body: "Retreat Partners handles billing directly (or white-label via agreed invoice header) and pays your agency a 10%–15% commission on the net operational fee within 7 days of retreat completion.",
      },
      {
        tag: "Milestones & Reconciliation",
        title: "50% Deposit · 50% at T-14 Days",
        body: "50% deposit locks dates, chefs, coaches and vehicles upon brief approval. Remaining 50% is due 14 days before arrival (7 days for short-lead bookings). Any pre-approved on-site extras are reconciled in writing within 48 hours of pack-down.",
      },
      {
        tag: "Weather & Cancellation Windows",
        title: "Clear Bali Hospitality Protections",
        body: "Cancellations 30+ days out receive a full refund or credit less non-recoverable third-party deposits. 14–30 days: 50% refundable or 100% credit toward rescheduled dates within 6 months. Rain switches to pre-checked covered rooms carry zero extra PM fee.",
      },
    ],
    covenantTitle: "Brand & Non-Solicitation Covenant",
    covenantPoints: [
      "100% white-label delivery on guest schedules, welcome guides, signage and airport pickups.",
      "Zero direct guest solicitation: coaches, chefs, drivers and PMs never pitch private follow-up bookings to your guests.",
      "12-month non-circumvention on partner-introduced clients and villa portfolios, backed by mutual NDA on request.",
    ],
    cta: "Request the White-Label Partner Agreement",
    ctaHref: "/contact/#villa-partners",
  },
  id: {
    eyebrow: "Ketentuan komersial white-label standar",
    title: "Dirancang untuk menjaga margin, merek, dan tamu Anda.",
    intro:
      "Standar kerja hospitality bagi pengelola vila Bali, pemilik estate, dan agen perjalanan yang bermitra dengan tim operasional. Sepakati ketentuan sekali, lalu tawarkan kepada setiap tamu di bawah nama Anda sendiri.",
    cards: [
      {
        tag: "Opsi A · Disarankan untuk Pengelola Vila",
        title: "Harga Grosir Bersih (Margin 15%–25%)",
        body: "Kami menagih properti atau perusahaan pengelola Anda pada biaya operasional bersih (makan, staf, mobil, gear, dan PM). Concierge Anda menambahkan margin hospitality standar 15%–25% pada faktur tamu.",
      },
      {
        tag: "Opsi B · Disarankan untuk Agen Perjalanan",
        title: "Komisi Rujukan (10%–15%)",
        body: "Retreat Partners menangani penagihan langsung (atau white-label sesuai kesepakatan) dan membayar komisi 10%–15% dari biaya operasional bersih dalam 7 hari setelah retreat selesai.",
      },
      {
        tag: "Termin & Rekonsiliasi",
        title: "Deposit 50% · Pelunasan H-14",
        body: "Deposit 50% mengunci tanggal, chef, pelatih, dan kendaraan saat brief disetujui. Sisa 50% jatuh tempo 14 hari sebelum kedatangan (7 hari untuk pemesanan mendadak). Tambahan lokasi yang disetujui dicatat tertulis dalam 48 jam setelah acara.",
      },
      {
        tag: "Cuaca & Kebijakan Pembatalan",
        title: "Perlindungan Hospitality Bali yang Jelas",
        body: "Pembatalan 30+ hari sebelumnya mendapat pengembalian penuh atau kredit dikurangi deposit pihak ketiga yang tidak dapat ditarik. 14–30 hari: 50% kembali atau 100% kredit penjadwalan ulang dalam 6 bulan. Pindah ruang hujan bebas biaya PM tambahan.",
      },
    ],
    covenantTitle: "Perjanjian Merek & Anti-Solisitasi",
    covenantPoints: [
      "Eksekusi 100% white-label pada jadwal tamu, panduan sambutan, papan nama, dan penjemputan bandara.",
      "Nol pendekatan langsung ke tamu: pelatih, chef, sopir, dan PM tidak pernah menawarkan pemesanan pribadi kepada tamu Anda.",
      "Larangan memotong jalur (non-circumvention) 12 bulan untuk klien dan portofolio vila mitra, didukung NDA bila diminta.",
    ],
    cta: "Minta Perjanjian Mitra White-Label",
    ctaHref: "/id/contact/#villa-partners",
  },
} as const;

export function WhiteLabelTermsSection({ lang }: { lang: "en" | "id" }) {
  const cfg = TERMS[lang];

  return (
    <section
      id="commercial-terms"
      className="border-t border-[#11241d]/12 bg-[#f6f2ea] py-[var(--section-py)] text-[#11241d]"
    >
      <div className="rp-wrap">
        <div className="mb-10 max-w-[66ch] lg:mb-12">
          <SectionEyebrow ruled>{cfg.eyebrow}</SectionEyebrow>
          <h2 className="mb-4 max-w-[24ch] text-[#11241d]">{cfg.title}</h2>
          <p className="text-[16.5px] leading-[1.64] text-[#2c3f37]">{cfg.intro}</p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {cfg.cards.map((card) => (
            <div
              key={card.title}
              className="flex flex-col justify-between rounded-2xl border border-[#11241d]/12 bg-[#fffef9] p-6 shadow-[var(--shadow-sm)] sm:p-7"
            >
              <div>
                <span className="font-mono text-[10.5px] font-semibold tracking-[0.14em] text-[#224e3e] uppercase">
                  {card.tag}
                </span>
                <h3 className="mt-2 font-serif text-[24px] leading-[1.2] text-[#11241d]">
                  {card.title}
                </h3>
                <p className="mt-3 text-[15.5px] leading-[1.62] text-[#2c3f37]">
                  {card.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-[#11241d]/14 bg-[#11241d] p-6 text-[#f6f2ea] sm:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-[64ch]">
              <div className="flex items-center gap-2.5 text-[#d6e69c]">
                <ShieldCheck className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="font-serif text-[22px] text-[#f6f2ea]">{cfg.covenantTitle}</h3>
              </div>
              <ul className="mt-3 space-y-2 text-[15px] leading-[1.58] text-[#e9e3d8]">
                {cfg.covenantPoints.map((pt, i) => (
                  <li key={i}>• {pt}</li>
                ))}
              </ul>
            </div>

            <Link
              href={cfg.ctaHref}
              className="group inline-flex min-h-[50px] shrink-0 items-center justify-center gap-3 rounded-full bg-[#d6e69c] px-6 py-3 text-[14.5px] font-semibold text-[#0b1511] no-underline shadow-[0_10px_28px_-8px_rgba(214,230,156,0.38)] transition-[background-color,transform] duration-200 hover:bg-[#e8f3bd] active:scale-[0.97]"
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
      </div>
    </section>
  );
}
