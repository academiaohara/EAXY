import { Dibujo, type Figura } from "./instrumentos";

export function ArbolFinca(props: Figura) {
  return <Dibujo {...props}>
    <ellipse cx="32" cy="58" rx="26" ry="4" fill="#c6dfbd" stroke="none" />
    <path d="M27 58l2-31h6l3 31z" fill="#ce9158" />
    <path d="M17 44C2 44 2 24 13 21Q11 12 21 11C24-1 48 1 48 17C64 20 61 43 47 43Q32 50 17 44Z" fill="#60b990" />
    <path d="M13 29Q15 20 21 21Q22 8 34 10" stroke="#bce992" strokeWidth="5" fill="none" />
    <path d="M32 47V23m0 12l10-8m-10 14L21 31" fill="none" />
  </Dibujo>;
}

export function LlamaFuego(props: Figura) {
  return <Dibujo {...props}>
    <path d="M31 61C10 60 2 41 16 21L21 31Q35 18 28 3Q44 10 46 30L52 22C62 46 49 61 31 61Z" fill="#fb7338" stroke="#ac411f" />
    <path d="M32 59C17 58 16 44 27 35L28 42Q37 33 36 24C51 41 45 58 32 59" fill="#ffd55c" stroke="none" />
    <path d="M32 58Q23 56 34 43Q41 55 32 58" fill="#fff7c0" stroke="none" />
  </Dibujo>;
}

export function Surtidor(props: Figura) {
  return <Dibujo {...props}>
    <path d="M39 26C54 24 41 51 53 51Q58 51 58 43V20L49 10" strokeWidth="3" fill="none" />
    <path d="M51 13v9l6 4v-7z" fill="#566a7f" />
    <rect x="9" y="5" width="32" height="52" rx="5" fill="#ec7659" />
    <rect x="14" y="11" width="22" height="15" rx="2" fill="#e2f6ff" />
    <path d="M21 21l8-6" stroke="#52a4bd" />
    <path d="M25 32Q12 48 25 48Q38 48 25 32" fill="#fff2c3" />
    <rect x="5" y="55" width="40" height="5" rx="2" fill="#8298ad" />
  </Dibujo>;
}

export function FabricaChimenea(props: Figura) {
  return <Dibujo {...props}>
    <path d="M40 43L43 5H53L56 43Z" fill="#fff6df" />
    <path d="M42 14h12m-13 12h14" stroke="#dd6248" strokeWidth="6" strokeLinecap="butt" />
    <path d="M4 59V33L20 22v11l17-11v11H60V59Z" fill="#9abbd2" />
    <path d="M4 52h56v7H4z" fill="#6986a5" stroke="none" />
    {[9,20,31].map(x => <rect key={x} x={x} y="38" width="7" height="9" rx="1" fill="#fff0b5" strokeWidth="1.5" />)}
    <path d="M44 59V41H55V59Z" fill="#526682" />
    <path d="M2 59H62" />
  </Dibujo>;
}

/** Recupera también los totales guardados con la antigua escala. */
export function seleccionMasas(opciones: number[], inicial: number[], campo: "o2" | "m") {
  return (raw: unknown) => {
    const s = (raw ?? {}) as Record<string, unknown>;
    const masas = s.masas;
    if (Array.isArray(masas) && masas.every(m => opciones.includes(m)) && new Set(masas).size === masas.length) {
      return { masas: masas as number[], checked: s.checked === true };
    }
    for (let mask = 0; mask < 2 ** opciones.length; mask++) {
      const grupo = opciones.filter((_, i) => mask & (1 << i));
      if (grupo.reduce((a,b) => a+b, 0) === s[campo]) return { masas: grupo, checked: s.checked === true };
    }
    return { masas: inicial, checked: false };
  };
}
