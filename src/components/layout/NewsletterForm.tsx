"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { IconArrow, IconCheck } from "@/components/ui/Icons";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (state === "loading") return;
    setState("loading");
    try {
      const res = await fetch("/api/subscribers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, interest: "Studio insights" }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error ?? "Something went wrong");
      setState("done");
      setMessage("You're on the list. Expect build notes, not noise.");
      setEmail("");
    } catch (err) {
      setState("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <div className="w-full max-w-md">
      <form onSubmit={submit} className="flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] p-1.5 pl-5 focus-within:border-flame/60">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (state !== "idle") setState("idle");
          }}
          placeholder="your@email.com"
          aria-label="Email address"
          className="min-w-0 flex-1 bg-transparent text-sm text-warm placeholder:text-steel focus:outline-none"
        />
        <button
          type="submit"
          disabled={state === "loading"}
          className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full bg-flame text-void transition-transform duration-300 hover:scale-105 disabled:opacity-60"
          aria-label="Subscribe"
        >
          {state === "done" ? <IconCheck className="h-4 w-4" /> : <IconArrow className="h-4 w-4" />}
        </button>
      </form>
      <motion.p
        key={message}
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        className={`mt-2.5 pl-5 font-mono text-[10px] tracking-wide uppercase ${
          state === "error" ? "text-flame2" : "text-metal"
        }`}
      >
        {message || "Monthly build notes, teardowns & automation playbooks."}
      </motion.p>
    </div>
  );
}
