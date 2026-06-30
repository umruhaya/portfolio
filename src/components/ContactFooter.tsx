import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { profile } from "../data/timeline";

interface Tile {
  label: string;
  value: string;
  href: string;
  hint: string;
}

const TILES: Tile[] = [
  { label: "email", value: profile.email, href: `mailto:${profile.email}`, hint: "best way to reach me ↗" },
  { label: "github", value: "umruhaya", href: profile.links[0].href, hint: "code ↗" },
  { label: "linkedin", value: "umer-naeem", href: profile.links[1].href, hint: "work history ↗" },
  { label: "site", value: profile.site, href: "https://umernaeem.com", hint: "you're here ↗" },
];

function MagneticTile({ tile }: { tile: Tile }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { damping: 18, stiffness: 220, mass: 0.4 });
  const sy = useSpring(y, { damping: 18, stiffness: 220, mass: 0.4 });

  const onMove = (e: React.MouseEvent) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) / rect.width;
    const dy = (e.clientY - (rect.top + rect.height / 2)) / rect.height;
    x.set(dx * 10);
    y.set(dy * 10);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={tile.href}
      target={tile.href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: sx, y: sy }}
      className="glass magnetic-tile"
    >
      <span className="mono" style={{ color: "var(--text-subtle)" }}>{tile.label}</span>
      <span className="magnetic-value">{tile.value}</span>
      <span className="mono" style={{ color: "var(--text-faint)" }}>{tile.hint}</span>
    </motion.a>
  );
}

function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [spot, setSpot] = useState<{ x: number; y: number } | null>(null);

  const mask = spot
    ? `radial-gradient(circle 140px at ${spot.x}px ${spot.y}px, #000 0%, #000 30%, transparent 70%)`
    : undefined;

  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        if (reduced || !ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        setSpot({ x: e.clientX - rect.left, y: e.clientY - rect.top });
      }}
      onMouseLeave={() => setSpot(null)}
      className="relative"
    >
      {/* faint base layer */}
      <h2
        className="spotlight-h"
        style={{ color: "var(--text-faint)", position: "relative", zIndex: 0 }}
      >
        Let's build something.
      </h2>
      {/* bright masked layer */}
      {!reduced && (
        <h2
          aria-hidden="true"
          className="spotlight-h"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 1,
            color: "var(--text-hi)",
            maskImage: mask,
            WebkitMaskImage: mask,
          }}
        >
          Let's build something.
        </h2>
      )}
    </div>
  );
}

export default function ContactFooter() {
  return (
    <>
      <section id="contact" className="section">
        <div className="container">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-10">
            <div>
              <p className="eyebrow mb-3">04 · contact</p>
              <Spotlight />
            </div>
            <p className="mono max-w-[32ch]" style={{ color: "var(--text-subtle)" }}>
              open to interesting work in AI infra, developer tooling & product engineering.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TILES.map((t) => (
              <MagneticTile key={t.label} tile={t} />
            ))}
          </div>
        </div>
      </section>

      <footer className="section" style={{ paddingTop: "clamp(48px, 8vh, 96px)" }}>
        <div className="container">
          <div className="hairline mb-8" />
          <div className="flex justify-between items-end flex-wrap gap-6">
            <div>
              <div style={{ fontSize: "1.6rem", color: "var(--text-hi)", fontFamily: "var(--font-display)", fontWeight: 300 }}>
                {profile.name}
              </div>
              <p className="mono mt-1" style={{ color: "var(--text-muted)" }}>
                {profile.role} · {profile.location}
              </p>
            </div>
            <div className="mono flex flex-col gap-1 items-start sm:items-end" style={{ color: "var(--text-subtle)" }}>
              <span>© {new Date().getFullYear()} {profile.name}</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
