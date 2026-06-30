import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from "framer-motion";
import type { TimelineEntry, Tag } from "../data/timeline";
import { timeline } from "../data/timeline";

const KIND_LABEL: Record<TimelineEntry["kind"], string> = {
  role: "role",
  project: "project",
  education: "edu",
  milestone: "milestone",
};

const KIND_DOT: Record<TimelineEntry["kind"], string> = {
  role: "var(--accent-cool)",
  project: "var(--accent)",
  education: "var(--text-muted)",
  milestone: "var(--accent-warm)",
};

function TagChip({ tag }: { tag: Tag }) {
  const cls = tag.tone ? `tag tag--${tag.tone}` : "tag";
  return <span className={cls}>{tag.label}</span>;
}

function EntryRow({
  entry,
  active,
  index,
  onRef,
}: {
  entry: TimelineEntry;
  active: boolean;
  index: number;
  onRef: (el: HTMLDivElement | null) => void;
}) {
  return (
    <div
      ref={onRef}
      data-id={entry.id}
      className="relative pl-8 md:pl-10 pb-12 last:pb-0"
      style={{ transition: "opacity 300ms var(--ease-out)" }}
      data-active={active}
    >
      {/* node */}
      <span
        className="absolute top-1.5 -translate-x-1/2 grid place-items-center"
        style={{ left: "var(--timeline-rail-x)", width: 18, height: 18 }}
      >
        <span
          className="block rounded-full transition-all"
          style={{
            width: active ? 11 : 7,
            height: active ? 11 : 7,
            background: active ? KIND_DOT[entry.kind] : "var(--text-faint)",
            boxShadow: active ? `0 0 0 4px rgba(245,240,232,0.06)` : "none",
          }}
        />
      </span>

      <div
        className="mono mb-2 flex items-center gap-3 flex-wrap"
        style={{ color: active ? "var(--text)" : "var(--text-subtle)" }}
      >
        <span>{String(index + 1).padStart(2, "0")}</span>
        <span style={{ color: KIND_DOT[entry.kind] }}>●</span>
        <span>{KIND_LABEL[entry.kind]}</span>
        <span style={{ color: "var(--text-faint)" }}>·</span>
        <span>{entry.period}</span>
        {entry.type && (
          <>
            <span style={{ color: "var(--text-faint)" }}>·</span>
            <span>{entry.type}</span>
          </>
        )}
      </div>

      <h3
        className="transition-colors"
        style={{
          fontSize: "var(--t-h3)",
          color: active ? "var(--text-hi)" : "var(--text)",
        }}
      >
        {entry.title}
      </h3>

      {entry.org && (
        <p className="mono mt-1" style={{ color: "var(--text-muted)" }}>
          {entry.org}
          {entry.parentRole ? ` — ${entry.parentRole}` : ""}
        </p>
      )}

      {entry.impact && (
        <div className="mt-3">
          <span className="tag tag--accent">★ {entry.impact}</span>
        </div>
      )}

      <p
        className="mt-3 max-w-[60ch]"
        style={{ color: "var(--text-muted)", fontSize: "var(--t-body-sm)" }}
      >
        {entry.summary}
      </p>

      {/* inline bullets — visible on mobile, hidden on md+ where sticky panel shows them */}
      {entry.bullets && entry.bullets.length > 0 && (
        <ul className="mt-4 flex flex-col gap-2 md:hidden">
          {entry.bullets.map((b, i) => (
            <li
              key={i}
              className="flex gap-2"
              style={{ color: "var(--text-muted)", fontSize: "var(--t-body-sm)" }}
            >
              <span style={{ color: "var(--accent)" }}>✓</span>
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}

      {entry.tags && entry.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {entry.tags.map((t) => (
            <TagChip key={t.label} tag={t} />
          ))}
        </div>
      )}
    </div>
  );
}

function DetailPanel({ entry }: { entry: TimelineEntry }) {
  return (
    <motion.div
      key={entry.id}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="glass p-6 md:p-7 flex flex-col gap-5"
    >
      {/* editor-style header */}
      <div className="flex items-center justify-between mono pb-3" style={{ borderBottom: "0.5px solid var(--border-faint)" }}>
        <span style={{ color: "var(--text-muted)" }}>{entry.id}.md</span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full" style={{ background: "var(--accent-warm)" }} />
          <span className="w-2 h-2 rounded-full" style={{ background: "var(--accent)" }} />
          <span className="w-2 h-2 rounded-full" style={{ background: "var(--accent-cool)" }} />
        </span>
      </div>

      <div>
        <div className="mono mb-1" style={{ color: "var(--text-subtle)" }}>
          {entry.kind} · {entry.period}
        </div>
        <h4 style={{ fontSize: "1.4rem", lineHeight: 1.15, color: "var(--text-hi)" }}>
          {entry.title}
        </h4>
        {entry.org && (
          <p className="mono mt-1" style={{ color: "var(--text-muted)" }}>
            {entry.org}
          </p>
        )}
      </div>

      {entry.impact && (
        <div className="tag tag--accent self-start">★ {entry.impact}</div>
      )}

      {entry.bullets && entry.bullets.length > 0 && (
        <ul className="flex flex-col gap-3">
          {entry.bullets.map((b, i) => (
            <li key={i} className="flex gap-2.5" style={{ fontSize: "var(--t-body-sm)", color: "var(--text)" }}>
              <span style={{ color: "var(--accent)" }}>✓</span>
              <span style={{ lineHeight: 1.55 }}>{b}</span>
            </li>
          ))}
        </ul>
      )}

      {entry.links && entry.links.length > 0 && (
        <div className="flex flex-wrap gap-x-5 gap-y-2 pt-2" style={{ borderTop: "0.5px solid var(--border-faint)" }}>
          {entry.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="arrow-link">
              {l.label} ↗
            </a>
          ))}
        </div>
      )}
    </motion.div>
  );
}

export default function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.2", "end 0.85"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    const onScroll = () => {
      const mid = window.innerHeight * 0.45;
      let active = 0;
      itemRefs.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= mid) active = i;
      });
      setActiveIndex(active);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const active = timeline[activeIndex] ?? timeline[0];

  return (
    <section id="timeline" className="section">
      <div className="container">
        <div className="flex items-end justify-between gap-6 mb-12 flex-wrap">
          <div>
            <p className="eyebrow mb-3">01 · timeline</p>
            <h2 style={{ fontSize: "var(--t-h2)" }}>
              Latest to oldest,<br />
              <span style={{ color: "var(--text-muted)" }}>the whole arc.</span>
            </h2>
          </div>
        </div>

        <div
          ref={containerRef}
          className="relative grid md:grid-cols-[1fr_1fr] gap-x-12"
          style={{ "--timeline-rail-x": "9px" } as React.CSSProperties}
        >
          {/* the fill line */}
          <div
            className="absolute top-1.5 bottom-0 w-px"
            style={{ left: "calc(var(--timeline-rail-x) - 0.5px)", background: "var(--border-faint)" }}
            aria-hidden="true"
          >
            <motion.div
              className="w-px origin-top"
              style={{
                height: "100%",
                scaleY: reduced ? 1 : lineScaleY,
                background: "linear-gradient(var(--accent), var(--accent-cool))",
              }}
            />
          </div>

          {/* left: entries */}
          <div className="relative">
            {timeline.map((entry, i) => (
              <EntryRow
                key={entry.id}
                entry={entry}
                index={i}
                active={i === activeIndex}
                onRef={(el) => {
                  itemRefs.current[i] = el;
                }}
              />
            ))}
          </div>

          {/* right: sticky detail panel (desktop) */}
          <div className="hidden md:block">
            <div className="sticky" style={{ top: "clamp(24px, 8vh, 80px)" }}>
              <AnimatePresence mode="wait">
                <DetailPanel entry={active} />
              </AnimatePresence>
              <p className="mono mt-4" style={{ color: "var(--text-faint)" }}>
                {String(activeIndex + 1).padStart(2, "0")} / {String(timeline.length).padStart(2, "0")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
