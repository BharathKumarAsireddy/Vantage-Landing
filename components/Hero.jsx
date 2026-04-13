import Link from "next/link";
import Image from "next/image";
import HeroForm from "./HeroForm";
import { TunnelBackground } from "@/components/ui/tunnel-hero";
import CountUp from "@/components/ui/count-up";

const stats = [
  { end: 200, suffix: "+", label: "Clients Served" },
  { end: 8,   suffix: "+", label: "Years Experience" },
  { end: 500, suffix: "+", label: "Productions Delivered" },
  { end: 98,  suffix: "%", label: "Client Satisfaction" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-[80px] pb-0 px-[6%]">

      {/* ── Tunnel canvas background ── */}
      <div className="absolute inset-0 z-0">
        <TunnelBackground
          opacity={0.82}
          overlay="rgba(8,11,9,0.38)"
        />
      </div>

      {/* ── Dot grid ── */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(200,168,75,.18) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)",
        }}
      />

      {/* ── Floating orbs ── */}
      <div
        className="absolute top-[12%] right-[5%] w-[480px] h-[480px] rounded-full pointer-events-none animate-float"
        style={{ background: "radial-gradient(circle, rgba(200,168,75,.09) 0%, transparent 70%)", filter: "blur(50px)" }}
      />
      <div
        className="absolute bottom-[22%] right-[28%] w-[320px] h-[320px] rounded-full pointer-events-none animate-float-alt"
        style={{ background: "radial-gradient(circle, rgba(27,122,62,.13) 0%, transparent 70%)", filter: "blur(35px)" }}
      />
      <div
        className="absolute top-[40%] left-[2%] w-[200px] h-[200px] rounded-full pointer-events-none animate-float"
        style={{ background: "radial-gradient(circle, rgba(27,122,62,.08) 0%, transparent 70%)", filter: "blur(28px)", animationDelay: "3s" }}
      />

      {/* ── Decorative spinning ring (top-right corner) ── */}
      <div className="absolute top-[8%] right-[3%] w-[180px] h-[180px] pointer-events-none animate-spin-slow opacity-[0.07]">
        <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="90" cy="90" r="86" stroke="#C8A84B" strokeWidth="1.5" strokeDasharray="8 6" />
          <circle cx="90" cy="90" r="60" stroke="#1B7A3E" strokeWidth="1" strokeDasharray="4 8" />
        </svg>
      </div>

      {/* ── Logo top-left ── */}
      <div className="absolute top-6 left-[6%] z-20">
        <Image
          src="/vantage-just-logo.png"
          alt="Vantage"
          width={160}
          height={48}
          className="object-contain"
        />
      </div>

      {/* ── Gold left line ── */}
      <div
        className="absolute left-0 top-0 bottom-0 w-[2px] z-10 pointer-events-none animate-glow"
        style={{ background: "linear-gradient(to bottom, transparent, #C8A84B 30%, #C8A84B 70%, transparent)" }}
      />

      {/* ── Green diagonal accent ── */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{ background: "linear-gradient(160deg, transparent 55%, rgba(27,122,62,.15) 100%)" }}
      />

      {/* ── Content ── */}
      <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20 items-center">

        {/* Left — copy */}
        <div>
          {/* Badge */}
          <div
            className="hero-in inline-flex items-center gap-2 bg-[#C8A84B1F] border border-[#C8A84B59]
              rounded-full px-[18px] py-[7px] text-[.75rem] tracking-[.14em] uppercase
              text-[#C8A84B] font-semibold mb-7"
            style={{ animationDelay: "0.1s" }}
          >
            <span className="w-1.5 h-1.5 bg-[#C8A84B] rounded-full pulse-dot" />
            Premium Growth Partner
          </div>

          <h1
            className="hero-in font-[family-name:var(--font-montserrat)] font-black
              leading-[1.08] tracking-tight text-[clamp(2.4rem,4vw,3.6rem)] mb-6"
            style={{ animationDelay: "0.25s" }}
          >
            Elevate Your Brand.{" "}
            <em className="not-italic text-gold-gradient">Amplify Your Revenue.</em>
          </h1>

          <p
            className="hero-in text-[1.05rem] text-white/70 max-w-[520px] mb-10 leading-[1.8]"
            style={{ animationDelay: "0.42s" }}
          >
            We build high-converting landing pages and professional websites for luxury
            real estate brands, high-end service businesses, and personal brands —
            turning your online presence into a lead-generating machine.
          </p>

          {/* CTA buttons */}
          <div
            className="hero-in flex gap-4 flex-wrap"
            style={{ animationDelay: "0.58s" }}
          >
            <Link
              href="#contact"
              className="relative overflow-hidden group bg-gradient-to-br from-[#E2C06A] to-[#9B7E32]
                text-[#080B09] px-9 py-4 rounded-lg font-[family-name:var(--font-montserrat)]
                font-black text-[.88rem] tracking-[.1em] uppercase transition-all duration-300
                hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(200,168,75,.5)]"
            >
              <span className="relative z-10">Start Your Journey</span>
              <span className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 skew-x-[-20deg]" />
            </Link>
            <Link
              href="#services"
              className="bg-transparent text-white border border-white/25 px-9 py-4 rounded-lg
                font-[family-name:var(--font-montserrat)] font-bold text-[.88rem]
                tracking-[.1em] uppercase transition-all duration-300
                hover:border-[#C8A84B] hover:text-[#C8A84B] hover:-translate-y-0.5
                hover:bg-[#C8A84B0D]"
            >
              View Services
            </Link>
          </div>

          {/* Trust row */}
          <div
            className="hero-in flex items-center gap-5 mt-9 pt-7 border-t border-white/[0.07]"
            style={{ animationDelay: "0.72s" }}
          >
            <div className="flex -space-x-2">
              {["MR","SL","DK","AP"].map((ini) => (
                <div
                  key={ini}
                  className="w-8 h-8 rounded-full border-2 border-[#080B09] flex items-center
                    justify-center text-[.65rem] font-bold text-white"
                  style={{ background: "linear-gradient(135deg,#124F29,#9B7E32)" }}
                >
                  {ini}
                </div>
              ))}
            </div>
            <p className="text-[.8rem] text-white/55">
              <strong className="text-[#C8A84B]">200+</strong> businesses trust Vantage
            </p>
          </div>
        </div>

        {/* Right — form */}
        <div className="hero-in" style={{ animationDelay: "0.35s" }}>
          <HeroForm />
        </div>
      </div>

      {/* ── Stats bar ── */}
      <div className="absolute bottom-0 left-0 right-0 z-10 flex border-t border-[#C8A84B26]">
        {stats.map((s, i) => (
          <div
            key={i}
            className={`flex-1 px-[6%] py-6 bg-[#080B09]/80 backdrop-blur-sm
              transition-colors duration-300 hover:bg-[#0F1410]/80
              ${i < stats.length - 1 ? "border-r border-[#C8A84B1A]" : ""}`}
          >
            <CountUp
              end={s.end}
              suffix={s.suffix}
              duration={1800}
              className="block font-[family-name:var(--font-montserrat)] font-black text-[2rem] text-gold-gradient"
            />
            <span className="text-[.78rem] text-[#8A9490] tracking-[.06em]">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
