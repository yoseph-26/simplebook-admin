interface LogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function Logo({ variant = 'dark', className = '' }: LogoProps) {
  const isLight = variant === 'light';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Subtle book base */}
        <path
          d="M6 25.5C6 24.6716 6.67157 24 7.5 24H28.5C29.3284 24 30 24.6716 30 25.5V27.5C30 28.8807 28.8807 30 27.5 30H8.5C7.11929 30 6 28.8807 6 27.5V25.5Z"
          fill={isLight ? '#DDF5E9' : '#123D32'}
        />
        {/* Rising ledger bars */}
        <rect x="8" y="16" width="4.5" height="6.5" rx="1.2" fill={isLight ? '#FFFFFF' : '#123D32'} />
        <rect x="14.5" y="12" width="4.5" height="10.5" rx="1.2" fill="#16A378" />
        <rect x="21" y="8" width="4.5" height="14.5" rx="1.2" fill={isLight ? '#DDF5E9' : '#123D32'} />
        {/* Upward growth arrow stroke */}
        <path
          d="M7.5 14.5L14.5 9.5L19 12L27.5 5.5"
          stroke="#16A378"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M23.5 5.5H27.5V9.5"
          stroke="#16A378"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={`font-[family-name:var(--font-display)] text-[1.2rem] font-extrabold tracking-[-0.03em] leading-none ${
          isLight ? 'text-white' : 'text-[#123D32]'
        }`}
      >
        Simple<span className={isLight ? 'text-[#72E0B6]' : 'text-[#16A378]'}>Books</span>
      </span>
    </span>
  );
}
