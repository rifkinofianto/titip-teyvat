// Ikon layanan (gambar orisinal, bukan aset resmi game) dan ikon antarmuka.

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

function spiralPoints() {
  const pts = [];
  for (let i = 0; i <= 240; i += 1) {
    const t = i / 240;
    const ang = t * 3.2 * 2 * Math.PI;
    const r = 8 + 62 * t;
    pts.push(`${(r * Math.cos(ang)).toFixed(1)},${(r * Math.sin(ang)).toFixed(1)}`);
  }
  return pts.join(' ');
}

const serviceIcons = {
  daily: (
    <>
      <rect x="-54" y="-58" width="108" height="140" rx="14" {...stroke} />
      <rect x="-26" y="-74" width="52" height="26" rx="9" fill="currentColor" />
      {[-8, 24, 56].map((y) => (
        <g key={y}>
          <path d={`M-36 ${y} l9 9 l17 -18`} {...stroke} />
          <path d={`M6 ${y} h36`} {...stroke} />
        </g>
      ))}
    </>
  ),
  eksplorasi: (
    <>
      <circle r="62" {...stroke} />
      {[0, 90, 180, 270].map((a) => (
        <path key={a} d="M0 -66 v-10" transform={`rotate(${a})`} {...stroke} />
      ))}
      <g transform="rotate(45)">
        <path d="M0 -44 L14 0 L-14 0 Z" fill="currentColor" />
        <path d="M0 44 L14 0 L-14 0 Z" fill="currentColor" opacity="0.4" />
      </g>
    </>
  ),
  abyss: (
    <>
      <polyline points={spiralPoints()} {...stroke} strokeWidth="8" />
      <circle r="7" fill="currentColor" />
    </>
  ),
  event: (
    <>
      <rect x="-64" y="-50" width="128" height="120" rx="14" {...stroke} />
      <path d="M-64 -14 H64" {...stroke} />
      <path d="M-32 -64 V-38 M32 -64 V-38" {...stroke} />
      <g transform="translate(0 28)">
        <path d="M0 -30 Q4 -4 30 0 Q4 4 0 30 Q-4 4 -30 0 Q-4 -4 0 -30 Z" fill="currentColor" />
      </g>
    </>
  ),
  rawat: (
    <>
      <path d="M0 -76 L58 -50 L58 8 Q58 52 0 78 Q-58 52 -58 8 L-58 -50 Z" {...stroke} />
      <path d="M-24 4 L-6 24 L28 -18" {...stroke} strokeWidth="11" />
    </>
  ),
  farming: (
    <>
      <rect x="-62" y="-4" width="124" height="68" rx="8" {...stroke} />
      <path d="M-62 -4 Q-62 -58 0 -58 Q62 -58 62 -4 Z" {...stroke} />
      <path d="M-62 14 H62" {...stroke} />
      <rect x="-11" y="-6" width="22" height="30" rx="5" fill="currentColor" />
    </>
  ),
};

export function ServiceIcon({ name, className = '' }) {
  return (
    <svg viewBox="-90 -90 180 180" className={className} aria-hidden="true" focusable="false">
      {serviceIcons[name]}
    </svg>
  );
}

const ui = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };

export function CheckIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path d="M5 12.5l4.5 4.5L19 7.5" {...ui} strokeWidth="2.6" />
    </svg>
  );
}

export function ChatIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5v-8Z" {...ui} />
      <path d="M8.5 8.5h7M8.5 11.5h4" {...ui} />
    </svg>
  );
}

export function MenuIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path d="M4 7h16M4 12h16M4 17h16" {...ui} strokeWidth="2.2" />
    </svg>
  );
}

export function CloseIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path d="M6 6l12 12M18 6L6 18" {...ui} strokeWidth="2.2" />
    </svg>
  );
}

export function ChevronIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path d="M6 9l6 6 6-6" {...ui} strokeWidth="2.4" />
    </svg>
  );
}

export function AlertIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path d="M12 4l9 16H3L12 4Z" {...ui} />
      <path d="M12 10v4.5M12 17.5v.01" {...ui} strokeWidth="2.4" />
    </svg>
  );
}

export function CartIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path d="M3 4h2.2l2.1 10.2a1.6 1.6 0 0 0 1.6 1.3h8.1a1.6 1.6 0 0 0 1.6-1.2L20.4 8H6.2" {...ui} />
      <circle cx="9.5" cy="19.5" r="1.4" fill="currentColor" />
      <circle cx="17" cy="19.5" r="1.4" fill="currentColor" />
    </svg>
  );
}

export function TrashIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3" {...ui} />
    </svg>
  );
}

export function SearchIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <circle cx="11" cy="11" r="6.5" {...ui} />
      <path d="M16 16l4.5 4.5" {...ui} />
    </svg>
  );
}

export function UserIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <circle cx="12" cy="8" r="4" {...ui} />
      <path d="M4.5 20c.8-3.6 3.8-5.5 7.5-5.5s6.7 1.9 7.5 5.5" {...ui} />
    </svg>
  );
}

export function PhoneIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path d="M6.6 3.5h2.7l1.4 4-1.8 1.2a11 11 0 0 0 5.4 5.4l1.2-1.8 4 1.4v2.7a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z" {...ui} />
    </svg>
  );
}

export function MailIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" {...ui} />
      <path d="M4 7l8 6 8-6" {...ui} />
    </svg>
  );
}

export function ChevronRightIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path d="M9 6l6 6-6 6" {...ui} strokeWidth="2.4" />
    </svg>
  );
}

export function ChevronLeftIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path d="M15 6l-6 6 6 6" {...ui} strokeWidth="2.4" />
    </svg>
  );
}

export function ShieldIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path d="M12 3l7 3v5.5c0 4.4-2.9 7.6-7 9.5-4.1-1.9-7-5.1-7-9.5V6l7-3Z" {...ui} />
      <path d="M9 12l2.2 2.2L15.5 10" {...ui} />
    </svg>
  );
}

export function ClockIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="8.5" {...ui} />
      <path d="M12 7.5V12l3 2" {...ui} />
    </svg>
  );
}

export function PinIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path d="M12 21s6.5-5.6 6.5-11A6.5 6.5 0 0 0 5.5 10c0 5.4 6.5 11 6.5 11Z" {...ui} />
      <circle cx="12" cy="10" r="2.3" {...ui} />
    </svg>
  );
}

export function FilterIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path d="M4 6h16M7 12h10M10 18h4" {...ui} />
    </svg>
  );
}
