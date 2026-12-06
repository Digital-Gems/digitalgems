import { Rocket, Search, Wrench } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const steps = [
  { num: "1", Icon: Search, title: "Discovery and Audit", desc: "I map your current workflows, identify your biggest time drains, and pinpoint exactly where AI will have the highest impact. You'll get a clear action plan even if you don't proceed.", duration: "Week 1" },
  { num: "2", Icon: Wrench, title: "Build and Integrate", desc: "I build your custom automation and connect it to your existing tools. I test thoroughly, iterate based on your feedback and make sure everything works as it should.", duration: "Weeks 2-3" },
  { num: "3", Icon: Rocket, title: "Launch and Optimise", desc: "I take it live, train your team and keep monitoring performance. Regular check-ins keep your automation improving as your business evolves.", duration: "Week 4 onwards" },
];

const HowItWorks = () => {
  const ref = useScrollReveal();
  return (
    <section ref={ref} id="how" className="bg-dg-bg2 px-4 md:px-10 lg:px-[60px] py-12 md:py-[100px]">
      <div className="text-[0.62rem] md:text-[0.72rem] font-bold tracking-[0.12em] uppercase text-dg-teal mb-3">The Process</div>
      <h2 className="font-syne font-head font-extrabold mb-3 md:mb-4 text-dg-white" style={{ fontSize: "clamp(1.15rem, 2.8vw, 2.4rem)" }}>
        From first chat to live automation{' '}<br className="hidden md:block" />in three simple steps
      </h2>
      <p className="text-dg-grey text-[0.82rem] md:text-[1.05rem] max-w-[560px] leading-[1.7] font-light">
        I keep it simple, fast and collaborative, so you'll know exactly what's happening at every stage.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 relative mt-8 md:mt-[70px] gap-8 md:gap-0">
        {/* Connecting line - desktop only */}
        <div
          className="absolute h-px hidden md:block"
          style={{
            top: 30,
            left: "calc(16.66% + 20px)",
            right: "calc(16.66% + 20px)",
            background: "linear-gradient(90deg, hsl(var(--teal)), hsl(var(--teal) / 0.2), hsl(var(--teal)))",
          }}
        />
        {steps.map(({ num, Icon, title, desc, duration }) => (
          <div key={num} className="relative px-0 md:px-8">
            <div
              className="relative w-[48px] h-[48px] md:w-[60px] md:h-[60px] rounded-full flex items-center justify-center text-dg-teal mb-4 md:mb-7"
              style={{
                background: "hsl(var(--bg))",
                border: "2px solid hsl(var(--teal))",
                boxShadow: "0 0 24px hsl(var(--teal) / 0.2)",
              }}
            >
              <Icon className="w-5 h-5 md:w-6 md:h-6" strokeWidth={1.75} aria-hidden="true" />
              <span
                className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full flex items-center justify-center font-head text-[0.68rem] font-extrabold"
                style={{ background: "hsl(170 100% 45%)", color: "hsl(213 56% 6%)" }}
              >
                {num}
              </span>
            </div>
            <h3 className="font-syne font-head text-[0.88rem] md:text-[1rem] font-bold mb-2 text-dg-white">{title}</h3>
            <p className="text-[0.75rem] md:text-[0.875rem] text-dg-grey leading-[1.7]">{desc}</p>
            <span
              className="inline-block mt-3 text-[0.68rem] md:text-[0.75rem] text-dg-teal font-semibold tracking-[0.05em] uppercase rounded-full px-2.5 py-0.5"
              style={{ border: "1px solid hsl(var(--teal) / 0.3)" }}
            >
              {duration}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
