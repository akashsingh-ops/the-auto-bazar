interface BrandLogoProps {
  inverted?: boolean;
  onClick?: () => void;
  size?: 'default' | 'lg';
}

export function BrandLogo({ inverted = false, onClick, size = 'default' }: BrandLogoProps) {
  const iconSize = size === 'lg' ? 42 : 36;

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:rounded-lg min-h-[44px]"
      aria-label="The Auto Bazaar — Go to home"
    >
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <rect
          width="44"
          height="44"
          rx="12"
          fill={inverted ? '#0799A9' : '#071B3D'}
        />
        {/* Dynamic arch / road badge */}
        <path
          d="M8.5 29C10.5 20 15.8 14 22 14C28.2 14 33.5 20 35.5 29"
          stroke={inverted ? '#FFFFFF' : '#0799A9'}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Clean car cabin silhouette */}
        <path
          d="M12.5 26.5L15.6 19.6C16.2 18.3 17.5 17.5 18.9 17.5H25.1C26.5 17.5 27.8 18.3 28.4 19.6L31.5 26.5"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10.5 26.5H33.5"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Dual red headlamp dots */}
        <circle cx="14.5" cy="29.5" r="2.2" fill="#F21E3D" />
        <circle cx="29.5" cy="29.5" r="2.2" fill="#F21E3D" />
        <rect x="19" y="28.3" width="6" height="2.4" rx="1.2" fill={inverted ? '#071B3D' : '#0799A9'} />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`${size === 'lg' ? 'text-[19px]' : 'text-[16px] md:text-[17px]'} font-bold tracking-tight whitespace-nowrap ${
            inverted ? 'text-white' : 'text-navy-brand'
          }`}
        >
          The Auto <span className={inverted ? 'text-[#74E7F2]' : 'text-teal-dark'}>Bazaar</span>
        </span>
      </div>
    </button>
  );
}
