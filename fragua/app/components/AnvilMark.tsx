export function AnvilMark({ className = "", striking = false }: { className?: string; striking?: boolean }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Yunque */}
      <path
        d="M10 46h44l-4-8H30l-6-10H14l-2 6H8l2 12z"
        fill="#B9B2A9"
        opacity="0.9"
      />
      <rect x="26" y="46" width="12" height="8" rx="1" fill="#57525A" />
      <rect x="20" y="54" width="24" height="4" rx="1" fill="#3A363D" />

      {/* Martillo, con animación de golpe opcional */}
      <g
        style={{
          transformOrigin: "46px 20px",
          animation: striking ? "strike 0.6s ease-in-out infinite" : undefined,
        }}
      >
        <rect x="42" y="6" width="6" height="20" rx="2" fill="#8C6F26" />
        <rect x="34" y="2" width="22" height="10" rx="2" fill="#E1552B" />
      </g>
    </svg>
  );
}
