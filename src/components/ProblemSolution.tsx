import { CheckCircle2, Clock, Database, Mail, TrendingUp } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const problems = [
  { Icon: Clock, title: "Manual, repetitive admin consuming hours daily", desc: "Data entry, scheduling, reporting, copy-paste workflows, done by expensive, talented people who were hired to think, not type." },
  { Icon: Mail, title: "Slow, inconsistent customer response times", desc: "Queries sit in inboxes. Clients feel ignored. Your team scrambles to keep up, and relationship quality suffers." },
  { Icon: Database, title: "Business data you have but can't act on", desc: "You're sitting on valuable insights trapped in spreadsheets, CRMs, and inboxes that no one has time to properly analyse." },
  { Icon: TrendingUp, title: "Growth limited by operational bottlenecks", desc: "You can't scale without hiring more people, until you automate the work that doesn't need them." },
];

const solutionPoints = [
  "Works inside your existing tools (CRM, email, etc.)",
  "Built around your workflows, not generic templates",
  "Typically live within 4 weeks",
  "Ongoing support and monitoring available",
  "Your team stays in control while AI handles the grunt work",
];

const ProblemSolution = () => {
  const ref = useScrollReveal();
  return (
    <section ref={ref} id="problem" className="bg-dg-bg2 px-4 md:px-10 lg:px-[60px] py-12 md:py-[100px]">
      <div className="text-[0.62rem] md:text-[0.72rem] font-bold tracking-[0.12em] uppercase text-dg-teal mb-3">
        The Problem I Solve
      </div>
      <h2 className="font-syne font-head font-extrabold mb-3 md:mb-4 text-dg-white" style={{ fontSize: "clamp(1.15rem, 2.8vw, 2.4rem)" }}>
        Your team's time is too valuable{' '}<br className="hidden md:block" />for repetitive admin
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 items-center mt-8 md:mt-[60px]">
        <ul className="list-none flex flex-col gap-3 md:gap-5">
          {problems.map(({ Icon, title, desc }) => (
            <li
              key={title}
              className="dg-card flex items-start gap-3 md:gap-4 rounded-[10px] p-3.5 md:p-5"
              style={{
                background: "linear-gradient(hsl(var(--problem-tint)), hsl(var(--problem-tint))), hsl(var(--surface))",
                border: "1px solid hsl(var(--problem-line))",
              }}
            >
              <span
                className="shrink-0 flex items-center justify-center rounded-lg w-8 h-8 md:w-10 md:h-10"
                style={{ background: "rgba(255,80,80,0.1)", border: "1px solid rgba(255,80,80,0.25)", color: "hsl(0 72% 56%)" }}
              >
                <Icon className="w-4 h-4 md:w-5 md:h-5" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <div>
                <strong className="block font-semibold text-[0.78rem] md:text-[0.95rem] mb-0.5 md:mb-1 text-dg-white">{title}</strong>
                <span className="text-[0.72rem] md:text-[0.85rem] text-dg-grey">{desc}</span>
              </div>
            </li>
          ))}
        </ul>

        <div
          className="rounded-2xl p-5 md:p-10"
          style={{
            background: "radial-gradient(circle at 100% 0%, hsl(var(--teal) / 0.16), transparent 60%), hsl(var(--teal) / 0.04)",
            border: "1px solid hsl(var(--teal) / 0.25)",
            boxShadow: "0 0 50px hsl(var(--teal) / 0.08)",
          }}
        >
          <h3 className="font-syne font-head text-[0.95rem] md:text-[1.25rem] font-bold mb-3 md:mb-4 text-dg-white">
            Automation that works<br />while your team sleeps
          </h3>
          <p className="text-dg-grey text-[0.78rem] md:text-[0.95rem] leading-[1.7] mb-5 md:mb-7">
            I design, build and integrate custom AI automation that slots into your existing tools and workflows. No ripping out your stack. No 6-month IT projects. Just practical automation that starts saving you time quickly.
          </p>
          <ul className="list-none flex flex-col gap-2.5 md:gap-3">
            {solutionPoints.map((pt) => (
              <li key={pt} className="flex items-center gap-2 md:gap-2.5 text-[0.75rem] md:text-[0.9rem] text-dg-white">
                <CheckCircle2 className="text-dg-teal shrink-0 w-4 h-4 md:w-[18px] md:h-[18px]" aria-hidden="true" />
                {pt}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolution;
