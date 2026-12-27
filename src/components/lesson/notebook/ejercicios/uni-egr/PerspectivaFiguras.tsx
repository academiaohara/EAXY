"use client";

import { Perspectiva, type Aux } from "../../uni-egr/isometrica";
import { ISO, bloque, caja3, circulo, piezaDe, type Proy, type Solido3 } from "../../uni-egr/isometrica-datos";
import { Rotulo, TINTA } from "../../uni-egr/linea";
import { COEF6, E1, E3, E4, E5, E5A, E5B, P_E2, P_E7, P_E8 } from "../../uni-egr/tema4";
import { Diedro } from "../../uni-egr/tema4-piezas";
import { Pieza3D } from "../../uni-egr/visor";
import { Vistas } from "../../uni-egr/vistas";
import { CAL } from "../../uni-calc/dibujo";
import type { ExerciseFigure } from "../ExerciseSheet";

const P1 = piezaDe("Soporte escalonado", E1);
const P3 = piezaDe("Pared con ventana", E3);
const P4 = piezaDe("Bloque con rampa", E4);
const P5 = piezaDe("Escuadra", E5);
const TRES = ["alzado", "planta", "perfil"] as const;

/** Las vistas salen una a una; las ocultas y los ejes, al final. */
function TresPasos({ modelo, beat, label }: { modelo: typeof P1; beat: number; label: string }) {
  return <Diedro modelo={modelo} label={label} ver={TRES.slice(0, Math.max(1, Math.min(3, beat)))} ocultas={beat >= 4} ejes={beat >= 4} />;
}

function Soporte({ beat }: { beat: number }) {
  if (beat === 0) return <Perspectiva marco={E1} t={ISO} solido={E1} label="Isométrico de un soporte escalonado" />;
  return <TresPasos modelo={P1} beat={beat} label="Las vistas del soporte" />;
}

function Munon({ beat }: { beat: number }) {
  if (beat <= 1) {
    return (
      <svg viewBox="0 0 480 320" role="img" aria-label="Isométrico de una peana con un muñón cilíndrico" className="nb-graph" style={{ background: TINTA.papel, borderRadius: 14 }}>
        <Pieza3D modelo={P_E2} az={45} el={35.264} />
      </svg>
    );
  }
  return <Diedro modelo={P_E2} label="Las vistas de la peana" ver={TRES.slice(0, Math.min(3, beat - 1))} ocultas={beat >= 5} ejes={beat >= 5} />;
}

function Ventana({ beat }: { beat: number }) {
  if (beat <= 1) return <Perspectiva marco={E3} t={ISO} solido={E3} label="Isométrico de una pared inclinada con ventana" />;
  return <Diedro modelo={P3} label="Las vistas de la pared con ventana" ver={TRES.slice(0, Math.min(3, beat - 1))} ocultas={beat >= 5} ejes={beat >= 5} />;
}

function Perfil({ beat }: { beat: number }) {
  return (
    <Diedro modelo={P4} label="Alzado y planta del bloque, y construcción del perfil" nombres={beat === 0 || beat >= 4}
      ver={beat >= 3 ? TRES : ["alzado", "planta"]} ocultas={beat === 0 || beat >= 4} ejes={false}
      alturas={beat === 1 || beat === 2 ? [0, 12, 25, 30, 45] : undefined} fondos={beat === 2 ? [0, 15, 35, 55] : undefined}
      cotas={beat === 0 ? [
        { vista: "alzado", t: "h", de: [0, 0], a: [70, 0], lado: "abajo" }, { vista: "alzado", t: "v", de: [0, 0], a: [0, 45], lado: "izq" },
        { vista: "planta", t: "v", de: [0, 0], a: [0, 55], lado: "izq" },
      ] : []} />
  );
}

const DATOS5 = (
  <Vistas modelo={P5} vistas={["alzado", "perfil"]} label="Alzado y perfil acotados de la escuadra" h={330} cotas={[
    { vista: "alzado", t: "h", de: [0, 0], a: [70, 0], lado: "abajo" }, { vista: "alzado", t: "h", de: [0, 30], a: [22, 30], lado: "arriba" },
    { vista: "alzado", t: "v", de: [0, 0], a: [0, 30], lado: "izq" }, { vista: "alzado", t: "v", de: [0, 0], a: [0, 48], lado: "izq", nivel: 2 },
    { vista: "alzado", t: "v", de: [70, 0], a: [70, 12], lado: "der" }, { vista: "alzado", t: "v", de: [45, 36], a: [27, 48], lado: "der" }, { vista: "alzado", t: "diam", c: [22, 30], r: 10, ang: -35 },
    { vista: "alzado", t: "h", de: [27, 48], a: [45, 36], lado: "arriba" },
    { vista: "alzado", t: "h", de: [0, 48], a: [45, 36], lado: "arriba", nivel: 2 },
    { vista: "perfil", t: "h", de: [-45, 0], a: [0, 0], lado: "abajo" }, { vista: "perfil", t: "h", de: [-45, 0], a: [-33, 0], lado: "arriba" },
  ]}>
    {(mon) => (["alzado", "perfil"] as const).map((n) => {
      const m = mon.vistas[n]!;
      return <Rotulo key={n} x={(m.X(m.u0) + m.X(m.u1)) / 2} y={m.Y(m.v0) + 52} size={14} color="#64748b">{n === "alzado" ? "Alzado" : "Perfil izquierdo"}</Rotulo>;
    })}
  </Vistas>
);
const CAJA5: Aux[] = [
  ...[0, 48].map((z): Aux => ({ pts: [[0, 0, z], [70, 0, z], [70, 45, z], [0, 45, z], [0, 0, z]], dash: "4 3" })),
  ...([[0, 0], [70, 0], [70, 45], [0, 45]] as const).map(([x, y]): Aux => ({ pts: [[x, y, 0], [x, y, 48]], dash: "4 3" })),
];
const ELIPSE = [{ pts: circulo("y", [22, 30], 10, 33), color: TINTA.linea, w: 2.4 }];
const MARCO5: Solido3 = { mas: [bloque(0, 70, 0, 45, 0, 48)] };

function Isometrica({ beat }: { beat: number }) {
  if (beat === 0) return DATOS5;
  const [lo, hi] = caja3(MARCO5);
  const solido = beat >= 5 ? E5 : beat >= 3 ? E5B : beat === 2 ? E5A : undefined;
  return <Perspectiva marco={MARCO5} t={ISO} solido={solido} label={`Isométrica de la escuadra, de ${hi[0] - lo[0]} de ancho`} aux={beat <= 2 ? CAJA5 : beat === 4 ? ELIPSE : []} />;
}

const CAB: Proy = { tipo: "caballera", cy: COEF6, ang: 45 };
const FRENTE = [{ pts: [[0, 0, 0], [70, 0, 0], [70, 0, 12], [0, 0, 12], [0, 0, 0]] as const, color: TINTA.linea, w: 2.4 }];
function Caballera({ beat }: { beat: number }) {
  if (beat === 0) return DATOS5;
  const solido = beat >= 5 ? E5 : beat >= 3 ? E5B : beat === 2 ? E5A : undefined;
  return (
    <Perspectiva marco={MARCO5} t={CAB} solido={solido} label="Perspectiva caballera de la escuadra" aux={beat === 1 ? [...CAJA5, ...FRENTE] : beat === 4 ? ELIPSE : []}
      rotulos={beat === 1 ? [{ p: [35, 0, 0], t: "frente en verdadera forma", dy: 22, color: CAL.f }] : []} />
  );
}

const PALANCA = ["alzado", "planta"] as const;
function Escala({ beat }: { beat: number }) {
  return (
    <Vistas modelo={P_E7} vistas={PALANCA} label="Palanca acotada entre ejes, dibujada a escala desconocida" margen={[24, 74]} hueco={40}
      cotas={[{ vista: "planta", t: "h", de: [0, 0], a: [180, 0], lado: "abajo" }]}>
      {(mon) => {
        const m = mon.vistas.planta!;
        return (
          <>
            <Rotulo x={(m.X(0) + m.X(180)) / 2} y={m.Y(m.v0) + 56} size={15} color={CAL.g}>Con la regla, entre ejes: 60 mm</Rotulo>
            {beat >= 1 && <Rotulo x={70} y={20} size={20} bold color={CAL.ok}>Escala 1:3</Rotulo>}
            {beat >= 3 && <Rotulo x={320} y={20} size={17} bold color={CAL.f}>Para redibujar: 1:2</Rotulo>}
          </>
        );
      }}
    </Vistas>
  );
}

function Biela({ beat }: { beat: number }) {
  return (
    <Vistas modelo={P_E8} vistas={PALANCA} label="Alzado y planta de una biela con brazo" margen={[24, 74]} hueco={40}
      capas={{ ejes: beat === 0 || beat >= 4, ocultas: beat === 0 || beat >= 3 }}
      cotas={beat === 0 ? [{ vista: "planta", t: "h", de: [0, 0], a: [140, 0], lado: "abajo" }] : []}>
      {(mon) => {
        const m = mon.vistas.planta!;
        return (
          <>
            {beat === 0 && <Rotulo x={(m.X(0) + m.X(140)) / 2} y={m.Y(m.v0) + 56} size={15} color={CAL.g}>Con la regla, entre ejes: 70 mm</Rotulo>}
            {beat >= 1 && <Rotulo x={66} y={20} size={19} bold color={CAL.ok}>Escala 1:2</Rotulo>}
          </>
        );
      }}
    </Vistas>
  );
}

export const DIBUJOS: Record<string, ExerciseFigure> = {
  "Las tres vistas de un soporte": Soporte,
  "Croquis de una peana con muñón": Munon,
  "Croquis de una pared con ventana": Ventana,
  "El perfil que falta": Perfil,
  "Isométrica de una escuadra taladrada": Isometrica,
  "Caballera de la misma escuadra": Caballera,
  "¿A qué escala está la palanca?": Escala,
  "Biela con brazo: escala y vistas": Biela,
};
