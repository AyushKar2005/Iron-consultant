import VerifiedCorporateForm from "../../src/components/VerifiedCorporateForm";

export default function ContactPage() {
  return (
    <main className="steel-grid min-h-screen px-6 py-28">
      <section className="mx-auto max-w-4xl">
        <p className="text-sm font-black uppercase tracking-[0.24em] text-amber-400">
          Corporate Intake
        </p>

        <h1 className="mt-4 text-4xl font-black tracking-tight text-white md:text-6xl">
          Submit Your Industrial Requirement
        </h1>

        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
          Share verified company details for iron sourcing, fleet logistics, or
          industrial asset consultation across the Keonjhar-Barbil belt.
        </p>

        <div className="mt-10">
          <VerifiedCorporateForm />
        </div>
      </section>
    </main>
  );
}