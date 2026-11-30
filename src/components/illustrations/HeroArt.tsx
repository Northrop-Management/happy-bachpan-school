export function HeroArt() {
  return (
    <svg viewBox="0 0 640 520" className="h-auto w-full" role="img">
      <title>Illustrated children in green and yellow uniforms</title>
      <path d="M80 470c40-250 80-390 230-410 170-24 280 80 300 230 10 80-10 170-40 210H80z" fill="#FFD52E" />
      <path d="M120 250c30-40 70-20 90 10" stroke="#FFFFFF" strokeWidth="8" fill="none" strokeLinecap="round" opacity="0.7" />
      <g transform="translate(70 150)">
        <ellipse cx="150" cy="250" rx="170" ry="28" fill="#F6C400" />
        <Child x={70} />
        <Child x={210} bow />
        <g transform="translate(145 168)">
          <rect x="28" y="78" width="70" height="16" rx="6" fill="#F08A24" />
          {[
            ["#E23B3B", 34],
            ["#F08A24", 28],
            ["#FFD52E", 22],
            ["#159447", 16],
            ["#3D7DFF", 11],
          ].map(([color, radius], index) => (
            <ellipse key={color} cx="63" cy={78 - index * 14} rx={radius as number} ry="9" fill={color as string} />
          ))}
        </g>
      </g>
    </svg>
  );
}

function Child({ x, bow = false }: { x: number; bow?: boolean }) {
  return (
    <g transform={`translate(${x} 20)`}>
      <circle cx="70" cy="78" r="48" fill="#F6C7A2" />
      <path d="M28 70c8-40 76-44 90-4 4 12-8 18-16 12-20-18-48-16-62 2-6 8-16 4-12-10z" fill="#2A2118" />
      <circle cx="54" cy="84" r="4" fill="#102D50" />
      <circle cx="88" cy="84" r="4" fill="#102D50" />
      <path d="M58 100c8 8 18 8 26 0" stroke="#C45A4A" strokeWidth="3" fill="none" strokeLinecap="round" />
      {bow ? <path d="M108 48l16 10-16 8 8-18z" fill="#E94B91" /> : null}
      <path d="M24 250c6-70 22-100 46-100s40 30 46 100H24z" fill="#159447" />
      <path d="M40 168h28l8 36H48z" fill="#FFD52E" />
      <path d="M78 168h28l-8 36H86z" fill="#FFD52E" />
    </g>
  );
}
