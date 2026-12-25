import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion as Motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Plus,
  X,
} from "lucide-react";
import {
  ARCHIVE_PROJECTS,
  EXPERIENCE,
  FACTS,
  FEATURED_PROJECTS,
  NAV_LINKS,
  PRINCIPLES,
  PRODUCTS,
  PROFILE,
  STATS,
  TOOLKIT,
} from "./content";

const EASE = [0.22, 1, 0.36, 1];
const ARCHIVE_PAGE_SIZE = 6;

const heroContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.1 },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
};

const menuContainer = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.08 } },
};

const menuItem = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

/* ---------- Small building blocks ---------- */

const Reveal = ({ children, className = "", delay = 0 }) => {
  const reduce = useReducedMotion();
  return (
    <Motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -70px 0px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </Motion.div>
  );
};

const Wordmark = ({ onClick, className = "" }) => (
  <a
    href="#top"
    onClick={onClick}
    aria-label="Azeem Sanusi, back to top"
    className={`font-display text-[25px] leading-none tracking-[-0.01em] text-ink ${className}`}
  >
    Azeem Sanusi<span className="text-forest">.</span>
  </a>
);

const formatStat = (value, decimals) =>
  value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

const StatCounter = ({ stat }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(() => formatStat(0, stat.decimals));

  useEffect(() => {
    if (!inView || reduce || stat.number === 0) return undefined;

    const controls = animate(0, stat.number, {
      duration: 1.7,
      ease: EASE,
      onUpdate: (value) => setDisplay(formatStat(value, stat.decimals)),
    });

    return () => controls.stop();
  }, [inView, reduce, stat]);

  const text = reduce ? formatStat(stat.number, stat.decimals) : display;

  return (
    <div ref={ref}>
      <p className="font-display text-[2.65rem] leading-none tracking-[-0.01em] text-ink sm:text-[3.15rem]">
        {text}
        <span className="text-forest">{stat.suffix}</span>
      </p>
      <p className="mt-3 max-w-[12rem] text-[10.5px] font-semibold uppercase leading-[1.65] tracking-[0.14em] text-muted">
        {stat.label}
      </p>
    </div>
  );
};

const SectionIntro = ({ index, label, title, children }) => (
  <div>
    <div className="flex items-center gap-4">
      <span className="text-[11px] font-semibold tracking-[0.2em] text-forest">{index}</span>
      <span className="h-px w-9 bg-line" aria-hidden="true" />
      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
        {label}
      </span>
    </div>
    <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
      <h2 className="font-display text-[clamp(2.55rem,5.4vw,4.7rem)] leading-[0.98] tracking-[-0.02em] text-ink lg:col-span-7">
        {title}
      </h2>
      {children ? (
        <div className="max-w-[29rem] text-[15px] leading-[1.75] text-ink-soft lg:col-span-5 lg:justify-self-end">
          {children}
        </div>
      ) : null}
    </div>
  </div>
);

/* ---------- Header & mobile menu ---------- */

const Header = ({ scrolled, activeSection, menuOpen, onToggleMenu, onCloseMenu }) => (
  <header
    className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
      scrolled || menuOpen
        ? "border-b border-ink/[0.07] bg-porcelain py-3"
        : "border-b border-transparent py-5 sm:py-6"
    }`}
  >
    <div className="mx-auto flex h-11 max-w-[1360px] items-center justify-between px-6 md:px-10">
      <Wordmark onClick={onCloseMenu} />

      <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
        {NAV_LINKS.map((link) => (
          <a
            key={link.id}
            href={link.href}
            className={`nav-link ${activeSection === link.id ? "is-active" : ""}`}
            aria-current={activeSection === link.id ? "location" : undefined}
          >
            {link.label}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-2.5 sm:gap-3">
        <a
          href={PROFILE.mailto}
          onClick={onCloseMenu}
          className="inline-flex h-11 items-center gap-1.5 rounded-full bg-ink pl-4 pr-3.5 text-[13px] font-semibold text-cream transition-colors duration-300 hover:bg-forest sm:hidden"
        >
          Email
          <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
        </a>

        <a
          href={PROFILE.mailto}
          onClick={onCloseMenu}
          className="group hidden h-11 items-center gap-2.5 rounded-full bg-ink pl-5 pr-1.5 text-[13.5px] font-semibold text-cream transition-colors duration-300 hover:bg-forest sm:inline-flex"
        >
          Let’s talk
          <span
            aria-hidden="true"
            className="grid h-8 w-8 place-items-center rounded-full bg-cream/10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-45"
          >
            <ArrowUpRight size={15} strokeWidth={1.8} />
          </span>
        </a>

        <button
          type="button"
          onClick={onToggleMenu}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 bg-cream/50 text-ink transition-colors duration-300 hover:bg-cream lg:hidden"
        >
          {menuOpen ? (
            <X size={19} strokeWidth={1.8} aria-hidden="true" />
          ) : (
            <Menu size={19} strokeWidth={1.8} aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  </header>
);

const MobileMenu = ({ open, onClose }) => (
  <AnimatePresence>
    {open ? (
      <Motion.div
        id="mobile-menu"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3, ease: EASE }}
        className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-porcelain px-6 pb-8 pt-28 lg:hidden"
      >
        <Motion.nav
          variants={menuContainer}
          initial="hidden"
          animate="show"
          aria-label="Mobile"
        >
          {NAV_LINKS.map((link, index) => (
            <Motion.a
              key={link.id}
              variants={menuItem}
              href={link.href}
              onClick={onClose}
              className="flex items-baseline justify-between border-b border-line py-5 font-display text-[2.5rem] leading-none tracking-[-0.01em] text-ink"
            >
              {link.label}
              <span className="font-sans text-[10.5px] font-semibold tracking-[0.18em] text-muted">
                0{index + 1}
              </span>
            </Motion.a>
          ))}
        </Motion.nav>

        <Motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.28, ease: EASE }}
          className="mt-10"
        >
          <a
            href={PROFILE.mailto}
            onClick={onClose}
            className="inline-flex h-14 items-center gap-3 rounded-full bg-ink pl-6 pr-2 text-[14.5px] font-semibold text-cream"
          >
            Email Azeem
            <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-full bg-cream/10">
              <ArrowUpRight size={17} strokeWidth={1.8} />
            </span>
          </a>

          <div className="mt-6 space-y-1.5 text-[14px] font-medium text-ink-soft">
            <p>
              <a href={PROFILE.mailto} className="transition-colors hover:text-ink">
                {PROFILE.email}
              </a>
            </p>
            <p>
              <a href={PROFILE.phoneHref} className="transition-colors hover:text-ink">
                {PROFILE.phone}
              </a>
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-[13px] font-semibold text-ink-soft">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-ink"
            >
              <Linkedin size={15} strokeWidth={1.8} aria-hidden="true" /> LinkedIn
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-ink"
            >
              <Github size={15} strokeWidth={1.8} aria-hidden="true" /> GitHub
            </a>
            <a
              href={PROFILE.resumeUrl}
              download="Azeem_Sanusi_resume.pdf"
              className="inline-flex items-center gap-2 transition-colors hover:text-ink"
            >
              <Download size={15} strokeWidth={1.8} aria-hidden="true" /> Download CV
            </a>
          </div>
        </Motion.div>
      </Motion.div>
    ) : null}
  </AnimatePresence>
);

/* ---------- Hero ---------- */

const Hero = () => {
  const reduce = useReducedMotion();

  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-32 sm:pt-36 lg:pb-24 lg:pt-44">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="hero-halo absolute -right-[24%] -top-[26%] h-[42rem] w-[42rem] rounded-full sm:-right-[14%] lg:-right-[6%] lg:-top-[20%] lg:h-[52rem] lg:w-[52rem]" />
        <div className="hero-mist absolute -left-[20%] top-[44%] h-[32rem] w-[32rem] rounded-full blur-2xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1360px] px-6 md:px-10">
        <Motion.div
          variants={heroContainer}
          initial={reduce ? false : "hidden"}
          animate="show"
          className="grid items-center gap-16 lg:grid-cols-12 lg:gap-10 xl:gap-16"
        >
          <div className="lg:col-span-7">
            <Motion.div
              variants={heroItem}
              className="flex flex-wrap items-center gap-x-5 gap-y-3"
            >
              <p className="flex items-center gap-3 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-ink-soft sm:text-[11px]">
                <span className="h-px w-8 bg-forest/70" aria-hidden="true" />
                {PROFILE.role}
              </p>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-forest/15 bg-forest/[0.06] px-3.5 py-1.5 text-[11.5px] font-semibold text-forest">
                <span className="status-dot" aria-hidden="true" />
                Available for new opportunities
              </span>
            </Motion.div>

            <Motion.h1
              variants={heroItem}
              className="mt-7 font-display text-[clamp(2.7rem,11.6vw,4.3rem)] leading-[0.98] tracking-[-0.02em] text-ink sm:mt-8 sm:text-[clamp(3.75rem,7.4vw,5.6rem)] lg:text-[clamp(4rem,5.5vw,5.4rem)]"
            >
              <span className="block">I build the backend</span>
              <span className="block">behind products that</span>
              <span className="block">
                <em className="italic text-forest">can’t afford downtime.</em>
              </span>
            </Motion.h1>

            <Motion.p
              variants={heroItem}
              className="mt-7 max-w-[34rem] text-[16.5px] leading-[1.7] text-ink-soft sm:text-[18px]"
            >
              Payments, identity and multi-tenant platforms, built and supported through
              production. I lead backend for 16 products at Synergify, with 6,000+ REST
              endpoints live.
            </Motion.p>

            <Motion.div
              variants={heroItem}
              className="mt-9 flex flex-wrap items-center gap-x-3 gap-y-4"
            >
              <a
                href={PROFILE.mailto}
                className="group inline-flex h-14 items-center gap-3 rounded-full bg-ink pl-6 pr-2 text-[14.5px] font-semibold text-cream transition-colors duration-300 hover:bg-forest"
              >
                Start a conversation
                <span
                  aria-hidden="true"
                  className="grid h-10 w-10 place-items-center rounded-full bg-cream/10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-45"
                >
                  <ArrowUpRight size={17} strokeWidth={1.8} />
                </span>
              </a>

              <a
                href="#work"
                className="group inline-flex h-14 items-center gap-2.5 rounded-full border border-ink/15 bg-cream/40 px-6 text-[14.5px] font-semibold text-ink transition-all duration-300 hover:border-ink/35 hover:bg-cream"
              >
                See selected work
                <ArrowDown
                  size={16}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0.5"
                />
              </a>

              <a
                href={PROFILE.resumeUrl}
                download="Azeem_Sanusi_resume.pdf"
                className="group inline-flex h-14 items-center gap-2 px-3 text-[13.5px] font-semibold text-ink-soft underline decoration-line underline-offset-[6px] transition-colors hover:text-ink hover:decoration-forest"
              >
                Download CV
                <Download
                  size={15}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </a>
            </Motion.div>
          </div>

          <Motion.div variants={heroItem} className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[21rem] sm:max-w-[24rem] lg:mr-0 lg:ml-auto">
              <div
                aria-hidden="true"
                className="absolute -inset-x-3 -top-5 bottom-9 translate-x-3 translate-y-3 rounded-t-full rounded-b-[2.25rem] border border-ink/10 sm:-inset-x-4"
              />

              <div className="portrait-sheen relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[2rem] border border-ink/10 shadow-[0_36px_70px_-38px_rgba(24,26,22,0.5)]">
                <img
                  src="/avatar.png"
                  alt="Portrait of Azeem Sanusi"
                  width="460"
                  height="460"
                  className="h-full w-full object-cover object-[50%_40%]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink/20 via-transparent to-transparent"
                />
              </div>

              <div
                aria-hidden="true"
                className="absolute -right-1 -top-5 z-10 grid h-14 w-14 place-items-center rounded-full border border-line bg-cream text-forest shadow-[0_14px_30px_-18px_rgba(24,26,22,0.35)] sm:-right-4 sm:h-16 sm:w-16"
              >
                <svg viewBox="0 0 24 24" className="spin-slow h-5 w-5 sm:h-6 sm:w-6" fill="currentColor">
                  <path d="M12 1.5c.65 5.65 4.85 9.85 10.5 10.5-5.65.65-9.85 4.85-10.5 10.5C11.35 16.85 7.15 12.65 1.5 12 7.15 11.35 11.35 7.15 12 1.5Z" />
                </svg>
              </div>

              <div className="absolute -bottom-6 -left-3 z-10 flex items-center gap-3.5 rounded-2xl border border-line/80 bg-cream/95 px-4 py-3.5 shadow-[0_22px_45px_-26px_rgba(24,26,22,0.4)] backdrop-blur-md sm:-left-7 sm:px-5 sm:py-4">
                <span className="status-dot" aria-hidden="true" />
                <div>
                  <p className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-muted">
                    Currently
                  </p>
                  <p className="mt-1 text-[13px] font-semibold leading-none text-ink sm:text-[13.5px]">
                    Lead Backend Developer
                  </p>
                  <p className="mt-1.5 text-[11.5px] leading-none text-ink-soft">
                    Synergify · Remote
                  </p>
                </div>
              </div>
            </div>
          </Motion.div>
        </Motion.div>

        <Reveal className="mt-20 border-y border-line sm:mt-24 lg:mt-28">
          <div className="grid grid-cols-2 gap-x-6 gap-y-9 py-9 sm:gap-x-10 lg:grid-cols-4 lg:py-10">
            {STATS.map((stat) => (
              <StatCounter key={stat.label} stat={stat} />
            ))}
          </div>
        </Reveal>

        <Reveal
          delay={0.08}
          className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8"
        >
          <p className="shrink-0 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-muted">
            Products I’ve helped build
          </p>
          <ul className="flex flex-wrap items-center gap-x-7 gap-y-2.5">
            {PRODUCTS.map((name) => (
              <li
                key={name}
                className="font-display text-[1.35rem] leading-none text-ink/55 sm:text-[1.45rem]"
              >
                {name}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
};

/* ---------- Selected work ---------- */

const CaseRow = ({ label, text }) => (
  <div className="grid gap-1.5 sm:grid-cols-[7.75rem_1fr] sm:gap-6">
    <h4 className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted sm:pt-[5px]">
      {label}
    </h4>
    <p className="text-[14.5px] leading-[1.7] text-ink-soft sm:text-[15px]">{text}</p>
  </div>
);

const ArchiveItem = ({ project }) => {
  const isLink = Boolean(project.demo);

  const content = (
    <>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h4
            className={`font-display text-[1.55rem] leading-tight tracking-[-0.01em] text-ink ${
              isLink ? "transition-colors duration-300 group-hover:text-forest" : ""
            }`}
          >
            {project.title}
          </h4>
          <span className="rounded-full bg-ink/[0.055] px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.13em] text-ink-soft">
            {project.category}
          </span>
        </div>
        <p className="mt-2 max-w-[32rem] text-[14px] leading-[1.65] text-ink-soft">
          {project.blurb}
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-3 lg:flex-col lg:items-end lg:justify-between">
        <span className="whitespace-nowrap font-display text-[1.2rem] leading-none text-forest">
          {project.metric}
        </span>
        {isLink ? (
          <span
            aria-hidden="true"
            className="grid h-8 w-8 place-items-center rounded-full border border-line text-ink-soft transition-all duration-300 group-hover:border-forest group-hover:bg-forest group-hover:text-cream"
          >
            <ArrowUpRight size={14} strokeWidth={1.8} />
          </span>
        ) : null}
      </div>
    </>
  );

  if (isLink) {
    return (
      <a
        href={project.demo}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-start justify-between gap-5 border-b border-line py-6 lg:py-7"
      >
        {content}
      </a>
    );
  }

  return (
    <div className="flex items-start justify-between gap-5 border-b border-line py-6 lg:py-7">
      {content}
    </div>
  );
};

const WorkSection = ({ activeIndex, onSelect, visibleArchive, onShowMore }) => {
  const project = FEATURED_PROJECTS[activeIndex];
  const reduce = useReducedMotion();
  const remaining = ARCHIVE_PROJECTS.length - visibleArchive;

  return (
    <section id="work" className="section-pad">
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <Reveal>
          <SectionIntro
            index="01"
            label="Selected work"
            title={
              <>
                Work that runs <em className="italic text-forest">the business.</em>
              </>
            }
          >
            Five products I’ve taken from first schema to production. Pick one to see the
            problem, what I built and what changed.
          </SectionIntro>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          <Reveal className="min-w-0 lg:col-span-4">
            <div
              aria-label="Featured projects"
              className="no-scrollbar -mx-6 flex snap-x scroll-pl-6 scroll-pr-6 gap-3 overflow-x-auto px-6 pb-2 lg:mx-0 lg:snap-none lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-line lg:scroll-pl-0 lg:px-0 lg:pb-0"
            >
              {FEATURED_PROJECTS.map((item, index) => {
                const active = index === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onSelect(index)}
                    className={`group flex min-w-[15rem] shrink-0 snap-start flex-col rounded-2xl border p-4 text-left transition-all duration-300 lg:min-w-0 lg:rounded-none lg:border-0 lg:border-b lg:border-line lg:bg-transparent lg:p-0 lg:py-5 lg:pr-4 ${
                      active
                        ? "border-forest/35 bg-cream"
                        : "border-line bg-cream/40 hover:border-ink/20 lg:hover:bg-transparent"
                    }`}
                  >
                    <span className="flex w-full items-start justify-between gap-5">
                      <span className="min-w-0">
                        <span
                          className={`block text-[10.5px] font-semibold tracking-[0.18em] ${
                            active ? "text-forest" : "text-muted"
                          }`}
                        >
                          {item.index}
                        </span>
                        <span
                          className={`mt-1.5 block font-display text-[1.7rem] leading-[1.05] tracking-[-0.01em] transition-colors duration-300 lg:text-[1.85rem] ${
                            active ? "text-forest" : "text-ink group-hover:text-forest"
                          }`}
                        >
                          {item.title}
                        </span>
                        <span className="mt-1.5 hidden text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted lg:block">
                          {item.category}
                        </span>
                      </span>

                      <span
                        aria-hidden="true"
                        className={`mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-500 ${
                          active
                            ? "border-forest bg-forest text-cream"
                            : "border-line text-ink-soft group-hover:border-ink/30"
                        }`}
                      >
                        {active ? (
                          <ArrowRight size={14} strokeWidth={1.8} />
                        ) : (
                          <ArrowUpRight
                            size={14}
                            strokeWidth={1.8}
                            className="transition-transform duration-500 group-hover:rotate-45"
                          />
                        )}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="min-w-0 lg:col-span-8">
            <div
              id="project-panel"
              aria-live="polite"
              className="case-panel relative w-full min-w-0 overflow-hidden rounded-[1.75rem] border border-line p-6 sm:p-9 lg:min-h-[39rem] lg:p-11"
            >
              <AnimatePresence mode="wait" initial={false}>
                <Motion.article
                  key={project.id}
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 1 } : { opacity: 0, y: -10 }}
                  transition={{ duration: reduce ? 0 : 0.32, ease: EASE }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-forest">
                      {project.category}
                    </p>
                    <p className="inline-flex items-center gap-2 rounded-full border border-line bg-porcelain/70 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                      <span className="h-1.5 w-1.5 rounded-full bg-forest" aria-hidden="true" />
                      {project.status}
                    </p>
                  </div>

                  <h3 className="mt-6 font-display text-[2.5rem] leading-[1.02] tracking-[-0.015em] text-ink sm:text-[3.2rem]">
                    {project.title}
                  </h3>
                  <p className="mt-4 max-w-[38rem] text-[16px] leading-[1.65] text-ink-soft sm:text-[17px]">
                    {project.tagline}
                  </p>

                  <div className="mt-8 grid grid-cols-3 gap-4 border-y border-line py-6 sm:gap-6">
                    {project.metrics.map((metric) => (
                      <div key={metric.label}>
                        <p className="font-display text-[1.85rem] leading-none text-ink sm:text-[2.3rem]">
                          {metric.value}
                        </p>
                        <p className="mt-2.5 text-[9.5px] font-semibold uppercase leading-[1.5] tracking-[0.13em] text-muted sm:text-[10px]">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-7 space-y-5">
                    <CaseRow label="The problem" text={project.problem} />
                    <CaseRow label="What I built" text={project.built} />
                    <CaseRow label="The outcome" text={project.outcome} />
                  </div>

                  <div className="mt-8 flex flex-col gap-6 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <ul className="flex flex-wrap gap-2" aria-label="Technology stack">
                      {project.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full border border-line bg-porcelain/50 px-3 py-1.5 text-[11.5px] font-medium text-ink-soft"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    {project.demo ? (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex shrink-0 items-center gap-2 text-[13.5px] font-semibold text-ink transition-colors hover:text-forest"
                      >
                        Visit live product
                        <ArrowUpRight
                          size={16}
                          strokeWidth={1.8}
                          aria-hidden="true"
                          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </a>
                    ) : (
                      <p className="shrink-0 text-[12.5px] text-muted">
                        Partner API · walkthrough on request
                      </p>
                    )}
                  </div>
                </Motion.article>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-24 border-t border-line pt-10 lg:mt-32 lg:pt-12">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
                More work
              </p>
              <h3 className="mt-4 font-display text-[2.1rem] leading-none tracking-[-0.01em] text-ink sm:text-[2.6rem]">
                A wider look at the <em className="italic text-forest">archive.</em>
              </h3>
            </div>
            <p className="max-w-[24rem] text-[14.5px] leading-[1.7] text-ink-soft sm:text-right">
              Products, client builds and side projects across fintech, loyalty, logistics
              and developer tools.
            </p>
          </div>

          <div className="mt-8 grid gap-x-14 border-t border-line lg:grid-cols-2">
            {ARCHIVE_PROJECTS.slice(0, visibleArchive).map((item, index) => (
              <Motion.div
                key={item.title}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: reduce ? 0 : (index % ARCHIVE_PAGE_SIZE) * 0.045,
                  ease: EASE,
                }}
              >
                <ArchiveItem project={item} />
              </Motion.div>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
            {remaining > 0 ? (
              <button
                type="button"
                onClick={onShowMore}
                className="group inline-flex h-12 items-center gap-2.5 rounded-full border border-ink/15 bg-cream/50 px-5 text-[13.5px] font-semibold text-ink transition-all duration-300 hover:border-ink/35 hover:bg-cream"
              >
                Show {Math.min(ARCHIVE_PAGE_SIZE, remaining)} more projects
                <Plus
                  size={16}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="transition-transform duration-500 group-hover:rotate-90"
                />
              </button>
            ) : (
              <p className="text-[13px] font-medium text-ink-soft">
                That’s the full archive for now.
              </p>
            )}
            <p className="text-[12px] font-medium text-muted" aria-live="polite">
              Showing {Math.min(visibleArchive, ARCHIVE_PROJECTS.length)} of{" "}
              {ARCHIVE_PROJECTS.length} projects
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

/* ---------- About ---------- */

const AboutSection = () => (
  <section id="about" className="section-pad border-t border-line/70">
    <div className="mx-auto max-w-[1360px] px-6 md:px-10">
      <Reveal>
        <SectionIntro
          index="02"
          label="About"
          title={
            <>
              I turn messy operations into{" "}
              <em className="italic text-forest">systems that hold up.</em>
            </>
          }
        />
      </Reveal>

      <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-7">
          <p className="font-display text-[clamp(1.65rem,3.1vw,2.55rem)] leading-[1.24] tracking-[-0.01em] text-ink">
            Most of my work starts with a mess: five products with five logins, payouts
            running on spreadsheets, or a checkout that occasionally charges someone twice.{" "}
            <span className="text-ink-soft">
              I turn that into one system with clear rules, a ledger you can audit and
              failure states that tell the truth.
            </span>
          </p>

          <div className="mt-8 grid gap-6 text-[15px] leading-[1.75] text-ink-soft sm:grid-cols-2">
            <p>
              At Synergify, I lead backend delivery across 16 products in the MCOM ecosystem
              and the 247GBS product line. That covers identity, payments, loyalty, logistics
              and multi-tenant SaaS, from the first schema to the 2 a.m. payout that must
              never run twice.
            </p>
            <p>
              I studied Statistics at the University of Ilorin, which is probably why I care
              as much about edge cases and invariants as I do about clean APIs.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-5">
          <div className="rounded-[1.75rem] border border-line bg-cream p-7 sm:p-8">
            <div className="flex items-center gap-3.5">
              <img
                src="/avatar.png"
                alt=""
                width="44"
                height="44"
                className="h-11 w-11 rounded-full object-cover object-top ring-1 ring-ink/10"
              />
              <div>
                <p className="text-[14px] font-semibold text-ink">Azeem Sanusi</p>
                <p className="mt-0.5 text-[12px] text-muted">
                  Backend &amp; Platform Engineer
                </p>
              </div>
            </div>

            <dl className="mt-7 space-y-5 border-t border-line pt-6">
              {FACTS.map((fact) => (
                <div key={fact.label} className="grid grid-cols-[5.75rem_1fr] gap-4">
                  <dt className="text-[10.5px] font-semibold uppercase leading-[1.7] tracking-[0.14em] text-muted">
                    {fact.label}
                  </dt>
                  <dd className="text-[14px] font-medium leading-[1.55] text-ink">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>

      <div className="mt-20 lg:mt-28">
        <Reveal>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
            How I work
          </p>
        </Reveal>
        <div className="mt-8 grid gap-9 md:grid-cols-3 md:gap-10">
          {PRINCIPLES.map((item, index) => (
            <Reveal key={item.number} delay={index * 0.08} className="border-t border-line pt-6">
              <p className="font-display text-[1.65rem] leading-none text-forest">
                {item.number}
              </p>
              <h3 className="mt-4 font-display text-[1.85rem] leading-tight text-ink">
                {item.title}
              </h3>
              <p className="mt-3 max-w-[20rem] text-[14.5px] leading-[1.7] text-ink-soft">
                {item.text}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);

/* ---------- Experience ---------- */

const ExperienceSection = () => (
  <section id="experience" className="section-pad border-t border-line/70">
    <div className="mx-auto max-w-[1360px] px-6 md:px-10">
      <Reveal>
        <SectionIntro
          index="03"
          label="Experience & toolkit"
          title={
            <>
              A track record of <em className="italic text-forest">shipping.</em>
            </>
          }
        >
          I’ve led backend at Synergify since 2024 and shipped products independently
          alongside it. Here is the short version.
        </SectionIntro>
      </Reveal>

      <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <div className="border-t border-line">
            {EXPERIENCE.map((item) => (
              <Reveal
                key={`${item.role}-${item.company}`}
                className="grid gap-4 border-b border-line py-8 sm:grid-cols-[8.75rem_1fr] sm:gap-8 sm:py-9"
              >
                <div>
                  <p className="text-[11px] font-semibold uppercase leading-[1.6] tracking-[0.14em] text-muted">
                    {item.period}
                  </p>
                  {item.mode ? (
                    <p className="mt-1 text-[12px] text-muted">{item.mode}</p>
                  ) : null}
                </div>

                <div>
                  <h3 className="font-display text-[1.95rem] leading-[1.08] tracking-[-0.01em] text-ink sm:text-[2.15rem]">
                    {item.role}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] font-semibold text-forest">
                    {item.company}
                  </p>
                  <p className="mt-4 text-[15px] leading-[1.7] text-ink-soft">
                    {item.summary}
                  </p>

                  {item.highlights.length > 0 ? (
                    <ul className="mt-4 space-y-2.5">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex gap-3 text-[14px] leading-[1.68] text-ink-soft"
                        >
                          <span
                            className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-forest/70"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.1} className="lg:col-span-5">
          <div className="rounded-[1.75rem] border border-line bg-cream p-7 sm:p-8">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-display text-[2.1rem] leading-none tracking-[-0.01em] text-ink">
                Toolkit
              </h3>
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                Daily drivers
              </span>
            </div>
            <p className="mt-3 text-[14px] leading-relaxed text-ink-soft">
              The stack I reach for most.
            </p>

            <div className="mt-7 border-t border-line">
              {TOOLKIT.map((group) => (
                <div key={group.label} className="border-b border-line py-4">
                  <h4 className="text-[10px] font-semibold uppercase tracking-[0.16em] text-forest">
                    {group.label}
                  </h4>
                  <p className="mt-2 text-[13.5px] leading-[1.7] text-ink-soft">
                    {group.items.join(" · ")}
                  </p>
                </div>
              ))}
              <p className="border-b border-line py-4 text-[12.5px] leading-relaxed text-muted">
                Also Rust, Bun and Hono for side projects.
              </p>
            </div>

            <a
              href={PROFILE.resumeUrl}
              download="Azeem_Sanusi_resume.pdf"
              className="group mt-6 flex h-12 items-center justify-between rounded-full border border-ink/15 px-5 text-[13.5px] font-semibold text-ink transition-all duration-300 hover:border-ink/35 hover:bg-porcelain"
            >
              <span>Download full CV</span>
              <Download
                size={16}
                strokeWidth={1.8}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-y-0.5"
              />
            </a>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

/* ---------- Contact ---------- */

const contactLinkClass =
  "group inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-cream transition-colors duration-300 hover:text-sand";

const ContactCard = ({ copied, onCopyEmail }) => (
  <div className="rounded-[1.65rem] border border-cream/[0.12] bg-cream/[0.055] p-6 sm:p-7">
    <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-cream/60">
      Direct line
    </p>

    <ul className="mt-4 divide-y divide-cream/10">
      <li className="flex items-center justify-between gap-4 py-4">
        <div className="min-w-0">
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-cream/60">
            Email
            <span
              aria-live="polite"
              className="ml-2.5 text-[11px] font-medium normal-case tracking-normal text-sand"
            >
              {copied ? "Copied" : ""}
            </span>
          </p>
          <a href={PROFILE.mailto} className={`${contactLinkClass} mt-1 break-all`}>
            {PROFILE.email}
          </a>
        </div>
        <button
          type="button"
          onClick={onCopyEmail}
          aria-label={copied ? "Email address copied" : "Copy email address"}
          title={copied ? "Copied" : "Copy email"}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-cream/15 text-cream/75 transition-all duration-300 hover:border-cream/35 hover:bg-cream/10 hover:text-cream"
        >
          {copied ? (
            <Check size={16} strokeWidth={1.8} aria-hidden="true" />
          ) : (
            <Copy size={15} strokeWidth={1.8} aria-hidden="true" />
          )}
        </button>
      </li>

      <li className="flex items-center justify-between gap-4 py-4">
        <div>
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-cream/60">
            Phone
          </p>
          <a href={PROFILE.phoneHref} className={`${contactLinkClass} mt-1`}>
            {PROFILE.phone}
          </a>
        </div>
        <Phone size={16} strokeWidth={1.8} className="shrink-0 text-cream/55" aria-hidden="true" />
      </li>

      <li className="flex items-center justify-between gap-4 py-4">
        <div>
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-cream/60">
            LinkedIn
          </p>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={`${contactLinkClass} mt-1`}
          >
            {PROFILE.linkedinLabel}
            <ArrowUpRight
              size={14}
              strokeWidth={1.8}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>
        <Linkedin size={16} strokeWidth={1.8} className="shrink-0 text-cream/55" aria-hidden="true" />
      </li>

      <li className="flex items-center justify-between gap-4 py-4">
        <div>
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-cream/60">
            GitHub
          </p>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`${contactLinkClass} mt-1`}
          >
            {PROFILE.githubLabel}
            <ArrowUpRight
              size={14}
              strokeWidth={1.8}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>
        <Github size={16} strokeWidth={1.8} className="shrink-0 text-cream/55" aria-hidden="true" />
      </li>
    </ul>

    <div className="mt-2 flex flex-wrap items-center justify-between gap-4 border-t border-cream/10 pt-5">
      <p className="inline-flex items-center gap-2 text-[12.5px] text-cream/55">
        <MapPin size={14} strokeWidth={1.8} aria-hidden="true" />
        {PROFILE.location}
      </p>
      <a
        href={PROFILE.resumeUrl}
        download="Azeem_Sanusi_resume.pdf"
        className="group inline-flex items-center gap-2 text-[13px] font-semibold text-cream underline decoration-cream/25 underline-offset-4 transition-colors hover:text-sand hover:decoration-sand"
      >
        Download CV
        <Download
          size={14}
          strokeWidth={1.8}
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:translate-y-0.5"
        />
      </a>
    </div>
  </div>
);

const ContactSection = ({ copied, onCopyEmail }) => (
  <section id="contact" className="px-4 pb-4 pt-4 sm:px-6 sm:pb-6 lg:px-10">
    <div className="mx-auto max-w-[1360px]">
      <div className="cta-panel relative overflow-hidden rounded-[2rem] px-6 py-14 text-cream sm:rounded-[2.75rem] sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <div className="relative z-10 grid gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-7">
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-cream/65">
              <span className="status-dot status-dot--light" aria-hidden="true" />
              Open to new opportunities
            </p>
            <h2 className="mt-6 font-display text-[clamp(3rem,6.2vw,5.4rem)] leading-[0.98] tracking-[-0.02em] text-cream">
              Tell me what you’re <em className="italic text-sand">building.</em>
            </h2>
            <p className="mt-6 max-w-[32rem] text-[16px] leading-[1.72] text-cream/70">
              I’m open to senior backend and platform roles, and to select product work.
              Email or WhatsApp is the fastest way to reach me.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.mailto}
                className="group inline-flex h-14 items-center gap-3 rounded-full bg-cream pl-6 pr-2 text-[14.5px] font-semibold text-forest-deep transition-colors duration-300 hover:bg-white"
              >
                Email Azeem
                <span
                  aria-hidden="true"
                  className="grid h-10 w-10 place-items-center rounded-full bg-forest-deep text-cream transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-45"
                >
                  <ArrowUpRight size={17} strokeWidth={1.8} />
                </span>
              </a>

              <a
                href={PROFILE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-14 items-center gap-2.5 rounded-full border border-cream/25 px-6 text-[14.5px] font-semibold text-cream transition-colors duration-300 hover:border-cream/50 hover:bg-cream/[0.06]"
              >
                <MessageCircle size={17} strokeWidth={1.8} aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <ContactCard copied={copied} onCopyEmail={onCopyEmail} />
          </Reveal>
        </div>
      </div>
    </div>
  </section>
);

/* ---------- Footer ---------- */

const Footer = () => (
  <footer className="relative z-10 mx-auto flex max-w-[1360px] flex-col items-center justify-between gap-4 px-6 py-8 text-[12.5px] text-muted sm:flex-row md:px-10">
    <p>© {new Date().getFullYear()} Azeem Sanusi. All rights reserved.</p>
    <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
      <a
        href={PROFILE.github}
        target="_blank"
        rel="noopener noreferrer"
        className="transition-colors hover:text-ink"
      >
        GitHub
      </a>
      <a
        href={PROFILE.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="transition-colors hover:text-ink"
      >
        LinkedIn
      </a>
      <a href={PROFILE.mailto} className="transition-colors hover:text-ink">
        Email
      </a>
      <a href="#top" className="group inline-flex items-center gap-1.5 transition-colors hover:text-ink">
        Back to top
        <ArrowUp
          size={13}
          strokeWidth={1.8}
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:-translate-y-0.5"
        />
      </a>
    </div>
  </footer>
);

/* ---------- App ---------- */

const App = () => {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [visibleArchive, setVisibleArchive] = useState(ARCHIVE_PAGE_SIZE);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef(null);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < 240) setActiveSection("");
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-38% 0px -55% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  useEffect(
    () => () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    },
    [],
  );

  const handleCopyEmail = async () => {
    let copiedOk = false;

    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(PROFILE.email);
        copiedOk = true;
      } catch {
        copiedOk = false;
      }
    }

    if (!copiedOk) {
      const field = document.createElement("textarea");
      field.value = PROFILE.email;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      try {
        copiedOk = document.execCommand("copy");
      } catch {
        copiedOk = false;
      }
      field.remove();
    }

    if (!copiedOk) return;

    setCopied(true);
    if (copyTimer.current) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 2200);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-porcelain font-sans text-ink">
      <Motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-forest"
        aria-hidden="true"
      />
      <div className="grain-overlay" aria-hidden="true" />

      <Header
        scrolled={scrolled}
        activeSection={activeSection}
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((open) => !open)}
        onCloseMenu={closeMenu}
      />

      <MobileMenu open={menuOpen} onClose={closeMenu} />

      <main className="relative z-10">
        <Hero />
        <WorkSection
          activeIndex={activeProjectIndex}
          onSelect={setActiveProjectIndex}
          visibleArchive={visibleArchive}
          onShowMore={() =>
            setVisibleArchive((count) =>
              Math.min(count + ARCHIVE_PAGE_SIZE, ARCHIVE_PROJECTS.length),
            )
          }
        />
        <AboutSection />
        <ExperienceSection />
        <ContactSection copied={copied} onCopyEmail={handleCopyEmail} />
      </main>

      <Footer />
    </div>
  );
};

export default App;
