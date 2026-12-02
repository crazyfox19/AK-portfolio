export function Sparkle({ size = 24, color, className }: { size?: number; color: string; className?: string }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={color} className={className}>
      <path d="M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z" />
    </svg>
  );
}

export function Squiggle({ color = "var(--cobalt)", width = 120 }: { color?: string; width?: number }) {
  return (
    <svg aria-hidden="true" width={width} height={14} viewBox="0 0 150 14" fill="none" className="squiggle">
      <path d="M2 9C22 1 38 15 58 8S96 1 116 8S140 12 148 6" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function ArrowUpRight({ size = 14 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M3 11L11 3M5 3h6v6" />
    </svg>
  );
}

export function DownloadIcon() {
  return (
    <svg aria-hidden="true" width={14} height={14} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M7 1.5v8M3.5 6L7 9.5 10.5 6M2 12.5h10" />
    </svg>
  );
}

export function CardIcon({ name, color }: { name: "headset" | "calendar" | "heart"; color: string }) {
  return (
    <svg aria-hidden="true" width="56" height="56" viewBox="0 0 56 56" fill="none" stroke={color} strokeWidth="1.6">
      <circle cx="28" cy="28" r="26" />
      {name === "headset" && <path d="M17 30v-3a11 11 0 0122 0v3M17 30h4v8h-4zM35 30h4v8h-4zM39 38c0 4-4 6-9 6" />}
      {name === "calendar" && (
        <>
          <rect x="16" y="18" width="24" height="22" rx="3" />
          <path d="M16 25h24M22 14v7M34 14v7M22 31h4M30 31h4M22 35h4" />
        </>
      )}
      {name === "heart" && <path d="M28 40s-11-6.5-11-14a6 6 0 0111-3.4A6 6 0 0139 26c0 7.5-11 14-11 14z" />}
    </svg>
  );
}

export function MailIcon() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#fff" strokeWidth="1.5">
      <rect x="1.5" y="3" width="13" height="10" rx="1.5" />
      <path d="M2 4l6 5 6-5" />
    </svg>
  );
}

export function PhoneIcon() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#fff" strokeWidth="1.5">
      <path d="M3 2h3l1.5 3.5-2 1.2a8 8 0 004 4l1.2-2L14 10v3a1 1 0 01-1 1A11 11 0 012 3a1 1 0 011-1z" />
    </svg>
  );
}
