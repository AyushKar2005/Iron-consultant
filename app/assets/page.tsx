import AssetDashboard from "../../src/components/AssetDashboard";

export default function AssetsPage() {
  return (
    <main className="steel-grid min-h-screen px-6 py-28">
      <section className="mx-auto max-w-7xl">
        <p className="text-sm font-black uppercase tracking-[0.24em] text-amber-400">
          Asset Directory
        </p>

        <h1 className="mt-4 text-4xl font-black tracking-tight text-white md:text-6xl">
          Industrial Land, Warehouses & Stockyards
        </h1>

        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
          Public-facing industrial assets with area metrics, access tags, and
          logistics proximity for mineral movement planning.
        </p>

        <div className="mt-10">
          <AssetDashboard />
        </div>
      </section>
    </main>
  );
}