"use client";
import { useEffect } from "react";

export default function HeroForm() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://link.msgsndr.com/js/form_embed.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div className="bg-[#161D18]/90 border border-[#C8A84B2E] rounded-2xl p-8 shadow-[0_30px_80px_rgba(0,0,0,.6)] backdrop-blur-sm">
      <h3 className="font-[family-name:var(--font-montserrat)] font-black text-[1.25rem] mb-1">
        Get Your Free Growth Strategy Call
      </h3>
      <p className="text-[.82rem] text-[#8A9490] mb-6">
        Fill out the form and we&apos;ll be in touch within 24 hours.
      </p>

      <div style={{ borderRadius: "8px", overflow: "hidden" }}>
        <iframe
          src="https://api.leadconnectorhq.com/widget/form/vcqUrNViV76cKSl85loC"
          style={{
            width: "100%",
            height: "547px",
            border: "none",
            display: "block",
          }}
          id="inline-vcqUrNViV76cKSl85loC"
          data-layout='{"id":"INLINE"}'
          data-trigger-type="alwaysShow"
          data-trigger-value=""
          data-activation-type="alwaysActivated"
          data-activation-value=""
          data-deactivation-type="neverDeactivate"
          data-deactivation-value=""
          data-form-name="Landing Page For Website"
          data-height="547"
          data-layout-iframe-id="inline-vcqUrNViV76cKSl85loC"
          data-form-id="vcqUrNViV76cKSl85loC"
          title="Landing Page For Website"
        />
      </div>
    </div>
  );
}
