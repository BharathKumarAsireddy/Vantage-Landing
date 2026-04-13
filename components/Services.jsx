import SectionLabel from "./SectionLabel";
import AnimateIn from "./AnimateIn";
import { GlowCard } from "@/components/ui/spotlight-card";
import { Zap, Globe, RefreshCw } from "lucide-react";

const services = [
  {
    Icon: Zap,
    title: "High-Converting Landing Pages",
    desc: "Purpose-built pages engineered for your ad campaigns. Every element — copy, layout, CTA — is optimized to convert cold traffic into warm leads.",
    tag: "Perfect for Paid Ads",
    glowColor: "emerald",
    accent: "#1B7A3E",
    accentLight: "#23A355",
    from: "left",
  },
  {
    Icon: Globe,
    title: "Full Website Design & Build",
    desc: "From strategy to launch, we design and develop complete, professional websites that position your brand as the authority in your market.",
    tag: "Custom & Scalable",
    glowColor: "gold",
    accent: "#C8A84B",
    accentLight: "#E2C06A",
    from: "bottom",
  },
  {
    Icon: RefreshCw,
    title: "Website Upgrades & Redesigns",
    desc: "Already have a site but it's underperforming? We audit, redesign, and optimize your existing web presence for maximum impact and speed.",
    tag: "Fast ROI",
    glowColor: "emerald",
    accent: "#1B7A3E",
    accentLight: "#23A355",
    from: "right",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative bg-[#0F1410] py-28 px-[6%] overflow-hidden">

      {/* Background dot grid */}
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle, #C8A84B 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      {/* Decorative orb */}
      <div
        className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full pointer-events-none animate-float z-0"
        style={{ background: "radial-gradient(circle, rgba(27,122,62,.07) 0%, transparent 65%)", filter: "blur(60px)" }}
      />

      {/* Section header */}
      <AnimateIn className="relative z-10 text-center mb-16">
        <SectionLabel>What We Do</SectionLabel>
        <h2 className="font-[family-name:var(--font-montserrat)] font-black text-[clamp(1.8rem,3.5vw,2.8rem)] leading-[1.15] mb-4">
          Solutions Built to{" "}
          <em className="not-italic text-gold-gradient">Drive Results</em>
        </h2>
        <div className="w-14 h-[3px] bg-gradient-to-r from-[#C8A84B] to-[#9B7E32] rounded mx-auto my-5" />
        <p className="text-white/55 max-w-[540px] mx-auto text-[1rem] leading-[1.8]">
          We combine design strategy with conversion psychology to build pages
          that move the needle on your business.
        </p>
      </AnimateIn>

      {/* Cards */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((svc, i) => (
          <AnimateIn key={i} delay={i * 120} from={svc.from}>
            <GlowCard
              glowColor={svc.glowColor}
              customSize
              className="p-8 flex flex-col gap-0 h-full min-h-[320px]"
            >
              {/* Animated top bar */}
              <div
                className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl"
                style={{ background: `linear-gradient(90deg, ${svc.accent}, ${svc.accentLight})` }}
              />

              {/* Icon */}
              <div
                className="relative w-[54px] h-[54px] rounded-[12px] flex items-center justify-center mb-6 border shrink-0"
                style={{
                  background: `linear-gradient(135deg, ${svc.accent}33, ${svc.accentLight}18)`,
                  borderColor: `${svc.accent}44`,
                }}
              >
                <svc.Icon
                  size={22}
                  strokeWidth={1.6}
                  style={{ color: "#C8A84B" }}
                />
              </div>

              {/* Text */}
              <h3 className="font-[family-name:var(--font-montserrat)] font-bold text-[1.05rem] mb-3 text-white leading-snug">
                {svc.title}
              </h3>
              <p className="text-[.87rem] text-[#8A9490] leading-[1.8] flex-1">
                {svc.desc}
              </p>

              {/* Tag */}
              <div className="mt-6 flex items-center gap-2">
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ background: svc.accent }}
                />
                <span className="text-[.7rem] tracking-[.14em] uppercase text-[#C8A84B] font-semibold">
                  {svc.tag}
                </span>
              </div>
            </GlowCard>
          </AnimateIn>
        ))}
      </div>
    </section>
  );
}
