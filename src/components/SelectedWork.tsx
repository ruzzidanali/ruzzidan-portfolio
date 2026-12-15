
import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Globe } from "lucide-react";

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
  image: { src: string; alt: string };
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
      "Live Train Simulation",
      "Rider Reports",
      "Realtime Updates",
      "Push Alerts",
      "Installable & Offline",
      "BM / EN",
      "First-Timer Guide",
      "Privacy by Design",
    ],
    role: "Product & Engineering",
    platform: "Next.js · Supabase · Vercel",
    links: [
      { label: "Visit live site", href: "https://kl-transit-map.vercel.app", icon: "live" },
      { label: "View source code", href: "https://github.com/ruzzidanali/kl-transit-map", icon: "code" },
    ],
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

function ProjectCard({ project, index, total }: { project: Project; index: number; total: number }) {
  const imageRight = index % 2 === 1;

  return (
    <motion.article
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
      className="grid overflow-hidden border border-[#D8D8D2] bg-[#F3F1EC] lg:grid-cols-2"
    >

      {/* Project visual */}
      <div
        className={`group relative min-h-90 overflow-hidden bg-[#EAE8E2] md:min-h-125 lg:min-h-full ${
          imageRight ? "lg:order-2" : ""
        }`}
      >

        <motion.img
          src={project.image.src}
          alt={project.image.alt}
          loading="lazy"
          whileHover={{ scale: 1.035 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="pointer-events-none absolute inset-0 bg-black/5 transition-colors duration-500 group-hover:bg-transparent" />

        <span className="absolute bottom-6 left-6 z-10 bg-[#171717] px-4 py-2 text-[10px] font-medium tracking-[0.2em] text-white">
          PROJECT / {project.number} — {project.title.toUpperCase()}
        </span>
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
            <motion.a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 4 }}
              className="group inline-flex items-center gap-3 text-sm font-medium text-[#171717] transition-colors hover:text-[#647C8E]"
            >
              {link.icon === "live" ? <Globe size={17} /> : <Code2 size={17} />}

              {link.label}

              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </motion.a>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function SelectedWork() {
  return (
    <section id="work" className="bg-[#EAE8E2] px-6 py-28 md:py-36">
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-16 flex flex-col justify-between gap-5 md:mb-20 md:flex-row md:items-end"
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
        </motion.div>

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
