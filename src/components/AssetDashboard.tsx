import type { ReactNode } from "react";
import { industrialAssets } from "../data/industrialAssets";
import { MapPin, Ruler, Train, Truck } from "lucide-react";

const cardShell =
  "glass-panel group overflow-hidden rounded-3xl border border-slate-700/60 bg-slate-950/45 shadow-xl shadow-black/25 backdrop-blur-xl transition-all duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:scale-[1.01] hover:border-amber-500/50 hover:bg-slate-950/60 hover:shadow-amber-950/20";

const metricShell =
  "flex transform-gpu items-center justify-between gap-4 rounded-2xl border border-slate-800/80 bg-slate-950/45 px-4 py-3 shadow-lg shadow-black/10 backdrop-blur-xl transition-all duration-300 motion-safe:hover:-translate-y-0.5 motion-safe:hover:rotate-[0.2deg] hover:border-amber-500/40 hover:bg-slate-900/60";

export default function AssetDashboard() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {industrialAssets.map((asset, index) => (
        <article
          key={asset.id}
          className={`${cardShell} ${
            index % 2 === 0
              ? "motion-safe:hover:rotate-[0.35deg]"
              : "motion-safe:hover:-rotate-[0.35deg]"
          }`}
        >
          <div className="border-b border-slate-800/80 bg-slate-950/50 p-5 backdrop-blur-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.2em] text-amber-400">
                  {asset.assetType}
                </p>
                <h2 className="mt-3 text-2xl font-black text-white">
                  {asset.title}
                </h2>
              </div>

              <span className="rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-300 shadow-lg shadow-amber-950/20 backdrop-blur-xl">
                {asset.status}
              </span>
            </div>

            <p className="mt-4 flex items-center gap-2 text-sm text-slate-400">
              <MapPin size={16} className="text-amber-400" />
              {asset.location}
            </p>
          </div>

          <div className="space-y-4 p-5">
            <Metric
              icon={<Ruler size={17} />}
              label="Total Area"
              value={`${asset.area.value} ${asset.area.unit}`}
            />

            <Metric
              icon={<Truck size={17} />}
              label="National Highway"
              value={asset.logisticsProximity.nationalHighway}
            />

            <Metric
              icon={<Train size={17} />}
              label="Railway Siding"
              value={asset.logisticsProximity.railwaySiding}
            />

            <p className="rounded-2xl border border-slate-800/80 bg-slate-950/45 p-3 text-sm text-slate-300 shadow-lg shadow-black/10 backdrop-blur-xl transition-all duration-300 hover:border-amber-500/40 hover:bg-slate-900/60">
              {asset.logisticsProximity.miningBelt}
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {asset.utilityTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-slate-700/80 bg-slate-900/60 px-3 py-1 text-xs font-semibold text-slate-300 shadow-sm shadow-black/10 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-500/40 hover:text-amber-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

function Metric({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className={metricShell}>
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-400">
        <span className="text-amber-400">{icon}</span>
        {label}
      </div>

      <p className="text-sm font-bold text-white">{value}</p>
    </div>
  );
}