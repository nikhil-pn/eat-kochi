"use client";

import { useEffect, useRef, useState } from "react";

const GOLD = "#f0a010";

type Platform = "x" | "linkedin";
type Status = "idle" | "submitting" | "success" | "error";

export default function WaitlistModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [platform, setPlatform] = useState<Platform>("x");
  const [handle, setHandle] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const nameRef = useRef<HTMLInputElement>(null);

  // Close on Escape + lock body scroll while the modal is open, and drop focus
  // into the first field.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => nameRef.current?.focus(), 60);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(t);
    };
  }, [open, onClose]);

  if (!open) return null;

  const submitting = status === "submitting";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;
    setStatus("submitting");
    setMessage("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          socialPlatform: platform,
          socialHandle: handle,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };
      if (res.ok) {
        setStatus("success");
        setMessage("You're on the list. We'll be in touch. 🎉");
      } else {
        setStatus("error");
        setMessage(data.error ?? "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  }

  const inputCls =
    "w-full rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/40 outline-none transition-colors focus:border-[#f0a010] focus:ring-2 focus:ring-[#f0a010]/30 md:text-base";

  return (
    <div
      className="fixed inset-0 z-[10001] flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Join the ethKochi waitlist"
    >
      <div className="animate-fade-in relative w-full max-w-md overflow-hidden rounded-2xl border border-white/15 bg-neutral-950/90 p-6 shadow-2xl backdrop-blur-xl md:p-8">
        {/* gold glow accent */}
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-30 blur-3xl"
          style={{ background: GOLD }}
        />

        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-colors hover:bg-white/15 hover:text-white"
        >
          ✕
        </button>

        {status === "success" ? (
          <div className="relative flex flex-col items-center gap-4 py-6 text-center">
            <div
              className="flex h-14 w-14 items-center justify-center rounded-full text-2xl text-black"
              style={{ background: GOLD }}
            >
              ✓
            </div>
            <h2 className="text-xl font-bold text-white">You&apos;re in!</h2>
            <p className="text-sm text-white/70">{message}</p>
            <button
              onClick={onClose}
              className="mt-2 rounded-full bg-[#f0a010] px-6 py-2.5 text-sm font-semibold text-black transition-all hover:bg-[#ffb733]"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="relative flex flex-col gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white">
                Join the{" "}
                <span style={{ color: GOLD }}>waitlist</span>
              </h2>
              <p className="mt-1 text-sm text-white/60">
                Be first to know when ethKochi drops.
              </p>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium uppercase tracking-wide text-white/50">
                Name
              </span>
              <input
                ref={nameRef}
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Satoshi Nakamoto"
                className={inputCls}
                disabled={submitting}
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium uppercase tracking-wide text-white/50">
                Email
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={inputCls}
                disabled={submitting}
              />
            </label>

            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-medium uppercase tracking-wide text-white/50">
                Social profile
              </span>
              {/* platform toggle */}
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { key: "x", label: "X (Twitter)" },
                    { key: "linkedin", label: "LinkedIn" },
                  ] as const
                ).map((p) => {
                  const active = platform === p.key;
                  return (
                    <button
                      key={p.key}
                      type="button"
                      onClick={() => setPlatform(p.key)}
                      disabled={submitting}
                      className={`rounded-lg border px-3 py-2 text-sm font-medium transition-all ${
                        active
                          ? "border-[#f0a010] bg-[#f0a010]/15 text-[#f0a010]"
                          : "border-white/15 bg-white/5 text-white/70 hover:bg-white/10"
                      }`}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>
              <input
                type="text"
                required
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                placeholder={
                  platform === "x" ? "@yourhandle" : "linkedin.com/in/you"
                }
                className={`${inputCls} mt-1`}
                disabled={submitting}
              />
            </div>

            {status === "error" && (
              <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="group relative mt-1 inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-[#f0a010] px-6 py-3 text-base font-semibold text-black shadow-lg shadow-[#f0a010]/30 transition-all hover:bg-[#ffb733] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting ? "Joining…" : "Join waitlist"}
              {!submitting && (
                <span className="transition-transform duration-300 ease-out group-hover:translate-x-1">
                  →
                </span>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
