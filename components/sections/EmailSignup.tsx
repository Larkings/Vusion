"use client";

import { useState, type FormEvent } from "react";
import Button from "@/components/ui/Button";

export default function EmailSignup() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email || !email.includes("@")) return;

    setStatus("loading");
    // Simulated submit for presentation
    setTimeout(() => setStatus("success"), 1000);
  }

  return (
    <section className="bg-vusion-black py-24 lg:py-28 border-t border-white/8">
      <div className="container-vusion">
        <div className="max-w-xl mx-auto text-center">
          <p className="label-overline mb-4">Stay in the Loop</p>

          <h2 className="font-monument text-3xl sm:text-4xl uppercase text-white mb-4">
            First Access.
            <br />
            Exclusive Drops.
          </h2>

          <p className="font-machina text-white/50 text-sm leading-relaxed mb-10">
            New IEM launches, artist collaborations, limited-run colourways.
            Be the first to know — no spam, ever.
          </p>

          {status === "success" ? (
            <div className="border border-vusion-red/30 bg-vusion-red/5 rounded-[20px] px-6 py-5">
              <p className="font-monument text-sm uppercase tracking-[0.15em] text-white">
                You're in. ✓
              </p>
              <p className="font-machina text-xs text-white/50 mt-1">
                Watch your inbox for the next drop.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-2"
              noValidate
            >
              <label htmlFor="email-signup" className="sr-only">
                Email address
              </label>
              <input
                id="email-signup"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="flex-1 bg-vusion-gray-900 border border-white/12 rounded-[20px] px-4 py-3 font-machina text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-vusion-red/60 transition-colors"
              />
              <Button
                type="submit"
                size="md"
                isLoading={status === "loading"}
                disabled={status === "loading"}
              >
                Subscribe
              </Button>
            </form>
          )}

          <p className="font-machina text-xs text-white/25 mt-4">
            By subscribing you agree to receive marketing emails. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  );
}
