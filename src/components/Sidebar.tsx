"use client";

import Link from "next/link";
import { useState } from "react";
import { Building2, Factory, Home, Menu, Phone, ShieldCheck, X } from "lucide-react";

const navItems = [
  { href: "/", label: "Overview", icon: Home },
  { href: "/assets", label: "Industrial Assets", icon: Building2 },
  { href: "/contact", label: "Corporate Verification", icon: ShieldCheck },
];

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Open navigation"
        className="fixed left-5 top-5 z-40 grid h-12 w-12 place-items-center border border-slate-700/70 bg-slate-950/80 text-white shadow-2xl backdrop-blur transition hover:border-amber-500/70 hover:text-amber-400"
      >
        <Menu size={22} />
      </button>

      {open && (
        <button
          aria-label="Close navigation overlay"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/72 backdrop-blur-sm"
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 h-full w-[ min(22rem,88vw) ] border-r border-slate-700/70 bg-slate-950/88 p-6 shadow-2xl backdrop-blur-xl transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          <Link href="/" onClick={() => setOpen(false)} className="group">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center border border-amber-500/50 bg-amber-500/10 text-amber-400">
                <Factory size={22} />
              </div>
              <div>
                <p className="text-lg font-black tracking-wide text-white">KI Iron</p>
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">
                  Keonjhar Hub
                </p>
              </div>
            </div>
          </Link>

          <button
            onClick={() => setOpen(false)}
            aria-label="Close navigation"
            className="grid h-10 w-10 place-items-center border border-slate-700 text-slate-300 transition hover:border-amber-500/70 hover:text-amber-400"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="mt-12 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="group flex items-center gap-3 border border-transparent px-4 py-3 text-sm font-semibold text-slate-300 transition hover:border-slate-700 hover:bg-slate-900/70 hover:text-white"
              >
                <Icon size={18} className="text-amber-400" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-6 left-6 right-6 border border-slate-700/70 bg-slate-900/60 p-4">
          <div className="flex items-center gap-3 text-amber-400">
            <Phone size={18} />
            <span className="text-sm font-bold">Priority Desk</span>
          </div>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            Iron sourcing, fleet deployment, and industrial land support across
            Keonjhar-Barbil.
          </p>
        </div>
      </aside>
    </>
  );
}