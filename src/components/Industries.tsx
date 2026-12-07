import { Scissors, ShieldCheck, Stethoscope, UtensilsCrossed } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const industries = [
  { Icon: ShieldCheck, title: "Insurance and financial services", desc: "Turn policy PDFs into client-ready comparisons." },
  { Icon: Stethoscope, title: "Medical and dental practices", desc: "Let patients book online instead of by phone." },
  { Icon: Scissors, title: "Salons and beauty", desc: "Online booking by service, specialist and time." },
  { Icon: UtensilsCrossed, title: "Restaurants and hospitality", desc: "A simple table-booking page for your guests." },
];

const Industries = () => {
  const ref = useScrollReveal();
  return (
    <section ref={ref} id="industries" className="ind-section px-4 md:px-10 lg:px-[60px] py-12 md:py-[100px]">
      <div className="text-[0.62rem] md:text-[0.72rem] font-bold tracking-[0.12em] uppercase text-dg-teal mb-3">Who I Work With</div>
      <h2 className="font-syne font-head font-extrabold mb-3 md:mb-4 text-dg-white" style={{ fontSize: "clamp(1.15rem, 2.8vw, 2.4rem)" }}>
        Built for businesses that{' '}<br className="hidden md:block" />run on appointments and paperwork
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 md:gap-4 mt-8 md:mt-[60px]">
        {industries.map(({ Icon, title, desc }) => (
          <div
            key={title}
            className="dg-card rounded-xl text-center cursor-default transition-all p-3.5 md:p-7"
            style={{
              border: "1px solid hsl(var(--border-teal))",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "hsl(var(--teal) / 0.35)";
              e.currentTarget.style.background = "hsl(var(--teal) / 0.04)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "hsl(var(--border-teal))";
              e.currentTarget.style.background = "transparent";
            }}
          >
            <span
              className="mx-auto mb-2 md:mb-4 flex items-center justify-center rounded-[10px] w-9 h-9 md:w-11 md:h-11 text-dg-teal"
              style={{ background: "hsl(var(--teal) / 0.1)", border: "1px solid hsl(var(--teal) / 0.25)" }}
            >
              <Icon className="w-[18px] h-[18px] md:w-[22px] md:h-[22px]" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <div className="text-[0.82rem] md:text-[1rem] mb-1.5 tracking-normal text-dg-white" style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, lineHeight: "1.4" }}>{title}</div>
            <p className="text-[0.75rem] md:text-[0.85rem] text-dg-grey leading-[1.55]">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Industries;
