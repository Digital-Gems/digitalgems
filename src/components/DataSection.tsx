import { Eye, FileSignature, ShieldCheck, Target } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const points = [
  {
    Icon: ShieldCheck,
    title: "POPIA aware",
    desc: "I build with the Protection of Personal Information Act in mind, and I'll tell you up front what data a tool touches and where it goes.",
  },
  {
    Icon: Target,
    title: "Only what's needed",
    desc: "Each tool only works with the information it needs to do its job, nothing more.",
  },
  {
    Icon: Eye,
    title: "Clear about third parties",
    desc: "Some tools use AI providers such as Anthropic or Google. I'll tell you which ones are involved in your project.",
  },
  {
    Icon: FileSignature,
    title: "Agreed in writing",
    desc: "How your data is handled is agreed before the project starts, so there are no surprises later.",
  },
];

const DataSection = () => {
  const ref = useScrollReveal();
  return (
    <section ref={ref} id="data" className="px-4 md:px-10 lg:px-[60px] py-12 md:py-[100px]" style={{ background: "hsl(var(--strip))" }}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
        <div>
          <div className="text-[0.62rem] md:text-[0.72rem] font-bold tracking-[0.12em] uppercase text-dg-teal mb-3">Your Data</div>
          <h2 className="font-syne font-head font-extrabold mb-3 md:mb-4 text-dg-white" style={{ fontSize: "clamp(1.15rem, 2.8vw, 2.4rem)" }}>
            Your information,{" "}<br className="hidden md:block" />handled properly
          </h2>
          <p className="text-dg-grey text-[0.82rem] md:text-[1.05rem] max-w-[560px] leading-[1.7] font-light">
            Client documents and customer details are sensitive. Here's how I treat them.
          </p>
        </div>

        {/* POPIA graphic */}
        <div className="flex justify-center lg:justify-end">
         <div className="relative w-full max-w-[300px] md:max-w-[400px] pb-6">
          <div className="w-full lg:[transform:perspective(1100px)_rotateX(6deg)_rotateY(-14deg)_rotateZ(2deg)]">
            <svg viewBox="0 0 340 250" className="w-full h-auto block" role="img" aria-label="Shield with a padlock representing POPIA data protection">
              <defs>
                <radialGradient id="popiaGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" style={{ stopColor: "hsl(var(--teal))", stopOpacity: 0.3 }} />
                  <stop offset="100%" style={{ stopColor: "hsl(var(--teal))", stopOpacity: 0 }} />
                </radialGradient>
              </defs>
              <circle cx="170" cy="120" r="118" fill="url(#popiaGlow)" />
              <circle cx="170" cy="120" r="98" fill="none" strokeWidth="1" style={{ stroke: "hsl(var(--teal) / 0.28)" }} />
              <circle cx="170" cy="120" r="116" fill="none" strokeWidth="1" strokeDasharray="3 6" style={{ stroke: "hsl(var(--teal) / 0.16)" }} />
              <circle cx="72" cy="120" r="3.5" style={{ fill: "hsl(var(--teal) / 0.7)" }} />
              <circle cx="268" cy="66" r="3" style={{ fill: "hsl(var(--teal) / 0.5)" }} />
              <circle cx="260" cy="180" r="2.5" style={{ fill: "hsl(var(--teal) / 0.6)" }} />
              <path d="M170 34 L238 58 V118 C238 158 210 186 170 202 C130 186 102 158 102 118 V58 Z" strokeWidth="3.5" strokeLinejoin="round" style={{ fill: "hsl(var(--bg))", stroke: "hsl(var(--teal))" }} />
              <path d="M170 50 L224 69 V118 C224 150 202 172 170 185 C138 172 116 150 116 118 V69 Z" strokeWidth="1.2" style={{ fill: "hsl(var(--teal) / 0.08)", stroke: "hsl(var(--teal) / 0.3)" }} />
              <rect x="148" y="112" width="44" height="36" rx="6" fill="none" strokeWidth="3.5" style={{ stroke: "hsl(var(--teal))" }} />
              <path d="M156 112 V102 a14 14 0 0 1 28 0 V112" fill="none" strokeWidth="3.5" strokeLinecap="round" style={{ stroke: "hsl(var(--teal))" }} />
              <circle cx="170" cy="127" r="4.5" style={{ fill: "hsl(var(--teal))" }} />
              <path d="M170 130 V138" strokeWidth="3.5" strokeLinecap="round" style={{ stroke: "hsl(var(--teal))" }} />
            </svg>
          </div>
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-[10px] px-3 py-1.5 text-[0.72rem] md:text-[0.8rem] text-dg-white whitespace-nowrap"
            style={{
              background: "hsl(var(--bg3))",
              border: "1px solid hsl(var(--teal) / 0.4)",
              boxShadow: "0 8px 24px hsl(0 0% 0% / 0.25)",
              fontFamily: "'Syne', sans-serif",
              fontWeight: 700,
            }}
          >
            <ShieldCheck size={14} className="text-dg-teal" aria-hidden="true" />
            POPIA aware
          </div>
         </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5 mt-6 md:mt-12">
        {points.map(({ Icon, title, desc }) => (
          <div
            key={title}
            className="dg-card rounded-xl p-5 md:p-6"
            style={{
              background: "hsl(var(--surface))",
              border: "1px solid hsl(var(--border-teal))",
            }}
          >
            <span
              className="mb-3 md:mb-4 flex items-center justify-center rounded-[10px] w-9 h-9 md:w-11 md:h-11 text-dg-teal"
              style={{ background: "hsl(var(--teal) / 0.1)", border: "1px solid hsl(var(--teal) / 0.25)" }}
            >
              <Icon className="w-[18px] h-[18px] md:w-[22px] md:h-[22px]" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <h3 className="font-syne font-head font-bold text-dg-white text-[0.9rem] md:text-[1rem] mb-2">{title}</h3>
            <p className="text-[0.78rem] md:text-[0.875rem] text-dg-grey leading-[1.65]">{desc}</p>
          </div>
        ))}
      </div>

      <p className="mt-6 md:mt-8 text-[0.75rem] md:text-[0.85rem] text-dg-grey">
        Want the detail?{" "}
        <a href="/privacy-policy" className="text-dg-teal no-underline hover:underline">Read the privacy policy</a>
      </p>
    </section>
  );
};

export default DataSection;
