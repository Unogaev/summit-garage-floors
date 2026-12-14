export default function Logo({ light = false }) {
  const ink = light ? "#FAF7F1" : "#0D1A1E";
  return (
    <span className="flex items-center gap-2.5">
      <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="9" fill="#0B5D5E" />
        <path d="M5 20c3.5-3 7-3 10.5 0s7 3 11.5 0" stroke="#FAF7F1" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d="M5 13.5c3.5-3 7-3 10.5 0s7 3 11.5 0" stroke="#E2553B" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </svg>
      <span className="font-display text-lg font-extrabold tracking-tight" style={{ color: ink }}>
        Costa<span className="font-medium opacity-70"> Floors</span>
      </span>
    </span>
  );
}
