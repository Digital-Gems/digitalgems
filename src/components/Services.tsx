import { ArrowRight, CalendarDays, FileText, Megaphone, Puzzle } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const services = [
  { Icon: CalendarDays, title: "Online booking", desc: "Clients pick a time and book themselves." },
  { Icon: FileText, title: "Document processing", desc: "Turn PDFs into finished spreadsheets." },
  { Icon: Megaphone, title: "Social media content", desc: "Posts and images ready for your channels." },
  { Icon: Puzzle, title: "Custom builds and integrations", desc: "Tools and integrations around your workflow." },
];

const Services = () => {
  const ref = useScrollReveal();
  return (
    <section ref={ref} id="services" className="px-4 md:px-10 lg:px-[60px] py-12 md:py-[100px]">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-8 lg:gap-14 items-start">
        <div>
          <div className="text-[0.62rem] md:text-[0.72rem] font-bold tracking-[0.12em] uppercase text-dg-teal mb-3">What I Build</div>
          <h2 className="font-syne font-head font-extrabold mb-3 md:mb-4 text-dg-white" style={{ fontSize: "clamp(1.4rem, 3vw, 2.6rem)" }}>
            Practical solutions for <span style={{ color: "hsl(var(--teal))" }}>real business needs.</span>
          </h2>
          <p className="text-dg-grey text-[0.82rem] md:text-[1.05rem] max-w-[420px] leading-[1.7] font-light mb-6 md:mb-8">
            Things I've built and can set up for your business.
          </p>
          <a
            href="#examples"
            className="inline-flex items-center justify-center gap-2 text-[0.72rem] md:text-[0.88rem] tracking-normal rounded-lg no-underline transition-all"
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 700,
              lineHeight: "1.5",
              background: "hsl(var(--btn))",
              color: "hsl(213 56% 6%)",
              padding: "11px 22px",
              boxShadow: "0 0 30px hsl(var(--teal) / 0.2)",
            }}
          >
            See Example Builds
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
          {services.map(({ Icon, title, desc }) => (
            <div
              key={title}
              className="dg-card flex gap-4 rounded-[14px] p-4 md:p-6 cursor-default transition-all duration-300 hover:-translate-y-1"
              style={{
                background: "hsl(var(--surface))",
                border: "1px solid hsl(var(--border-teal))",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "hsl(var(--teal) / 0.4)";
                e.currentTarget.style.background = "hsl(var(--teal) / 0.05)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "hsl(var(--border-teal))";
                e.currentTarget.style.background = "hsl(var(--surface))";
              }}
            >
              <Icon className="text-dg-teal shrink-0 w-7 h-7 md:w-8 md:h-8" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <div className="text-[0.82rem] md:text-[1rem] mb-1.5 text-dg-white" style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, lineHeight: "1.4" }}>{title}</div>
                <p className="text-[0.75rem] md:text-[0.875rem] text-dg-grey leading-[1.6]">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
