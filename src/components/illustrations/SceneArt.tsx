import type { SceneId } from "@/types/home";

export function SceneArt({ scene, className }: { scene: SceneId; className?: string }) {
  return (
    <svg viewBox="0 0 320 240" className={className} aria-hidden>
      <Background scene={scene} />
      {scene === "rings" ? <Rings /> : null}
      {scene === "blocks" ? <Blocks /> : null}
      {scene === "book" ? <Book /> : null}
      {scene === "paint" ? <Paint /> : null}
      {scene === "abacus" ? <Abacus /> : null}
      {scene === "classroom" ? <Classroom /> : null}
      {scene === "festival" ? <Festival /> : null}
      {scene === "celebration" ? <Celebration /> : null}
      {scene === "teachers" ? <Teachers /> : null}
      {scene === "play" ? <Blocks /> : null}
      {scene === "care" ? <Care /> : null}
    </svg>
  );
}

function Background({ scene }: { scene: SceneId }) {
  const fills: Record<SceneId, string> = {
    rings: "#FDE8F1",
    blocks: "#FFF4D1",
    book: "#EAF4FF",
    paint: "#F0EBFF",
    abacus: "#E9F7EE",
    classroom: "#EAF4FF",
    festival: "#FFF4D1",
    celebration: "#FDE8F1",
    teachers: "#F0EBFF",
    play: "#FFF4D1",
    care: "#E9F7EE",
  };
  return <rect width="320" height="240" rx="28" fill={fills[scene]} />;
}

function Child({ x, shirt }: { x: number; shirt: string }) {
  return (
    <g transform={`translate(${x} 78)`}>
      <circle cx="28" cy="28" r="22" fill="#F3C7A5" />
      <path d="M8 24c4-16 36-16 40 0" fill="#102D50" />
      <circle cx="20" cy="30" r="2" fill="#102D50" />
      <circle cx="36" cy="30" r="2" fill="#102D50" />
      <path d="M22 38c4 4 10 4 14 0" stroke="#E94B91" strokeWidth="2" fill="none" />
      <path d={`M8 92c0-24 8-36 20-36s20 12 20 36`} fill={shirt} />
      <path d="M8 70h12l4 16H12z" fill="#FFD52E" />
    </g>
  );
}

function Rings() {
  return (
    <g>
      <Child x={70} shirt="#159447" />
      <g transform="translate(176 120)">
        {[0, 1, 2, 3, 4].map((index) => (
          <ellipse
            key={index}
            cx="36"
            cy={70 - index * 12}
            rx={34 - index * 5}
            ry="8"
            fill={["#E94B91", "#FF8A3D", "#FFD52E", "#159447", "#4C8DFF"][index]}
          />
        ))}
      </g>
    </g>
  );
}

function Blocks() {
  return (
    <g>
      <Child x={36} shirt="#159447" />
      <rect x="150" y="120" width="42" height="42" rx="8" fill="#FFD52E" />
      <rect x="198" y="96" width="42" height="66" rx="8" fill="#159447" />
      <rect x="246" y="132" width="36" height="30" rx="8" fill="#E94B91" />
    </g>
  );
}

function Book() {
  return (
    <g>
      <Child x={48} shirt="#104C32" />
      <path d="M170 90h110v90H170z" fill="#FFFFFF" />
      <path d="M170 90c20 10 40 10 55 0v90c-15 10-35 10-55 0z" fill="#EAF4FF" />
      <path d="M225 90c16 10 36 10 55 0v90c-19 10-39 10-55 0z" fill="#FFF4D1" />
    </g>
  );
}

function Paint() {
  return (
    <g>
      <Child x={40} shirt="#159447" />
      <circle cx="190" cy="130" r="18" fill="#E94B91" />
      <circle cx="230" cy="112" r="16" fill="#FFD52E" />
      <circle cx="258" cy="146" r="16" fill="#4C8DFF" />
      <rect x="168" y="156" width="110" height="16" rx="8" fill="#FFFFFF" />
    </g>
  );
}

function Abacus() {
  return (
    <g>
      <Child x={28} shirt="#159447" />
      <rect x="150" y="78" width="140" height="110" rx="16" fill="#FFFFFF" />
      {[0, 1, 2, 3].map((row) => (
        <g key={row} transform={`translate(168 ${100 + row * 20})`}>
          {[0, 1, 2, 3, 4].map((bead) => (
            <circle key={bead} cx={bead * 22} cy="0" r="7" fill={["#E94B91", "#FFD52E", "#159447", "#4C8DFF", "#FF8A3D"][bead]} />
          ))}
        </g>
      ))}
    </g>
  );
}

function Classroom() {
  return (
    <g>
      <rect x="36" y="48" width="120" height="80" rx="12" fill="#FFFFFF" />
      <Child x={150} shirt="#159447" />
      <rect x="70" y="150" width="180" height="18" rx="8" fill="#FFD52E" />
    </g>
  );
}

function Festival() {
  return (
    <g>
      <path d="M40 170c40-70 80-70 120 0" fill="#E94B91" />
      <path d="M120 170c40-90 90-90 130 0" fill="#FFD52E" />
      <circle cx="250" cy="70" r="22" fill="#FF8A3D" />
      <Child x={90} shirt="#159447" />
    </g>
  );
}

function Celebration() {
  return (
    <g>
      <circle cx="70" cy="60" r="10" fill="#FFD52E" />
      <circle cx="250" cy="54" r="8" fill="#E94B91" />
      <path d="M150 40l8 18h18l-14 12 6 18-18-10-18 10 6-18-14-12h18z" fill="#159447" />
      <Child x={110} shirt="#104C32" />
    </g>
  );
}

function Teachers() {
  return (
    <g>
      <Child x={40} shirt="#FFD52E" />
      <Child x={120} shirt="#159447" />
      <Child x={200} shirt="#7AC4F0" />
    </g>
  );
}

function Care() {
  return (
    <g>
      <Child x={70} shirt="#159447" />
      <path d="M190 150c20-40 70-40 80 0" fill="#FFFFFF" />
      <circle cx="230" cy="108" r="16" fill="#F3C7A5" />
      <path d="M214 108c2-14 30-14 32 0" fill="#102D50" />
    </g>
  );
}
