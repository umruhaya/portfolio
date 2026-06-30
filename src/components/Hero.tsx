import { useEffect, useRef, useState } from "react";
import { profile } from "../data/timeline";

/**
 * Hero — full-viewport intro with a faint dot grid and a cursor-followed
 * radial mask reveal of a brighter dot layer. Pure CSS + a tiny mousemove
 * handler; reduced-motion falls back to a static dot grid.
 */
export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState("");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      el.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, []);

  useEffect(() => {
    const update = () =>
      setNow(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Asia/Karachi",
        }).format(new Date()),
      );
    update();
    const t = setInterval(update, 30_000);
    return () => clearInterval(t);
  }, []);

  return (
    <header
      id="top"
      ref={ref}
      className="relative min-h-[100svh] flex flex-col justify-between px-[var(--gutter)] pt-8 pb-10 overflow-hidden"
      style={{ ["--mx" as string]: "50%", ["--my" as string]: "40%" }}
    >
      {/* dot grid layers */}
      <div className="dot-grid absolute inset-0 opacity-50" aria-hidden="true" />
      <div
        className="dot-grid absolute inset-0"
        aria-hidden="true"
        style={{
          opacity: 1,
          // brighten revealed dots via accent tint
          backgroundImage:
            "radial-gradient(rgba(233,180,76,0.55) 0.8px, transparent 0.9px)",
          maskImage:
            "radial-gradient(circle 180px at var(--mx) var(--my), #000 0%, transparent 72%)",
          WebkitMaskImage:
            "radial-gradient(circle 180px at var(--mx) var(--my), #000 0%, transparent 72%)",
        }}
      />

      {/* top status bar */}
      <div className="relative flex items-center justify-between mono">
        <span>{profile.site}</span>
        <span className="flex items-center gap-4">
          <a
            className="tag tag--accent"
            href="https://cdn.umernaeem.com/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download
          >
            résumé ↓ pdf
          </a>
          <span className="flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
            Lahore · {now || "--:--"} PKT
          </span>
        </span>
      </div>

      {/* centered headline */}
      <div className="relative flex-1 flex flex-col justify-center max-w-[var(--max-content)] mx-auto w-full">
        <p className="eyebrow mb-6">
          timeline.md · 2022 → present
        </p>

        <h1
          className="font-[var(--font-display)]"
          style={{
            fontSize: "var(--t-h1)",
            fontWeight: 300,
            lineHeight: 1.02,
            letterSpacing: "-0.03em",
          }}
        >
          <span className="text-[var(--text-hi)]">Umer Naeem.</span>
          <br />
          <span className="text-[var(--text-muted)]">
            Software engineer building{" "}
            <span className="text-[var(--accent)]">AI products</span>,
          </span>
          <br />
          <span className="text-[var(--text-muted)]">
            cloud infra &amp; the tooling around them.
          </span>
        </h1>

        <p
          className="mt-8 max-w-[52ch] text-[var(--text-muted)]"
          style={{ fontSize: "var(--t-body-sm)", lineHeight: 1.65 }}
        >
          A scrollable timeline of the work — latest first. Roles, products,
          hackathons and freelance, with the stack, impact and the trade-offs
          behind each one.
        </p>
      </div>

      {/* bottom dock */}
      <div className="relative flex items-end justify-between gap-6 flex-wrap">
        <div className="mono flex flex-col gap-1">
          <span className="text-[var(--text-subtle)]">scroll to read</span>
          <span className="text-[var(--text)]">↓ timeline</span>
        </div>
        <div className="flex flex-wrap gap-2">
          <a className="tag" href="#timeline">timeline</a>
          <a className="tag" href="#about">about</a>
          <a className="tag" href="#contact">contact ↗</a>
        </div>
      </div>
    </header>
  );
}
