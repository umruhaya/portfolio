import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from "framer-motion";
import type { Tag, FlatNode, ProjectEntry, RoleEntry, CompanyGroup, EducationEntry } from "../data/timeline";
import { flattenTimeline } from "../data/timeline";

/* dot color per kind */
const KIND_DOT = {
  company: "var(--accent)",
  role: "var(--accent-cool)",
  project: "var(--accent)",
  standalone: "var(--accent-warm)",
  education: "var(--text-muted)",
  "education-header": "var(--text-faint)",
} as const;

function TagChip({ tag }: { tag: Tag }) {
  const cls = tag.tone ? `tag tag--${tag.tone}` : "tag";
  return <span className={cls}>{tag.label}</span>;
}

/* node marker on the rail */
function NodeMarker({ kind, active }: { kind: FlatNode["kind"]; active: boolean }) {
  const big = kind === "company";
  const base = big ? 13 : kind === "role" || kind === "standalone" ? 9 : 7;
  return (
    <span
      className="absolute top-1.5 -translate-x-1/2 grid place-items-center"
      style={{ left: "var(--timeline-rail-x)", width: 18, height: 18 }}
    >
      <span
        className="block rounded-full transition-all"
        style={{
          width: active ? base + 2 : base,
          height: active ? base + 2 : base,
          background: active ? KIND_DOT[kind] : "var(--text-faint)",
          boxShadow: active ? `0 0 0 4px rgba(245,240,232,0.06)` : "none",
        }}
      />
    </span>
  );
}

function Meta({ children, active }: { children: React.ReactNode; active: boolean }) {
  return (
    <div
      className="mono mb-2 flex items-center gap-3 flex-wrap"
      style={{ color: active ? "var(--text)" : "var(--text-subtle)" }}
    >
      {children}
    </div>
  );
}

function Dot({ kind }: { kind: FlatNode["kind"] }) {
  return <span style={{ color: KIND_DOT[kind] }}>●</span>;
}

function Sep() {
  return <span style={{ color: "var(--text-faint)" }}>·</span>;
}

function Title({ children, active }: { children: React.ReactNode; active: boolean }) {
  return (
    <h3
      className="transition-colors"
      style={{
        fontSize: "var(--t-h3)",
        color: active ? "var(--text-hi)" : "var(--text)",
      }}
    >
      {children}
    </h3>
  );
}

function Summary({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="mt-3 max-w-[60ch]"
      style={{ color: "var(--text-muted)", fontSize: "var(--t-body-sm)" }}
    >
      {children}
    </p>
  );
}

function TagList({ tags }: { tags: Tag[] }) {
  return (
    <div className="mt-4 flex flex-wrap gap-1.5">
      {tags.map((t) => (
        <TagChip key={t.label} tag={t} />
      ))}
    </div>
  );
}

function MobileBullets({ bullets }: { bullets: string[] }) {
  return (
    <ul className="mt-4 flex flex-col gap-2 md:hidden">
      {bullets.map((b, i) => (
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
  );
}

interface RowProps {
  node: FlatNode;
  index: number;
  active: boolean;
  onRef: (el: HTMLDivElement | null) => void;
}

function Row({ node, index, active, onRef }: RowProps) {
  // structural rows stay at full opacity; content rows dim when inactive
  const structural = node.kind === "company" || node.kind === "education-header";
  const opacity = active || structural ? 1 : 0.55;
  const padClass =
    node.depth === 0
      ? "pl-8 md:pl-10"
      : node.depth === 1
        ? "pl-12 md:pl-16"
        : "pl-16 md:pl-22";

  return (
    <div
      ref={onRef}
      data-id={node.key}
      className={`relative ${padClass} pb-12 last:pb-0`}
      style={{ transition: "opacity 300ms var(--ease-out)", opacity }}
      data-active={active}
    >
      <NodeMarker kind={node.kind} active={active} />

      {node.kind === "company" && <CompanyRow node={node} active={active} />}
      {node.kind === "role" && <RoleRow node={node} active={active} />}
      {node.kind === "project" && <ProjectRow node={node} active={active} />}
      {node.kind === "standalone" && <StandaloneRow node={node} active={active} />}
      {node.kind === "education-header" && <EducationHeader />}
      {node.kind === "education" && <EducationRow node={node} active={active} />}
    </div>
  );
}

function CompanyRow({ node, active }: { node: Extract<FlatNode, { kind: "company" }>; active: boolean }) {
  const { company, period } = node;
  return (
    <div className="pt-2" style={{ borderTop: "0.5px solid var(--border-faint)" }}>
      <Meta active={active}>
        <Dot kind="company" />
        <span>Company</span>
        <Sep />
        <span>{period}</span>
      </Meta>
      <Title active={active}>{company.name}</Title>
      {company.note && (
        <p className="mt-2 max-w-[55ch]" style={{ color: "var(--text-subtle)", fontSize: "var(--t-body-sm)" }}>
          {company.note}
        </p>
      )}
    </div>
  );
}

function RoleRow({ node, active }: { node: Extract<FlatNode, { kind: "role" }>; active: boolean }) {
  const { role } = node;
  return (
    <div>
      <Meta active={active}>
        <span>{role.period}</span>
        <Sep />
        <span>Role</span>
        {role.level && (
          <>
            <Sep />
            <span>{role.level}</span>
          </>
        )}
      </Meta>
      <Title active={active}>{role.title}</Title>
      {role.location && (
        <p className="mono mt-1" style={{ color: "var(--text-muted)" }}>
          {role.location}
        </p>
      )}
      <Summary>{role.summary}</Summary>
      {role.bullets && role.bullets.length > 0 && <MobileBullets bullets={role.bullets} />}
    </div>
  );
}

function ProjectRow({ node, active }: { node: Extract<FlatNode, { kind: "project" }>; active: boolean }) {
  const { project } = node;
  return (
    <div>
      <Meta active={active}>
        <Dot kind="project" />
        <span>Project</span>
        <Sep />
        <span>{project.period}</span>
        {project.type && (
          <>
            <Sep />
            <span>{project.type}</span>
          </>
        )}
      </Meta>
      <Title active={active}>{project.title}</Title>
      {project.org && (
        <p className="mono mt-1" style={{ color: "var(--text-muted)" }}>
          {project.org}
        </p>
      )}
      {project.impact && (
        <div className="mt-3">
          <span className="tag tag--accent">★ {project.impact}</span>
        </div>
      )}
      <Summary>{project.summary}</Summary>
      {project.bullets && project.bullets.length > 0 && <MobileBullets bullets={project.bullets} />}
    </div>
  );
}

function StandaloneRow({ node, active }: { node: Extract<FlatNode, { kind: "standalone" }>; active: boolean }) {
  const { project } = node;
  return (
    <div>
      <Meta active={active}>
        <Dot kind="standalone" />
        <span>Project</span>
        <Sep />
        <span>{project.period}</span>
        {project.type && (
          <>
            <Sep />
            <span>{project.type}</span>
          </>
        )}
      </Meta>
      <Title active={active}>{project.title}</Title>
      {project.org && (
        <p className="mono mt-1" style={{ color: "var(--text-muted)" }}>
          {project.org}
        </p>
      )}
      {project.impact && (
        <div className="mt-3">
          <span className="tag tag--accent">★ {project.impact}</span>
        </div>
      )}
      <Summary>{project.summary}</Summary>
      {project.bullets && project.bullets.length > 0 && <MobileBullets bullets={project.bullets} />}
    </div>
  );
}

function EducationHeader() {
  return (
    <div className="pt-2 subgroup-label" style={{ borderTop: "0.5px solid var(--border-faint)" }}>
      <Meta active>
        <Dot kind="education-header" />
        <span>Education</span>
      </Meta>
    </div>
  );
}

function EducationRow({ node, active }: { node: Extract<FlatNode, { kind: "education" }>; active: boolean }) {
  const { edu } = node;
  return (
    <div>
      <Meta active={active}>
        <Dot kind="education" />
        <span>Edu</span>
        <Sep />
        <span>{edu.period}</span>
      </Meta>
      <Title active={active}>{edu.title}</Title>
      {edu.org && (
        <p className="mono mt-1" style={{ color: "var(--text-muted)" }}>
          {edu.org}
        </p>
      )}
      <Summary>{edu.summary}</Summary>
      {edu.bullets && edu.bullets.length > 0 && <MobileBullets bullets={edu.bullets} />}
    </div>
  );
}

/* --------------------------------------------------------------- */
/* Detail panel                                                    */
/* --------------------------------------------------------------- */

function breadcrumbFor(node: FlatNode): string[] {
  switch (node.kind) {
    case "company":
      return [node.company.name];
    case "role":
      return [node.company.name, roleLabel(node.role)];
    case "project":
      return [node.company.name, roleLabel(node.role), node.project.title];
    case "standalone":
      return ["Standalone", node.project.title];
    case "education-header":
      return ["Education"];
    case "education":
      return ["Education", node.edu.title];
  }
}

function roleLabel(role: RoleEntry): string {
  return role.level ? `${role.title} · ${role.level}` : role.title;
}

function DetailPanel({ node }: { node: FlatNode }) {
  const crumbs = breadcrumbFor(node);
  const detail = nodeDetail(node);
  return (
    <motion.div
      key={node.key}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="glass p-6 md:p-7 flex flex-col gap-5"
    >
      <div
        className="flex items-center justify-between mono pb-3"
        style={{ borderBottom: "0.5px solid var(--border-faint)" }}
      >
        <span style={{ color: "var(--text-muted)" }}>{node.key.split(":").pop()}.md</span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full" style={{ background: "var(--accent-warm)" }} />
          <span className="w-2 h-2 rounded-full" style={{ background: "var(--accent)" }} />
          <span className="w-2 h-2 rounded-full" style={{ background: "var(--accent-cool)" }} />
        </span>
      </div>

      <nav className="breadcrumb" aria-label="breadcrumb">
        {crumbs.map((c, i) => (
          <span key={i}>
            {i > 0 && <span className="breadcrumb-sep">›</span>}
            <span className={i === crumbs.length - 1 ? "breadcrumb-current" : undefined}>{c}</span>
          </span>
        ))}
      </nav>

      {detail}
    </motion.div>
  );
}

function DetailBody({
  eyebrow,
  title,
  org,
  impact,
  summary,
  bullets,
  tags,
  links,
}: {
  eyebrow: string;
  title: string;
  org?: string;
  impact?: string;
  summary?: string;
  bullets?: string[];
  tags?: Tag[];
  links?: { label: string; href: string }[];
}) {
  return (
    <>
      <div>
        <div className="mono mb-1" style={{ color: "var(--text-subtle)" }}>
          {eyebrow}
        </div>
        <h4 style={{ fontSize: "1.4rem", lineHeight: 1.15, color: "var(--text-hi)" }}>{title}</h4>
        {org && (
          <p className="mono mt-1" style={{ color: "var(--text-muted)" }}>
            {org}
          </p>
        )}
      </div>

      {impact && <div className="tag tag--accent self-start">★ {impact}</div>}

      {summary && (
        <p style={{ color: "var(--text-muted)", fontSize: "var(--t-body-sm)" }}>{summary}</p>
      )}

      {bullets && bullets.length > 0 && (
        <ul className="flex flex-col gap-3">
          {bullets.map((b, i) => (
            <li
              key={i}
              className="flex gap-2.5"
              style={{ fontSize: "var(--t-body-sm)", color: "var(--text)" }}
            >
              <span style={{ color: "var(--accent)" }}>✓</span>
              <span style={{ lineHeight: 1.55 }}>{b}</span>
            </li>
          ))}
        </ul>
      )}

      {tags && tags.length > 0 && <TagList tags={tags} />}

      {links && links.length > 0 && (
        <div
          className="flex flex-wrap gap-x-5 gap-y-2 pt-2"
          style={{ borderTop: "0.5px solid var(--border-faint)" }}
        >
          {links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="arrow-link">
              {l.label} ↗
            </a>
          ))}
        </div>
      )}
    </>
  );
}

function nodeDetail(node: FlatNode): React.ReactNode {
  if (node.kind === "company") {
    const c: CompanyGroup = node.company;
    return (
      <DetailBody
        eyebrow={`company · ${node.period}`}
        title={c.name}
        summary={c.note}
        tags={undefined}
      />
    );
  }
  if (node.kind === "role") {
    const r: RoleEntry = node.role;
    return (
      <DetailBody
        eyebrow={`role · ${r.period}${r.level ? ` · ${r.level}` : ""}`}
        title={r.title}
        org={r.location}
        summary={r.summary}
        bullets={r.bullets}
        tags={r.tags}
      />
    );
  }
  if (node.kind === "project" || node.kind === "standalone") {
    const p: ProjectEntry = node.project;
    return (
      <DetailBody
        eyebrow={`project · ${p.period}${p.type ? ` · ${p.type}` : ""}`}
        title={p.title}
        org={p.org}
        impact={p.impact}
        summary={p.summary}
        bullets={p.bullets}
        tags={p.tags}
        links={p.links}
      />
    );
  }
  if (node.kind === "education-header") {
    return <DetailBody eyebrow="section" title="Education" />;
  }
  const e: EducationEntry = node.edu;
  return (
    <DetailBody
      eyebrow={`education · ${e.period}`}
      title={e.title}
      org={e.org}
      summary={e.summary}
      bullets={e.bullets}
      tags={e.tags}
    />
  );
}

/* --------------------------------------------------------------- */
/* Section                                                         */
/* --------------------------------------------------------------- */

export default function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const reduced = useReducedMotion();

  const flat = useMemo(() => flattenTimeline(), []);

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

  const active = flat[activeIndex] ?? flat[0];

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
            {flat.map((node, i) => (
              <Row
                key={node.key}
                node={node}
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
                <DetailPanel node={active} />
              </AnimatePresence>
              <p className="mono mt-4" style={{ color: "var(--text-faint)" }}>
                {String(activeIndex + 1).padStart(2, "0")} / {String(flat.length).padStart(2, "0")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
