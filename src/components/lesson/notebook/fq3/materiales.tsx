"use client";

import { Dibujo, type Figura } from "./instrumentos";

export function SalCristal(props: Figura) {
  return (
    <Dibujo {...props}>
      {[[31,4,27],[6,24,22],[36,36,16]].map(([x,y,w]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${w/26})`} stroke="#356482">
          <path d="M0 7 L10 0 H26 L16 7 Z" fill="#eafaff" />
          <path d="M0 7 H16 V25 H0 Z" fill="#bddff2" />
          <path d="M16 7 L26 0 V18 L16 25 Z" fill="#75afcd" />
          <path d="M4 19 V11 H11" stroke="white" fill="none" />
        </g>
      ))}
    </Dibujo>
  );
}

export function BalanzaIsotopos(props: Figura) {
  return (
    <Dibujo {...props}>
      <path d="M32 9 V52 M19 56 H45 M7 14 H57" strokeWidth={5} />
      <circle cx={32} cy={14} r={5} fill="#ffd47a" />
      {[13,51].map((x,i) => (
        <g key={x} transform={`translate(${x} 14)`}>
          <path d="M-11 24 L0 0 L11 24" fill="none" />
          <circle cy={17} r={6} fill={i ? "#67b3ea" : "#fc9660"} />
          <path d="M-11 24 Q0 41 11 24 Z" fill="#ffd47a" />
        </g>
      ))}
    </Dibujo>
  );
}

export function MaderaDatacion(props: Figura) {
  return (
    <Dibujo {...props}>
      <path d="M7 25 L14 11 L36 4 L51 12 L60 28 L57 47 L42 58 L23 60 L9 46 Z" fill="#99613d" stroke="#67412b" />
      <ellipse cx={32} cy={32} rx={22} ry={23} fill="#ffda9d" stroke="#6b422d" />
      {[6, 12, 17].map(r => <ellipse key={r} cx={31} cy={32} rx={r} ry={r+1} stroke="#b8773b" fill="none" strokeWidth={1.6} />)}
      <path d="M36 5 L34 16 L39 19 L34 27 M14 48 L21 42" stroke="#70472b" fill="none" />
    </Dibujo>
  );
}

export function FosilAmonite(props: Figura) {
  return (
    <Dibujo {...props}>
      <path d="M56 48C64 26 49 6 31 6C15 6 6 16 6 31C6 45 16 56 31 56C45 56 54 46 53 34C52 23 43 15 33 16C23 17 17 23 17 32C17 40 23 46 31 46C38 46 43 40 43 34C43 28 39 25 34 25C29 25 26 28 26 32C26 36 29 39 33 38C35 37 36 35 35 33" fill="#f3cb8b" />
      <path d="M13 14Q13 19 20 24M24 7Q22 12 27 17M37 7Q34 10 36 16M50 14Q45 15 44 20M57 25Q52 24 50 28M58 37L53 36M48 50L44 45M36 55L34 46M21 54L24 44M11 45L19 39M6 31L17 32M23 22L29 27M35 17L35 25M45 23L40 28M42 43L37 37" fill="none" stroke="#925923" strokeWidth={1.6} />
      <path d="M10 28C12 18 20 11 31 11" fill="none" stroke="#fff1d2" strokeWidth={2} />
    </Dibujo>
  );
}

export function GloboHelio(props: Figura) {
  return (
    <Dibujo {...props}>
      <path d="M32 43 C20 3 48 53 32 44 Q40 49 32 55 T34 63" fill="none" />
      <path d="M32 42 C8 35 6 3 32 3 C58 3 56 35 32 42 L36 47 H28 Z" fill="#68c4ce" />
      <path d="M20 17 Q21 11 28 10" stroke="white" strokeWidth={4} fill="none" />
      <text x={32} y={31} textAnchor="middle" fontSize={16} fontWeight={700} stroke="none" fill="#143d55">He</text>
    </Dibujo>
  );
}

export function LataAluminio(props: Figura) {
  return (
    <Dibujo {...props}>
      <path d="M17 7 H47 L51 15 V51 L46 59 H18 L13 51 V15 Z" fill="#acc6d8" />
      <path d="M14 18 H50 V46 H14 Z" stroke="none" fill="#4886ad" />
      <path d="M20 15 V51" stroke="white" opacity={0.65} strokeWidth={4} />
      <ellipse cx={32} cy={7} rx={16} ry={4} fill="#f3f8fc" />
      <path d="M30 7 H37" strokeWidth={3} />
      <text x={34} y={38} textAnchor="middle" fontSize={17} fontWeight={700} stroke="none" fill="white">Al</text>
    </Dibujo>
  );
}

export function GotaAgua(props: Figura) {
  return (
    <Dibujo {...props}>
      <path d="M32 3 C25 19 10 26 10 39 A22 22 0 0 0 54 39 C54 26 39 19 32 3 Z" fill="#70c6f4" />
      <path d="M19 41 Q17 35 27 25" stroke="white" strokeWidth={5} fill="none" />
    </Dibujo>
  );
}

export function MatrazEtiqueta(props: Figura) {
  return (
    <Dibujo {...props}>
      <path d="M24 7 H40 V23 L57 53 Q60 60 51 60 H13 Q4 60 7 53 L24 23 Z" fill="#e0f6ff" />
      <path d="M18 37 Q25 34 32 37 T46 37 L55 54 Q56 58 51 58 H13 Q8 58 9 54 Z" fill="#68c5cc" stroke="none" />
      <rect x={21} y={4} width={22} height={6} rx={2} fill="#a2cde1" />
      <rect x={19} y={39} width={26} height={14} rx={2} fill="white" />
      <path d="M25 46 H39" stroke="#56879c" />
    </Dibujo>
  );
}

export function CableCobre({x,y,w,h=w}: Figura) {
  return (
    <svg x={x-w/2} y={y-h/2} width={w} height={h} viewBox="0 0 90 60" aria-hidden="true" pointerEvents="none">
      <g transform="rotate(-24 45 30)" stroke="#223b53" strokeWidth={2}>
        <path d="M7 17 H48 V43 H7 Q-2 30 7 17" fill="#287e97" />
        <path d="M7 23 H44" stroke="#7ed6dc" strokeWidth={4} />
        <ellipse cx={48} cy={30} rx={8} ry={13} fill="#e1eff4" />
        {[-1,0,1].map(i => (
          <g key={i}>
            <path d={`M49 ${30+i*5} L83 ${30+i*8}`} stroke="#883813" strokeWidth={6} strokeLinecap="round" />
            <path d={`M49 ${29+i*5} L83 ${29+i*8}`} stroke="#f8a067" strokeWidth={3} strokeLinecap="round" />
          </g>
        ))}
      </g>
    </svg>
  );
}

export function BalanzaPesas(props: Figura) {
  return (
    <Dibujo {...props}>
      <rect x={4} y={36} width={56} height={23} rx={5} fill="#82a6bc" />
      <rect x={12} y={42} width={28} height={11} rx={2} fill="#d2f3dd" />
      <circle cx={50} cy={47} r={4} fill="#f3a05f" />
      <rect x={8} y={30} width={48} height={6} rx={2} fill="#e1edf6" />
      {[20,41].map((x,i) => (
        <g key={x} transform={`translate(${x} 30) scale(${i ? 1 : 0.72})`}>
          <path d="M-10 0 L-7 -16 L-3 -18 V-21 H-6 V-25 H6 V-21 H3 V-18 L7 -16 L10 0 Z" fill="#f8bf5c" />
          <path d="M-4 -5 L-3 -13" stroke="white" />
        </g>
      ))}
    </Dibujo>
  );
}
