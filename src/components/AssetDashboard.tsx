import { industrialAssets } from "../data/industrialAssets";
import { MapPin, Ruler, Train, Truck } from "lucide-react";

export default function AssetDashboard() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {industrialAssets.map((asset) => (
        <article
          key={asset.id}
          className="glass-panel group overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-amber-500/50"
        >
          <div className="border-b border-slate-800 bg-slate-950/50 p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.2em] text-amber-400">
                  {asset.assetType}
                </p>
                <h2 className="mt-3 text-2xl font-black text-white">
                  {asset.title}
                </h2>
              </div>

              <span className="border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-300">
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

            <p className="border border-slate-800 bg-slate-950/50 p-3 text-sm text-slate-300">
              {asset.logisticsProximity.miningBelt}
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {asset.utilityTags.map((tag) => (
                <span
                  key={tag}
                  className="border border-slate-700/80 bg-slate-900/70 px-3 py-1 text-xs font-semibold text-slate-300"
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
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border border-slate-800 bg-slate-950/40 px-4 py-3">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-400">
        <span className="text-amber-400">{icon}</span>
        {label}
      </div>
      <p className="text-sm font-bold text-white">{value}</p>
    </div>
  );
}