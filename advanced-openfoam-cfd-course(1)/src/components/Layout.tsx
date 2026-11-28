import { useState, type ReactNode } from "react";
import { cx } from "./ui";

const items = [
  { to: "", label: "Overview", n: "01" },
  { to: "curriculum", label: "Curriculum", n: "02" },
  { to: "projects", label: "Project lab", n: "03" },
  { to: "tools", label: "Open-source toolchain", n: "04" },
  { to: "handbook", label: "Equation handbook", n: "05" },
  { to: "calculators", label: "Calculators", n: "06" },
  { to: "references", label: "References", n: "07" },
];

export default function Layout({ route, children }: { route: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const Nav = (
    <nav className="flex flex-col gap-0.5">
      {items.map((it) => {
        const active = it.to === route || (it.to === "" && route === "");
        return (
          <a
            key={it.to}
            href={`#/${it.to}`}
            onClick={() => setOpen(false)}
            className={cx(
              "group flex items-center gap-3 rounded-lg px-3 py-2 text-[14px] transition",
              active ? "bg-ink text-white" : "text-mute hover:bg-[#f1f1ec] hover:text-ink",
            )}
          >
            <span className={cx("font-mono text-[10.5px]", active ? "text-white/50" : "text-faint")}>{it.n}</span>
            {it.label}
          </a>
        );
      })}
    </nav>
  );
  return (
    <div className="min-h-screen">
      {/* desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-[17rem] flex-col border-r border-line bg-paper px-6 py-8 lg:flex">
        <a href="#/" className="mb-10 block">
          <div className="font-serif text-[1.35rem] leading-tight text-ink">
            OpenFOAM
            <br />
            Research Masterclass
          </div>
          <div className="mt-2 text-[12px] leading-snug text-faint">CFD · FSI · ML — Master's &amp; PhD</div>
        </a>
        {Nav}
        <div className="mt-auto rounded-xl border border-line bg-white p-4 text-[12px] leading-relaxed text-mute">
          <div className="mb-1 font-medium text-ink">Target version</div>
          OpenFOAM-ESI <span className="font-mono">v2312</span>
          <br />
          (openfoam.com). Core dictionaries cross-checked with the official v2312 tutorials; meshes machine-checked.
        </div>
      </aside>
      {/* mobile bar */}
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-paper/90 px-5 py-3 backdrop-blur lg:hidden">
        <a href="#/" className="font-serif text-[1.05rem] text-ink">
          OpenFOAM Masterclass
        </a>
        <button onClick={() => setOpen(!open)} className="rounded-md border border-line px-3 py-1.5 text-[13px] text-ink">
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && <div className="border-b border-line bg-paper px-5 py-4 lg:hidden">{Nav}</div>}
      <main className="lg:pl-[17rem]">
        <div className="mx-auto max-w-[62rem] px-6 pb-32 pt-12 sm:px-10 lg:pt-20">{children}</div>
        <footer className="border-t border-line px-6 py-10 text-center text-[12px] text-faint sm:px-10">
          OpenFOAM® is a registered trademark of OpenCFD Ltd (ESI Group). This course is an independent educational resource and is not affiliated with or endorsed by OpenCFD or the OpenFOAM Foundation.
        </footer>
      </main>
    </div>
  );
}
