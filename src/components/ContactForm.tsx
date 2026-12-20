"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

interface ContactFormProps {
  lang: "en" | "id";
  telHref: string;
  phone: string;
  mailHref: string;
  email: string;
  waHref: string;
  waChat: string;
  ui: {
    formType: string;
    formOptions: string[];
    formName: string;
    formEmail: string;
    formPhone: string;
    optional: string;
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
  };
}

/**
 * Contact Inquiry Form rebuilt with shadcn/ui Input, Textarea, and Button.
 * Preserves exact field IDs/names, honeypot, /api/contact POST, GTM custom events,
 * and >= 16px input text (prevents iOS auto-zoom).
 */
export function ContactForm({
  lang,
  telHref,
  phone,
  mailHref,
  email,
  waHref,
  waChat,
  ui,
}: ContactFormProps) {
  const isId = lang === "id";
  const copy = isId
    ? {
        area: ["Nama vila atau area di Bali", "Portofolio vila atau area di Bali"],
        notes: [
          "Apa yang akan membuat ini berhasil bagi Anda?",
          "Berapa vila? Ceritakan properti uji coba.",
          "Tujuan lokakarya, waktu, dan preferensi aktivitas",
          "Yoga, gerak, privasi, atau waktu untuk beristirahat",
        ],
        missing: "Mohon isi nama, email, dan pesan singkat.",
        sending: "Mengirim…",
        pending: "Mengirim pertanyaan Retreat Partners Anda…",
        fail: "Kami tidak dapat mengirim pertanyaan Anda.",
        sent: "Terima kasih. Pertanyaan Retreat Partners Anda sudah sampai di meja Denpasar, dan kami akan membalas melalui email.",
        retry: "Kami tidak dapat mengirim pertanyaan Anda. Silakan coba lagi, atau tulis di WhatsApp.",
      }
    : {
        area: ["Villa name or area in Bali", "Villa portfolio or area in Bali"],
        notes: [
          "What would make this work for you?",
          "How many villas? Tell us about the pilot property.",
          "Workshop goals, timing and activity preferences",
          "Yoga, movement, privacy or time to rest",
        ],
        missing: "Please add your name, email and a short message.",
        sending: "Sending…",
        pending: "Sending your Retreat Partners inquiry…",
        fail: "We could not send your inquiry.",
        sent: "Thank you. Your Retreat Partners inquiry is with the Denpasar desk, and we’ll reply by email.",
        retry: "We could not send your inquiry. Please try again, or write on WhatsApp.",
      };

  const [typeIdx, setTypeIdx] = useState(0);
  const [name, setName] = useState("");
  const [addr, setAddr] = useState("");
  const [phoneVal, setPhoneVal] = useState("");
  const [place, setPlace] = useState("");
  const [dates, setDates] = useState("");
  const [guests, setGuests] = useState("");
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ text: string; state: "" | "pending" | "sent" | "error" }>({
    text: "",
    state: "",
  });

  useEffect(() => {
    const syncHash = () => {
      const idx = ({ "#villa-partners": 1, "#corporate-retreats": 2, "#private-wellness-retreats": 3 } as Record<string, number>)[
        window.location.hash
      ];
      if (idx !== undefined) setTypeIdx(idx);
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!name.trim() || !addr.trim() || !notes.trim()) {
      setStatus({ text: copy.missing, state: "error" });
      form.dispatchEvent(new CustomEvent("rp-form-error", { detail: { error_type: "validation" } }));
      return;
    }
    setSubmitting(true);
    setStatus({ text: copy.pending, state: "pending" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: addr.trim(),
          phone: phoneVal.trim(),
          area: place.trim(),
          dates: dates.trim(),
          groupSize: guests.trim(),
          type: ui.formOptions[typeIdx],
          message: notes.trim(),
          website: website.trim(),
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        setStatus({ text: result.error || copy.fail, state: "error" });
        form.dispatchEvent(new CustomEvent("rp-form-error", { detail: { error_type: "server" } }));
      } else {
        setName("");
        setAddr("");
        setPhoneVal("");
        setPlace("");
        setDates("");
        setGuests("");
        setNotes("");
        setWebsite("");
        setStatus({ text: copy.sent, state: "sent" });
        form.dispatchEvent(
          new CustomEvent("rp-form-success", { detail: { enquiry_type: ui.formOptions[typeIdx] } })
        );
      }
    } catch {
      setStatus({ text: copy.retry, state: "error" });
      form.dispatchEvent(new CustomEvent("rp-form-error", { detail: { error_type: "network" } }));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="rounded-2xl border border-[#11241d]/12 bg-[#fffef9] p-5 shadow-[var(--shadow-md)] sm:p-8">
      <form
        id="enquiry"
        name="contact_enquiry"
        method="post"
        action="/api/contact"
        noValidate
        onSubmit={handleSubmit}
        className="grid gap-4"
      >
        <label className="grid gap-1.5 text-[14px] font-semibold text-[#11241d]">
          <span>{ui.formType}</span>
          <select
            id="type"
            name="type"
            value={ui.formOptions[typeIdx]}
            onChange={(e) => setTypeIdx(e.target.selectedIndex)}
            className="min-h-[48px] w-full rounded-[10px] border border-[#72877a] bg-[#f6f2ea]/50 px-3.5 text-[16px] font-normal text-[#11241d] outline-none transition-shadow focus-visible:border-[#11241d] focus-visible:ring-2 focus-visible:ring-[#11241d]/20"
          >
            {ui.formOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>

        <label className="grid gap-1.5 text-[14px] font-semibold text-[#11241d]">
          <span>{ui.formName}</span>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            maxLength={75}
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-12 rounded-[10px] border-[#72877a] bg-[#f6f2ea]/50 px-3.5 text-[16px] font-normal"
          />
        </label>

        <label className="grid gap-1.5 text-[14px] font-semibold text-[#11241d]">
          <span>{ui.formEmail}</span>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={120}
            required
            value={addr}
            onChange={(e) => setAddr(e.target.value)}
            className="h-12 rounded-[10px] border-[#72877a] bg-[#f6f2ea]/50 px-3.5 text-[16px] font-normal"
          />
        </label>

        <label className="grid gap-1.5 text-[14px] font-semibold text-[#11241d]">
          <span>
            {ui.formPhone} <span className="font-normal text-[#42554c]">{ui.optional}</span>
          </span>
          <Input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={40}
            placeholder={ui.phonePh}
            value={phoneVal}
            onChange={(e) => setPhoneVal(e.target.value)}
            className="h-12 rounded-[10px] border-[#72877a] bg-[#f6f2ea]/50 px-3.5 text-[16px] font-normal"
          />
        </label>

        <label className="grid gap-1.5 text-[14px] font-semibold text-[#11241d]">
          <span id="area-label">{copy.area[typeIdx === 1 ? 1 : 0]}</span>
          <Input
            id="place"
            name="area"
            maxLength={140}
            placeholder={ui.areaPh}
            value={place}
            onChange={(e) => setPlace(e.target.value)}
            className="h-12 rounded-[10px] border-[#72877a] bg-[#f6f2ea]/50 px-3.5 text-[16px] font-normal"
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1.5 text-[14px] font-semibold text-[#11241d]">
            <span>{ui.dates}</span>
            <Input
              id="dates"
              name="dates"
              maxLength={80}
              placeholder={ui.datesPh}
              value={dates}
              onChange={(e) => setDates(e.target.value)}
              className="h-12 rounded-[10px] border-[#72877a] bg-[#f6f2ea]/50 px-3.5 text-[16px] font-normal"
            />
          </label>
          <label className="grid gap-1.5 text-[14px] font-semibold text-[#11241d]">
            <span>{ui.guests}</span>
            <Input
              id="guests"
              name="groupSize"
              type="number"
              inputMode="numeric"
              min={1}
              placeholder={ui.guestsPh}
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="h-12 rounded-[10px] border-[#72877a] bg-[#f6f2ea]/50 px-3.5 text-[16px] font-normal"
            />
          </label>
        </div>

        <label className="grid gap-1.5 text-[14px] font-semibold text-[#11241d]">
          <span>{ui.notes}</span>
          <Textarea
            id="notes"
            name="message"
            rows={4}
            maxLength={2000}
            required
            placeholder={copy.notes[typeIdx]}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="min-h-[116px] rounded-[10px] border-[#72877a] bg-[#f6f2ea]/50 p-3.5 text-[16px] font-normal"
          />
        </label>

        <div className="sr-only" aria-hidden="true">
          <label>
            {ui.website}
            <input
              id="website"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </label>
        </div>

        <small className="text-[13.5px] leading-[1.55] text-[#42554c]">
          {ui.formNote}
          <a href={telHref} className="font-semibold text-[#11241d] underline">
            {phone}
          </a>
          .
        </small>

        <Button
          type="submit"
          disabled={submitting}
          className="h-[52px] w-full rounded-full bg-[#11241d] px-7 text-[15px] font-semibold text-[#f6f2ea] hover:bg-[#1e3f32] sm:w-fit"
        >
          <span>{submitting ? copy.sending : ui.send}</span>
          <ArrowRight className="ml-2 h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
        </Button>

        <p
          id="form-status"
          role="status"
          aria-live="polite"
          tabIndex={-1}
          data-state={status.state}
          className={
            status.state === "sent"
              ? "min-h-[1.4em] text-[15px] font-medium text-[#1f6b3a]"
              : status.state === "error"
              ? "min-h-[1.4em] text-[15px] font-medium text-[#8a2f1f]"
              : "min-h-[1.4em] text-[15px] text-[#3d5348]"
          }
        >
          {status.text}
        </p>
      </form>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#11241d]/12 pt-4 text-[14px]">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-[#11241d] underline hover:text-[#1f8f4e]"
        >
          {waChat}
        </a>
        <a
          href={telHref}
          className="inline-flex min-h-[44px] items-center text-[#11241d] underline"
        >
          {phone}
        </a>
        <a
          href={mailHref}
          className="inline-flex min-h-[44px] items-center text-[#11241d] underline"
        >
          {email}
        </a>
      </div>
    </div>
  );
}
