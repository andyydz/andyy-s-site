import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { profile } from "@/data/profile";
import { trackClick } from "@/lib/track";
import { SiteQrCode } from "@/components/qr-code";
import { useGitHubStats } from "@/hooks/use-github-stats";
import { usePrefersReducedMotion, useReveal } from "@/hooks/use-reveal";
import skull from "@/assets/skull.png";
import { Check, ChevronDown, Copy, ExternalLink, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

/* ---------- shared bits ---------- */

function SectionHeading({ children }: { children: string }) {
  return (
    <h2 className="reveal flex items-center gap-3 font-mono text-xl text-foreground sm:text-2xl">
      <span className="text-primary">&gt; </span>
      {children}
      <span className="h-px min-w-6 flex-1 bg-border" aria-hidden="true" />
    </h2>
  );
}

function Section({
  id,
  heading,
  children,
}: {
  id: string;
  heading: string;
  children: React.ReactNode;
}) {
  const ref = useReveal<HTMLElement>();
  return (
    <section id={id} ref={ref} className="scroll-mt-20 border-t border-border/40">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <SectionHeading>{heading}</SectionHeading>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

function delay(i: number) {
  return { "--reveal-delay": `${i * 70}ms` } as React.CSSProperties;
}

/* ---------- system log strip ---------- */

export function LogStrip() {
  const { data, loading } = useGitHubStats();
  const [expanded, setExpanded] = useState(false);

  const live = data?.events?.length
    ? Array.from(new Set([...profile.logLines, ...data.events.slice(0, 1)]))
    : profile.logLines;

  return (
    <div className="mx-auto max-w-6xl px-5">
      <div className="panel px-4 py-3 font-mono text-[11px] leading-relaxed text-muted-foreground sm:text-xs">
        <p className="mb-1 text-primary/70">$ tail -f /var/log/andyydz.log</p>
        {loading && <p className="text-muted-foreground">fetching activity…</p>}
        <div
          id="progress-log"
          className={`log-viewport ${expanded ? "is-expanded" : ""}`}
          role="region"
          aria-label="Portfolio progress milestones"
        >
          <div className="log-track">
            {live.map((l) => (
              <p key={l} className="min-h-6 py-0.5">
                <span className="text-accent">{l.slice(0, 5)}</span>
                <span className="break-words">{l.slice(5)}</span>
              </p>
            ))}
          </div>
        </div>
      </div>
      {live.length > 3 && (
        <Button
          type="button"
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
          aria-controls="progress-log"
          variant="outline"
          className="mt-3 h-11 rounded-sm border-border bg-transparent px-4 font-mono text-xs text-primary transition-colors duration-200 hover:border-border-strong hover:bg-secondary hover:text-foreground active:translate-y-px"
        >
          <span>{expanded ? "> collapse" : "> read more"}</span>
          <span className="text-muted-foreground">{expanded ? "−" : "+"}</span>
        </Button>
      )}
    </div>
  );
}

/* ---------- stats ---------- */

function useCountUp(target: number, run: boolean) {
  const reduced = usePrefersReducedMotion();
  const [value, setValue] = useState(reduced ? target : 0);
  useEffect(() => {
    if (!run) return;
    if (reduced) {
      setValue(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 380);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, target, reduced]);
  return value;
}

function StatCard({
  stat,
  run,
  index,
}: {
  stat: (typeof profile.stats)[number];
  run: boolean;
  index: number;
}) {
  const value = useCountUp(stat.value ?? 0, run);
  return (
    <div className="panel stat-card flashcard sheen reveal px-4 py-5" style={delay(index)}>
      <p className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-muted-foreground">
        <span>TRYHACKME / {stat.label}</span>
        <span className="status-dot" aria-hidden="true" />
      </p>
      <p className="mt-2 font-mono text-2xl text-primary sm:text-3xl">
        {stat.display ?? value.toLocaleString()}
        {!stat.display && (stat.suffix ?? "")}
      </p>
      {stat.note && <p className="mt-1 font-mono text-[10px] text-accent">{stat.note}</p>}
    </div>
  );
}

export function StatsBar() {
  const ref = useReveal<HTMLElement>();
  const seen = useRef(false);
  const [run, setRun] = useState(false);
  const { data, loading, error } = useGitHubStats();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !seen.current) {
          seen.current = true;
          setRun(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);

  return (
    <section
      ref={ref}
      aria-label="Verified learning statistics"
      className="mx-auto max-w-6xl px-5 py-12"
    >
      <div className="mx-auto grid max-w-2xl grid-cols-2 gap-3">
        {profile.stats.map((s, i) => (
          <StatCard key={s.label} stat={s} run={run} index={i} />
        ))}
      </div>

      <p className="reveal mt-3 font-mono text-[10px] text-muted-foreground sm:text-[11px]">
        <span className="text-primary">stats last updated:</span> {profile.statsUpdated} ·{" "}
        <a
          href={profile.links.tryhackme}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-primary hover:underline"
        >
          source: tryhackme.com/p/andyydz57
        </a>
      </p>

      <div className="panel reveal mt-3 px-4 py-3 font-mono text-[11px] text-muted-foreground sm:text-xs">
        <span className="text-primary">github/{profile.handle}</span>{" "}
        {loading && <span>fetching live stats…</span>}
        {error && <span>live stats unavailable</span>}
        {data && (
          <span>
            · public repos: <span className="text-accent">{data.repos}</span> · contributions (last
            year):{" "}
            <span className="text-accent">{data.contributions?.toLocaleString() ?? "—"}</span>
          </span>
        )}
      </div>

      <p className="reveal mt-4 font-mono text-[11px] leading-relaxed text-muted-foreground sm:text-xs">
        <span className="text-primary">rooms:</span> {profile.notableRooms.join(" · ")}
      </p>
    </section>
  );
}

/* ---------- about ---------- */

export function About() {
  return (
    <Section id="about" heading="cat about.md">
      <div className="panel reveal shadow-terminal">
        <div className="flex items-center justify-between border-b border-border px-4 py-2 font-mono text-[10px] tracking-[0.18em] text-muted-foreground sm:px-5">
          <span>andyy@soc:~$ cat about.md</span>
          <span className="status-dot" aria-hidden="true" />
        </div>
        <div className="px-4 py-5 sm:px-6 sm:py-6">
          <p className="font-mono text-xs text-primary">01 / PROFILE</p>
          <p className="mt-3 max-w-4xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
            {profile.about}
          </p>
        </div>
      </div>
    </Section>
  );
}

/* ---------- skills ---------- */

export function Skills() {
  const [expanded, setExpanded] = useState<Set<number>>(new Set());
  const allExpanded = expanded.size === profile.skillGroups.length;
  const toggle = (index: number) => {
    setExpanded((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };
  return (
    <Section id="skills" heading="ls skills/">
      <div className="space-y-3">
        {profile.skillGroups.map((group, gi) => (
          <div key={group.name} className="panel reveal overflow-hidden" style={delay(gi)}>
            <Button
              type="button"
              variant="ghost"
              aria-expanded={expanded.has(gi)}
              onClick={() => toggle(gi)}
              className="h-auto min-h-12 w-full justify-between rounded-none px-4 py-3 font-mono text-xs text-primary transition-colors duration-200 hover:bg-secondary hover:text-primary focus-visible:text-primary active:bg-secondary/80 active:text-primary sm:text-sm"
            >
              <span>
                {String(gi + 1).padStart(2, "0")} / {group.name}{" "}
                <span className="text-muted-foreground">[{group.items.length}]</span>
              </span>
              <ChevronDown
                aria-hidden="true"
                className={`text-muted-foreground transition-transform duration-200 ${expanded.has(gi) ? "rotate-180" : ""}`}
              />
            </Button>
            {expanded.has(gi) && (
              <ul className="flex flex-wrap gap-2 border-t border-border bg-background/40 px-4 py-4">
                {group.items.map((item, i) => (
                  <li
                    key={item}
                    className="chip animate-fade-in px-3 py-1.5 font-mono text-[11px] text-foreground"
                    style={{
                      animationDelay: `${i * 60}ms`,
                      animationFillMode: "backwards",
                      animationDuration: "260ms",
                    }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
      <Button
        type="button"
        variant="outline"
        onClick={() =>
          setExpanded(
            allExpanded ? new Set() : new Set(profile.skillGroups.map((_, index) => index)),
          )
        }
        aria-expanded={allExpanded}
        className="reveal mt-5 h-11 rounded-sm border-border bg-transparent font-mono text-xs text-primary transition-colors duration-200 hover:border-border-strong hover:bg-secondary hover:text-foreground active:translate-y-px"
      >
        <span>{allExpanded ? "> collapse all" : "> expand all"}</span>
        <ChevronDown aria-hidden="true" className={allExpanded ? "rotate-180" : ""} />
      </Button>
    </Section>
  );
}

/* ---------- projects ---------- */

function CaseFile({
  project: f,
  projectIndex,
}: {
  project: (typeof profile.featuredProjects)[number];
  projectIndex: number;
}) {
  // On mobile the four-part details start collapsed and expand on tap;
  // desktop (sm+) always shows them expanded.
  const [open, setOpen] = useState(false);
  return (
    <article className="panel case-file flashcard sheen reveal overflow-hidden">
      <header className="grid items-start gap-4 border-b border-border bg-secondary/40 px-5 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:px-6">
        <div className="min-w-0">
          <p className="font-mono text-[10px] text-accent">
            CASE FILE {String(projectIndex + 1).padStart(2, "0")} ·{" "}
            {f.status ? f.status.toUpperCase() : "FEATURED"}
          </p>
          <h3 className="mt-2 font-mono text-base leading-snug text-primary sm:text-lg">
            {f.name}
          </h3>
          <p className="mt-1 max-w-3xl text-xs leading-relaxed text-muted-foreground">
            {f.description}
          </p>
        </div>
        <Button
          asChild
          variant="outline"
          size="sm"
          className="h-11 shrink-0 justify-self-start rounded-sm border-border bg-background font-mono text-[10px] text-muted-foreground hover:text-primary active:translate-y-px sm:justify-self-auto"
        >
          <a href={f.repo} target="_blank" rel="noreferrer noopener">
            Repository
            <ExternalLink aria-hidden="true" />
          </a>
        </Button>
      </header>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex min-h-11 w-full items-center justify-between px-5 py-2.5 font-mono text-[11px] tracking-wide text-primary transition-colors duration-200 hover:bg-secondary/60 active:bg-secondary sm:hidden"
      >
        <span>{open ? "> close case file" : "> open case file"}</span>
        <ChevronDown
          aria-hidden="true"
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <dl className={`grid gap-px bg-border sm:grid-cols-2 ${open ? "grid" : "hidden sm:grid"}`}>
        {[
          ["problem", f.problem],
          ["approach", f.approach],
          ["outcome", f.outcome],
          ["what's next", f.next],
        ].map(([k, v], i) => (
          <div key={k} className="bg-card px-5 py-5 sm:px-6">
            <dt className="font-mono text-[11px] uppercase text-accent">
              0{i + 1} / {k}
            </dt>
            <dd className="mt-2 text-sm leading-6 text-muted-foreground">{v}</dd>
            {k === "approach" && "approachPoints" in f && (
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 text-muted-foreground marker:text-accent">
                {f.approachPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
            {k === "what's next" && "nextPoints" in f && (
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 text-muted-foreground marker:text-accent">
                {f.nextPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </dl>
    </article>
  );
}

export function Projects() {
  const [showAdditional, setShowAdditional] = useState(false);
  return (
    <Section id="projects" heading="ls projects/">
      <div className="grid gap-5">
        {profile.featuredProjects.map((f, projectIndex) => (
          <CaseFile key={f.name} project={f} projectIndex={projectIndex} />
        ))}
      </div>

      <div
        id="additional-projects"
        hidden={!showAdditional}
        className="mt-5 grid gap-4 md:grid-cols-2"
      >
        {profile.projects.map((p, i) => (
          <article key={p.name} className="panel flashcard sheen flex flex-col p-5 sm:p-6">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
              <h3 className="min-w-0 font-mono text-sm text-primary">{p.name}</h3>
              <a
                href={p.repo}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`Open ${p.name} repository`}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-border text-muted-foreground transition-colors duration-150 hover:border-border-strong hover:text-primary"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
              {p.description}
            </p>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {p.tags.map((t) => (
                <li
                  key={t}
                  className="border border-border bg-secondary/40 px-2.5 py-1 font-mono text-[10px] text-muted-foreground"
                >
                  {t}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <Button
        type="button"
        variant="outline"
        onClick={() => setShowAdditional((visible) => !visible)}
        aria-expanded={showAdditional}
        aria-controls="additional-projects"
        className="mt-5 h-11 rounded-sm border-border bg-transparent font-mono text-xs text-primary transition-colors duration-200 hover:border-border-strong hover:bg-secondary hover:text-primary active:translate-y-px"
      >
        <span>{showAdditional ? "> show fewer projects" : "> view more projects"}</span>
        <ChevronDown
          aria-hidden="true"
          className={`transition-transform duration-200 ${showAdditional ? "rotate-180" : ""}`}
        />
      </Button>
    </Section>
  );
}

/* ---------- certifications ---------- */

export function Certifications() {
  return (
    <Section id="certifications" heading="cat certifications.tsv">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {profile.certifications.map((c, i) => (
          <article
            key={c.slug}
            className="panel flashcard sheen reveal flex flex-col p-5"
            style={delay(i)}
          >
            <p className="font-mono text-[10px] text-accent">
              CREDENTIAL {String(i + 1).padStart(2, "0")} · VERIFIED
            </p>
            <h3 className="mt-2 font-mono text-sm leading-snug text-primary">{c.name}</h3>
            <p className="mt-1 font-mono text-[11px] text-muted-foreground">
              {c.issuer} · {c.date}
            </p>
            <Button
              asChild
              variant="outline"
              size="sm"
              className="mt-4 h-11 w-fit rounded-sm border-border bg-transparent font-mono text-xs text-primary transition-colors duration-200 hover:border-border-strong hover:bg-secondary hover:text-foreground active:translate-y-px"
            >
              <Link to="/documents/$doc" params={{ doc: c.slug }}>
                view document
                <ExternalLink aria-hidden="true" />
              </Link>
            </Button>
          </article>
        ))}
      </div>
      <div className="panel reveal mt-4 p-5 sm:p-6">
        <p className="font-mono text-[10px] text-accent">CREDENTIAL & PROJECT STATUS</p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {profile.credentialStatus.map((item) => (
            <li
              key={item.name}
              className="flex min-w-0 flex-col gap-1 border-b border-border/60 py-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
            >
              <span className="text-sm text-foreground">{item.name}</span>
              <span className="font-mono text-[10px] text-accent">{item.status.toUpperCase()}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="panel flashcard sheen reveal mt-4 p-5 sm:p-6">
        <p className="font-mono text-[10px] text-accent">CREDLY / VERIFIED DIGITAL BADGES</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {profile.credly.badges.map((b) => (
            <li
              key={b}
              className="border border-border bg-secondary/40 px-2.5 py-1.5 font-mono text-[10px] text-foreground"
            >
              {b}
            </li>
          ))}
        </ul>
        <Button
          asChild
          variant="outline"
          size="sm"
          className="mt-4 h-11 w-fit rounded-sm border-border bg-transparent font-mono text-xs text-primary transition-colors duration-200 hover:border-border-strong hover:bg-secondary hover:text-foreground active:translate-y-px"
        >
          <a href={profile.credly.url} target="_blank" rel="noopener noreferrer">
            View All Credly Badges
            <ExternalLink aria-hidden="true" />
          </a>
        </Button>
      </div>
    </Section>
  );
}

/* ---------- letter of recommendation ---------- */

export function Recommendation() {
  const letter = profile.recommendationLetter;
  return (
    <Section id="recommendation" heading="cat recommendation.pdf">
      <article className="panel flashcard sheen reveal flex flex-col gap-4 p-5 shadow-terminal sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="min-w-0">
          <p className="font-mono text-[10px] text-accent">LETTER OF RECOMMENDATION · PDF</p>
          <h3 className="mt-2 font-mono text-base text-primary">
            Recommendation for Andrew Vinston D&apos;Souza
          </h3>
          <p className="mt-1 font-mono text-[11px] leading-relaxed text-muted-foreground">
            Authored by <span className="text-foreground">{letter.author}</span> — {letter.role},{" "}
            {letter.org}
          </p>
        </div>
        <Button
          asChild
          variant="outline"
          size="sm"
          className="h-11 shrink-0 rounded-sm border-border-strong bg-transparent font-mono text-xs text-primary transition-colors duration-200 hover:bg-primary hover:text-primary-foreground active:translate-y-px"
        >
          <Link to="/documents/$doc" params={{ doc: letter.slug }}>
            View Letter
            <ExternalLink aria-hidden="true" />
          </Link>
        </Button>
      </article>
    </Section>
  );
}

/* ---------- experience + volunteering ---------- */

function TimelineList({ items }: { items: typeof profile.experience }) {
  return (
    <div className="space-y-4">
      {items.map((e, i) => (
        <article
          key={e.role}
          className="timeline-entry panel flashcard sheen reveal p-5 pl-10 shadow-terminal sm:p-6 sm:pl-11"
          style={delay(i)}
        >
          <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
            <div className="min-w-0">
              <h3 className="font-mono text-base text-primary">{e.role}</h3>
              <p className="mt-1 font-mono text-[11px] text-muted-foreground">{e.org}</p>
            </div>
            <p className="font-mono text-[11px] text-accent sm:text-right">{e.period}</p>
          </div>
          <ul className="mt-4 space-y-2 text-sm leading-6 text-muted-foreground">
            {e.points.map((p) => (
              <li key={p}>
                <span className="text-primary">–</span> {p}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

export function Experience() {
  return (
    <Section id="experience" heading="cat experience.log">
      <TimelineList items={profile.experience} />
    </Section>
  );
}

export function Volunteering() {
  return (
    <Section id="volunteering" heading="cat volunteering.log">
      <TimelineList items={profile.volunteering} />
    </Section>
  );
}

/* ---------- testimonial ---------- */

export function Testimonial() {
  const testimonials = [profile.testimonial, profile.peerTestimonial];
  return (
    <Section id="testimonial" heading="cat testimonial.txt">
      <div className="grid max-w-4xl gap-4">
        {testimonials.map((t, i) => (
          <TestimonialCard key={t.author} testimonial={t} index={i} />
        ))}
      </div>
    </Section>
  );
}

function TestimonialCard({
  testimonial: t,
  index,
}: {
  testimonial: typeof profile.testimonial | typeof profile.peerTestimonial;
  index: number;
}) {
  // On mobile long quotes start clamped and expand on tap; desktop shows
  // everything (hover lift stays unchanged).
  const [expanded, setExpanded] = useState(false);
  return (
    <blockquote key={index} className="panel flashcard sheen reveal p-5 shadow-terminal sm:p-6">
      <p className="font-mono text-xs text-primary">RECOMMENDATION / VERIFIED ATTRIBUTION</p>
      <p
        className={`mt-5 text-base leading-8 text-foreground italic sm:text-lg ${expanded ? "" : "line-clamp-5 sm:line-clamp-none"}`}
      >
        “{t.quote}”
      </p>
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        className="mt-3 inline-flex min-h-11 items-center gap-1.5 font-mono text-[11px] text-primary transition-colors duration-200 hover:text-foreground"
      >
        {expanded ? "▾ collapse" : "▸ tap to expand"}
      </button>
      <footer className="mt-2 border-t border-border pt-4 font-mono text-[11px] leading-relaxed text-muted-foreground">
        <span className="text-primary">{t.author}</span>
        <br />
        {t.role}
        {"title" in t && <p className="mt-2">{t.title}</p>}
      </footer>
    </blockquote>
  );
}

/* ---------- contact ---------- */

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      trackClick("copy-email");
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <Section id="contact" heading="./contact.sh">
      <div className="mx-auto max-w-3xl">
        <div className="panel reveal p-5 sm:p-6">
          <p className="mb-5 font-mono text-xs text-accent">SECURE CHANNELS</p>
          <ul className="space-y-1 font-mono text-xs sm:text-sm">
            {[
              { label: "email", href: `mailto:${profile.email}`, text: profile.email },
              { label: "github", href: profile.links.github, text: "github.com/andyydz" },
              {
                label: "linkedin",
                href: profile.links.linkedin,
                text: "linkedin.com/in/andrew-vinston-d-souza",
              },
              {
                label: "tryhackme",
                href: profile.links.tryhackme,
                text: "tryhackme.com/p/andyydz57",
              },
              {
                label: "reddit",
                href: profile.links.reddit,
                text: "reddit.com/user/RavenGhost6767",
              },
            ].map(({ label, href, text }, i) => (
              <li
                key={label}
                className="reveal grid grid-cols-[76px_minmax(0,1fr)_auto] items-center gap-2 border-b border-border/50 py-2.5 last:border-0"
                style={delay(i)}
              >
                <span className="text-muted-foreground">{label}</span>
                <a
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  onClick={href.startsWith("mailto") ? () => trackClick("email") : undefined}
                  className="min-w-0 break-all text-primary hover:underline"
                >
                  {text}
                </a>
                {label === "email" && (
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    title="Copy email address"
                    className="no-print h-11 w-11 rounded-sm border-border bg-transparent text-muted-foreground transition-colors duration-200 hover:border-border-strong hover:bg-secondary hover:text-primary active:translate-y-px"
                  >
                    {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                  </Button>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

/* ---------- footer ---------- */

export function SiteFooter() {
  const updated = new Date(__BUILD_DATE__);
  return (
    <footer className="relative mt-10 overflow-hidden border-t border-border">
      <img
        src={skull}
        alt=""
        loading="lazy"
        width={512}
        height={512}
        className="pointer-events-none absolute -right-6 -bottom-10 h-44 w-44 opacity-[0.05]"
      />
      <div className="relative mx-auto grid max-w-6xl gap-8 px-5 py-10 font-mono text-[11px] text-muted-foreground sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
        <div className="space-y-3">
          <p>
            © {updated.getFullYear()} {profile.name} · Aspiring SOC Analyst
          </p>
          <p className="text-[10px] text-primary">SESSION COMPLETE · SAFE TO DISCONNECT</p>
          <ul className="flex flex-wrap gap-x-4 gap-y-1">
            {[
              { label: "github", href: profile.links.github },
              { label: "linkedin", href: profile.links.linkedin },
              { label: "tryhackme", href: profile.links.tryhackme },
              { label: "reddit", href: profile.links.reddit },
            ].map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={
                    l.label === "linkedin" ? undefined : () => trackClick(`footer-${l.label}`)
                  }
                  className="nav-link inline-flex min-h-11 items-center gap-1.5 text-muted-foreground hover:text-primary"
                >
                  {l.label}
                  {l.label === "github" ? (
                    <Github aria-hidden="true" className="h-3.5 w-3.5" />
                  ) : l.label === "linkedin" ? (
                    <Linkedin aria-hidden="true" className="h-3.5 w-3.5" />
                  ) : null}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <SiteQrCode targetUrl={profile.links.linkedin} caption="scan to connect on linkedin" />
      </div>
    </footer>
  );
}
