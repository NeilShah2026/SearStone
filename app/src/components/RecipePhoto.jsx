const HUES = ['18,80%,52%', '32,85%,50%', '10,72%,48%', '40,80%,50%', '24,78%,50%'];

function SteakIcon() {
  return (
    <g>
      <rect x="7" y="14" width="34" height="20" rx="10" />
      <line x1="14" y1="16" x2="10" y2="32" />
      <line x1="22" y1="14" x2="18" y2="34" />
      <line x1="30" y1="14" x2="26" y2="34" />
      <line x1="38" y1="16" x2="34" y2="32" />
    </g>
  );
}

function DrumstickIcon() {
  return (
    <path d="M11 29c-4-9 1-20 12-23 10-3 19 2 21 10 2 8-3 14-11 17-4 1-5 4-8 7-4 4-9 4-13 0-3-3-1-7-1-11z" />
  );
}

function ChopIcon() {
  return (
    <g>
      <path d="M9 31c0-10 9-18 19-18 8 0 13 5 13 11s-6 9-13 9c-5 0-8-2-11-2s-4 2-6 2 -2-1-2-2z" />
      <circle cx="35" cy="13" r="5" />
    </g>
  );
}

function FishIcon() {
  return (
    <g>
      <ellipse cx="19" cy="24" rx="15" ry="9" />
      <path d="M33 24 L44 15 L44 33 Z" />
      <circle cx="11" cy="22" r="1.4" fill="currentColor" stroke="none" />
    </g>
  );
}

function LeafIcon() {
  return (
    <g>
      <path d="M10 39C10 20 26 8 41 8c0 19-12 31-31 31z" />
      <path d="M12 37C20 27 28 19 39 11" />
    </g>
  );
}

function EggIcon() {
  return (
    <g>
      <path d="M7 29c0-9 9-15 19-15s18 5 18 13-10 13-20 13S7 35 7 29z" />
      <circle cx="24" cy="27" r="7" fill="currentColor" stroke="none" opacity="0.85" />
    </g>
  );
}

const ICONS = {
  Beef: SteakIcon,
  Chicken: DrumstickIcon,
  Pork: ChopIcon,
  Lamb: ChopIcon,
  Seafood: FishIcon,
  Veggie: LeafIcon,
  Breakfast: EggIcon,
};

export default function RecipePhoto({ seed = 0, protein, style, className, iconScale = 1, children }) {
  const hue = HUES[seed % HUES.length];
  const Icon = ICONS[protein] || SteakIcon;
  const background = `repeating-linear-gradient(135deg, rgba(255,255,255,0.028) 0px, rgba(255,255,255,0.028) 2px, transparent 2px, transparent 12px), radial-gradient(120% 120% at 70% 20%, hsla(${hue}, 0.32), transparent 60%), linear-gradient(160deg, #241b15, #17120f)`;

  return (
    <div
      className={className}
      style={{
        position: 'relative',
        background,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        ...style,
      }}
    >
      <svg
        viewBox="0 0 48 48"
        width={`${28 * iconScale}%`}
        style={{ maxWidth: 130 * iconScale, opacity: 0.26 }}
        fill="none"
        stroke="#f2ece5"
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <Icon />
      </svg>
      {children}
    </div>
  );
}
