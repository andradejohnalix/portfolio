export function CurvedArrowDoodle({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 40"
      fill="none"
      className={`pointer-events-none text-[#A78BFA] ${className}`}
    >
      <path
        d="M4 28C16 32 28 24 31 15C34 7 25 4 22 11C19 18 29 26 44 21C51 19 56 14 59 9"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M52 9L60 8L59 16"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SparkleDoodle({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      fill="none"
      className={`pointer-events-none text-[#A78BFA] ${className}`}
    >
      <path
        d="M16 3L17.5 11.5M16 29L14.5 20.5M3 16L11.5 14.5M29 16L20.5 17.5M6.8 6.8L12.6 12.6M25.2 25.2L19.4 19.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
