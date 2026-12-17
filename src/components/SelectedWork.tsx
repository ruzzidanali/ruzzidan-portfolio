"use client";

import { useRef } from "react";
import { ArrowUpRight, Code2, Globe } from "lucide-react";
import { useReveal } from "@/lib/reveal";

type ProjectLink = {
  label: string;
  href: string;
  icon: "code" | "live";
};

type Project = {
  slug: string;
  number: string;
  label: string;
  title: string;
  subtitle: string;
  image: { src: string; alt: string; width: number; height: number };
  overview: string[];
  stackLabel: string;
  stack: string[];
  features: string[];
  role: string;
  platform: string;
  links: ProjectLink[];
};

const projects: Project[] = [
  {
    slug: "paceup",
    number: "001",
    label: "Featured Project",
    title: "PaceUp",
    subtitle: "Fitness & Social Mobile Application",
    image: {
      src: "/images/paceup-showcase.png",
      width: 1920,
      height: 1080,
      alt: "PaceUp fitness application showcasing activity tracking, challenges, goals and personal records",
    },
    overview: [
      "PaceUp is a fitness and social mobile application designed to make physical activity more engaging through activity tracking, personal goals, challenges, performance records and community interaction.",
      "I led the product and engineering development, building the Flutter mobile application and C# / .NET backend. The platform uses PostgreSQL and Supabase for data management and backend services.",
    ],
    stackLabel: "Engineering Stack",
    stack: ["Flutter", "C#", ".NET", "PostgreSQL", "Supabase"],
    features: [
      "Activity Tracking",
      "Streaks",
      "Challenges",
      "Personal Records",
      "Goals",
      "Leaderboard",
      "Social & Following",
      "Authentication",
      "User Profiles",
    ],
    role: "Product & Engineering",
    platform: "Flutter · .NET API",
    links: [{ label: "View source code", href: "https://github.com/ruzzidanali/PaceUp", icon: "code" }],
  },
  {
    slug: "studio-kilat",
    number: "002",
    label: "Creative Development",
    title: "Studio Kilat",
    subtitle: "Interactive Agency Website · Concept",
    image: {
      src: "/images/studio-kilat-showcase.jpg",
      width: 2000,
      height: 2000,
      alt: "Studio Kilat website: three phones showing the Monsoon Radio, Pasar Malam Live and Orchid Atlas app designs under the headline Digital work that strikes",
    },
    overview: [
      "Studio Kilat is an Awwwards-style website for a fictional Kuala Lumpur creative studio, built to push motion, WebGL and interaction design on the web.",
      "I designed and built it in Next.js: custom GLSL shaders turn every photo into water you can touch, a scroll-driven 3D showcase floats real phone models built in Three.js, and each case study includes a working demo of the product so visitors can try it for themselves.",
    ],
    stackLabel: "Front-end Stack",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP", "Three.js / R3F", "GLSL"],
    features: [
      "WebGL Ripple Images",
      "3D Phone Showcase",
      "Interactive App Demos",
      "Page Transitions",
      "Smooth Scrolling",
      "Pinned Scroll Story",
      "Animated Preloader",
      "Magnetic UI",
      "Web Audio",
    ],
    role: "Design & Front-end",
    platform: "Next.js · Vercel",
    links: [
      { label: "Visit live site", href: "https://studio-kilat.vercel.app", icon: "live" },
      { label: "View source code", href: "https://github.com/ruzzidanali/studio-kilat", icon: "code" },
    ],
  },
  {
    slug: "github-skyline",
    number: "003",
    label: "Creative Development",
    title: "GitHub Skyline",
    subtitle: "3D Contribution City · Live GitHub Data",
    image: {
      src: "/images/github-skyline-showcase.jpg",
      width: 2000,
      height: 2000,
      alt: "GitHub Skyline: a white board of contribution towers in a stylised Kuala Lumpur, with the Petronas Twin Towers in KLCC Park, KL Tower, elevated trains and a hospital",
    },
    overview: [
      "GitHub Skyline turns my GitHub contributions into a 3D city: every day of the year is a tower on a white architect's-model board, its height set by how much I shipped that day, pulled live from GitHub's API.",
      "Around the board I built a stylised Kuala Lumpur in React Three Fiber: KLCC, Merdeka 118, TRX and KL Tower modelled in code, KLIA with planes taking off, the Sepang circuit traced from satellite imagery with F1 cars lapping it, elevated LRT and MRT lines, traffic and people, the real KL time of day with afternoon thunderstorms, and sound that changes with where you zoom.",
    ],
    stackLabel: "Front-end Stack",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP", "Three.js / R3F", "GLSL", "Web Audio", "GitHub API"],
    features: [
      "Live GitHub Data",
      "3D Contribution Board",
      "KL Landmarks",
      "KLIA & Sepang",
      "Trains, Traffic & People",
      "Real KL Time & Storms",
      "Free-Roam Explore",
      "Spatial Sound",
      "Poster & STL Export",
    ],
    role: "Design & Front-end",
    platform: "Next.js · Vercel",
    links: [
      { label: "Visit live site", href: "https://github-skyline-delta.vercel.app", icon: "live" },
      { label: "View source code", href: "https://github.com/ruzzidanali/github-skyline", icon: "code" },
    ],
  },
  {
    slug: "kl-transit-map",
    number: "004",
    label: "Product Engineering",
    title: "KL Transit Map",
    subtitle: "Live Rapid KL Rail Map · Installable Web App",
    image: {
      src: "/images/kl-transit-showcase.jpg",
      width: 2000,
      height: 2000,
      alt: "KL Transit Map: the Rapid KL rail map with a Kajang to Gombak trip planned on desktop, and two phones showing a live rider report at Masjid Jamek and a trip from Putra Heights to Titiwangsa",
    },
    overview: [
      "KL Transit Map is a live map of Kuala Lumpur's LRT, MRT and Monorail lines, built from Rapid KL's open GTFS data. It plans trips (leave now or arrive by a time), shows trains moving on the map and includes a first-timer guide in Bahasa Melayu and English.",
      "Riders can report what's happening at a station, Waze-style, with no sign-in. Other riders confirm or clear each report, it updates on every phone in real time, and push alerts warn people following that station. Because it's open to the public, I built in the trust side too: saved trips stay on the phone, locations are rounded, every report and vote passes a bot check and per-device and per-network limits, and there's a private moderation panel and a strict security policy.",
    ],
    stackLabel: "Engineering Stack",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP", "Supabase", "Web Push", "PWA", "Cloudflare Turnstile"],
    features: [
      "Trip Planner & Arrive By",
      "Nearby Stations & Directions",
      "Ride With Me Guide",
      "Live Train Simulation",
      "Rider Reports",
      "Realtime Updates",
      "Push Alerts",
      "Installable & Offline",
      "BM / EN",
      "Privacy by Design",
    ],
    role: "Product & Engineering",
    platform: "Next.js · Supabase · Vercel",
    links: [
      { label: "Visit live site", href: "https://kl-transit-map.vercel.app", icon: "live" },
      { label: "View source code", href: "https://github.com/ruzzidanali/kl-transit-map", icon: "code" },
    ],
  },
  {
    slug: "harga-barang",
    number: "005",
    label: "Data & Product Engineering",
    title: "Harga Barang",
    subtitle: "Grocery Price Finder · Government Open Data",
    image: {
      src: "/images/harga-barang-showcase.jpg",
      width: 2000,
      height: 2000,
      alt: "Harga Barang: the price page for Beras Putih Cap Faiza Emas in Bachok with eight shops ranked cheapest first and a six-month price chart on desktop, and two phones showing which rice is sold in Bachok and a shopping list priced like a shop receipt",
    },
    overview: [
      "Harga Barang answers a simple question for anyone in Malaysia: where is this item cheapest near me today? It's built on PriceCatcher, the government's open price data: around 2 million prices a month for about 800 everyday items at nearly 4,000 shops. Pick your district and search shows only what's actually sold there, with the cheapest local price and shops ranked from cheapest, plus a price trend for your state and the country.",
      "Behind it is a C# / .NET 10 data pipeline that runs twice a day on GitHub Actions. It reads the monthly Parquet files, keeps the newest price per shop and builds daily and weekly averages, then bulk-loads them into PostgreSQL and merges them in one transaction. The first import processed 19.8 million rows in 90 seconds. The site can only read the data through SQL functions, and storage stays around 60 MB because raw rows are never kept. The shopping list works out the cheapest single shop for your whole basket and stays on your phone, with no account needed.",
    ],
    stackLabel: "Engineering Stack",
    stack: ["C#", ".NET 10", "PostgreSQL", "Supabase", "Next.js", "TypeScript", "Tailwind CSS", "GSAP", "GitHub Actions"],
    features: [
      "Prices in Your District",
      "Cheapest Shop Ranking",
      "Price Trend Charts",
      "Shopping List Optimiser",
      "Shareable Lists",
      "Twice-Daily Data Pipeline",
      "BM / EN",
      "Installable & Offline",
      "No Sign-in",
    ],
    role: "Product & Engineering",
    platform: "Next.js · .NET · Supabase · Vercel",
    links: [
      { label: "Visit live site", href: "https://hargabarang-my.vercel.app", icon: "live" },
      { label: "View source code", href: "https://github.com/ruzzidanali/harga-barang", icon: "code" },
    ],
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

function ProjectCard({ project, index, total }: { project: Project; index: number; total: number }) {
  const imageRight = index % 2 === 1;

  return (
    <article
      className="grid overflow-clip border border-[#D8D8D2] bg-[#F3F1EC] lg:grid-cols-2"
      data-reveal
      data-y="35"
      data-duration="0.8"
      data-amount="0.2"
    >

      {/* Project visual: shown whole at its own shape, pinned while the text beside it scrolls */}
      <div
        className={`border-b border-[#D8D8D2] bg-[#EAE8E2] p-4 md:p-6 lg:border-b-0 lg:p-8 ${
          imageRight ? "lg:order-2 lg:border-l" : "lg:border-r"
        }`}
      >
        <div className="lg:sticky lg:top-28">
          <figure className="group overflow-hidden border border-[#D8D8D2] bg-[#F3F1EC]">
            <img
              src={project.image.src}
              alt={project.image.alt}
              width={project.image.width}
              height={project.image.height}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.02]"
            />
          </figure>

          <div className="mt-4 flex items-center justify-between gap-4">
            <span className="bg-[#171717] px-4 py-2 text-[10px] font-medium tracking-[0.2em] text-white">
              PROJECT / {project.number} — {project.title.toUpperCase()}
            </span>

            <span className="hidden text-[10px] uppercase tracking-[0.2em] text-[#999999] sm:block">
              {project.platform}
            </span>
          </div>
        </div>
      </div>

      {/* Project information */}
      <div className="flex flex-col justify-between p-8 md:p-12 lg:p-14">

        <div>

          {/* Project label */}
          <div className="mb-8 flex items-center justify-between">
            <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#647C8E]">
              {project.label}
            </span>

            <span className="text-xs text-[#777777]">
              {pad(index + 1)} / {pad(total)}
            </span>
          </div>

          {/* Project title */}
          <h3 className="display-font text-4xl font-semibold tracking-tight text-[#171717] md:text-5xl">
            {project.title}
          </h3>

          <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[#777777]">
            {project.subtitle}
          </p>

          {/* Project overview */}
          <div className="mt-8 space-y-4">
            {project.overview.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="text-sm leading-8 text-[#666666] md:text-base">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Technology stack */}
          <div className="mt-9">
            <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.25em] text-[#777777]">
              {project.stackLabel}
            </p>

            <div className="flex flex-wrap gap-x-5 gap-y-3">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="border-b border-[#D8D8D2] pb-1 text-xs font-medium text-[#555555] transition-colors duration-200 hover:border-[#647C8E] hover:text-[#647C8E]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Core features */}
          <div className="mt-9">
            <div className="mb-5 flex items-center justify-between">
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#777777]">
                Core Features
              </p>

              <span className="text-[10px] text-[#999999]">
                {pad(project.features.length)} FEATURES
              </span>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-3">
              {project.features.map((feature, i) => (
                <div
                  key={feature}
                  className="border-t border-[#D8D8D2] pt-3"
                >
                  <span className="mb-2 block text-[9px] tabular-nums text-[#999999]">
                    {pad(i + 1)}
                  </span>

                  <span className="text-xs leading-5 text-[#555555]">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Project metadata */}
          <div className="mt-9 grid grid-cols-2 gap-5 border-t border-[#D8D8D2] pt-6">

            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#999999]">
                My Role
              </p>

              <p className="mt-2 text-sm font-medium text-[#171717]">
                {project.role}
              </p>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#999999]">
                Platform
              </p>

              <p className="mt-2 text-sm font-medium text-[#171717]">
                {project.platform}
              </p>
            </div>

          </div>
        </div>

        {/* Project links */}
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-[#D8D8D2] pt-7">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 text-sm font-medium text-[#171717] transition-[color,background-color,border-color,translate] hover:text-[#647C8E] duration-200 motion-safe:hover:translate-x-1"
            >
              {link.icon === "live" ? <Globe size={17} /> : <Code2 size={17} />}

              {link.label}

              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function SelectedWork() {
  const scope = useRef<HTMLElement>(null);
  useReveal(scope);
  return (
    <section
      ref={scope}
      id="work"
      className="bg-[#EAE8E2] px-6 py-28 md:py-36"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div
          className="mb-16 flex flex-col justify-between gap-5 md:mb-20 md:flex-row md:items-end"
          data-reveal
          data-amount="0.3"
        >
          <div>
            <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.3em] text-[#647C8E]">
              01 / Selected Projects
            </p>

            <h2 className="display-font text-5xl font-semibold tracking-[-0.055em] text-[#171717] md:text-7xl">
              Selected Work
              <span className="text-[#647C8E]">.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[#777777]">
            A collection of applications and systems built through
            engineering, experimentation and problem-solving.
          </p>
        </div>

        {/* Projects */}
        <div className="space-y-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} total={projects.length} />
          ))}
        </div>

        {/* Additional projects */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">

          <div className="group border border-dashed border-[#C9C7C0] p-7 transition-colors duration-300 hover:border-[#647C8E] md:p-9">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#999999]">
              05 / More Projects
            </span>

            <p className="mt-5 text-sm text-[#777777] transition-colors group-hover:text-[#171717]">
              More projects coming soon.
            </p>
          </div>

          <div className="group border border-dashed border-[#C9C7C0] p-7 transition-colors duration-300 hover:border-[#647C8E] md:p-9">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#999999]">
              06 / Experiments
            </span>

            <p className="mt-5 text-sm text-[#777777] transition-colors group-hover:text-[#171717]">
              Exploring new ideas and technologies.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
