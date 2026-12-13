import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import portrait from "./assets/maneesh.jpg";
import babyImg from "./assets/baby-category.png";
import videoImg from "./assets/video-review.jpg";
import pricingImg from "./assets/pricing-tool.png";
import catalogImg from "./assets/catalog-mobile.png";
import target from "./assets/logos/target.svg";
import meesho from "./assets/logos/meesho.svg";
import blackbuck from "./assets/logos/blackbuck.svg";
import payu from "./assets/logos/payu.svg";
import citrus from "./assets/logos/citrus.svg";
import ola from "./assets/logos/ola.svg";

const EMAIL = "maneesh148@gmail.com";
const RESUME = "./Maneesh-Jaiswal-Resume.pdf";

const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#approach", label: "Approach" },
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
];

const stats = [
  { value: "13+", label: "Years of experience" },
  { value: "4", label: "0→1 products launched" },
  { value: "6", label: "Company awards" },
];

const logos = [
  { src: target, name: "Target" },
  { src: meesho, name: "Meesho" },
  { src: blackbuck, name: "BlackBuck" },
  { src: payu, name: "PayU" },
  { src: citrus, name: "Citrus" },
  { src: ola, name: "Ola" },
];

type Project = {
  title: string;
  desc: string;
  img: string;
  alt: string;
  tags: string[];
  href?: string;
  flag?: string;
  comingSoon?: boolean;
};

const featured: Project = {
  title: "Elevating Target Baby category to help busy parents shop with ease",
  desc: "Business goal: increase average order value (AOV) and units per order (UPO) by improving how parents discover and shop Baby essentials.",
  img: babyImg,
  alt: "Elevating Target Baby category case study cover",
  tags: ["Target", "E-commerce", "2025"],
  comingSoon: true,
};

const projects: Project[] = [
  {
    title: "Video Reviews",
    desc: "Building shopper confidence and sales with video reviews. I enhanced Target's review experience so guests can add and watch video reviews right on the product page.",
    img: videoImg,
    alt: "Video reviews on Target product pages, capture and playback screens",
    tags: ["Target", "Guest Experience", "2025"],
    flag: "Latest case study",
    href: "https://www.figma.com/proto/T4LYDEZcXDKMn1HHyRAZaP/Case-Study--Enhancing-Review-Experience-with-Video-Reviews?node-id=2-3",
  },
  {
    title: "Pricing Tool",
    desc: "How I designed Meesho's pricing tool to change how sellers view their prices and decide whether to lower them, driving lower prices across the platform so customers get the best deals.",
    img: pricingImg,
    alt: "Meesho Pricing Tool seller dashboard",
    tags: ["Meesho", "Seller Platform", "2023"],
    flag: "Most recommended read",
    href: "https://www.figma.com/deck/vcAxzwC0E8Sr5PezPIEt5S/Untitled?node-id=18-150&t=uXaMpVSxEKyKkEiE-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1",
  },
  {
    title: "Catalog Listing on Mobile",
    desc: "Designing the catalogue listing feature on mobile to onboard millions of long-tail and first-time sellers onto the platform.",
    img: catalogImg,
    alt: "Catalog listing flow on two mobile screens",
    tags: ["Meesho", "Mobile", "2023"],
    href: "https://www.figma.com/proto/wm8E6rRgGpnWy2MwyiZ7b5/Maneesh-UX-Case-Study?node-id=349-12409&t=IoVZPUcyQauzaPSY-0&scaling=scale-down&page-id=349%3A6548&starting-point-node-id=349%3A12409&content-scaling=fixed",
  },
];

const approach = [
  {
    title: "Discover",
    lead: "Understand the problem before designing the solution.",
    desc: "I combine user insights, business context, and data to uncover opportunities worth solving.",
    tags: "Research • Analytics • Stakeholder Alignment",
  },
  {
    title: "Define",
    lead: "Align teams around the right opportunity.",
    desc: "I synthesize insights into clear problem statements, priorities, and success metrics.",
    tags: "Problem Framing • Prioritization • Journey Mapping",
  },
  {
    title: "Explore & Validate",
    lead: "Test assumptions early and reduce risk.",
    desc: "I explore multiple directions, prototype rapidly, and validate ideas before scaling investment.",
    tags: "Ideation • Prototyping • User Testing",
  },
  {
    title: "Design",
    lead: "Create experiences that are simple, scalable, and intuitive.",
    desc: "I focus on usability, consistency, accessibility, and long-term product growth.",
    tags: "UX Design • UI Design • Design Systems",
  },
  {
    title: "Deliver",
    lead: "Transform ideas into products through strong collaboration.",
    desc: "I partner closely with product and engineering to ensure quality from concept to launch.",
    tags: "Execution • Design QA • Cross-functional Leadership",
  },
  {
    title: "Optimize",
    lead: "Measure outcomes and continuously improve.",
    desc: "I use data, feedback, and experimentation to refine experiences and maximize impact.",
    tags: "Metrics • Experimentation • Iteration",
  },
];

const capabilities = [
  {
    title: "Product Strategy & Problem Solving",
    desc: "I help teams uncover the right opportunities, align stakeholders, and define clear product direction before a single screen is designed.",
    list: ["Product vision & strategy", "Opportunity discovery", "Prioritization & trade-offs"],
  },
  {
    title: "User Empathy & Research",
    desc: "I combine research, customer feedback, and data to deeply understand user needs and design experiences that solve real problems.",
    list: ["User research & synthesis", "Journey mapping", "Insight-driven decisions"],
  },
  {
    title: "0→1 Product Innovation",
    desc: "From idea to launch, I lead end-to-end product development, validating assumptions early and turning concepts into products people love.",
    list: ["Discovery & experimentation", "Rapid prototyping", "Launch & iteration"],
  },
  {
    title: "Systems Thinking & Design at Scale",
    desc: "I design scalable platforms, workflows, and design systems that bring consistency, efficiency, and long-term maintainability.",
    list: ["Design systems", "Platform ecosystems", "Operational scalability"],
  },
  {
    title: "AI-Augmented Product Development",
    desc: "I leverage AI across research, ideation, prototyping, and documentation to accelerate workflows and increase team effectiveness.",
    list: ["AI-assisted research", "Faster prototyping", "Workflow automation"],
  },
  {
    title: "Leadership & Business Impact",
    desc: "I mentor designers, influence product direction, and drive outcomes that improve customer experience, growth, and business performance.",
    list: [
      "Team leadership & coaching",
      "Cross-functional influence",
      "Growth & conversion impact",
    ],
  },
];

const skills = [
  "UX Research",
  "Interaction Design",
  "Systems Thinking",
  "Design Systems",
  "Figma",
  "Framer",
  "AI Prototyping",
  "Mentoring",
];

const experience = [
  {
    company: "Target Corp.",
    period: "2024 – Now",
    role: "Lead UX Designer (L6), Guest UX",
    desc: "Leading product design for discretionary categories, solving digital shopping experiences across discovery, browse and PDP for millions of Target guests in the US.",
  },
  {
    company: "Meesho",
    period: "2021 – 24",
    role: "Lead Product Designer",
    desc: "Owned pricing, seller growth and non-GST charters across buyer and seller side. Built the Crystal Design System from scratch and mentored designers across the Pricing and Seller Growth pods.",
  },
  {
    company: "BlackBuck",
    period: "2018 – 21",
    role: "Senior Product Designer",
    desc: "Designed supply- and demand-side apps so truckers get max loads and manage truck performance, including the Auto-Recharge Plus FASTag subscription, a top revenue contributor at launch.",
  },
  {
    company: "PayU / Citrus Pay",
    period: "2016 – 18",
    role: "Product Designer",
    desc: "Co-designed LazyPay BNPL from 0→1 and the full Citrus consumer payments experience: wallet, UPI, recharge and bill payments across app and web.",
  },
  {
    company: "Ola & Angel Film Studio",
    period: "2012 – 16",
    role: "Communication & Motion Design",
    desc: "Communication design at Ola, including PM Modi's E-rickshaw launch campaign. Before that, 3D, motion and VFX work for film and FMCG branding.",
  },
];

const socials = [
  { href: "https://www.linkedin.com/in/maneesh-jaiswal-16902363/", label: "LinkedIn" },
  { href: "https://www.behance.net/Designermaneesh", label: "Behance" },
  { href: "https://dribbble.com/Designermaneesh", label: "Dribbble" },
];

function Arrow({ className = "", down = false }: { className?: string; down?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height="18"
      viewBox="0 0 24 24"
      width="18"
    >
      <path
        d={down ? "M12 5v14M6 13l6 6 6-6" : "M7 17L17 7M9 7h8v8"}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function Eyebrow({
  num,
  children,
  dark = false,
}: {
  num: string;
  children: string;
  dark?: boolean;
}) {
  return (
    <p
      data-reveal
      className={`mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] ${dark ? "text-blue-300" : "text-blue-600"}`}
    >
      <span className="font-display">{num}</span>
      <span className={`h-px w-8 ${dark ? "bg-blue-300/60" : "bg-blue-600/50"}`} />
      {children}
    </p>
  );
}

function Tags({ tags, dark = false }: { tags: string[]; dark?: boolean }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${dark ? "bg-white/10 text-white/80" : "bg-neutral-100 text-neutral-600"}`}
          key={tag}
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openRole, setOpenRole] = useState(0);
  const [active, setActive] = useState("");
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const reduceMotion = useReducedMotion();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 30,
    restDelta: 0.001,
  });

  // Scroll progress + header state
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section highlighting + reveal-on-scroll
  useEffect(() => {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((el) => sectionObserver.observe(el));

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => revealObserver.observe(el));

    return () => {
      sectionObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  return (
  <div className="min-h-screen overflow-x-clip bg-white text-neutral-950">

    {/* Skip to content */}
    <a
      className="sr-only focus:not-sr-only"
      href="#work"
    >
      Skip to content
    </a>
    
{/* Navigation wrapper keeps the original layout space */}


<header className="sticky top-0 z-50 w-full border-b border-neutral-200/90 bg-white/95 backdrop-blur-xl">
  
<div className="mx-auto flex h-[76px] w-full max-w-[1100px] items-center justify-between px-6 lg:px-10">

      {/* Profile */}
      <a className="group flex items-center gap-3" href="#">
        <span className="relative">
          <img
            alt="Maneesh Jaiswal"
            className="h-11 w-11 rounded-xl object-cover object-top ring-1 ring-neutral-200 transition group-hover:ring-blue-600"
            src={portrait}
          />
        </span>

        <span className="leading-tight">
          <span className="font-display block text-base font-semibold tracking-tight">
            Maneesh Jaiswal
          </span>
          <span className="block text-xs text-neutral-500">
            Lead Product Designer
          </span>
        </span>
      </a>

      {/* Desktop Navigation */}
      <nav className="hidden items-center gap-7 text-sm font-medium lg:flex">
        {navLinks.map((link) => (
          <a
            className={`relative py-3 transition after:absolute after:bottom-0 after:left-0 after:h-0.5 after:rounded-full after:bg-blue-600 after:transition-all ${
              active === link.href
                ? "text-neutral-950 after:w-full"
                : "text-neutral-500 after:w-0 hover:text-neutral-950 hover:after:w-full"
            }`}
            href={link.href}
            key={link.href}
          >
            {link.label}
          </a>
        ))}
      </nav>

      {/* Contact */}
      <a
        className="group hidden items-center gap-2 border-b border-neutral-950 pb-1 text-sm font-semibold text-neutral-950 transition hover:border-blue-600 hover:text-blue-600 lg:inline-flex"
        href="#contact"
      >
        Let's talk
        <Arrow className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>

      {/* Mobile Menu */}
      <button
        aria-expanded={menuOpen}
        aria-label="Toggle navigation"
        className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 transition hover:border-neutral-950 lg:hidden"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <svg
          aria-hidden="true"
          fill="none"
          height="20"
          viewBox="0 0 24 24"
          width="20"
        >
          <path
            d={menuOpen ? "M6 6l12 12M18 6L6 18" : "M4 8h16M4 16h16"}
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.7"
          />
        </svg>
      </button>
    </div>

    {/* Mobile Dropdown */}
    {menuOpen && (
      <nav className="flex flex-col gap-4 border-t border-neutral-200 px-6 py-6 lg:hidden">
        {[...navLinks, { href: "#contact", label: "Contact" }].map((link) => (
          <a
            className="text-base font-medium"
            href={link.href}
            key={link.href}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </nav>
    )}

    {/* Scroll Progress */}
    <motion.div
      aria-hidden="true"
      className="absolute bottom-0 left-0 h-0.5 origin-left rounded-full bg-blue-600"
      style={{ width: "100%", scaleX: smoothProgress }}
    />
  </header>


      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="hero-grid pointer-events-none absolute inset-0" />
          <div className="pointer-events-none absolute -right-32 top-10 h-[34rem] w-[34rem] rounded-full bg-blue-100/70 blur-3xl" />
          <div className="relative mx-auto grid max-w-[1100px] items-center gap-16 px-6 pb-20 pt-14 lg:grid-cols-[1.25fr_.75fr] lg:px-10 lg:pb-28 lg:pt-20">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.p
                className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm text-neutral-600 shadow-sm"
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ delay: 0.08, duration: 0.5 }}
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-500 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-600" />
                </span>
                Hey, I'm Maneesh · Leading design at Target Corp.
              </motion.p>
              <motion.h1
                className="font-display max-w-[620px] text-[2.75rem] font-semibold leading-[1.06] tracking-[-0.045em] sm:text-5xl xl:text-[4.25rem]"
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ delay: 0.16, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="block">Product designer</span>
                <span className="mt-2 block">
                  who sets <span className="text-blue-600">strategy</span>,
                </span>
                <span className="mt-1 block text-neutral-500">
                  not just <span className="text-neutral-950">screens.</span>
                </span>
              </motion.h1>
              <p className="mt-8 max-w-xl text-lg leading-8 text-neutral-600">
                I combine product strategy, user empathy, systems thinking, and design leadership to
                build scalable experiences that drive customer and business outcomes. Currently
                shaping Guest Experience at Target. Previously at Meesho, BlackBuck, PayU, and Ola.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  className="group inline-flex items-center gap-2 rounded-full bg-neutral-950 px-7 py-4 text-sm font-semibold text-white transition hover:bg-blue-600"
                  href="#work"
                >
                  View case studies
                  <Arrow className="transition group-hover:translate-y-0.5" down />
                </a>
                <a
                  className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-7 py-4 text-sm font-semibold transition hover:border-neutral-950"
                  download
                  href={RESUME}
                >
                  Download Resume
                  <Arrow down />
                </a>
              </div>
              <motion.ul
                className="mt-14 grid max-w-xl grid-cols-3 divide-x divide-neutral-200 border-y border-neutral-200"
                aria-label="Highlights"
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ delay: 0.46, duration: 0.55 }}
              >
                {stats.map((stat, i) => (
                  <motion.li
                    key={stat.label}
                    className="px-5 py-5 first:pl-0 last:pr-0"
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                    transition={{ delay: 0.52 + i * 0.08, duration: 0.45 }}
                  >
                    <div className="flex items-end gap-2">
                      <p className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                        {stat.value}
                      </p>
                      <div className="mb-1.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                        {i === 0 && (
                          <svg aria-hidden="true" fill="none" height="18" viewBox="0 0 24 24" width="18">
                            <path d="M12 7v5l3 2M8 3h8M12 22a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
                          </svg>
                        )}
                        {i === 1 && (
                          <svg aria-hidden="true" fill="none" height="18" viewBox="0 0 24 24" width="18">
                            <path d="M4 17V9m5 8V5m5 12v-6m5 6V3" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" />
                          </svg>
                        )}
                        {i === 2 && (
                          <svg aria-hidden="true" fill="none" height="18" viewBox="0 0 24 24" width="18">
                            <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Zm0 2H4v2a4 4 0 0 0 4 4m9-6h3v2a4 4 0 0 1-4 4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
                          </svg>
                        )}
                      </div>
                    </div>
                    <p className="mt-2 text-sm text-neutral-500">{stat.label}</p>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>

            <motion.div
              className="relative mx-auto w-full max-w-[420px]"
              initial={reduceMotion ? false : { opacity: 0, x: 24, rotate: 1 }}
              animate={reduceMotion ? undefined : { opacity: 1, x: 0, rotate: 0 }}
              transition={{ delay: 0.28, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="absolute -inset-3 rotate-3 rounded-[2.25rem] bg-neutral-950" />
              <div className="absolute -inset-3 -rotate-2 rounded-[2.25rem] bg-blue-600" />
              <div className="relative overflow-hidden rounded-[2rem] bg-neutral-100">
                <img
                  alt="Portrait of Maneesh Jaiswal"
                  className="aspect-[900/1147] w-full object-cover"
                  src={portrait}
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-neutral-950/80 via-neutral-950/30 to-transparent p-6 pt-20 text-white">
                  <p className="font-display text-xl font-semibold">Maneesh Jaiswal</p>
                  <p className="text-sm text-white/75">Lead UX Designer · Bengaluru, India</p>
                </div>
              </div>
              <div className="absolute -left-7 top-0 z-20 sm:-left-9 sm:top-1">
                <div className="float-a flex items-center gap-3 whitespace-nowrap rounded-2xl border border-neutral-200 bg-white px-4 py-3 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.25)]">
                  <img alt="" className="h-5 w-auto brightness-0" src={target} />
                  <div className="text-xs leading-tight">
                    <p className="font-semibold">Currently at Target</p>
                    <p className="text-neutral-500">Guest UX</p>
                  </div>
                </div>
              </div>
              <div className="float-b absolute -right-4 bottom-28 rounded-2xl bg-neutral-950 px-5 py-4 text-white shadow-[0_18px_40px_-14px_rgba(0,0,0,0.4)] sm:-right-10">
                <p className="font-display text-3xl font-semibold leading-none text-blue-400">
                  13+
                </p>
                <p className="mt-1 text-xs text-white/70">years designing</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Logos */}
        <section
          aria-label="Companies I've worked with"
          className="border-y border-neutral-200 bg-neutral-50 py-8"
        >
          <div className="marquee">
            <div className="marquee-track">
              {[...logos, ...logos].map((logo, i) => (
                <img
                  alt={i < logos.length ? logo.name : ""}
                  className="logo-img"
                  key={`${logo.name}-${i}`}
                  src={logo.src}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Work */}
        <section
          id="work"
          className="mx-auto max-w-[1100px] scroll-mt-20 px-6 py-24 lg:px-10 lg:py-32"
        >
          <Eyebrow num="01">Recent Project Case Studies</Eyebrow>
          <div className="mb-14 flex w-full flex-col gap-6">
            <h2
              data-reveal
              className="font-display w-full text-4xl font-semibold tracking-[-0.035em] sm:text-5xl"
            >
              Most impactful projects I worked on recently
            </h2>
            <p className="w-full text-neutral-500">
              Designing products that balance user needs, business goals, and technical realities.
            </p>
          </div>

          <ol className="flex flex-col divide-y divide-neutral-200">
            {[featured, ...projects].map((project, i) => {
              const Item = project.href ? "a" : "div";
              const linkProps = project.href
                ? { href: project.href, target: "_blank", rel: "noopener" }
                : {};
              return (
                <motion.li
                  className="py-14 first:pt-0 last:pb-0 lg:py-20"
                  initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                  key={project.title}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  viewport={{ once: true, amount: 0.18 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                >
                  <Item
                    {...linkProps}
                    className="group grid items-center gap-8 lg:grid-cols-[minmax(0,640px)_minmax(0,1fr)] lg:gap-16"
                  >
                    {/* All project thumbnails use the same 16:9 aspect ratio */}
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[1.25rem] bg-neutral-100 ring-1 ring-neutral-200 transition duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_24px_60px_-32px_rgba(15,23,42,0.35)]">
                      <img
                        alt={project.alt}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                        loading="lazy"
                        src={project.img}
                      />
                      {project.href && (
                        <div className="absolute inset-0 flex items-center justify-center bg-neutral-950/0 opacity-0 transition duration-500 group-hover:bg-neutral-950/20 group-hover:opacity-100">
                          <span className="translate-y-3 rounded-full bg-white px-5 py-3 text-sm font-semibold text-neutral-950 shadow-xl transition duration-500 group-hover:translate-y-0">
                            Explore case study
                            <span aria-hidden="true" className="ml-2">↗</span>
                          </span>
                        </div>
                      )}
                      {(project.flag || project.comingSoon) && (
                        <span
                          className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${project.comingSoon ? "bg-neutral-950 text-white" : "bg-white text-blue-700"}`}
                        >
                          {project.comingSoon ? "Coming Soon" : `★ ${project.flag}`}
                        </span>
                      )}
                    </div>

                    {/* Supporting text */}
                    <div className="flex flex-col">
                      <span className="flex items-center gap-3 font-display text-sm font-semibold text-blue-600">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-blue-200 bg-blue-50">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="h-px w-10 bg-neutral-300" />
                        <span className="text-xs font-medium uppercase tracking-[0.16em] text-neutral-400">
                          Case study
                        </span>
                      </span>
                      <h3 className="font-display mt-5 text-3xl font-semibold leading-tight tracking-tight transition group-hover:text-blue-600 sm:text-[2.1rem]">
                        {project.title}
                      </h3>
                      <p className="mt-4 leading-7 text-neutral-500">{project.desc}</p>
                      <div className="mt-6">
                        <Tags tags={project.tags} />
                      </div>
                      <div className="mt-8">
                        {project.href ? (
                          <span className="inline-flex items-center gap-3 text-sm font-semibold">
                            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-950 text-white transition group-hover:bg-blue-600">
                              <Arrow className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </span>
                            View case study
                          </span>
                        ) : (
                          <span className="text-sm font-medium text-neutral-400">
                            Case study in progress
                          </span>
                        )}
                      </div>
                    </div>
                  </Item>
                </motion.li>
              );
            })}
          </ol>
        </section>

        {/* Approach */}
        <section
          id="approach"
          className="scroll-mt-16 bg-[#eef2f8] px-6 py-24 text-neutral-950 lg:px-10 lg:py-32"
        >
          <div className="mx-auto max-w-[1100px]">
            <Eyebrow num="02">My Approach</Eyebrow>
            <div className="flex w-full flex-col gap-6">
              <h2
                data-reveal
                className="font-display w-full text-4xl font-semibold tracking-[-0.035em] sm:text-5xl"
              >
                Understand deeply, align early, validate quickly, measure impact.
              </h2>
              <p className="w-full leading-7 text-slate-600">
                Every challenge is different, but my approach stays consistent. I work across
                design, product, engineering, and research to turn ambiguity into meaningful
                outcomes.
              </p>
            </div>
            <ol className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {approach.map((item, i) => (
                <motion.li
                  data-reveal
                  className="group relative min-h-full overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white px-7 pb-24 pt-7 shadow-[0_16px_40px_-28px_rgba(15,23,42,0.35)] transition duration-300 hover:-translate-y-2 hover:border-blue-300 hover:shadow-[0_28px_55px_-30px_rgba(37,99,235,0.28)]"
                  initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                  key={item.title}
                  transition={{ delay: i * 0.055, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  viewport={{ once: true, amount: 0.2 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                >
                  <div className="relative flex h-11 w-11 items-center justify-center rounded-full border border-blue-100 bg-blue-50 font-display text-sm font-bold text-blue-700 transition duration-300 group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white">
                    0{i + 1}
                  </div>
                  <h3 className="font-display relative mt-7 text-2xl font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="relative mt-3 min-h-12 font-medium leading-6 text-neutral-800">
                    {item.lead}
                  </p>
                  <p className="relative mt-3 text-sm leading-6 text-slate-500">{item.desc}</p>
                  <div className="absolute bottom-7 left-7 right-7 flex items-center gap-2 border-t border-slate-100 pt-5">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                    <p className="text-[11px] font-semibold uppercase leading-5 tracking-[0.08em] text-blue-700">
                      {item.tags}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>

        {/* Skills */}
        <section
          id="skills"
          className="mx-auto max-w-[1100px] scroll-mt-20 px-6 py-24 lg:px-10 lg:py-32"
        >
          <Eyebrow num="03">Skills</Eyebrow>
          <div className="mb-14 flex w-full flex-col gap-6">
            <h2
              data-reveal
              className="font-display w-full text-4xl font-semibold tracking-[-0.035em] sm:text-5xl"
            >
              What I bring to product teams
            </h2>
            <p className="w-full leading-7 text-neutral-500">
              I help teams turn complex problems into scalable products by combining strategy, user
              empathy, systems thinking, leadership, and modern design practices. My focus is always
              on creating measurable impact for both customers and businesses.
            </p>
          </div>
          <div className="grid border-t border-neutral-200 md:grid-cols-2">
            {capabilities.map((cap, i) => (
              <div
                data-reveal
                className="group grid gap-6 border-b border-neutral-200 py-8 md:[&:nth-child(odd)]:border-r md:[&:nth-child(odd)]:pr-8 md:[&:nth-child(even)]:pl-8"
                key={cap.title}
              >
                <div className="flex items-start gap-5">
                  <span className="font-display mt-1 text-sm font-bold tabular-nums text-blue-600">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-semibold leading-tight tracking-tight transition group-hover:text-blue-600">
                      {cap.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-6 text-neutral-500">{cap.desc}</p>
                  </div>
                </div>
                <ul className="ml-10 flex flex-wrap items-start gap-2">
                  {cap.list.map((item) => (
                    <li
                      className="whitespace-nowrap rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs font-medium text-neutral-700 transition group-hover:border-blue-100 group-hover:bg-blue-50 group-hover:text-blue-700"
                      key={item}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-16 bg-neutral-50 px-6 py-24 lg:px-10 lg:py-32">
          <div className="mx-auto grid max-w-[1100px] items-center gap-14 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
            <div
              data-reveal
              className="relative overflow-hidden rounded-[2rem] border border-neutral-200 bg-white p-6 shadow-[0_24px_60px_-38px_rgba(15,23,42,0.35)] sm:p-8"
            >
              <div className="relative flex flex-col">
                <div className="flex items-center gap-4">
                  <img
                    alt="Maneesh Jaiswal"
                    className="h-20 w-20 rounded-[1.25rem] object-cover object-top ring-1 ring-neutral-200"
                    src={portrait}
                  />
                  <div>
                    <p className="font-display text-2xl font-semibold">Maneesh Jaiswal</p>
                    <p className="mt-1 text-sm text-neutral-500">
                      Lead UX Designer · Target Corp.
                    </p>
                  </div>
                </div>
                <blockquote className="font-display mt-8 text-2xl font-medium leading-snug tracking-tight sm:text-[1.7rem]">
                  “Understand deeply, align early, validate quickly, and{" "}
                  <span className="text-blue-600">measure impact</span>.”
                </blockquote>
                <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-neutral-100 pt-6">
                  {[
                    ["Based in", "Bengaluru, India"],
                    ["Experience", "13+ years"],
                    ["Domains", "E-commerce, Fintech, Logistics"],
                    ["Built", "Crystal Design System"],
                  ].map(([term, value]) => (
                    <div key={term}>
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-400">
                        {term}
                      </dt>
                      <dd className="mt-1.5 text-sm font-semibold text-neutral-800">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
            <div data-reveal>
              <Eyebrow num="04">About</Eyebrow>
              <h2
                data-reveal
                className="font-display text-4xl font-semibold tracking-[-0.035em] sm:text-5xl"
              >
                Design leader for products that scale to millions.
              </h2>
              <p className="mt-8 text-lg leading-8 text-neutral-600">
                I work at the intersection of user research, interaction design and systems
                thinking, with AI in every step of the loop. Over 13 years I've designed consumer
                and seller-side products across e-commerce, fintech and logistics.
              </p>
              <p className="mt-5 text-lg leading-8 text-neutral-600">
                Beyond the pixels, I build teams: hiring and mentoring designers, setting up design
                rituals, and creating PM–designer frameworks that are still in use at Meesho today.
              </p>
              <ul className="mt-10 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <li
                    className="rounded-full border border-neutral-300 bg-white px-4 py-2 text-sm font-medium"
                    key={skill}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section
          id="experience"
          className="mx-auto max-w-[1100px] scroll-mt-20 px-6 py-24 lg:px-10 lg:py-32"
        >
          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <Eyebrow num="05">Experience</Eyebrow>
              <h2
                data-reveal
                className="font-display text-4xl font-semibold tracking-[-0.035em] sm:text-5xl"
              >
                13+ years with leading tech companies
              </h2>
              <p className="mt-6 text-neutral-500">Based in Bengaluru, India.</p>
            </div>
            <ol className="border-t border-neutral-200">
              {experience.map((job, i) => {
                const open = openRole === i;
                return (
                  <li
                    data-reveal
                    className="border-b border-neutral-200"
                    key={job.company}
                  >
                    <button
                      aria-expanded={open}
                      className="flex w-full items-center gap-6 py-7 text-left"
                      onClick={() => setOpenRole((current) => (current === i ? -1 : i))}
                    >
                      <span
                        className={`w-24 shrink-0 text-sm tabular-nums ${open ? "text-blue-600" : "text-neutral-400"}`}
                      >
                        {job.period}
                      </span>
                      <span className="flex-1">
                        <span className="font-display block text-2xl font-semibold tracking-tight">
                          {job.company}
                        </span>
                        <span className="mt-1 block text-sm text-neutral-500">{job.role}</span>
                      </span>
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition ${open ? "border-blue-600 bg-blue-600 text-white" : "border-neutral-300"}`}
                      >
                        <svg
                          aria-hidden="true"
                          fill="none"
                          height="16"
                          viewBox="0 0 24 24"
                          width="16"
                        >
                          <path
                            d={open ? "M5 12h14" : "M12 5v14M5 12h14"}
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeWidth="2"
                          />
                        </svg>
                      </span>
                    </button>
                    <div
                      className={`grid transition-all duration-300 ${open ? "grid-rows-[1fr] pb-7" : "grid-rows-[0fr]"}`}
                    >
                      <p className="overflow-hidden pl-0 leading-7 text-neutral-600 sm:pl-30">
                        {job.desc}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-16 px-4 pb-4 sm:px-6 sm:pb-6">
          <div className="relative mx-auto max-w-[1100px] overflow-hidden rounded-[2rem] bg-neutral-950 text-white lg:px-12">
            <div className="grid lg:grid-cols-[1.35fr_.65fr]">
              <div className="border-b border-white/10 px-6 py-12 sm:px-10 lg:border-b-0 lg:border-r lg:px-0 lg:py-16 lg:pr-12">
                <div className="mb-10 flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
                    Contact
                  </p>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/70">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                    Open to the right conversation
                  </span>
                </div>
                <h2
                  className="font-display max-w-3xl text-5xl font-semibold leading-[0.98] tracking-[-0.045em] sm:text-6xl"
                >
                  Let's create work that moves{" "}
                  <span className="text-blue-400">people and business</span>.
                </h2>
              </div>

              <div className="grid content-between px-6 py-10 sm:px-10 lg:px-0 lg:py-16 lg:pl-12">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/40">
                    Start a conversation
                  </p>
                  <a
                    className="group mt-5 flex items-center justify-between border-b border-white/15 py-4 text-lg font-semibold transition hover:border-blue-400 hover:text-blue-400"
                    href={`mailto:${EMAIL}`}
                  >
                    Email me
                    <Arrow className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </a>
                  <a
                    className="group flex items-center justify-between border-b border-white/15 py-4 text-sm text-white/75 transition hover:border-blue-400 hover:text-white"
                    href="tel:+917022833083"
                  >
                    +91 70228 33083
                    <Arrow className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </a>
                  <a
                    className="group flex items-center justify-between border-b border-white/15 py-4 text-sm text-white/75 transition hover:border-blue-400 hover:text-white"
                    download
                    href={RESUME}
                  >
                    Download resume
                    <Arrow down className="transition group-hover:translate-y-1" />
                  </a>
                </div>
                <ul aria-label="Social links" className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm">
                  {socials.map((s) => (
                    <li key={s.label}>
                      <a
                        className="group inline-flex items-center gap-1.5 text-white/55 transition hover:text-white"
                        href={s.href}
                        rel="noopener"
                        target="_blank"
                      >
                        {s.label}
                        <Arrow className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="mx-auto flex max-w-[1100px] items-center justify-between px-2 py-6 text-xs text-neutral-500">
            <p>© 2026 Maneesh Jaiswal</p>
            <a className="hover:text-neutral-950" href="#">
              Back to top ↑
            </a>
          </div>
        </section>
      </main>

      <a
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-neutral-950 text-white shadow-lg transition hover:bg-blue-600 ${progress > 0.15 ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
        href="#"
      >
        <motion.svg
          aria-hidden="true"
          className="absolute inset-0 h-full w-full -rotate-90"
          fill="none"
          viewBox="0 0 56 56"
        >
          <motion.circle
            cx="28"
            cy="28"
            r="26"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1"
          />
          <motion.circle
            cx="28"
            cy="28"
            r="26"
            pathLength="1"
            stroke="rgb(96 165 250)"
            strokeLinecap="round"
            strokeWidth="2"
            style={{ pathLength: smoothProgress }}
          />
        </motion.svg>
        <svg aria-hidden="true" fill="none" height="18" viewBox="0 0 24 24" width="18">
          <path
            d="M12 19V5M6 11l6-6 6 6"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
          />
        </svg>
      </a>
    </div>
  );
}

export default App;
