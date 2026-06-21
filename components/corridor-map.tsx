import { cn } from "@/lib/cn";
import { corridorNodes } from "@/lib/site";

export function CorridorMap({ className }: { className?: string }) {
  return (
    <div className={cn("w-full", className)}>
      <svg
        viewBox="0 0 1000 280"
        className="h-auto w-full"
        role="img"
        aria-label="Trans-Pacific corridor connecting Makinohara in Japan, Hawaii, and San Clemente California, leading toward the LA 2028 Olympic Games."
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="corridor-line" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2C5572" />
            <stop offset="100%" stopColor="#15324B" />
          </linearGradient>
        </defs>

        {/* base ocean line */}
        <line
          x1="120"
          y1="170"
          x2="900"
          y2="170"
          stroke="url(#corridor-line)"
          strokeWidth="1.5"
          strokeDasharray="2 8"
          strokeLinecap="round"
          opacity="0.6"
        />

        {/* trans-pacific arcs */}
        <path
          d="M150 168 Q330 60 510 168"
          fill="none"
          stroke="#C5462C"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M510 168 Q680 70 840 168"
          fill="none"
          stroke="#E06B4E"
          strokeWidth="1.75"
          strokeLinecap="round"
        />

        {/* arc travel dots */}
        <circle cx="330" cy="92" r="3.5" fill="#C5462C" />
        <circle cx="678" cy="100" r="3.5" fill="#E06B4E" />

        {/* nodes */}
        {[
          { x: 150, label: "JP" },
          { x: 510, label: "HI" },
          { x: 840, label: "CA" },
        ].map((node) => (
          <g key={node.label}>
            <circle
              cx={node.x}
              cy="170"
              r="14"
              fill="#FBF9F4"
              stroke="#15324B"
              strokeWidth="2"
            />
            <circle cx={node.x} cy="170" r="5" fill="#15324B" />
          </g>
        ))}

        {/* LA 2028 endpoint */}
        <path
          d="M840 170 L905 170"
          stroke="#15324B"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M898 162 L912 170 L898 178"
          fill="none"
          stroke="#15324B"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x="912"
          y="150"
          fontFamily="Georgia, serif"
          fontSize="22"
          fontStyle="italic"
          fill="#A98545"
          textAnchor="end"
        >
          LA 2028
        </text>
      </svg>

      <ol className="mt-8 grid gap-6 sm:grid-cols-3">
        {corridorNodes.map((node, index) => (
          <li
            key={node.id}
            className="flex flex-col gap-1 border-t border-ink/10 pt-4"
          >
            <span className="tnum font-display text-lg font-medium text-navy">
              0{index + 1}
            </span>
            <span className="font-display text-lg font-medium tracking-tightest text-ink">
              {node.label}
            </span>
            <span className="text-sm text-stone">{node.sub}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
