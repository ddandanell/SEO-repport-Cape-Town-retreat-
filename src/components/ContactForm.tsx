"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  ADDON_KEYS,
  ADDON_LABELS,
  BOOKED_KEYS,
  BOOKED_LABELS,
  DEPOSIT_KEYS,
  DEPOSIT_LABELS,
  FOCUS_KEYS,
  FOCUS_LABELS,
  GROUP_KEYS,
  GROUP_LABELS,
  HASH_ORGANISER,
  LENGTH_KEYS,
  LENGTH_LABELS,
  MEAL_KEYS,
  MEAL_LABELS,
  ORGANISER_KEYS,
  ORGANISER_LABELS,
  ROOM_KEYS,
  ROOM_LABELS,
  isKey,
  parseAddonKeys,
  type AddonKey,
  type BookedKey,
  type DepositKey,
  type FocusKey,
  type GroupKey,
  type LengthKey,
  type MealKey,
  type OrganiserKey,
  type RoomKey,
} from "@/lib/enquiry-options";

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

const fieldClass =
  "h-12 rounded-[6px] border-[#11241d]/25 bg-[#f6f2ea]/45 px-3.5 text-[16px] font-normal text-[#11241d] focus-visible:border-[#11241d] focus-visible:ring-2 focus-visible:ring-[#11241d]/15";
const selectClass =
  "min-h-[48px] w-full rounded-[6px] border border-[#11241d]/25 bg-[#f6f2ea]/45 px-3.5 text-[16px] font-normal text-[#11241d] outline-none transition-shadow focus-visible:border-[#11241d] focus-visible:ring-2 focus-visible:ring-[#11241d]/15";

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
        area: "Nama vila atau area di Bali",
        areaVilla: "Portofolio vila atau area di Bali",
        notesPh: "Ceritakan kelompok, ruang, dan rencana Anda",
        missing: "Mohon isi nama, email, dan pesan singkat.",
        sending: "Mengirim…",
        pending: "Mengirim pertanyaan Retreat Partners Anda…",
        fail: "Kami tidak dapat mengirim pertanyaan Anda.",
        sent: "Terima kasih. Pesan Anda sudah sampai ke tim Retreat Partners, dan kami akan membalas melalui email.",
        retry: "Kami tidak dapat mengirim pertanyaan Anda. Silakan coba lagi, atau tulis di WhatsApp.",
        staff: "Tuan rumah atau staf yang juga perlu tempat tidur atau makan",
        staffPh: "Jika ada",
        deposit: "Apakah tamu sudah membayar deposit?",
        booked: "Apa yang sudah dipesan?",
        villaMatch:
          "Belum ada vila? Kami bekerja dengan beberapa perusahaan pengelola vila di Bali dan dapat membantu mencocokkan lokasi yang cocok untuk 6 sampai 25 tamu.",
        meals: "Makan dan kebutuhan diet",
        mealsNote: "Centang yang relevan.",
        allergiesPh: "Alergi atau catatan diet singkat",
        addons: "Operasional, gear & tambahan yang dipilih",
        addonsNote: "Dihitung sesuai budget Anda. Tidak ada harga tetap.",
        spend: "Target budget",
        spendPh: "Total, makan, atau staf",
        spendCovers: "Cakupan budget",
        spendCoversPh: "Makan, staf, mobil, atau gear",
        rooms: "Preferensi kamar",
        roomsPh: "Pilih jika sudah tahu",
        approver: "Siapa yang menyetujui?",
        approverPh: "Nama atau peran, jika sudah jelas",
        choose: "Pilih jika sudah tahu",
        fromBlueprint: "Dari brief operasional retreat Anda",
        paying: "Tamu yang membayar (6–25)",
        moreToggle: "Detail opsional: lokasi, makan, gear & tambahan",
        moreHint: "Tambahkan sekarang jika sudah tahu, atau kirim brief singkat di atas.",
        addedWord: "diisi",
      }
    : {
        area: "Villa name or area in Bali",
        areaVilla: "Villa portfolio or area in Bali",
        notesPh: "Share group type (company, mastermind, yoga, fitness, health, private), cars, laptops/AV, and villa status",
        missing: "Please add your name, email and a short message.",
        sending: "Sending…",
        pending: "Sending your Retreat Partners brief…",
        fail: "We could not send your inquiry.",
        sent: "Thank you. Your brief is with our Denpasar operations desk, and we will reply by email with next steps.",
        retry: "We could not send your inquiry. Please try again, or write on WhatsApp.",
        staff: "Hosts or staff who also need beds or meals",
        staffPh: "If any",
        deposit: "Have guests paid a deposit yet?",
        booked: "What is already booked?",
        villaMatch:
          "No villa yet? We work with villa management companies across Bali and can match a location for 6 to 25 guests.",
        meals: "Meals and dietary needs",
        mealsNote: "Tick what applies.",
        allergiesPh: "Allergies or a short dietary note",
        addons: "Selected operations, gear & add-ons",
        addonsNote: "Calculated around your budget. No fixed public prices.",
        spend: "Target budget",
        spendPh: "Total, food or staff cap",
        spendCovers: "What should it cover?",
        spendCoversPh: "Food, staff, cars, gear or all",
        rooms: "Room preference",
        roomsPh: "Choose if you already know",
        approver: "Who signs off or approves?",
        approverPh: "Name or role, if known",
        choose: "Choose if you already know",
        fromBlueprint: "From your retreat operations brief",
        paying: "Paying guests (6–25)",
        moreToggle: "Optional logistics, meals, gear & add-ons",
        moreHint: "Add details now if you have them, or send the short brief above.",
        addedWord: "added",
      };

  const [organiser, setOrganiser] = useState<OrganiserKey>("general");
  const [name, setName] = useState("");
  const [addr, setAddr] = useState("");
  const [phoneVal, setPhoneVal] = useState("");
  const [place, setPlace] = useState("");
  const [dates, setDates] = useState("");
  const [guests, setGuests] = useState("");
  const [staff, setStaff] = useState("");
  const [deposit, setDeposit] = useState<DepositKey | "">("");
  const [booked, setBooked] = useState<BookedKey | "">("");
  const [meals, setMeals] = useState<MealKey[]>([]);
  const [dietary, setDietary] = useState("");
  const [addons, setAddons] = useState<AddonKey[]>([]);
  const [spend, setSpend] = useState("");
  const [spendCovers, setSpendCovers] = useState("");
  const [rooms, setRooms] = useState<RoomKey | "">("");
  const [approver, setApprover] = useState("");
  const [focus, setFocus] = useState<FocusKey | "">("");
  const [length, setLength] = useState<LengthKey | "">("");
  const [groupBand, setGroupBand] = useState<GroupKey | "">("");
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState("");
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ text: string; state: "" | "pending" | "sent" | "error" }>({
    text: "",
    state: "",
  });

  useEffect(() => {
    const applyFromLocation = () => {
      const params = new URLSearchParams(window.location.search);
      const organiserParam = params.get("organiser") || "";
      if (isKey(organiserParam, ORGANISER_KEYS)) setOrganiser(organiserParam);
      else {
        const hashed = HASH_ORGANISER[window.location.hash];
        if (hashed) setOrganiser(hashed);
      }

      const groupParam = params.get("group") || "";
      const hasGroup = isKey(groupParam, GROUP_KEYS);
      if (hasGroup) setGroupBand(groupParam);

      const focusParam = params.get("focus") || "";
      const hasFocus = isKey(focusParam, FOCUS_KEYS);
      if (hasFocus) setFocus(focusParam);

      const lengthParam = params.get("length") || "";
      const hasLength = isKey(lengthParam, LENGTH_KEYS);
      if (hasLength) setLength(lengthParam);

      const addonParam = parseAddonKeys(params.get("addons"));
      if (addonParam.length) setAddons(addonParam);

      if (addonParam.length > 0 || hasGroup || hasFocus || hasLength) {
        setDetailsOpen(true);
      }
    };
    applyFromLocation();
    window.addEventListener("hashchange", applyFromLocation);
    window.addEventListener("popstate", applyFromLocation);
    return () => {
      window.removeEventListener("hashchange", applyFromLocation);
      window.removeEventListener("popstate", applyFromLocation);
    };
  }, []);

  const toggleMeal = (key: MealKey) => {
    setMeals((current) =>
      current.includes(key) ? current.filter((item) => item !== key) : MEAL_KEYS.filter((item) => item === key || current.includes(item))
    );
  };

  const toggleAddon = (key: AddonKey) => {
    setAddons((current) =>
      current.includes(key) ? current.filter((item) => item !== key) : ADDON_KEYS.filter((item) => item === key || current.includes(item))
    );
  };

  const resetForm = () => {
    setOrganiser("general");
    setName("");
    setAddr("");
    setPhoneVal("");
    setPlace("");
    setDates("");
    setGuests("");
    setStaff("");
    setDeposit("");
    setBooked("");
    setMeals([]);
    setDietary("");
    setAddons([]);
    setSpend("");
    setSpendCovers("");
    setRooms("");
    setApprover("");
    setFocus("");
    setLength("");
    setGroupBand("");
    setNotes("");
    setWebsite("");
  };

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
          payingGuests: guests.trim(),
          staffCount: staff.trim(),
          type: ORGANISER_LABELS[lang][organiser],
          organiserType: organiser,
          organiserLabel: ORGANISER_LABELS[lang][organiser],
          depositStage: deposit,
          bookedStatus: booked,
          meals,
          dietaryNotes: dietary.trim(),
          addons,
          spendLimit: spend.trim(),
          spendCovers: spendCovers.trim(),
          roomPreference: rooms,
          approver: approver.trim(),
          focus,
          length,
          groupBand,
          message: notes.trim(),
          website: website.trim(),
          lang,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        setStatus({ text: result.error || copy.fail, state: "error" });
        form.dispatchEvent(new CustomEvent("rp-form-error", { detail: { error_type: "server" } }));
      } else {
        resetForm();
        setStatus({ text: copy.sent, state: "sent" });
        form.dispatchEvent(
          new CustomEvent("rp-form-success", {
            detail: { enquiry_type: ORGANISER_LABELS[lang][organiser] },
          })
        );
      }
    } catch {
      setStatus({ text: copy.retry, state: "error" });
      form.dispatchEvent(new CustomEvent("rp-form-error", { detail: { error_type: "network" } }));
    } finally {
      setSubmitting(false);
    }
  };

  const blueprintBits = [
    groupBand ? (isId ? `Kelompok: ${GROUP_LABELS.id[groupBand]}` : `Group: ${GROUP_LABELS.en[groupBand]}`) : "",
    focus ? FOCUS_LABELS[lang][focus] : "",
    length ? LENGTH_LABELS[lang][length] : "",
  ].filter(Boolean);

  const optionalCount =
    (phoneVal.trim() ? 1 : 0) +
    (place.trim() ? 1 : 0) +
    (staff.trim() ? 1 : 0) +
    (deposit ? 1 : 0) +
    (booked ? 1 : 0) +
    meals.length +
    addons.length +
    (rooms ? 1 : 0) +
    (approver.trim() ? 1 : 0);

  const dynamicWaHref = useMemo(() => {
    const parts: string[] = [];
    if (organiser !== "general") parts.push(ORGANISER_LABELS[lang][organiser]);
    if (name.trim()) parts.push(isId ? `Nama: ${name.trim()}` : `Name: ${name.trim()}`);
    if (dates.trim()) parts.push(isId ? `Tanggal: ${dates.trim()}` : `Dates: ${dates.trim()}`);
    if (guests.trim()) parts.push(isId ? `Tamu: ${guests.trim()}` : `Guests: ${guests.trim()}`);
    if (spend.trim()) parts.push(isId ? `Budget: ${spend.trim()}` : `Budget: ${spend.trim()}`);
    if (place.trim()) parts.push(isId ? `Area/Vila: ${place.trim()}` : `Villa/Area: ${place.trim()}`);
    if (addons.length) parts.push(`${isId ? "Tambahan" : "Add-ons"}: ${addons.map((k) => ADDON_LABELS[lang][k]).join(", ")}`);
    if (notes.trim()) parts.push(notes.trim().slice(0, 260));
    if (parts.length === 0) return waHref;
    const prefix = isId
      ? "[Retreat Partners] Halo Retreat Partners (retreatpartners.id), ini brief operasional Bali saya: "
      : "[Retreat Partners] Hi Retreat Partners (retreatpartners.id), here is my Bali retreat brief: ";
    return `https://wa.me/6289674072020?text=${encodeURIComponent(prefix + parts.join(" | "))}`;
  }, [addons, dates, guests, isId, lang, name, notes, organiser, place, spend, waHref]);

  return (
    <div className="rounded-[4px] border border-[#11241d]/14 border-t-2 border-t-[#11241d] bg-[#fffef9] p-5 shadow-[var(--shadow-sm)] sm:p-8">
      <form
        id="enquiry"
        name="contact_enquiry"
        method="post"
        action="/api/contact"
        noValidate
        onSubmit={handleSubmit}
        className="grid gap-4"
      >
        {blueprintBits.length > 0 && (
          <p className="border-l-2 border-[#224e3e] bg-[#f6f2ea]/75 px-3.5 py-2.5 text-[14px] leading-[1.5] text-[#2c3f37]">
            <strong className="font-semibold text-[#11241d]">{copy.fromBlueprint}: </strong>
            {blueprintBits.join(" · ")}
          </p>
        )}

        <label className="grid gap-1.5 text-[14px] font-semibold text-[#11241d]">
          <span>{ui.formType}</span>
          <select
            id="type"
            name="type"
            value={organiser}
            onChange={(e) => setOrganiser(e.target.value as OrganiserKey)}
            className={selectClass}
          >
            {ORGANISER_KEYS.map((key) => (
              <option key={key} value={key}>
                {ORGANISER_LABELS[lang][key]}
              </option>
            ))}
          </select>
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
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
              className={fieldClass}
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
              className={fieldClass}
            />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1.5 text-[14px] font-semibold text-[#11241d]">
            <span>
              {ui.dates} <span className="font-normal text-[#42554c]">{ui.optional}</span>
            </span>
            <Input
              id="dates"
              name="dates"
              maxLength={80}
              placeholder={ui.datesPh}
              value={dates}
              onChange={(e) => setDates(e.target.value)}
              className={fieldClass}
            />
          </label>
          <label className="grid gap-1.5 text-[14px] font-semibold text-[#11241d]">
            <span>
              {copy.paying} <span className="font-normal text-[#42554c]">{ui.optional}</span>
            </span>
            <Input
              id="guests"
              name="groupSize"
              type="number"
              inputMode="numeric"
              min={6}
              max={25}
              placeholder={ui.guestsPh}
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className={fieldClass}
            />
          </label>
        </div>

        <div className="grid items-end gap-4 sm:grid-cols-2">
          <label className="grid gap-1.5 text-[14px] font-semibold text-[#11241d]">
            <span>
              {copy.spend} <span className="font-normal text-[#42554c]">{ui.optional}</span>
            </span>
            <Input
              id="spend"
              name="spendLimit"
              maxLength={80}
              placeholder={copy.spendPh}
              value={spend}
              onChange={(e) => setSpend(e.target.value)}
              className={fieldClass}
            />
          </label>
          <label className="grid gap-1.5 text-[14px] font-semibold text-[#11241d]">
            <span>
              {copy.spendCovers} <span className="font-normal text-[#42554c]">{ui.optional}</span>
            </span>
            <Input
              id="spend-covers"
              name="spendCovers"
              maxLength={120}
              placeholder={copy.spendCoversPh}
              value={spendCovers}
              onChange={(e) => setSpendCovers(e.target.value)}
              className={fieldClass}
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
            placeholder={copy.notesPh}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="min-h-[116px] rounded-[6px] border-[#11241d]/25 bg-[#f6f2ea]/45 p-3.5 text-[16px] font-normal text-[#11241d] focus-visible:border-[#11241d] focus-visible:ring-2 focus-visible:ring-[#11241d]/15"
          />
        </label>

        {/* Progressive disclosure for secondary qualification details */}
        <div className="border-y border-[#11241d]/14 py-1">
          <button
            type="button"
            aria-expanded={detailsOpen}
            aria-controls="optional-brief-details"
            onClick={() => setDetailsOpen((open) => !open)}
            className="flex min-h-[48px] w-full items-center justify-between gap-4 py-2.5 text-left transition-colors hover:text-[#224e3e]"
          >
            <div>
              <span className="block text-[14px] font-semibold text-[#11241d]">
                {copy.moreToggle}
                {optionalCount > 0 && (
                  <span className="ml-2 font-mono text-[12px] font-medium text-[#224e3e]">
                    ({optionalCount} {copy.addedWord})
                  </span>
                )}
              </span>
              <span className="block text-[13px] font-normal text-[#42554c]">{copy.moreHint}</span>
            </div>
            <ChevronDown
              className={`h-4 w-4 shrink-0 text-[#11241d] transition-transform duration-200 ${detailsOpen ? "rotate-180" : ""}`}
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </button>

          {detailsOpen && (
            <div id="optional-brief-details" className="grid gap-4 pb-4 pt-3">
              <div className="grid gap-4 sm:grid-cols-2">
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
                    className={fieldClass}
                  />
                </label>

                <label className="grid gap-1.5 text-[14px] font-semibold text-[#11241d]">
                  <span id="area-label">
                    {organiser === "villa" ? copy.areaVilla : copy.area}{" "}
                    <span className="font-normal text-[#42554c]">{ui.optional}</span>
                  </span>
                  <Input
                    id="place"
                    name="area"
                    maxLength={140}
                    placeholder={ui.areaPh}
                    value={place}
                    onChange={(e) => setPlace(e.target.value)}
                    className={fieldClass}
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5 text-[14px] font-semibold text-[#11241d]">
                  <span>
                    {copy.staff} <span className="font-normal text-[#42554c]">{ui.optional}</span>
                  </span>
                  <Input
                    id="staff"
                    name="staffCount"
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={20}
                    placeholder={copy.staffPh}
                    value={staff}
                    onChange={(e) => setStaff(e.target.value)}
                    className={fieldClass}
                  />
                </label>

                <label className="grid gap-1.5 text-[14px] font-semibold text-[#11241d]">
                  <span>
                    {copy.rooms} <span className="font-normal text-[#42554c]">{ui.optional}</span>
                  </span>
                  <select
                    id="rooms"
                    name="roomPreference"
                    value={rooms}
                    onChange={(e) => setRooms(e.target.value as RoomKey | "")}
                    className={selectClass}
                  >
                    <option value="">{copy.roomsPh}</option>
                    {ROOM_KEYS.map((key) => (
                      <option key={key} value={key}>
                        {ROOM_LABELS[lang][key]}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5 text-[14px] font-semibold text-[#11241d]">
                  <span>
                    {copy.deposit} <span className="font-normal text-[#42554c]">{ui.optional}</span>
                  </span>
                  <select
                    id="deposit"
                    name="depositStage"
                    value={deposit}
                    onChange={(e) => setDeposit(e.target.value as DepositKey | "")}
                    className={selectClass}
                  >
                    <option value="">{copy.choose}</option>
                    {DEPOSIT_KEYS.map((key) => (
                      <option key={key} value={key}>
                        {DEPOSIT_LABELS[lang][key]}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="grid gap-1.5 text-[14px] font-semibold text-[#11241d]">
                  <span>
                    {copy.booked} <span className="font-normal text-[#42554c]">{ui.optional}</span>
                  </span>
                  <select
                    id="booked"
                    name="bookedStatus"
                    value={booked}
                    onChange={(e) => {
                      const next = e.target.value as BookedKey | "";
                      setBooked(next);
                      if (next === "match") {
                        setAddons((current) =>
                          current.includes("villa-match") ? current : ["villa-match", ...current]
                        );
                      }
                    }}
                    className={selectClass}
                  >
                    <option value="">{copy.choose}</option>
                    {BOOKED_KEYS.map((key) => (
                      <option key={key} value={key}>
                        {BOOKED_LABELS[lang][key]}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {(booked === "nothing" || booked === "match") && (
                <p className="border-l-2 border-[#224e3e] bg-[#f6f2ea]/75 px-3.5 py-2.5 text-[14px] leading-[1.5] text-[#2c3f37]">
                  {copy.villaMatch}
                </p>
              )}

              <fieldset className="grid gap-2">
                <legend className="text-[14px] font-semibold text-[#11241d]">
                  {copy.meals} <span className="font-normal text-[#42554c]">{ui.optional}</span>
                </legend>
                <p className="text-[13px] font-normal text-[#42554c]">{copy.mealsNote}</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {MEAL_KEYS.map((key) => (
                    <label
                      key={key}
                      className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-[6px] border border-[#11241d]/20 bg-[#f6f2ea]/40 px-3 py-2 text-[14px] font-normal text-[#11241d]"
                    >
                      <input
                        type="checkbox"
                        className="h-4 w-4 accent-[#11241d]"
                        checked={meals.includes(key)}
                        onChange={() => toggleMeal(key)}
                      />
                      <span>{MEAL_LABELS[lang][key]}</span>
                    </label>
                  ))}
                </div>
                {meals.includes("allergies") && (
                  <Input
                    id="dietary"
                    name="dietaryNotes"
                    maxLength={180}
                    placeholder={copy.allergiesPh}
                    value={dietary}
                    onChange={(e) => setDietary(e.target.value)}
                    className={fieldClass}
                  />
                )}
              </fieldset>

              <fieldset className="grid gap-2">
                <legend className="text-[14px] font-semibold text-[#11241d]">
                  {copy.addons} <span className="font-normal text-[#42554c]">{ui.optional}</span>
                </legend>
                <p className="text-[13px] font-normal text-[#42554c]">{copy.addonsNote}</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {ADDON_KEYS.map((key) => (
                    <label
                      key={key}
                      className="flex min-h-[44px] cursor-pointer items-start gap-2.5 rounded-[6px] border border-[#11241d]/20 bg-[#f6f2ea]/40 px-3 py-2 text-[14px] font-normal leading-[1.4] text-[#11241d]"
                    >
                      <input
                        type="checkbox"
                        className="mt-1 h-4 w-4 shrink-0 accent-[#11241d]"
                        checked={addons.includes(key)}
                        onChange={() => toggleAddon(key)}
                      />
                      <span>{ADDON_LABELS[lang][key]}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <label className="grid gap-1.5 text-[14px] font-semibold text-[#11241d]">
                <span>
                  {copy.approver} <span className="font-normal text-[#42554c]">{ui.optional}</span>
                </span>
                <Input
                  id="approver"
                  name="approver"
                  maxLength={80}
                  placeholder={copy.approverPh}
                  value={approver}
                  onChange={(e) => setApprover(e.target.value)}
                  className={fieldClass}
                />
              </label>
            </div>
          )}
        </div>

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
          href={dynamicWaHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-[#11241d] underline hover:text-[#1f8f4e]"
        >
          {waChat}
        </a>
        <a href={telHref} className="inline-flex min-h-[44px] items-center text-[#11241d] underline">
          {phone}
        </a>
        <a href={mailHref} className="inline-flex min-h-[44px] items-center text-[#11241d] underline">
          {email}
        </a>
      </div>
    </div>
  );
}
