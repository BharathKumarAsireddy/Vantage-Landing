export default function SectionLabel({ children }) {
  return (
    <div className="inline-flex items-center gap-2.5 text-[.72rem] tracking-[.2em] uppercase text-[#C8A84B] font-bold mb-4">
      <span className="w-7 h-px bg-[#C8A84B] opacity-40" />
      {children}
      <span className="w-7 h-px bg-[#C8A84B] opacity-40" />
    </div>
  );
}
