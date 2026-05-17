import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Factory,
  FileCheck2,
  MapPin,
  Route,
  ShieldCheck,
  Truck,
  Warehouse,
} from "lucide-react";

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

export default function Home() {
  return (
    <main className="steel-grid min-h-screen overflow-hidden px-6 pb-24 pt-28 text-white">
      <section className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-sm font-semibold text-amber-300 shadow-lg shadow-amber-950/20">
            <ShieldCheck size={16} />
            Verified industrial consulting from Keonjhar, Odisha
          </div>

          <h1 className="mt-7 max-w-4xl text-5xl font-black leading-[1.02] tracking-tight md:text-7xl">
            KI Iron Consultant
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Corporate consulting for iron ore sourcing, mineral movement,
            fleet coordination, and industrial property access across the
            Keonjhar-Barbil mining belt.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-4 font-bold text-slate-950 shadow-xl shadow-amber-950/30 transition hover:-translate-y-0.5 hover:bg-amber-400"
            >
              Submit Corporate Inquiry
              <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </Link>

            <Link
              href="/assets"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-600 bg-slate-950/50 px-6 py-4 font-bold text-white backdrop-blur transition hover:-translate-y-0.5 hover:border-amber-500/70 hover:text-amber-300"
            >
              View Industrial Assets
            </Link>
          </div>

          <div className="mt-10 grid max-w-3xl gap-3 sm:grid-cols-3">
            {["CIN intake", "GSTIN verification", "Dispatch coordination"].map(
              (item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-950/50 px-4 py-3 text-sm font-semibold text-slate-300"
                >
                  <CheckCircle2 size={17} className="text-amber-400" />
                  {item}
                </div>
              )
            )}
          </div>
        </div>

        <div className="glass-panel industrial-ring rounded-3xl p-5 shadow-2xl shadow-black/40">
          <div className="rounded-2xl border border-slate-700/70 bg-slate-950/85 p-6">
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
                  className="group rounded-xl border border-slate-800 bg-slate-900/60 p-4 transition hover:border-amber-500/50 hover:bg-slate-900"
                >
                  <p className="font-bold">{title}</p>
                  <p className="mt-1 text-sm text-slate-400">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-16 grid max-w-7xl gap-4 md:grid-cols-4">
        {stats.map(([value, label]) => (
          <div
            key={label}
            className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5 backdrop-blur"
          >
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
              className="glass-panel group rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:border-amber-500/50"
            >
              <div className="grid h-12 w-12 place-items-center rounded-xl border border-amber-500/40 bg-amber-500/10 text-amber-400">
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
        <div className="rounded-3xl border border-slate-800 bg-slate-950/70 p-7">
          <div className="flex items-center gap-3">
            <FileCheck2 className="text-amber-400" />
            <h2 className="text-2xl font-black">How We Work</h2>
          </div>

          <div className="mt-7 space-y-4">
            {process.map((item, index) => (
              <div key={item} className="flex items-center gap-4">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-amber-500 text-sm font-black text-slate-950">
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
              <div
                key={item.title}
                className="rounded-3xl border border-slate-800 bg-slate-950/60 p-6"
              >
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

      <section className="mx-auto mt-20 max-w-7xl rounded-3xl border border-amber-500/30 bg-amber-500/10 p-8 text-center">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-300">
          Ready for verified industrial coordination?
        </p>
        <h2 className="mt-4 text-3xl font-black md:text-5xl">
          Share your sourcing, logistics, or asset requirement.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-slate-300">
          We help corporate buyers and industrial operators connect with the
          right resources in the Keonjhar-Barbil belt.
        </p>

        <Link
          href="/contact"
          className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-7 py-4 font-black text-slate-950 transition hover:bg-amber-400"
        >
          Start Inquiry
          <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}