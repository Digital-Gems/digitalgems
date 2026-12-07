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
        background: "linear-gradient(100deg, hsl(var(--teal) / var(--band)), hsl(var(--bg2)) 70%)",
        borderTop: "1px solid hsl(var(--teal) / 0.2)",
        borderBottom: "1px solid hsl(var(--teal) / 0.2)",
      }}
    >
      <div className="relative z-[1] grid grid-cols-1 lg:grid-cols-[1.3fr_0.8fr_1fr] gap-8 lg:gap-10 items-center">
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

        <div className="flex flex-col items-start lg:items-center gap-3 lg:text-center">
          <a
            href={`mailto:${EMAIL}?subject=${encodeURIComponent("Enquiry from digitalgems.co.za")}`}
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
            Email Me
            <ArrowRight size={16} aria-hidden="true" />
          </a>
          <p className="text-[0.65rem] md:text-[0.78rem] text-dg-grey">
            Or write to{" "}
            <a href={`mailto:${EMAIL}`} className="text-dg-teal hover:underline">{EMAIL}</a>
          </p>
        </div>

        {/* Email graphic */}
        <div className="flex justify-center lg:justify-end">
          <div className="w-full max-w-[240px] md:max-w-[360px] lg:[transform:perspective(1100px)_rotateX(6deg)_rotateY(-14deg)_rotateZ(2deg)]">
            <svg viewBox="0 0 300 250" className="w-full h-auto block" role="img" aria-label="Large email icon">
              <defs>
                <radialGradient id="mailGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" style={{ stopColor: "hsl(var(--teal))", stopOpacity: 0.32 }} />
                  <stop offset="100%" style={{ stopColor: "hsl(var(--teal))", stopOpacity: 0 }} />
                </radialGradient>
              </defs>
              <circle cx="150" cy="125" r="118" fill="url(#mailGlow)" />
              <circle cx="150" cy="125" r="96" fill="none" strokeWidth="1" style={{ stroke: "hsl(var(--teal) / 0.28)" }} />
              <circle cx="150" cy="125" r="114" fill="none" strokeWidth="1" strokeDasharray="3 6" style={{ stroke: "hsl(var(--teal) / 0.16)" }} />
              <rect x="42" y="62" width="216" height="142" rx="16" strokeWidth="4" style={{ fill: "hsl(var(--bg))", stroke: "hsl(var(--teal))" }} />
              <path d="M48 78 L150 152 L252 78" fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "hsl(var(--teal))" }} />
              <circle cx="244" cy="70" r="5" style={{ fill: "hsl(var(--teal) / 0.7)" }} />
              <circle cx="58" cy="180" r="3.5" style={{ fill: "hsl(var(--teal) / 0.5)" }} />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
