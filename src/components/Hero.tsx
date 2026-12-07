import { ArrowRight, CheckCircle2 } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-[100vh] flex items-center overflow-hidden px-4 md:px-10 lg:px-[60px] pt-[110px] md:pt-[170px] pb-24 md:pb-32">
      {/* Grid background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--grid-line)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--grid-line)) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 80%)",
        }}
      />
      {/* Glows */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: 800,
          height: 800,
          borderRadius: "50%",
          background: "radial-gradient(circle, hsl(var(--teal) / 0.16) 0%, transparent 70%)",
          top: "40%",
          left: "75%",
          transform: "translate(-50%, -50%)",
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "radial-gradient(circle, hsl(var(--teal) / 0.08) 0%, transparent 70%)",
          bottom: -250,
          left: -150,
        }}
      />
      {/* Wave lines */}
      <svg
        className="absolute left-0 right-0 bottom-0 w-full h-[90px] md:h-[140px] pointer-events-none"
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 100 C240 20 480 150 720 80 C960 10 1200 130 1440 50"
          fill="none"
          strokeWidth="1.5"
          style={{ stroke: "hsl(var(--teal) / 0.45)" }}
        />
        <path
          d="M0 120 C260 50 500 160 740 105 C980 50 1220 140 1440 80"
          fill="none"
          strokeWidth="1"
          style={{ stroke: "hsl(var(--teal) / 0.22)" }}
        />
      </svg>

      <div className="relative z-[1] w-full grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-10 items-center">
        <div className="max-w-[640px]">
          <div
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.62rem] md:text-[0.78rem] font-semibold tracking-[0.06em] uppercase text-dg-teal mb-4 md:mb-7"
            style={{
              background: "hsl(var(--teal) / 0.1)",
              border: "1px solid hsl(var(--teal) / 0.25)",
              animation: "fadeUp 0.6s ease both",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-dg-teal" style={{ animation: "pulse-dot 2s infinite" }} />
            AI Integration Specialists
          </div>

          <h1
            className="font-syne font-head font-extrabold mb-4 md:mb-6 text-dg-white"
            style={{
              fontSize: "clamp(1.9rem, 5.2vw, 3.8rem)",
              animation: "fadeUp 0.6s 0.1s ease both",
            }}
          >
            Less admin.<br />
            <em className="not-italic" style={{ color: "hsl(var(--teal))" }}>More business.</em>
          </h1>

          <p
            className="text-[0.82rem] md:text-[1.15rem] text-dg-grey max-w-[520px] leading-[1.7] mb-6 md:mb-10 font-light"
            style={{ animation: "fadeUp 0.6s 0.2s ease both" }}
          >
            I build AI automation into your business, taking care of the repetitive work and giving your team back the time to do what matters.
          </p>

          <div
            className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5 sm:gap-4"
            style={{ animation: "fadeUp 0.6s 0.3s ease both" }}
          >
            <a
              href={`mailto:info@digitalgems.co.za?subject=${encodeURIComponent("Enquiry from digitalgems.co.za")}`}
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
            <a
              href="#examples"
              className="inline-flex items-center gap-2 font-medium text-[0.72rem] md:text-[0.88rem] tracking-normal rounded-lg no-underline text-dg-white transition-all"
              style={{
                padding: "11px 20px",
                border: "1px solid hsl(var(--surface-line))",
                background: "transparent",
              }}
            >
              See Example Builds
            </a>
          </div>

          <p
            className="mt-5 md:mt-7 text-[0.68rem] md:text-[0.82rem] text-dg-grey"
            style={{ animation: "fadeUp 0.6s 0.4s ease both" }}
          >
            Based in Durban. Serving businesses across South Africa.
          </p>
        </div>

        {/* Device frame */}
        <div className="relative w-full max-w-[560px] mx-auto lg:mx-0 lg:ml-auto" style={{ animation: "fadeUp 0.8s 0.3s ease both" }}>
          <div
            className="relative rounded-xl p-2 md:p-3 lg:[transform:perspective(1100px)_rotateX(6deg)_rotateY(-14deg)_rotateZ(2deg)]"
            style={{
              background: "hsl(var(--bg2))",
              border: "1px solid hsl(var(--teal) / 0.35)",
              boxShadow: "0 0 60px hsl(var(--teal) / 0.18)",
            }}
          >
            <div className="flex gap-1.5 mb-2 md:mb-3 px-1">
              <span className="w-2 h-2 rounded-full" style={{ background: "hsl(var(--teal) / 0.6)" }} />
              <span className="w-2 h-2 rounded-full" style={{ background: "hsl(var(--teal) / 0.35)" }} />
              <span className="w-2 h-2 rounded-full" style={{ background: "hsl(var(--teal) / 0.2)" }} />
            </div>
            <img
              src="/example-broker-flow.webp"
              alt="Broker Flow dashboard with quote comparison, claims administration and policy document assistant tabs"
              width={1400}
              height={687}
              className="w-full h-auto rounded-md block"
            />
            <div
              className="absolute -bottom-4 right-2 md:-right-3 flex items-center gap-2 rounded-xl px-3 py-2 md:px-4 md:py-2.5 text-[0.72rem] md:text-[0.85rem] text-dg-white"
              style={{
                background: "hsl(var(--bg3))",
                border: "1px solid hsl(var(--teal) / 0.4)",
                boxShadow: "0 8px 24px hsl(0 0% 0% / 0.4)",
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
              }}
            >
              <CheckCircle2 size={18} className="text-dg-teal" aria-hidden="true" />
              ~3 min per comparison
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
