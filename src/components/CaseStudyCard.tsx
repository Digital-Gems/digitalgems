import { ArrowRight } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const CaseStudyCard = () => {
  const ref = useScrollReveal();
  return (
    <section ref={ref} className="px-4 md:px-10 lg:px-[60px] pb-12 md:pb-[100px]">
      <div
        className="dg-card grid grid-cols-1 md:grid-cols-[1fr_1.5fr] rounded-[14px] overflow-hidden"
        style={{ background: "hsl(var(--bg2))", border: "1px solid hsl(var(--border-teal))" }}
      >
        <div
          className="flex flex-col items-center justify-center text-center gap-2 p-8 md:p-10"
          style={{
            background: "radial-gradient(circle at 30% 40%, hsl(var(--teal) / 0.16), transparent 70%), hsl(var(--bg3))",
            borderBottom: "1px solid hsl(var(--border-teal))",
          }}
        >
          <div className="text-[0.7rem] md:text-[0.78rem] text-dg-grey uppercase tracking-[0.08em]">Before</div>
          <div className="font-head font-extrabold text-dg-grey line-through text-[1.4rem] md:text-[1.8rem] leading-none">45-60 min</div>
          <div className="text-dg-teal text-[1.2rem] leading-none" aria-hidden="true">↓</div>
          <div className="text-[0.7rem] md:text-[0.78rem] text-dg-grey uppercase tracking-[0.08em]">Now</div>
          <div className="font-head font-extrabold text-dg-teal text-[2.2rem] md:text-[2.8rem] leading-none tracking-[-0.03em]">~3 min</div>
          <div className="text-[0.7rem] md:text-[0.82rem] text-dg-grey mt-1">Per policy comparison</div>
        </div>

        <div className="p-6 md:p-10 flex flex-col justify-center">
          <div className="text-[0.62rem] md:text-[0.72rem] font-bold tracking-[0.12em] uppercase text-dg-teal mb-3">Case study</div>
          <h3 className="font-syne font-head font-extrabold mb-3 text-dg-white" style={{ fontSize: "clamp(1.1rem, 2.2vw, 1.7rem)" }}>
            Insurance policy comparison in minutes, not hours
          </h3>
          <p className="text-dg-grey text-[0.82rem] md:text-[0.98rem] leading-[1.7] font-light mb-5 max-w-[520px]">
            Built for a Westville insurance broker. About 3 minutes per comparison, down from 45-60 minutes, saving 20+ hours a month.
          </p>
          <a
            href="/case-study"
            className="inline-flex items-center gap-2 text-dg-teal no-underline text-[0.8rem] md:text-[0.9rem] hover:underline"
            style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700 }}
          >
            Read the case study
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default CaseStudyCard;
