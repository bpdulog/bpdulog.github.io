/*
Design notes: asymmetrical layout, low-key surfaces, restrained accents, and subtle motion.
*/

import { Button } from "@/components/ui/button";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
  Workflow,
  ChartNoAxesCombined,
  Database,
  Calculator,
  Wallet,
  Languages,
  BookOpen,
  Zap,
  Shield,
} from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

type GitHubProfile = {
  avatar_url: string;
  name: string | null;
  login: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  location: string | null;
  html_url: string;
};

type GitHubRepo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  language: string | null;
  homepage: string | null;
  fork: boolean;
  updated_at: string;
};

const featuredRepoNames = [
  "Python_Projects",
  "Resume",
  "Tepper",
  "ml-coursera-python-assignments",
  "ML-with-Python-Tepper-CY21-AW4",
];

const principles = [
  {
    title: "Forecasting",
    description:
      "I come from finance and risk, which is where I learned to model, read trends, and make decisions with incomplete information.",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Automation",
    description:
      "I use Python, R, and SQL to take over the parts of a process that are repetitive.",
    icon: Workflow,
  },
  {
    title: "Tools people use",
    description:
      "I like projects where the logic is clear and the output is something someone will use.",
    icon: Database,
  },
];

const spotlightLinks = [
  {
    label: "GitHub",
    href: "https://github.com/bpdulog",
    description: "Code, notebooks, and learning in public",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/bryandulog/",
    description: "Professional background and experience",
  },
];

const projectCategories = ["Finance", "Languages", "Data & guides"] as const;

type ProjectCategory = (typeof projectCategories)[number];

const liveProjects: {
  title: string;
  description: string;
  href: string;
  repository: string;
  category: ProjectCategory;
  featured?: boolean;
  icon: typeof Calculator;
}[] = [
  {
    title: "Recession risk dashboard",
    description:
      "Combine nine leading and coincident indicators into a single 0-100 risk score, with a historical composite, yield-curve comparison, and adjustable weights.",
    href: "https://bpdulog.github.io/econ-dashboard/",
    repository: "https://github.com/bpdulog/econ-dashboard",
    category: "Finance",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Availability image generator",
    description:
      "Block out your weekly availability on a grid and export a crisp PNG schedule for interview and call replies. Everything runs in the browser.",
    href: "https://bpdulog.github.io/availability-generator/",
    repository: "https://github.com/bpdulog/availability-generator",
    category: "Data & guides",
    icon: Workflow,
  },
  {
    title: "Open ALCO: FTP and ALM",
    description:
      "A browser-based funds transfer pricing and asset/liability tool: matched-maturity and pooled FTP, repricing gaps, stress tests, and ALCO report exports.",
    href: "https://bpdulog.github.io/ftp_system_pages/",
    repository: "https://github.com/bpdulog/ftp_system_pages",
    category: "Finance",
    icon: Database,
  },
  {
    title: "Time series forecasting",
    description:
      "Explore time series, fit forecasting models, review diagnostics, and export forecasts from your own data.",
    href: "https://bpdulog.github.io/timeseries-forecasting-app/",
    repository: "https://github.com/bpdulog/timeseries-forecasting-app",
    category: "Data & guides",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Fuel vs. time savings",
    description:
      "Compare estimated fuel costs and travel times at different driving speeds, and see how much each minute saved costs.",
    href: "https://bpdulog.github.io/fuel-time-calculator/",
    repository: "https://github.com/bpdulog/fuel-time-calculator",
    category: "Finance",
    featured: true,
    icon: Calculator,
  },
  {
    title: "Activity dashboard",
    description:
      "Compare running and cycling workouts with weekly training time, activity trends, and session details. Upload a CSV to explore your data; the file stays in your browser.",
    href: "https://bpdulog.github.io/activity-dashboard/",
    repository: "https://github.com/bpdulog/activity-dashboard",
    category: "Data & guides",
    featured: true,
    icon: ChartNoAxesCombined,
  },
  {
    title: "Parent estate guide",
    description:
      "A guide for adult children on whether they owe a parent's debts, how to respond to debt collectors, and how to check if an estate is solvent.",
    href: "https://bpdulog.github.io/parent-estate-guide/",
    repository: "https://github.com/bpdulog/parent-estate-guide",
    category: "Data & guides",
    icon: Shield,
  },
  {
    title: "Next Chapter layoff guide",
    description:
      "A practical guide for navigating a layoff, with a step-by-step checklist, questions for HR, and help comparing benefits and next steps.",
    href: "https://bpdulog.github.io/next-chapter-guide/",
    repository: "https://github.com/bpdulog/next-chapter-guide",
    category: "Data & guides",
    icon: BookOpen,
  },
  {
    title: "Loan amortization calculator",
    description:
      "Work out a monthly payoff plan, try extra payments, and see what they do to the interest.",
    href: "https://bpdulog.github.io/loan-amortization-calculator/",
    repository: "https://github.com/bpdulog/loan-amortization-calculator",
    category: "Finance",
    icon: Calculator,
  },
  {
    title: "Tagalog verb conjugator",
    description:
      "An interactive tool for Tagalog verb forms. I built it for studying.",
    href: "https://bpdulog.github.io/tagalog-conjugator/",
    repository: "https://github.com/bpdulog/tagalog-conjugator",
    category: "Languages",
    icon: Languages,
  },
  {
    title: "Tagalog pronouns guide",
    description:
      "A guide to Tagalog pronouns, respectful speech, word order, verb forms, and focus.",
    href: "https://bpdulog.github.io/tagalog-pronouns-guide/",
    repository: "https://github.com/bpdulog/tagalog-pronouns-guide",
    category: "Languages",
    icon: BookOpen,
  },
  {
    title: "Dividend projections",
    description:
      "Model dividend growth, price appreciation, and regular contributions over time.",
    href: "https://bpdulog.github.io/dividend-projections/",
    repository: "https://github.com/bpdulog/dividend-projections",
    category: "Finance",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Funds transfer pricing (FTP)",
    description:
      "A simulator that shows how a bank prices loans, credits deposits, and separates out interest-rate risk.",
    href: "https://bpdulog.github.io/funds-transfer-pricing/",
    repository: "https://github.com/bpdulog/funds-transfer-pricing",
    category: "Finance",
    featured: true,
    icon: Sparkles,
  },
  {
    title: "Personal budget tracker",
    description:
      "A budget tracker that runs in the browser. Your data stays on your computer, and you can import transactions from a CSV.",
    href: "https://bpdulog.github.io/personal-budget-tracker/",
    repository: "https://github.com/bpdulog/personal-budget-tracker",
    category: "Finance",
    icon: Wallet,
  },
  {
    title: "Utility bill forecast",
    description:
      "Estimate monthly gas and electric bills from usage and weather, with winter scenarios and thermostat setback savings.",
    href: "https://bpdulog.github.io/utility-bill-forecast/",
    repository: "https://github.com/bpdulog/utility-bill-forecast",
    category: "Finance",
    icon: Zap,
  },
  {
    title: "Worth the Wait?",
    description:
      "Explore what a purchase price could become if it were invested instead, with adjustable returns and time horizons.",
    href: "https://bpdulog.github.io/purchase-opportunity-cost/",
    repository: "https://github.com/bpdulog/purchase-opportunity-cost",
    category: "Finance",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Polish cases guide",
    description:
      "An interactive guide to the seven Polish cases and how they're used in sentences.",
    href: "https://bpdulog.github.io/polish-cases-guide/",
    repository: "https://github.com/bpdulog/polish-cases-guide",
    category: "Languages",
    icon: Languages,
  },
];

const floatingShapes = [
  {
    className:
      "left-[-6%] top-28 h-40 w-40 border border-cyan-200/25 bg-cyan-300/8 shadow-[0_0_80px_rgba(103,232,249,0.18)] sm:h-56 sm:w-56 lg:top-36 lg:h-72 lg:w-72",
    duration: 13,
    x: [0, 26, -12, 0],
    y: [0, -18, 20, 0],
    rotate: [0, 10, -8, 0],
  },
  {
    className:
      "right-[8%] top-[12rem] h-24 w-24 border border-amber-200/20 bg-amber-100/8 shadow-[0_0_65px_rgba(251,191,36,0.18)] sm:h-32 sm:w-32 lg:h-40 lg:w-40",
    duration: 11,
    x: [0, -16, 18, 0],
    y: [0, 18, -14, 0],
    rotate: [0, -14, 8, 0],
  },
  {
    className:
      "right-[-10%] top-[30rem] h-56 w-56 border border-white/12 bg-white/6 shadow-[0_0_110px_rgba(165,243,252,0.12)] sm:h-72 sm:w-72 lg:h-[24rem] lg:w-[24rem]",
    duration: 17,
    x: [0, -34, 10, 0],
    y: [0, -24, 26, 0],
    rotate: [0, 6, -10, 0],
  },
  {
    className:
      "left-[18%] top-[42rem] h-20 w-20 border border-cyan-100/20 bg-white/8 shadow-[0_0_55px_rgba(103,232,249,0.2)] sm:h-24 sm:w-24 lg:h-28 lg:w-28",
    duration: 9,
    x: [0, 14, -8, 0],
    y: [0, -16, 10, 0],
    rotate: [0, 18, -16, 0],
  },
];

const heroShapes = [
  {
    className:
      "left-[-8%] top-[12%] h-28 w-28 border border-cyan-200/20 bg-cyan-200/10 sm:h-36 sm:w-36",
    duration: 8,
    x: [0, 12, -8, 0],
    y: [0, -10, 8, 0],
    rotate: [0, 12, -8, 0],
  },
  {
    className:
      "right-[8%] top-[8%] h-16 w-16 border border-white/16 bg-white/8 sm:h-20 sm:w-20",
    duration: 7,
    x: [0, -10, 8, 0],
    y: [0, 10, -8, 0],
    rotate: [0, -16, 10, 0],
  },
  {
    className:
      "right-[14%] bottom-[14%] h-24 w-24 border border-amber-200/20 bg-amber-100/8 sm:h-28 sm:w-28",
    duration: 10,
    x: [0, -12, 10, 0],
    y: [0, 12, -10, 0],
    rotate: [0, 10, -14, 0],
  },
];

function StatPill({ value, label }: { value: string; label: string }) {
  return (
    <div className="group rounded-full border border-white/12 bg-white/6 px-4 py-2 backdrop-blur-xl transition duration-300 hover:border-cyan-300/30 hover:bg-white/10">
      <div className="text-[0.68rem] uppercase tracking-[0.28em] text-slate-400">
        {label}
      </div>
      <div className="mt-1 text-base font-medium text-white">{value}</div>
    </div>
  );
}

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/8 px-3 py-1 text-[0.7rem] uppercase tracking-[0.3em] text-cyan-100/80">
      <Sparkles className="h-3.5 w-3.5" />
      <span>{children}</span>
    </div>
  );
}

export default function Home() {
  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [projectFilter, setProjectFilter] = useState<ProjectCategory | "All">(
    "All",
  );

  const featuredProjects = liveProjects.filter((project) => project.featured);
  const otherProjects = liveProjects.filter(
    (project) =>
      !project.featured &&
      (projectFilter === "All" || project.category === projectFilter),
  );

  useEffect(() => {
    let cancelled = false;

    async function loadGitHubData() {
      try {
        const [profileResponse, repoResponse] = await Promise.all([
          fetch("https://api.github.com/users/bpdulog"),
          fetch(
            "https://api.github.com/users/bpdulog/repos?sort=updated&per_page=100",
          ),
        ]);

        if (!profileResponse.ok || !repoResponse.ok) {
          return;
        }

        const profileData = (await profileResponse.json()) as GitHubProfile;
        const repoData = (await repoResponse.json()) as GitHubRepo[];

        if (!cancelled) {
          setProfile(profileData);
          setRepos(repoData);
        }
      } catch {
        // Silent fallback to static content.
      }
    }

    loadGitHubData();

    return () => {
      cancelled = true;
    };
  }, []);

  const featuredRepos = useMemo(() => {
    if (!repos.length) {
      return [
        {
          id: 1,
          name: "Python_Projects",
          html_url: "https://github.com/bpdulog/Python_Projects",
          description:
            "A collection of Python exercises and applied learning projects.",
          stargazers_count: 0,
          language: "Jupyter Notebook",
          homepage: null,
          fork: false,
          updated_at: new Date().toISOString(),
        },
        {
          id: 2,
          name: "Resume",
          html_url: "https://github.com/bpdulog/Resume",
          description: "Resume materials and career-facing documents.",
          stargazers_count: 0,
          language: "Markdown",
          homepage: null,
          fork: false,
          updated_at: new Date().toISOString(),
        },
        {
          id: 3,
          name: "Tepper",
          html_url: "https://github.com/bpdulog/Tepper",
          description:
            "Academic and technical work connected to Tepper coursework.",
          stargazers_count: 0,
          language: "Jupyter Notebook",
          homepage: null,
          fork: false,
          updated_at: new Date().toISOString(),
        },
      ];
    }

    const curated = featuredRepoNames
      .map((name) => repos.find((repo) => repo.name === name))
      .filter(Boolean) as GitHubRepo[];

    const unique = Array.from(
      new Map(
        [...curated, ...repos.filter((repo) => !repo.fork)].map((repo) => [
          repo.id,
          repo,
        ]),
      ).values(),
    );

    return unique.slice(0, 6);
  }, [repos]);

  const displayName = profile?.name ?? "Bryan Dulog";
  const avatar =
    profile?.avatar_url ??
    "https://avatars.githubusercontent.com/u/251464424?v=4";

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#07111f] text-slate-100 selection:bg-cyan-300/30 selection:text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(110,231,255,0.18),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(255,194,122,0.10),transparent_26%),linear-gradient(180deg,#08111d_0%,#091523_48%,#07111f_100%)]" />
      <div className="noise-overlay pointer-events-none absolute inset-0 opacity-40" />

      <div className="orbital orbital-one" />
      <div className="orbital orbital-two" />
      <div className="orbital orbital-three" />
      <div className="grid-haze pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {floatingShapes.map((shape, index) => (
          <motion.div
            key={index}
            className={`absolute rounded-full backdrop-blur-2xl ${shape.className}`}
            animate={{ x: shape.x, y: shape.y, rotate: shape.rotate }}
            transition={{
              duration: shape.duration,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <header className="relative z-10 container pt-6 sm:pt-8">
        <nav className="flex items-center justify-between gap-6 rounded-full border border-white/10 bg-white/6 px-4 py-3 backdrop-blur-2xl sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan-300/25 bg-cyan-300/10 text-sm font-semibold tracking-[0.28em] text-cyan-50">
              BD
            </div>
            <div>
              <p className="text-sm font-medium text-white">{displayName}</p>
              <p className="text-xs uppercase tracking-[0.28em] text-slate-400">
                Finance and code
              </p>
            </div>
          </div>

          <a
            href="/resume"
            className="rounded-full border border-cyan-300/20 bg-cyan-300/8 px-3 py-2 text-xs font-medium text-cyan-50 transition hover:border-cyan-200/35 hover:bg-cyan-200/15 md:hidden"
          >
            Resume
          </a>

          <div className="hidden items-center gap-2 md:flex">
            <a
              href="/resume"
              className="rounded-full border border-cyan-300/20 bg-cyan-300/8 px-4 py-2 text-sm text-cyan-50 transition hover:border-cyan-200/35 hover:bg-cyan-200/15"
            >
              Interactive resume
            </a>
            {spotlightLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-transparent px-4 py-2 text-sm text-slate-300 transition hover:border-white/10 hover:bg-white/8 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <main className="relative z-10">
        <section className="container pb-20 pt-10 sm:pb-28 sm:pt-16 lg:pt-20">
          <div className="grid items-end gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl"
            >
              <SectionEyebrow>About</SectionEyebrow>
              <div className="space-y-7">
                <p className="max-w-xl text-sm uppercase tracking-[0.32em] text-slate-400">
                  Finance to code
                </p>
                <h1 className="max-w-4xl text-5xl font-semibold leading-[0.92] tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
                  Fifteen years in finance.
                  <br />
                  Now I build things with code.
                </h1>
                <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                  I&apos;m <span className="text-white">{displayName}</span>. I
                  live in New York and worked in finance and risk management for
                  about fifteen years, and I&apos;m currently a director of
                  funds transfer pricing and financial systems. I also
                  spend a lot of time writing <span className="text-cyan-100">Python</span>,
                  <span className="text-cyan-100"> R</span>, and{" "}
                  <span className="text-cyan-100">SQL</span>, usually on
                  forecasting or replacing manual reporting work. Everything I
                  build goes on GitHub.
                </p>
              </div>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Button
                  asChild
                  className="h-12 rounded-full bg-cyan-200 px-6 text-sm font-medium text-slate-950 hover:bg-cyan-100"
                >
                  <a
                    href="https://github.com/bpdulog"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub
                    <ArrowUpRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-12 rounded-full border-white/15 bg-white/5 px-6 text-sm text-white hover:bg-white/10"
                >
                  <a
                    href="https://www.linkedin.com/in/bryandulog/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Connect on LinkedIn
                    <ArrowUpRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                <StatPill
                  value={String(profile?.public_repos ?? 14)}
                  label="Public repos"
                />
                <StatPill
                  value={String(profile?.followers ?? 2)}
                  label="Followers"
                />
                <StatPill
                  value={profile?.location ?? "New York, NY"}
                  label="Based in"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.95,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative ml-auto w-full max-w-2xl"
            >
              <div className="hero-frame relative overflow-hidden rounded-[2rem] border border-white/12 bg-white/7 p-3 shadow-[0_30px_100px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(132,235,255,0.14),transparent_38%,transparent_58%,rgba(255,201,130,0.08))]" />
                <div className="relative overflow-hidden rounded-[1.55rem] border border-white/10 bg-[#09111c]">
                  <div className="absolute inset-0 bg-[url('https://d2xsxph8kpxj0f.cloudfront.net/310419663031955229/59HmZn2tE9b6m7mERtJd98/bpdulog-hero-ambient-01-Lc9HxJRpJYmeoPFCGqUyYk.webp')] bg-cover bg-center opacity-70 mix-blend-screen" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(103,232,249,0.14),transparent_18%),radial-gradient(circle_at_78%_74%,rgba(251,191,36,0.12),transparent_16%)]" />
                  {heroShapes.map((shape, index) => (
                    <motion.div
                      key={index}
                      className={`absolute rounded-full backdrop-blur-xl ${shape.className}`}
                      animate={{ x: shape.x, y: shape.y, rotate: shape.rotate }}
                      transition={{
                        duration: shape.duration,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  ))}
                  <div className="relative grid min-h-[520px] grid-rows-[auto_1fr_auto] gap-6 p-6 sm:p-8">
                    <div className="flex items-start justify-between gap-4">
                      <div className="rounded-full border border-white/10 bg-slate-950/55 px-3 py-2 text-[0.7rem] uppercase tracking-[0.28em] text-slate-300 backdrop-blur-xl">
                        Finance and risk
                      </div>
                      <div className="rounded-full border border-cyan-200/20 bg-cyan-200/10 px-3 py-2 text-[0.7rem] uppercase tracking-[0.28em] text-cyan-50 backdrop-blur-xl">
                        Python, R, SQL
                      </div>
                    </div>

                    <div className="flex flex-col justify-end gap-6">
                      <div className="inline-flex w-fit items-center gap-3 rounded-full border border-white/12 bg-slate-950/55 px-4 py-3 backdrop-blur-xl">
                        <img
                          src={avatar}
                          alt={displayName}
                          className="h-14 w-14 rounded-full object-cover ring-1 ring-white/10"
                        />
                        <div>
                          <p className="text-base font-medium text-white">
                            {displayName}
                          </p>
                          <p className="mt-1 text-sm text-slate-300">
                            {profile?.bio ??
                              "I work on forecasting and reporting problems."}
                          </p>
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="rounded-[1.4rem] border border-white/10 bg-slate-950/48 p-5 backdrop-blur-xl">
                          <p className="text-[0.72rem] uppercase tracking-[0.28em] text-slate-400">
                            Primary tools
                          </p>
                          <p className="mt-4 text-2xl font-medium text-white">
                            Python, R, SQL
                          </p>
                          <p className="mt-3 text-sm leading-7 text-slate-300">
                            I use them to pull data together and to replace
                            spreadsheet work that&apos;s done by hand.
                          </p>
                        </div>
                        <div className="rounded-[1.4rem] border border-white/10 bg-slate-950/48 p-5 backdrop-blur-xl">
                          <p className="text-[0.72rem] uppercase tracking-[0.28em] text-slate-400">
                            Current direction
                          </p>
                          <p className="mt-4 text-2xl font-medium text-white">
                            Small projects, finished
                          </p>
                          <p className="mt-3 text-sm leading-7 text-slate-300">
                            I put what I&apos;m learning on GitHub, usually as
                            projects small enough to finish.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
                      <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/45 px-3 py-2 backdrop-blur-xl">
                        <MapPin className="h-4 w-4 text-cyan-100" />
                        {profile?.location ?? "New York, NY"}
                      </div>
                      <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/45 px-3 py-2 backdrop-blur-xl">
                        <Github className="h-4 w-4 text-cyan-100" />
                        github.com/bpdulog
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="container pb-20 sm:pb-28">
          <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75 }}
              className="rounded-[2rem] border border-white/10 bg-white/6 p-7 backdrop-blur-2xl sm:p-8"
            >
              <SectionEyebrow>Approach</SectionEyebrow>
              <h2 className="max-w-md text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
                I spent most of my career in risk and treasury. That&apos;s how
                I approach the work now.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
                A lot of what I do is cleaning up processes that get done by
                hand every month. Once one is written down properly, it&apos;s
                easier to hand off or improve.
              </p>
            </motion.div>

            <div className="grid gap-5 sm:grid-cols-3">
              {principles.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.article
                    key={item.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.28 }}
                    transition={{ duration: 0.7, delay: index * 0.08 }}
                    className="group relative overflow-hidden rounded-[1.8rem] border border-white/10 bg-white/6 p-6 backdrop-blur-2xl transition duration-500 hover:-translate-y-1 hover:border-cyan-200/20 hover:bg-white/8"
                  >
                    <div className="absolute inset-0 bg-[url('https://d2xsxph8kpxj0f.cloudfront.net/310419663031955229/59HmZn2tE9b6m7mERtJd98/bpdulog-mesh-detail-03-S3EJC53UxpenwGMidRpEHx.webp')] bg-cover bg-center opacity-0 transition duration-500 group-hover:opacity-20" />
                    <div className="relative">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-200/18 bg-cyan-200/10 text-cyan-50">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-6 text-xl font-medium text-white">
                        {item.title}
                      </h3>
                      <p className="mt-4 text-sm leading-7 text-slate-300">
                        {item.description}
                      </p>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="container pb-24 sm:pb-32">
          <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <SectionEyebrow>Projects</SectionEyebrow>
              <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
                Things I&apos;ve built.
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
              Most are small, single-purpose tools. Each one links to its
              source.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {featuredProjects.map((project, index) => {
              const Icon = project.icon;

              return (
                <motion.article
                  key={project.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.22 }}
                  transition={{ duration: 0.72, delay: index * 0.06 }}
                  className="group relative overflow-hidden rounded-[2rem] border border-amber-200/15 bg-white/6 p-6 backdrop-blur-2xl transition duration-500 hover:-translate-y-1.5 hover:border-amber-200/30 hover:bg-white/8 sm:p-7"
                >
                  <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border border-amber-200/15 bg-amber-200/5 blur-[1px] transition duration-500 group-hover:scale-110" />
                  <div className="relative flex h-full flex-col justify-between gap-8">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-200/20 bg-amber-200/10 text-amber-100">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="rounded-full border border-white/10 bg-slate-950/50 px-3 py-1.5 text-xs uppercase tracking-[0.24em] text-slate-300">
                          {project.category}
                        </span>
                      </div>
                      <h3 className="mt-7 text-2xl font-medium tracking-[-0.03em] text-white">
                        {project.title}
                      </h3>
                      <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-sm">
                      <a
                        href={project.href}
                        className="inline-flex items-center gap-2 text-amber-100 transition hover:text-white"
                      >
                        Open project <ArrowUpRight className="h-4 w-4" />
                      </a>
                      <a
                        href={project.repository}
                        target="_blank"
                        rel="noreferrer"
                        className="text-slate-400 transition hover:text-white"
                      >
                        View source
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          <div className="mt-12 flex flex-wrap gap-1.5 sm:gap-2" role="group" aria-label="Filter projects">
            {(["All", ...projectCategories] as const).map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={projectFilter === category}
                onClick={() => setProjectFilter(category)}
                className={
                  projectFilter === category
                    ? "rounded-full border border-amber-200/40 bg-amber-200/15 px-3 py-1.5 text-[13px] sm:px-4 sm:text-sm text-amber-100 transition"
                    : "rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[13px] sm:px-4 sm:text-sm text-slate-400 transition hover:border-white/20 hover:text-white"
                }
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherProjects.map((project) => {
              const Icon = project.icon;

              return (
                <motion.article
                  key={project.title}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="group flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-2xl transition duration-300 hover:border-amber-200/25 hover:bg-white/8"
                >
                  <div>
                    <div className="flex items-start gap-3">
                      <div className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-amber-200/20 bg-amber-200/10 text-amber-100">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="pt-0.5 text-lg leading-7 font-medium tracking-[-0.02em] text-white">
                        <a
                          href={project.href}
                          className="transition hover:text-amber-100"
                        >
                          {project.title}
                        </a>
                      </h3>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-slate-400">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 text-sm">
                    <a
                      href={project.href}
                      className="inline-flex items-center gap-1.5 text-amber-100 transition hover:text-white"
                    >
                      Open <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={project.repository}
                      target="_blank"
                      rel="noreferrer"
                      className="text-slate-500 transition hover:text-white"
                    >
                      Source
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        <section className="container pb-24 sm:pb-32">
          <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <SectionEyebrow>Repositories</SectionEyebrow>
              <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
                GitHub
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
              Notebooks and coursework from my MBA and the machine learning
              courses I&apos;ve taken.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {featuredRepos.map((repo, index) => (
              <motion.a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.22 }}
                transition={{ duration: 0.72, delay: index * 0.06 }}
                className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/6 p-6 backdrop-blur-2xl transition duration-500 hover:-translate-y-1.5 hover:border-cyan-200/25 hover:bg-white/8 sm:p-7"
              >
                <div className="absolute inset-0 bg-[url('https://d2xsxph8kpxj0f.cloudfront.net/310419663031955229/59HmZn2tE9b6m7mERtJd98/bpdulog-section-orbits-02-NPbkSRBmkLTkopUsCVUYCS.webp')] bg-cover bg-right opacity-0 transition duration-500 group-hover:opacity-20" />
                <div className="relative flex h-full flex-col justify-between gap-10">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[0.72rem] uppercase tracking-[0.28em] text-slate-400">
                          Repository
                        </p>
                        <h3 className="mt-3 text-2xl font-medium tracking-[-0.03em] text-white">
                          {repo.name}
                        </h3>
                      </div>
                      <span className="rounded-full border border-white/10 bg-slate-950/50 px-3 py-1.5 text-xs uppercase tracking-[0.24em] text-slate-300">
                        {repo.language ?? "Code"}
                      </span>
                    </div>
                    <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                      {repo.description ??
                        "Open the repository on GitHub for details and source."}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-5 text-sm text-slate-300">
                    <div className="flex flex-wrap gap-3">
                      {repo.stargazers_count > 0 && (
                        <span className="rounded-full border border-white/10 bg-white/6 px-3 py-1.5">
                          Stars: {repo.stargazers_count}
                        </span>
                      )}
                      <span className="rounded-full border border-white/10 bg-white/6 px-3 py-1.5">
                        Updated {new Date(repo.updated_at).getFullYear()}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-2 text-cyan-100">
                      Open
                      <ArrowUpRight className="h-4 w-4 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </section>

        <section className="container pb-16 sm:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.72 }}
            className="relative overflow-hidden rounded-[2.2rem] border border-white/10 bg-white/6 px-6 py-8 backdrop-blur-2xl sm:px-8 sm:py-10"
          >
            <div className="absolute inset-0 bg-[url('https://d2xsxph8kpxj0f.cloudfront.net/310419663031955229/59HmZn2tE9b6m7mERtJd98/bpdulog-mesh-detail-03-S3EJC53UxpenwGMidRpEHx.webp')] bg-cover bg-center opacity-15" />
            <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <SectionEyebrow>Connect</SectionEyebrow>
                <h2 className="max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
                  Want to see more or get in touch?
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">
                  GitHub has the code. LinkedIn is the best way to reach me.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Button
                  asChild
                  className="h-12 rounded-full bg-white px-6 text-sm text-slate-950 hover:bg-slate-100"
                >
                  <a
                    href="https://github.com/bpdulog"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Github className="mr-2 h-4 w-4" />
                    GitHub
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-12 rounded-full border-white/15 bg-white/6 px-6 text-sm text-white hover:bg-white/10"
                >
                  <a
                    href="https://www.linkedin.com/in/bryandulog/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Linkedin className="mr-2 h-4 w-4" />
                    LinkedIn
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>
        </section>
      </main>
    </div>
  );
}
