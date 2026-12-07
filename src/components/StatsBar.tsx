import { Clock, CalendarClock, FileSpreadsheet } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const stats = [
  { Icon: Clock, num: "~3 min", label: "Per comparison, down from 45-60 min" },
  { Icon: CalendarClock, num: "20+ hrs", label: "Saved per month at one insurance broker" },
  { Icon: FileSpreadsheet, num: "PDF to Excel", label: "One upload, one finished sheet" },
];

const StatsBar = () => {
  const ref = useScrollReveal();
  return (
    <div
      ref={ref}
      className="relative z-[1] px-4 md:px-10 lg:px-[60px] pt-6 md:pt-9 pb-4 md:pb-6"
      style={{
        background: "hsl(var(--strip))",
        borderTop: "1px solid hsl(var(--border-teal))",
        borderBottom: "1px solid hsl(var(--border-teal))",
      }}
    >
      <div className="grid grid-cols-1 md:grid-cols-3">
        {stats.map((s, i) => (
          <div
            key={s.num}
            className={`flex items-center gap-4 py-3 md:py-1 md:px-8 ${i === 0 ? "md:pl-0" : ""} ${i === stats.length - 1 ? "md:pr-0" : "md:border-r"}`}
            style={{ borderColor: "hsl(var(--surface-line))" }}
          >
            <s.Icon className="text-dg-teal shrink-0 w-7 h-7 md:w-9 md:h-9" strokeWidth={1.5} aria-hidden="true" />
            <div>
              <div className="font-head text-[1.2rem] md:text-[1.6rem] font-extrabold text-dg-teal tracking-[-0.03em] leading-none mb-1">
                {s.num}
              </div>
              <div className="text-[0.68rem] md:text-[0.85rem] text-dg-grey">{s.label}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 md:mt-6 text-center text-[0.65rem] md:text-[0.78rem] text-dg-grey">
        Results from the AI policy comparison tool I built for a Westville insurance broker.{" "}
        <a href="/case-study" className="text-dg-teal no-underline hover:underline">
          Read the case study
        </a>
      </div>
    </div>
  );
};

export default StatsBar;
