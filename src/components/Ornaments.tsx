interface StarProps {
  className?: string;
}

export function DiamondStar({ className = 'w-3.5 h-3.5' }: StarProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 0C12.7 7.2 16.8 11.3 24 12C16.8 12.7 12.7 16.8 12 24C11.3 16.8 7.2 12.7 0 12C7.2 11.3 11.3 7.2 12 0Z" />
    </svg>
  );
}

export function FlourishDivider({ className = 'w-12 h-3' }: StarProps) {
  return (
    <svg
      viewBox="0 0 64 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
      className={className}
    >
      <line x1="0" y1="7" x2="21" y2="7" opacity="0.65" />
      <path d="M25 7C27.5 3.8 29.8 3.2 32 7C34.2 3.2 36.5 3.8 39 7C36.5 10.2 34.2 10.8 32 7C29.8 10.8 27.5 10.2 25 7Z" />
      <line x1="43" y1="7" x2="64" y2="7" opacity="0.65" />
    </svg>
  );
}

export function LaurelWreath({ className = 'w-14 h-12' }: StarProps) {
  return (
    <svg
      viewBox="0 0 64 52"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      {/* Left branch */}
      <path d="M22 46C12 40 8 28 11 16C13 10 16 6 20 3" opacity="0.8" />
      <path d="M13 36C7 35 5 30 9 28" />
      <path d="M11 28C5 26 5 20 10 20" />
      <path d="M11 20C6 17 7 12 12 13" />
      <path d="M14 13C10 9 12 5 16 7" />
      <path d="M16 37C20 33 21 29 17 26" />
      <path d="M14 29C19 25 19 21 15 18" />
      <path d="M15 20C19 16 20 12 17 9" />
      {/* Right branch */}
      <path d="M42 46C52 40 56 28 53 16C51 10 48 6 44 3" opacity="0.8" />
      <path d="M51 36C57 35 59 30 55 28" />
      <path d="M53 28C59 26 59 20 54 20" />
      <path d="M53 20C58 17 57 12 52 13" />
      <path d="M50 13C54 9 52 5 48 7" />
      <path d="M48 37C44 33 43 29 47 26" />
      <path d="M50 29C45 25 45 21 49 18" />
      <path d="M49 20C45 16 44 12 47 9" />
    </svg>
  );
}

export function BotanicalSprig({ className = 'w-28 h-40' }: StarProps) {
  return (
    <svg
      viewBox="0 0 120 170"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M24 166C34 130 50 96 74 58C86 40 98 24 110 8" opacity="0.7" />
      <path d="M44 118C28 112 20 96 34 86C44 96 46 108 44 118Z" opacity="0.55" />
      <path d="M58 92C74 90 88 76 80 62C66 64 58 76 58 92Z" opacity="0.55" />
      <path d="M68 70C52 62 46 46 60 36C70 46 72 58 68 70Z" opacity="0.5" />
      <path d="M84 44C98 42 108 30 102 18C90 22 84 32 84 44Z" opacity="0.45" />
      <circle cx="95" cy="112" r="2.2" fill="currentColor" opacity="0.45" />
      <path d="M44 118C62 122 82 118 95 112" opacity="0.4" />
    </svg>
  );
}
