"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { IconShield } from "@/components/ui/Icons";

export function LogoutButton() {
  return (
    <button
      type="button"
      onClick={async () => {
        await fetch("/api/admin/login", { method: "DELETE" });
        window.location.reload();
      }}
      className="cursor-pointer rounded-full border border-white/12 px-4 py-2 font-mono text-[9px] tracking-[0.2em] text-metal uppercase transition-colors hover:border-flame hover:text-flame"
    >
      Lock dashboard
    </button>
  );
}

export default function AdminLogin({ hint }: { hint: string }) {
  const [key, setKey] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("loading");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key }),
    });
    const data = (await res.json()) as { ok?: boolean; error?: string };
    if (res.ok && data.ok) {
      window.location.reload();
      return;
    }
    setState("error");
    setError(data.error ?? "Incorrect studio key");
  }

  return (
    <div className="grid min-h-[70svh] place-items-center px-5 py-24">
      <motion.form
        onSubmit={submit}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="glass-strong w-full max-w-md rounded-[26px] p-8"
      >
        <span className="grid h-12 w-12 place-items-center rounded-2xl border border-flame/40 bg-flame/10 text-flame">
          <IconShield className="h-6 w-6" />
        </span>
        <h1 className="mt-6 font-display text-[1.7rem] font-bold uppercase">Studio dashboard</h1>
        <p className="mt-3 text-[0.9rem] leading-relaxed text-metal">
          Internal view of enquiries, subscribers and concept-project engagement. Enter the studio key to continue.
        </p>
        <label className="mt-7 block font-mono text-[9px] tracking-[0.26em] text-metal uppercase" htmlFor="key">
          Studio key
        </label>
        <input
          id="key"
          type="password"
          value={key}
          onChange={(e) => {
            setKey(e.target.value);
            setState("idle");
          }}
          placeholder="••••••••••••"
          className="mt-2 w-full rounded-2xl border border-white/12 bg-white/[0.03] px-4 py-3.5 text-[0.92rem] text-warm placeholder:text-steel focus:border-flame/70 focus:outline-none"
        />
        {state === "error" && <p className="mt-2 text-[0.78rem] text-flame2">{error}</p>}
        <button
          type="submit"
          disabled={state === "loading"}
          className="mt-6 w-full cursor-pointer rounded-full bg-flame px-6 py-3.5 text-[0.76rem] font-bold tracking-[0.18em] text-void uppercase transition-transform hover:scale-[1.01] disabled:opacity-70"
        >
          {state === "loading" ? "Verifying…" : "Unlock dashboard"}
        </button>
        <p className="mt-5 font-mono text-[9px] leading-relaxed tracking-[0.16em] text-steel uppercase">
          Configuration: {hint}
        </p>
      </motion.form>
    </div>
  );
}
