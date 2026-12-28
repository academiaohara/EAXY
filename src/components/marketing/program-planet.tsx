const tilt = { school: -24, university: -14, apuntes: -33, sune: -19 };

const palettes = {
  school: ["#b6faff", "#599ffb", "#5956d9", "#17194c"],
  university: ["#ffe1ab", "#ff8669", "#c63a69", "#390f3e"],
  apuntes: ["#d9fff3", "#54dbce", "#197ea1", "#10244f"],
  sune: ["#fff7b2", "#ffb052", "#ed5e37", "#721a49"],
};

function Ring({ front = false }: { front?: boolean }) {
  return (
    <g
      fill="none"
      stroke="url(#ring)"
      clipPath={front ? "url(#front)" : undefined}
    >
      {[181, 190, 196, 209, 224, 232, 240, 251, 265, 277, 288].map((r, i) => (
        <ellipse
          key={r}
          rx={r}
          ry={r * 0.226}
          strokeWidth={[1, 5, 2, 20, 7, 2, 8, 11, 10, 2, 1][i]}
          opacity={
            [0.7, 0.3, 0.9, 0.57, 0.97, 0.8, 0.42, 0.9, 0.5, 0.9, 0.65][i]
          }
        />
      ))}
    </g>
  );
}

export function ProgramPlanet({ program }: { program: keyof typeof palettes }) {
  const [light, mid, deep, night] = palettes[program];
  return (
    <svg viewBox="-320 -250 640 500" width="100%" aria-hidden>
      <defs>
        <radialGradient id="sphere" cx=".23" cy=".12" r=".92">
          <stop stopColor={light} />
          <stop offset=".34" stopColor={mid} />
          <stop offset=".66" stopColor={deep} />
          <stop offset=".94" stopColor={night} />
          <stop offset="1" stopColor={deep} />
        </radialGradient>
        <radialGradient id="glow">
          <stop stopColor={mid} stopOpacity=".6" />
          <stop offset="1" stopColor={deep} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ring" x2="1" y2=".22">
          <stop stopColor={mid} />
          <stop offset=".26" stopColor={light} />
          <stop offset=".55" stopColor="white" />
          <stop offset=".84" stopColor={mid} />
          <stop offset="1" stopColor={deep} />
        </linearGradient>
        <clipPath id="front">
          <rect x="-300" width="600" height="90" />
        </clipPath>
        <clipPath id="disc">
          <circle r="146" />
        </clipPath>
        <filter id="grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".68"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <path
          id="spark"
          d="M0 -12 Q1 -1 10 0 Q1 1 0 12 Q-1 1 -10 0 Q-1 -1 0 -12"
        />
      </defs>
      <circle r="304" fill="url(#glow)" />
      {Array.from({ length: 155 }, (_, i) => (
        <circle
          key={i}
          cx={((i * 193) % 797) - 395}
          cy={((i * i * 31) % 547) - 266}
          r={i % 7 === 0 ? 1.6 : 0.85}
          fill="#effaff"
          opacity={0.18 + (i % 5) * 0.14}
        />
      ))}
      <g fill="none" stroke={light} strokeWidth=".8">
        <ellipse rx="363" ry="202" transform="rotate(-32)" opacity=".23" />
        <ellipse
          rx="285"
          ry="183"
          transform="rotate(36)"
          opacity=".42"
          strokeDasharray="4 7"
        />
        <circle r="202" opacity=".17" />
      </g>
      <g fill={light}>
        <use href="#spark" transform="translate(-230 -118) scale(1.3)" />
        <use href="#spark" transform="translate(217 101) scale(1.7)" />
        <use href="#spark" transform="translate(-105 192) scale(.8)" />
        <use href="#spark" transform="translate(117 -207) scale(.7)" />
      </g>
      <g transform={`rotate(${tilt[program]})`}>
        <Ring />
        <circle r="146" fill="url(#sphere)" stroke={mid} />
        <g clipPath="url(#disc)">
          <g fill="none">
            {Array.from({ length: 57 }, (_, i) => (
              <path
                key={i}
                d={`M-155 ${i * 5 - 160} q155 ${68 - i * 0.72} 310 0`}
                stroke={i % 3 ? light : night}
                opacity={0.04 + (i % 5) * 0.026}
                strokeWidth={i % 9}
              />
            ))}
          </g>
          <rect
            x="-150"
            y="-150"
            width="300"
            height="300"
            filter="url(#grain)"
            opacity=".24"
          />

          <ellipse
            clipPath="url(#front)"
            rx="235"
            ry="72"
            cy="18"
            stroke={night}
            strokeWidth="19"
            fill="none"
            opacity=".42"
          />
        </g>
        <Ring front />
      </g>
      <g fill="url(#sphere)">
        <circle cx="-173" cy="-166" r="22" />
        <circle cx="153" cy="182" r="32" />
        <circle cx="262" cy="-206" r="9" />
      </g>
    </svg>
  );
}
