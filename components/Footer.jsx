import Image from "next/image";
import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";

function InstagramIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

const socials = [
  { Icon: InstagramIcon,                href: "#",                                          label: "Instagram" },
  { Icon: FacebookIcon,                 href: "#",                                          label: "Facebook"  },
  { Icon: MessageCircle,                href: "#",                                          label: "Message",  lucide: true },
  { Icon: Mail,                         href: "mailto:michael@vantagemediaconsulting.com",  label: "Email",    lucide: true },
];

const contactInfo = [
  { icon: "✉️", value: "michael@vantagemediaconsulting.com" },
  { icon: "📞", value: "(508) 612-3433" },
  { icon: "📍", value: "401 W Lantana Rd, Lantana, FL 33462" },
  { icon: "🕐", value: "Mon – Fri, 9 AM – 6 PM ET" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0F1410] border-t border-[#C8A84B1F] pt-14 pb-8 px-[6%]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-10">

        {/* Brand + socials */}
        <div>
          {/* Logo + name */}
          <Link href="/" className="inline-flex items-center gap-3 no-underline mb-5">
            <Image
              src="/vantage-just-logo.png"
              alt="Vantage Media Consulting"
              width={80}
              height={80}
              className="object-contain drop-shadow-[0_0_12px_rgba(200,168,75,0.35)]"
            />
            <div className="flex flex-col leading-tight">
              <span className="font-[family-name:var(--font-montserrat)] font-black text-[1rem] tracking-[.04em] text-white">
                Vantage Media
              </span>
              <span className="text-[.65rem] tracking-[.18em] uppercase text-[#C8A84B] font-semibold">
                Consulting
              </span>
            </div>
          </Link>

          <p className="text-[.88rem] text-[#8A9490] leading-[1.75] mb-6 max-w-[300px]">
            Premium media and growth partner for luxury real estate brands,
            high-end service businesses, and personal brands.
          </p>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            {socials.map(({ Icon, href, label, lucide }) => (
              <Link
                key={label}
                href={href}
                aria-label={label}
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center
                  text-white/40 transition-all duration-200
                  hover:border-[#C8A84B] hover:text-[#C8A84B] hover:bg-[#C8A84B0D]"
              >
                {lucide ? <Icon size={15} strokeWidth={1.8} /> : <Icon size={15} />}
              </Link>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-[family-name:var(--font-montserrat)] font-bold text-[.85rem] tracking-[.1em] uppercase text-[#C8A84B] mb-5">
            Contact
          </h4>
          <ul className="space-y-3">
            {contactInfo.map((c, i) => (
              <li key={i} className="flex items-start gap-2.5 text-[.84rem] text-[#8A9490]">
                <span className="flex-shrink-0 mt-[1px]">{c.icon}</span>
                {c.value}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-white/[0.07] text-[.8rem] text-white/30">
        <span>
          © 2026 <span className="text-[#C8A84B]">Vantage Media Consulting</span>. All rights reserved.
        </span>
        <span>Designed to Convert. Built to Perform.</span>
      </div>
    </footer>
  );
}
