import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Factory,
  FileCheck2,
  MapPin,
  Phone,
  Route,
  ShieldCheck,
  Truck,
  Warehouse,
} from "lucide-react";

const VERIFICATION_FORM_ROUTE = "/contact";

const glassTilt =
  "glass-panel transform-gpu border border-slate-700/60 bg-slate-950/45 shadow-xl shadow-black/25 backdrop-blur-xl transition-all duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:rotate-[0.35deg] motion-safe:hover:scale-[1.01] hover:border-amber-500/50 hover:bg-slate-950/60 hover:shadow-amber-950/20";

const softGlassTilt =
  "transform-gpu border border-slate-800/80 bg-slate-950/50 shadow-lg shadow-black/20 backdrop-blur-xl transition-all duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:rotate-[0.25deg] hover:border-amber-500/40 hover:bg-slate-950/70";

const pillars = [
  {
    title: "Iron Ore Sourcing",
    description:
      "Support for lumps, fines, pellets, grade matching, supplier coordination, and dispatch readiness.",
    icon: Factory,
  },
  {
    title: "Fleet & Route Logistics",
    description:
      "Truck deployment, route planning, loading coordination, and movement tracking support.",
    icon: Truck,
  },
  {
    title: "Industrial Assets",
    description:
      "Access support for land, warehouses, stockyards, crusher sites, and leasing opportunities.",
    icon: Building2,
  },
];

const stats = [
  ["Keonjhar-Barbil", "Operating Corridor"],
  ["Ore + Logistics", "Core Services"],
  ["GST/CIN", "Business Verification"],
  ["B2B", "Corporate Inquiry Model"],
];

const process = [
  "Corporate inquiry intake",
  "Requirement verification",
  "Supplier / asset matching",
  "Movement planning",
  "Commercial coordination",
];

const leadership = [
  {
    name: "Ajoy Kumar",
    role: "Heavy Industry & Mineral Trade Leadership",
    description:
      "Brings practical exposure across iron trading, mineral movement coordination, industrial relationships, and ground-level business operations.",
    icon: Factory,
    highlight: "Heavy industry mastery",
  },
  {
    name: "Hiranmaya Kar",
    role: "Banking-Grade Technology & Corporate Systems",
    description:
      "Adds structured technical, digital, and process-driven expertise for verified corporate intake, business documentation, and scalable workflows.",
    icon: ShieldCheck,
    highlight: "Tech and corporate systems",
  },
];

export default function Home() {
  return (
    <main className="steel-grid min-h-screen overflow-hidden px-6 pb-24 pt-28 text-white">
      <section className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-sm font-semibold text-amber-300 shadow-lg shadow-amber-950/20 backdrop-blur-xl">
            <ShieldCheck size={16} />
            Verified industrial consulting from Keonjhar, Odisha
          </div>

          <h1 className="mt-7 max-w-4xl text-5xl font-black leading-[1.02] tracking-tight md:text-7xl">
            KI Iron Consultant
          </h1>

          <p className="mt-5 text-2xl font-bold text-amber-400">
            One-Stop Solution for All Your Queries
          </p>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
            Streamlining operations across iron trading, fleet logistics, and
            industrial real estate. Associate with us for hassle-free business
            opportunities and end-to-end corporate excellence in India&apos;s
            premier mineral zone.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href={VERIFICATION_FORM_ROUTE}
              className="group inline-flex transform-gpu items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-4 font-bold text-slate-950 shadow-xl shadow-amber-950/30 transition-all duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:rotate-[0.25deg] motion-safe:hover:scale-[1.01] hover:bg-amber-400"
            >
              Submit Corporate Inquiry
              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />
            </Link>

            <a
              href="tel:+919911107898"
              className="inline-flex transform-gpu items-center justify-center gap-2 rounded-xl border border-slate-600 bg-slate-950/50 px-6 py-4 font-bold text-white shadow-lg shadow-black/20 backdrop-blur-xl transition-all duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:-rotate-[0.25deg] motion-safe:hover:scale-[1.01] hover:border-amber-500/70 hover:text-amber-300"
            >
              <Phone size={18} />
              Call +91 9911107898
            </a>
          </div>

          <div className="mt-10 grid max-w-3xl gap-3 sm:grid-cols-3">
            {["CIN intake", "GSTIN verification", "Dispatch coordination"].map(
              (item) => (
                <div
                  key={item}
                  className={`${softGlassTilt} flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-slate-300`}
                >
                  <CheckCircle2 size={17} className="text-amber-400" />
                  {item}
                </div>
              )
            )}
          </div>
        </div>

        <div className={`${glassTilt} industrial-ring rounded-3xl p-5`}>
          <div className="rounded-2xl border border-slate-700/70 bg-slate-950/70 p-6 shadow-inner shadow-black/30 backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-5">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">
                  Operations Map
                </p>
                <h2 className="mt-2 text-2xl font-black">
                  Keonjhar-Barbil Corridor
                </h2>
              </div>
              <Route className="text-amber-400" size={30} />
            </div>

            <div className="mt-6 space-y-4">
              {[
                ["Mine Coordination", "Grade sourcing and dispatch readiness"],
                ["Fleet Deployment", "Truck movement and route planning"],
                ["Rail/Rake Interface", "Siding proximity and bulk movement"],
                ["Industrial Sites", "Stockyards, warehouses, and land access"],
              ].map(([title, desc]) => (
                <div
                  key={title}
                  className={`${softGlassTilt} group rounded-xl p-4`}
                >
                  <p className="font-bold">{title}</p>
                  <p className="mt-1 text-sm text-slate-400">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-7xl">
        <div className="mb-8 max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-400">
            Leadership & Credibility
          </p>
          <h2 className="mt-3 text-3xl font-black text-white md:text-5xl">
            Built on industrial experience and corporate-grade systems.
          </h2>
          <p className="mt-4 text-slate-400">
            KI Iron Consultant combines heavy industry knowledge with structured
            corporate processes for verified B2B coordination.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {leadership.map((leader) => {
            const Icon = leader.icon;

            return (
              <article
                key={leader.name}
                className={`${glassTilt} rounded-3xl p-6`}
              >
                <div className="flex items-start justify-between gap-5">
                  <div className="grid h-12 w-12 place-items-center rounded-xl border border-amber-500/40 bg-amber-500/10 text-amber-400 shadow-lg shadow-amber-950/20 backdrop-blur-xl">
                    <Icon size={23} />
                  </div>

                  <span className="rounded-full border border-slate-700 bg-slate-950/70 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-slate-400 backdrop-blur-xl">
                    {leader.highlight}
                  </span>
                </div>

                <h3 className="mt-6 text-2xl font-black">{leader.name}</h3>
                <p className="mt-1 text-sm font-semibold text-amber-300">
                  {leader.role}
                </p>

                <p className="mt-5 leading-7 text-slate-400">
                  {leader.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mx-auto mt-16 grid max-w-7xl gap-4 md:grid-cols-4">
        {stats.map(([value, label]) => (
          <div key={label} className={`${softGlassTilt} rounded-2xl p-5`}>
            <p className="text-xl font-black text-amber-400">{value}</p>
            <p className="mt-1 text-sm text-slate-400">{label}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto mt-20 grid max-w-7xl gap-5 md:grid-cols-3">
        {pillars.map((pillar) => {
          const Icon = pillar.icon;

          return (
            <article
              key={pillar.title}
              className={`${glassTilt} group rounded-3xl p-6`}
            >
              <div className="grid h-12 w-12 place-items-center rounded-xl border border-amber-500/40 bg-amber-500/10 text-amber-400 shadow-lg shadow-amber-950/20 backdrop-blur-xl">
                <Icon size={23} />
              </div>
              <h3 className="mt-6 text-xl font-black">{pillar.title}</h3>
              <p className="mt-3 leading-7 text-slate-400">
                {pillar.description}
              </p>
            </article>
          );
        })}
      </section>

      <section className="mx-auto mt-20 grid max-w-7xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className={`${glassTilt} rounded-3xl p-7`}>
          <div className="flex items-center gap-3">
            <FileCheck2 className="text-amber-400" />
            <h2 className="text-2xl font-black">How We Work</h2>
          </div>

          <div className="mt-7 space-y-4">
            {process.map((item, index) => (
              <div
                key={item}
                className={`${softGlassTilt} flex items-center gap-4 rounded-2xl px-4 py-3`}
              >
                <span className="grid h-8 w-8 place-items-center rounded-full bg-amber-500 text-sm font-black text-slate-950 shadow-lg shadow-amber-950/30">
                  {index + 1}
                </span>
                <p className="font-semibold text-slate-300">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {[
            {
              icon: MapPin,
              title: "Local Belt Intelligence",
              text: "Practical knowledge of mining zones, loading areas, industrial pockets, and movement routes.",
            },
            {
              icon: Warehouse,
              title: "Asset Access Support",
              text: "Stockyard, warehouse, land, and operational site discovery for industrial buyers.",
            },
            {
              icon: ShieldCheck,
              title: "Verification First",
              text: "Corporate inquiries can include GSTIN, CIN, company profile, and purchase requirements.",
            },
            {
              icon: Truck,
              title: "Movement Readiness",
              text: "Route, truck, loading, dispatch, and rake-interface coordination support.",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.title} className={`${glassTilt} rounded-3xl p-6`}>
                <Icon className="text-amber-400" />
                <h3 className="mt-5 font-black">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className={`${glassTilt} mx-auto mt-20 max-w-7xl rounded-3xl p-8`}>
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-400">
              Open-Access Corporate Portal
            </p>
            <h2 className="mt-4 text-3xl font-black md:text-5xl">
              Verification form is available on the corporate inquiry page.
            </h2>
            <p className="mt-4 max-w-3xl text-slate-400">
              Visiting entities can select their track for trading, logistics,
              or real estate and submit registered office address, GSTIN, CIN,
              ROC, and requirement details through the dedicated verification
              form.
            </p>
          </div>

          <Link
            href={VERIFICATION_FORM_ROUTE}
            className="inline-flex transform-gpu items-center justify-center gap-2 rounded-xl bg-amber-500 px-7 py-4 font-black text-slate-950 shadow-xl shadow-amber-950/30 transition-all duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:rotate-[0.25deg] motion-safe:hover:scale-[1.01] hover:bg-amber-400"
          >
            Open Verification Form
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-7xl rounded-3xl border border-amber-500/30 bg-amber-500/10 p-8 text-center shadow-2xl shadow-amber-950/20 backdrop-blur-xl transition-all duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:rotate-[0.25deg]">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-300">
          Ready for verified industrial coordination?
        </p>
        <h2 className="mt-4 text-3xl font-black md:text-5xl">
          Share your sourcing, logistics, or asset requirement.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-slate-300">
          We help corporate buyers and industrial operators connect with the
          right resources in the Keonjhar-Barbil belt. For direct coordination,
          call +91 9911107898.
        </p>

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href={VERIFICATION_FORM_ROUTE}
            className="inline-flex transform-gpu items-center justify-center gap-2 rounded-xl bg-amber-500 px-7 py-4 font-black text-slate-950 shadow-xl shadow-amber-950/30 transition-all duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:rotate-[0.25deg] motion-safe:hover:scale-[1.01] hover:bg-amber-400"
          >
            Start Inquiry
            <ArrowRight size={18} />
          </Link>

          <a
            href="tel:+919911107898"
            className="inline-flex transform-gpu items-center justify-center gap-2 rounded-xl border border-amber-500/40 bg-slate-950/50 px-7 py-4 font-black text-white shadow-lg shadow-black/20 backdrop-blur-xl transition-all duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:-rotate-[0.25deg] motion-safe:hover:scale-[1.01] hover:border-amber-400 hover:text-amber-300"
          >
            <Phone size={18} />
            Call Now
          </a>
        </div>
      </section>
    </main>
  );
}