import { Canvas, Fade, Txt } from "@/components/lesson/anim/primitives";
import { Seg, type Pt } from "@/components/lesson/anim/geometry";
import { MANIM } from "@/components/lesson/anim/palette";
import type { AnimBuild } from "@/components/lesson/anim/types";

/* ───────────── Tres vistas de una pieza en el sistema europeo (primer diedro), Figs. 2-3 del libro ─────────────
 * Lápices normalizados (Tabla 1): contornos y aristas vistas, continua gruesa (A); líneas de proyección, continua
 * fina (B); aristas ocultas, fina de trazos (F). */

const A = 200; // largo
const B = 110; // fondo
const C1 = 50; // altura de la base
const C2 = 70; // altura del bloque superior
const A2 = 90; // largo del bloque superior
const H = C1 + C2;
const GAP = 40;
const X0 = 190;
const Y0 = 60 + H; // base del alzado
const GRUESA = 3.5;
const FINA = 1.2;
const alz = (x: number, z: number): Pt => [X0 + x, Y0 - z];
/** Planta: arriba queda la cara de atrás (y = 0) y abajo la de delante. */
const pla = (x: number, y: number): Pt => [X0 + x, Y0 + GAP + y];
/** Perfil izquierdo: a la izquierda la cara de atrás (y = 0) y a la derecha la de delante. */
const per = (y: number, z: number): Pt => [X0 + A + GAP + y, Y0 - z];
const pts = (a: Pt[]) => a.map((p) => p.join(",")).join(" ");
const proy = (a: Pt, b: Pt) => <Seg a={a} b={b} color={MANIM.muted} width={FINA} />;

export function buildVistasPieza(): AnimBuild {
  const m0: Pt = [X0 + A + GAP, Y0 + GAP];
  const m1: Pt = [X0 + A + GAP + B, Y0 + GAP + B];
  return {
    label: "Vistas de una pieza en el sistema europeo: alzado, planta y perfil izquierdo",
    beatMs: 5400,
    captions: [
      "Se elige el **alzado** (vista de frente): la cara que **mejor define** la forma de la pieza, en su posición de uso o de fabricación. Contornos y aristas vistas, en línea **continua gruesa**.",
      "La **planta** (vista desde arriba) se dibuja **debajo** del alzado. Las **líneas de proyección**, **continuas finas**, muestran que las dos vistas comparten el **largo**.",
      "El **perfil izquierdo** (vista desde la izquierda) se dibuja a la **derecha** del alzado: comparten la **altura**.",
      "Planta y perfil comparten el **fondo**. Se relacionan con una recta a **45°**: lo que en la planta se mide hacia abajo, en el perfil se mide hacia la derecha.",
      "Desde la izquierda, el bloque alto tapa el escalón: su arista se dibuja con línea **fina de trazos**, porque es una arista **oculta** que ayuda a entender la pieza.",
    ],
    render: (beat) => (
      <Canvas>
        <polygon points={pts([alz(0, 0), alz(A, 0), alz(A, C1), alz(A2, C1), alz(A2, H), alz(0, H)])} fill={MANIM.blue} fillOpacity={0.16} stroke={MANIM.ink} strokeWidth={GRUESA} strokeLinejoin="miter" />
        <Txt x={X0 + A2 / 2} y={Y0 - H - 12} size={17} color={MANIM.blue}>Alzado</Txt>
        <Fade show={beat >= 1}>
          {proy(alz(0, 0), pla(0, 0))}
          {proy(alz(A2, 0), pla(A2, 0))}
          {proy(alz(A, 0), pla(A, 0))}
          <polygon points={pts([pla(0, 0), pla(A, 0), pla(A, B), pla(0, B)])} fill={MANIM.green} fillOpacity={0.16} stroke={MANIM.ink} strokeWidth={GRUESA} strokeLinejoin="miter" />
          <Seg a={pla(A2, 0)} b={pla(A2, B)} color={MANIM.ink} width={GRUESA} />
          <Txt x={X0 + A / 2} y={Y0 + GAP + B + 24} size={17} color={MANIM.green}>Planta</Txt>
        </Fade>
        <Fade show={beat >= 2}>
          {proy(alz(A2, H), per(0, H))}
          {proy(alz(A, C1), per(0, C1))}
          {proy(alz(A, 0), per(0, 0))}
          <polygon points={pts([per(0, 0), per(B, 0), per(B, H), per(0, H)])} fill={MANIM.orange} fillOpacity={0.16} stroke={MANIM.ink} strokeWidth={GRUESA} strokeLinejoin="miter" />
          <Txt x={X0 + A + GAP + B / 2} y={Y0 - H - 12} size={17} color={MANIM.orange}>Perfil izquierdo</Txt>
        </Fade>
        <Fade show={beat >= 3}>
          <Seg a={[m0[0] - 8, m0[1] - 8]} b={[m1[0] + 10, m1[1] + 10]} color={MANIM.muted} width={FINA} />
          {proy(pla(A, 0), m0)}
          {proy(pla(A, B), m1)}
          {proy(m0, per(0, 0))}
          {proy(m1, per(B, 0))}
          <Txt x={m1[0] + 14} y={m1[1] - 30} size={15} color={MANIM.muted} anchor="start">45°</Txt>
        </Fade>
        <Fade show={beat >= 4}>
          <Seg a={per(0, C1)} b={per(B, C1)} color={MANIM.ink} width={1.6} dashed />
          <Txt x={X0 + A + GAP + B + 10} y={Y0 - C1 + 5} size={15} color={MANIM.muted} anchor="start">oculta</Txt>
        </Fade>
      </Canvas>
    ),
  };
}
