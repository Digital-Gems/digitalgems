import { ArrowRight } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const EMAIL = "info@digitalgems.co.za";

const ContactSection = () => {
  const ref = useScrollReveal();
  return (
    <section
      ref={ref}
      id="contact"
      className="relative overflow-hidden px-4 md:px-10 lg:px-[60px] py-12 md:py-[90px]"
      style={{
        background: "linear-gradient(100deg, hsl(var(--teal) / 0.18), hsl(var(--bg2)) 70%)",
        borderTop: "1px solid hsl(var(--teal) / 0.2)",
        borderBottom: "1px solid hsl(var(--teal) / 0.2)",
      }}
    >
      <div className="relative z-[1] flex flex-col md:flex-row md:items-center md:justify-between gap-8 md:gap-12">
        <div className="max-w-[640px]">
          <div className="text-[0.62rem] md:text-[0.72rem] font-bold tracking-[0.12em] uppercase text-dg-teal mb-3">Get Started</div>
          <h2
            className="font-syne font-head font-extrabold mb-3 md:mb-4 text-dg-white"
            style={{ fontSize: "clamp(1.3rem, 3vw, 2.4rem)" }}
          >
            Ready to give your team their time back?
          </h2>
          <p className="text-dg-grey text-[0.82rem] md:text-[1.05rem] leading-[1.7] font-light mb-3">
            Email me and I'll map out exactly where AI can save you the most time. No obligation, no jargon.
          </p>
          <p className="text-[0.65rem] md:text-[0.78rem] text-dg-grey">
            No commitment required · Response within 24 hours · Free audit included
          </p>
        </div>

        <div className="flex flex-col items-start md:items-center gap-3 shrink-0">
          <a
            href={`mailto:${EMAIL}?subject=${encodeURIComponent("Enquiry from digitalgems.co.za")}`}
            className="inline-flex items-center justify-center gap-2 text-[0.72rem] md:text-[0.88rem] tracking-normal rounded-lg no-underline transition-all"
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 700,
              lineHeight: "1.5",
              background: "hsl(170 100% 45%)",
              color: "hsl(213 56% 6%)",
              padding: "11px 22px",
              boxShadow: "0 0 30px hsl(var(--teal) / 0.2)",
            }}
          >
            Email Me
            <ArrowRight size={16} aria-hidden="true" />
          </a>
          <p className="text-[0.65rem] md:text-[0.78rem] text-dg-grey">
            Or write to{" "}
            <a href={`mailto:${EMAIL}`} className="text-dg-teal hover:underline">{EMAIL}</a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
