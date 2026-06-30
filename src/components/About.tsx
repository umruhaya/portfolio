import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from "framer-motion";
import { profile } from "../data/timeline";

const INTRO =
  "I started in full-stack as a student, fell into generative AI when GPT-4 landed, and spent two years shipping consumer apps to a hundred thousand downloads. The throughline: I like the unglamorous infrastructure that makes a product actually work — Kubernetes jobs, cold starts, agent pipelines, the harness a team uses to ship.";

const HIGHLIGHTS = new Set([
  "generative",
  "GPT-4",
  "consumer",
  "infrastructure",
  "Kubernetes",
  "cold",
  "starts,",
  "agent",
  "harness",
]);

function RevealWord({
  children,
  progress,
  range,
  highlight,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  highlight: boolean;
}) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const color = highlight ? "var(--text-hi)" : "var(--text-muted)";
  return (
    <motion.span style={{ opacity, color }} className="transition-colors">
      {children}
    </motion.span>
  );
}

function IntroReveal() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "start 0.25"],
  });

  const words = INTRO.split(" ");

  if (reduced) {
    return (
      <p ref={ref} className="max-w-[58ch]" style={{ fontSize: "var(--t-h3)", lineHeight: 1.3, color: "var(--text)" }}>
        {INTRO}
      </p>
    );
  }

  return (
    <p
      ref={ref}
      className="max-w-[58ch]"
      style={{ fontSize: "var(--t-h3)", lineHeight: 1.3, letterSpacing: "-0.02em" }}
    >
      {words.map((w, i) => {
        const start = i / words.length;
        const end = start + 1.6 / words.length;
        const highlight = HIGHLIGHTS.has(w);
        return (
          <span key={i} style={{ display: "inline-block", marginRight: "0.28em" }}>
            <RevealWord progress={scrollYProgress} range={[start, end]} highlight={highlight}>
              {w}
            </RevealWord>
          </span>
        );
      })}
    </p>
  );
}

function StackRow({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="flex gap-4 py-3" style={{ borderBottom: "0.5px solid var(--border-faint)" }}>
      <span className="mono w-28 shrink-0" style={{ color: "var(--text-subtle)" }}>
        {label}
      </span>
      <div className="flex flex-wrap gap-x-4 gap-y-1.5" style={{ color: "var(--text)" }}>
        {items.map((it) => (
          <span key={it} className="text-[var(--t-body-sm)]">
            {it}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container grid md:grid-cols-[1.1fr_1fr] gap-12">
        <div>
          <p className="eyebrow mb-3">02 · about</p>
          <IntroReveal />
        </div>

        <div className="flex flex-col gap-10">
          <div>
            <h3 className="mb-1" style={{ fontSize: "1.5rem" }}>
              {profile.name}
            </h3>
            <p className="mono" style={{ color: "var(--text-muted)" }}>
              {profile.role} · {profile.location}
            </p>
          </div>

          <div>
            <p className="eyebrow mb-2">stack</p>
            {Object.entries(profile.stack).map(([label, items]) => (
              <StackRow key={label} label={label} items={items} />
            ))}
          </div>

          <div>
            <p className="eyebrow mb-2">education</p>
            <div className="glass p-5">
              <div style={{ color: "var(--text-hi)", fontSize: "1.1rem" }}>
                Lahore University of Management Sciences
              </div>
              <div className="mono mt-1" style={{ color: "var(--text-muted)" }}>
                BS Computer Science · GPA 3.5/4.0
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                <span className="tag tag--accent">Dean's Honor List</span>
                <span className="tag">Distributed Systems</span>
                <span className="tag">Databases</span>
                <span className="tag">Algorithms</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
