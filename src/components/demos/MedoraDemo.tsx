"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { DemoWindow } from "@/components/demos/kit";
import { IconCheck, IconClock, IconPulse, IconUsers } from "@/components/ui/Icons";

const INK = "#1d2321";
const MUTED = "#6c7570";
const TEAL = "#2f8f7d";
const SURFACE = "#ffffff";
const BG = "#f7f5f2";

const DEPARTMENTS = [
  { id: "cardio", name: "Cardiology", icon: "♥", note: "Heart & circulation" },
  { id: "derma", name: "Dermatology", icon: "◐", note: "Skin & allergies" },
  { id: "paeds", name: "Paediatrics", icon: "✦", note: "Infants to 16" },
  { id: "ortho", name: "Orthopaedics", icon: "⌇", note: "Bones & joints" },
  { id: "neuro", name: "Neurology", icon: "≋", note: "Brain & nerves" },
  { id: "general", name: "General Medicine", icon: "✚", note: "Everyday care" },
];

type Doctor = {
  id: string;
  name: string;
  dept: string;
  title: string;
  languages: string;
  rating: number;
  fee: number;
  next: string;
  initials: string;
};

const DOCTORS: Doctor[] = [
  { id: "d1", name: "Dr. Iman Okafor", dept: "cardio", title: "Consultant Cardiologist", languages: "EN · FR", rating: 4.9, fee: 120, next: "Today, 16:30", initials: "IO" },
  { id: "d2", name: "Dr. Ravi Anand", dept: "cardio", title: "Interventional Cardiology", languages: "EN · HI", rating: 4.8, fee: 140, next: "Tomorrow, 10:00", initials: "RA" },
  { id: "d3", name: "Dr. Lena Fischer", dept: "derma", title: "Dermatologist", languages: "EN · DE", rating: 4.7, fee: 95, next: "Today, 18:00", initials: "LF" },
  { id: "d4", name: "Dr. Samuel Adeyemi", dept: "paeds", title: "Paediatrician", languages: "EN · YO", rating: 4.9, fee: 85, next: "Tomorrow, 09:30", initials: "SA" },
  { id: "d5", name: "Dr. Marta Kowalski", dept: "ortho", title: "Orthopaedic Surgeon", languages: "EN · PL", rating: 4.8, fee: 150, next: "Thu, 11:15", initials: "MK" },
  { id: "d6", name: "Dr. Yusuf Haddad", dept: "neuro", title: "Neurologist", languages: "EN · AR", rating: 4.9, fee: 160, next: "Wed, 14:00", initials: "YH" },
  { id: "d7", name: "Dr. Grace Mbeki", dept: "general", title: "General Physician", languages: "EN · SW", rating: 4.6, fee: 60, next: "Today, 15:00", initials: "GM" },
];

const DAYS = ["Mon 14", "Tue 15", "Wed 16", "Thu 17", "Fri 18"];
const SLOTS = ["09:00", "09:45", "10:30", "11:15", "14:00", "15:30", "16:30", "18:00"];
const UNAVAILABLE = new Set(["Mon 14|10:30", "Tue 15|14:00", "Wed 16|09:00", "Thu 17|16:30"]);

type Step = 0 | 1 | 2 | 3;

export default function MedoraDemo() {
  const [step, setStep] = useState<Step>(0);
  const [dept, setDept] = useState<string | null>(null);
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [day, setDay] = useState(DAYS[0]);
  const [slot, setSlot] = useState<string | null>(null);
  const [mode, setMode] = useState<"in-person" | "video">("in-person");
  const [ref_, setRef] = useState("");

  const doctors = useMemo(() => DOCTORS.filter((d) => d.dept === dept), [dept]);
  const deptName = DEPARTMENTS.find((d) => d.id === dept)?.name ?? "";

  function reset() {
    setStep(0);
    setDept(null);
    setDoctor(null);
    setSlot(null);
    setRef("");
  }

  function confirm() {
    setRef(`MED-${Math.floor(100000 + Math.random() * 899999)}`);
    setStep(3);
  }

  const chip = (active: boolean) =>
    `cursor-pointer rounded-full border px-3.5 py-2 text-[0.74rem] font-semibold transition-all ${
      active ? "border-transparent text-white shadow-sm" : "border-black/12 bg-white text-[#4a534e] hover:border-black/30"
    }`;

  return (
    <DemoWindow url="medora.care/book" accent="#7fc8b8" badge="Booking flow">
      <div className="min-h-[560px] p-4 sm:p-5" style={{ background: BG, color: INK }}>
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl" style={{ background: TEAL }}>
              <IconPulse className="h-5 w-5 text-white" />
            </span>
            <div>
              <p className="font-display text-[1rem] font-bold" style={{ color: INK }}>
                Medora Care
              </p>
              <p className="font-mono text-[8px] tracking-[0.2em] uppercase" style={{ color: MUTED }}>
                Patient booking · demo
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {(["in-person", "video"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className="rounded-full border px-3 py-1.5 font-mono text-[8.5px] tracking-[0.16em] uppercase transition-colors"
                style={{
                  borderColor: mode === m ? TEAL : "rgba(0,0,0,0.12)",
                  background: mode === m ? TEAL : "transparent",
                  color: mode === m ? "#fff" : MUTED,
                }}
              >
                {m === "in-person" ? "In person" : "Video consult"}
              </button>
            ))}
          </div>
        </div>

        {/* Progress */}
        <div className="mt-5 flex items-center gap-2">
          {["Department", "Practitioner", "Date & time", "Confirmed"].map((label, i) => {
            const state = i < step ? "done" : i === step ? "active" : "todo";
            return (
              <div key={label} className="flex flex-1 items-center gap-2">
                <span
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-full font-mono text-[10px] font-bold transition-colors"
                  style={{
                    background: state === "todo" ? "rgba(0,0,0,0.06)" : TEAL,
                    color: state === "todo" ? MUTED : "#fff",
                  }}
                >
                  {state === "done" ? <IconCheck className="h-3.5 w-3.5" /> : i + 1}
                </span>
                <span className="hidden font-mono text-[8.5px] tracking-[0.14em] uppercase sm:block" style={{ color: state === "todo" ? MUTED : INK }}>
                  {label}
                </span>
                {i < 3 && <span className="h-px flex-1" style={{ background: i < step ? TEAL : "rgba(0,0,0,0.1)" }} />}
              </div>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6"
          >
            {step === 0 && (
              <div>
                <h3 className="font-display text-[1.4rem] font-bold" style={{ color: INK }}>
                  What do you need help with?
                </h3>
                <p className="mt-1.5 text-[0.85rem]" style={{ color: MUTED }}>
                  Choose a department — we&apos;ll show practitioners with availability this week.
                </p>
                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {DEPARTMENTS.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => {
                        setDept(d.id);
                        setDoctor(null);
                        setStep(1);
                      }}
                      className="group cursor-pointer rounded-2xl border p-4 text-left transition-all hover:-translate-y-0.5"
                      style={{ borderColor: dept === d.id ? TEAL : "rgba(0,0,0,0.1)", background: SURFACE }}
                    >
                      <span
                        className="grid h-9 w-9 place-items-center rounded-xl text-[1rem]"
                        style={{ background: `${TEAL}14`, color: TEAL }}
                      >
                        {d.icon}
                      </span>
                      <p className="mt-3 text-[0.9rem] font-bold" style={{ color: INK }}>
                        {d.name}
                      </p>
                      <p className="mt-1 text-[0.76rem]" style={{ color: MUTED }}>
                        {d.note}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-[1.4rem] font-bold" style={{ color: INK }}>
                      {deptName} practitioners
                    </h3>
                    <p className="mt-1.5 text-[0.85rem]" style={{ color: MUTED }}>
                      {doctors.length} available · {mode === "video" ? "video consult" : "in-person visit"}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(0)}
                    className="cursor-pointer rounded-full border px-4 py-2 font-mono text-[8.5px] tracking-[0.16em] uppercase"
                    style={{ borderColor: "rgba(0,0,0,0.14)", color: MUTED }}
                  >
                    ← Change department
                  </button>
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {doctors.map((d) => (
                    <div key={d.id} className="rounded-2xl border p-4" style={{ borderColor: "rgba(0,0,0,0.1)", background: SURFACE }}>
                      <div className="flex items-start gap-3">
                        <span
                          className="grid h-12 w-12 shrink-0 place-items-center rounded-full font-display text-sm font-bold text-white"
                          style={{ background: TEAL }}
                        >
                          {d.initials}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-[0.95rem] font-bold" style={{ color: INK }}>
                            {d.name}
                          </p>
                          <p className="text-[0.78rem]" style={{ color: MUTED }}>
                            {d.title}
                          </p>
                          <div className="mt-2 flex flex-wrap items-center gap-2 font-mono text-[8.5px] tracking-[0.12em] uppercase" style={{ color: MUTED }}>
                            <span>★ {d.rating.toFixed(1)}</span>
                            <span>·</span>
                            <span>{d.languages}</span>
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 flex items-center justify-between gap-3 border-t pt-3" style={{ borderColor: "rgba(0,0,0,0.08)" }}>
                        <span className="inline-flex items-center gap-1.5 text-[0.78rem]" style={{ color: TEAL }}>
                          <IconClock className="h-3.5 w-3.5" /> {d.next}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setDoctor(d);
                            setStep(2);
                          }}
                          className="cursor-pointer rounded-full px-4 py-2 text-[0.72rem] font-bold tracking-[0.14em] text-white uppercase transition-transform hover:scale-[1.03]"
                          style={{ background: TEAL }}
                        >
                          Select · ${d.fee}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && doctor && (
              <div>
                <h3 className="font-display text-[1.4rem] font-bold" style={{ color: INK }}>
                  Pick a time with {doctor.name.split(" ")[1]}
                </h3>
                <p className="mt-1.5 text-[0.85rem]" style={{ color: MUTED }}>
                  {deptName} · {mode === "video" ? "Secure video consult" : "In-person at Medora Clinic"} · 30 minutes · ${doctor.fee}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {DAYS.map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => {
                        setDay(d);
                        setSlot(null);
                      }}
                      className={chip(day === d)}
                      style={day === d ? { background: TEAL } : undefined}
                    >
                      {d}
                    </button>
                  ))}
                </div>
                <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-8">
                  {SLOTS.map((s) => {
                    const unavailable = UNAVAILABLE.has(`${day}|${s}`);
                    const active = slot === s;
                    return (
                      <button
                        key={s}
                        type="button"
                        disabled={unavailable}
                        onClick={() => setSlot(s)}
                        className="cursor-pointer rounded-xl border py-2.5 font-mono text-[0.76rem] transition-all disabled:cursor-not-allowed disabled:opacity-40"
                        style={{
                          borderColor: active ? TEAL : "rgba(0,0,0,0.1)",
                          background: active ? TEAL : SURFACE,
                          color: active ? "#fff" : INK,
                        }}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => slot && confirm()}
                    disabled={!slot}
                    className="cursor-pointer rounded-full px-6 py-3 text-[0.74rem] font-bold tracking-[0.16em] text-white uppercase transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-40"
                    style={{ background: TEAL }}
                  >
                    Confirm appointment
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="cursor-pointer rounded-full border px-5 py-3 text-[0.72rem] font-bold tracking-[0.14em] uppercase"
                    style={{ borderColor: "rgba(0,0,0,0.14)", color: MUTED }}
                  >
                    Back
                  </button>
                  {!slot && (
                    <span className="font-mono text-[8.5px] tracking-[0.16em] uppercase" style={{ color: MUTED }}>
                      Select a slot to continue
                    </span>
                  )}
                </div>
              </div>
            )}

            {step === 3 && doctor && (
              <div className="mx-auto max-w-lg rounded-3xl border p-7 text-center" style={{ borderColor: "rgba(0,0,0,0.1)", background: SURFACE }}>
                <motion.span
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 240, damping: 18 }}
                  className="mx-auto grid h-16 w-16 place-items-center rounded-full text-white"
                  style={{ background: TEAL }}
                >
                  <IconCheck className="h-8 w-8" />
                </motion.span>
                <h3 className="mt-5 font-display text-[1.5rem] font-bold" style={{ color: INK }}>
                  Appointment confirmed
                </h3>
                <p className="mt-2 text-[0.86rem]" style={{ color: MUTED }}>
                  A calendar invite and preparation notes have been sent to the patient dashboard.
                </p>
                <dl className="mt-6 grid gap-px overflow-hidden rounded-2xl border text-left" style={{ borderColor: "rgba(0,0,0,0.1)", background: "rgba(0,0,0,0.06)" }}>
                  {[
                    { k: "Practitioner", v: `${doctor.name} — ${doctor.title}` },
                    { k: "Department", v: deptName },
                    { k: "When", v: `${day} at ${slot}` },
                    { k: "Mode", v: mode === "video" ? "Secure video consult" : "In-person · Medora Clinic" },
                    { k: "Consultation fee", v: `$${doctor.fee}` },
                    { k: "Reference", v: ref_ },
                  ].map((row) => (
                    <div key={row.k} className="flex items-center justify-between gap-4 px-4 py-3" style={{ background: SURFACE }}>
                      <dt className="font-mono text-[8.5px] tracking-[0.18em] uppercase" style={{ color: MUTED }}>
                        {row.k}
                      </dt>
                      <dd className="text-right text-[0.82rem] font-semibold" style={{ color: INK }}>
                        {row.v}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={reset}
                    className="cursor-pointer rounded-full px-5 py-3 text-[0.72rem] font-bold tracking-[0.14em] text-white uppercase"
                    style={{ background: TEAL }}
                  >
                    Book another
                  </button>
                  <span
                    className="inline-flex items-center gap-2 rounded-full border px-5 py-3 text-[0.72rem] font-bold tracking-[0.14em] uppercase"
                    style={{ borderColor: "rgba(0,0,0,0.14)", color: MUTED }}
                  >
                    <IconUsers className="h-4 w-4" /> Added to dashboard
                  </span>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <p className="mt-8 text-center font-mono text-[8px] tracking-[0.18em] uppercase" style={{ color: MUTED }}>
          Fictional practitioners & demonstration data · no real medical service
        </p>
      </div>
    </DemoWindow>
  );
}
