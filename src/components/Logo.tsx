export const LogoIcon = ({ className = "" }: { className?: string }) => (
  <svg width="32" height="32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="pGrad" x1="10%" y1="0%" x2="90%" y2="100%">
        <stop offset="0%" stopColor="#2dd4bf" />
        <stop offset="100%" stopColor="#0ea5e9" />
      </linearGradient>
    </defs>
    <path d="M25 90 V 45 C25 15 45 10 65 10 C90 10 95 30 95 45 C95 70 80 80 60 80 C45 80 40 70 40 70" stroke="url(#pGrad)" strokeWidth="18" strokeLinecap="round" />
    <path d="M45 45 L 55 55 L 75 30" stroke="#2dd4bf" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
