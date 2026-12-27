"use client";

import { Formula, Note } from "../primitives";
import { ForceArrow, TPAL } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Mandos } from "../tec1b/sostenible";
import { Lienzo, T, Turn } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Leccion2, Ts } from "./piezas";
import { Cota, G, Suelo } from "./principios";

/** Tecnología Industrial II · 05 Principios generales de las máquinas · 8. Trabajo de rotación y par. */

/** Manivela y radio del tambor, en cm. */
export const CRANK = [20, 30, 40] as const;
export const DRUM = [5, 10, 15] as const;
const [KG, DEPTH, MAX_F, MAX_TURNS, MAX_CRANK] = [40, 6, 150, 12, 35];
export type Well = { crank: number; drum: number };
export const hand = (s: Well) => Math.round((KG * G * DRUM[s.drum]) / CRANK[s.crank]);
export const turns = (s: Well) => Math.round((DEPTH / ((2 * Math.PI * DRUM[s.drum]) / 100)) * 10) / 10;

export function checkWell(s: Well) {
  if (CRANK[s.crank] > MAX_CRANK) return { ok: false, message: `La manivela de ${CRANK[s.crank]} cm choca con el brocal del pozo. Cabe una de ${MAX_CRANK} cm como mucho.` };
  if (hand(s) > MAX_F) return { ok: false, message: `Hay que empujar con ${hand(s)} N y el límite es de ${MAX_F} N. ${DRUM[s.drum] === 15 ? "El tambor es muy ancho: el cubo tira con mucho brazo." : "A la manivela le falta brazo."}` };
  if (turns(s) > MAX_TURNS) return { ok: false, message: `Se empuja poco, ${hand(s)} N, pero hay que dar ${n(turns(s))} vueltas. Con un tambor tan fino cada vuelta recoge muy poca cuerda.` };
  return { ok: true, message: `El cubo hace un par de 39,2 N·m y la manivela lo iguala con ${hand(s)} N. En ${n(turns(s))} vueltas se hacen los mismos 2352 J que subiéndolo a mano.` };
}

type State = Well & { checked: boolean };
const INITIAL: State = { crank: 0, drum: 2, checked: false };

function Volante({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={r} fill="none" stroke={TPAL.steelStroke} strokeWidth={9} />
      <path d={`M${x - r + 4},${y} H${x + r - 4}`} stroke={TPAL.steelStroke} strokeWidth={6} />
      <circle cx={x} cy={y} r={11} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.4} />
    </g>
  );
}

function CoupleScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Dos fuerzas iguales y contrarias hacen girar un volante" : "Con el doble de separación, el par es el doble"}>
      {() =>
        (beat === 0 ? [[210, 90]] : [[118, 50], [334, 100]]).map(([x, r]) => {
          const y = 140;
          return (
            <g key={r}>
              <Volante x={x} y={y} r={r} />
              <ForceArrow x1={x - r} y1={y + 26} x2={x - r} y2={y - 48} color={TPAL.warn} width={5} />
              <ForceArrow x1={x + r} y1={y - 26} x2={x + r} y2={y + 48} color={TPAL.warn} width={5} />
              {beat === 0 && (
                <>
                  <T x={x - r - 20} y={y - 24} size={24} bold color={TPAL.warn}>
                    F
                  </T>
                  <T x={x + r + 20} y={y + 36} size={24} bold color={TPAL.warn}>
                    F
                  </T>
                </>
              )}
              <Cota x1={x - r} y1={262} x2={x + r} y2={262} text={beat === 0 ? "d" : r === 50 ? "d" : "2 d"} tx={x} ty={290} size={23} color={TPAL.blueprint} />
              {beat > 0 && (
                <T x={x} y={24} size={22} bold color={TPAL.accent}>
                  {r === 50 ? "par: M" : "par: 2 M"}
                </T>
              )}
            </g>
          );
        })
      }
    </Lienzo>
  );
}

function AngleScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Al girar un ángulo θ, el borde recorre θ por r" : "Una rueda de 25 cm de radio recorre 1000 m y gira 4000 radianes"}>
      {() =>
        beat === 0 ? (
          <>
            <circle cx={220} cy={164} r={108} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={2.6} pointerEvents="none" />
            <path d="M220,164 L328,164 A108,108 0 0 0 274,70.5 Z" fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2.4} strokeLinejoin="round" pointerEvents="none" />
            <path d="M328,164 A108,108 0 0 0 274,70.5" fill="none" stroke={TPAL.warn} strokeWidth={6} pointerEvents="none" />
            <T x={256} y={146} size={24} bold color={TPAL.accent}>
              θ
            </T>
            <T x={276} y={188} size={22} bold>
              r
            </T>
            <T x={330} y={100} size={23} bold color={TPAL.warn} anchor="start">
              arco: θ r
            </T>
          </>
        ) : (
          <>
            <Suelo x1={30} x2={450} y={210} />
            {[92, 388].map((x) => (
              <g key={x} pointerEvents="none">
                <circle cx={x} cy={164} r={44} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={10} />
                <circle cx={x} cy={164} r={6} fill={TPAL.steelStroke} />
              </g>
            ))}
            <Turn cx={92} cy={164} r={64} from={-140} to={-30} color={TPAL.accent} width={3.4} />
            <Cota x1={92} y1={242} x2={388} y2={242} text="1000 m" tx={240} ty={270} color={TPAL.blueprint} size={22} />
            <T x={240} y={132} size={24} bold color={TPAL.accent}>
              4000 rad
            </T>
            <T x={240} y={164} size={19} color={TPAL.muted}>
              637 vueltas
            </T>
            <T x={92} y={72} size={21} bold color={TPAL.warn}>
              500 N·m
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function ContactScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "El par de 500 N·m empuja el suelo con 2000 N" : "Par por ángulo y fuerza por recorrido dan el mismo trabajo"}>
      {() =>
        beat === 0 ? (
          <>
            <Suelo x1={40} x2={440} y={246} />
            <g pointerEvents="none">
              <circle cx={200} cy={150} r={86} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={18} />
              <circle cx={200} cy={150} r={8} fill={TPAL.steelStroke} />
            </g>
            <Turn cx={200} cy={150} r={44} from={-150} to={60} color={TPAL.accent} width={4} />
            <Cota x1={310} y1={150} x2={310} y2={245} text="0,25 m" tx={322} ty={204} anchor="start" size={21} />
            <ForceArrow x1={200} y1={244} x2={296} y2={244} color={TPAL.warn} width={5} />
            <T x={226} y={288} size={23} bold color={TPAL.warn}>
              2000 N
            </T>
            <T x={200} y={40} size={22} bold color={TPAL.accent}>
              par: 500 N·m
            </T>
          </>
        ) : (
          [
            ["en el eje", "500 N·m por 4000 rad", TPAL.accent],
            ["en el suelo", "2000 N por 1000 m", TPAL.warn],
          ].map(([where, what, color], k) => (
            <g key={where}>
              <rect x={50} y={40 + k * 122} width={236} height={86} rx={8} fill="#ffffff" stroke={color} strokeWidth={2.4} pointerEvents="none" />
              <T x={168} y={72 + k * 122} size={20} color={TPAL.muted}>
                {where}
              </T>
              <Ts x={168} y={106 + k * 122} size={21} bold color={color}>
                {what}
              </Ts>
              <ForceArrow x1={292} y1={83 + k * 122} x2={344} y2={k ? 160 : 128} color={TPAL.steelStroke} width={3} />
              {k === 0 && (
                <T x={400} y={151} size={25} bold color={TPAL.ok}>
                  2 MJ
                </T>
              )}
            </g>
          ))
        )
      }
    </Lienzo>
  );
}

function WellScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { crank, drum, checked } = state;
  const ok = checkWell(state).ok;
  const [cx, cy, k] = [108, 116, 2];
  const [arm, r] = [CRANK[crank] * k, DRUM[drum] * k];
  const hits = CRANK[crank] > MAX_CRANK;
  const up = checked && ok ? 68 : 0;
  // Una manivela de más de 37 cm da en el brocal antes de completar la vuelta.
  const [hx, hy] = checked && hits ? [cx - 30, 186] : [cx - arm, cy];
  const color = checked && hits ? TPAL.warn : TPAL.copperMid;
  return (
    <Lienzo label={`Torno de pozo con manivela de ${CRANK[crank]} cm y tambor de ${DRUM[drum]} cm`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Torno de un pozo" />
          <g strokeLinejoin="round" pointerEvents="none">
            <path d={`M20,190 H${cx + 2} V206 H20 Z M184,190 H228 V206 H184 Z`} fill={TPAL.stoneMid} stroke={TPAL.stoneStroke} strokeWidth={2} />
            <path d="M36,206 V282 M212,206 V282" stroke={TPAL.stoneStroke} strokeWidth={2.4} />
            <path d={`M${cx + r},${cy} V${222 - up}`} stroke={TPAL.woodStroke} strokeWidth={2.6} />
            <path d={`M${cx + r - 18},${226 - up} H${cx + r + 18} L${cx + r + 13},${258 - up} H${cx + r - 13} Z`} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} />
            <path d={`M${cx - 26},190 L${cx - 4},${cy} L${cx + 6},190`} fill="none" stroke={TPAL.woodDark} strokeWidth={6} />
            <circle cx={cx} cy={cy} r={r} fill={TPAL.woodMid} stroke={TPAL.woodStroke} strokeWidth={2.4} />
            <path d={`M${cx},${cy} L${hx},${hy}`} stroke={color} strokeWidth={7} strokeLinecap="round" />
            <circle cx={hx} cy={hy} r={6} fill={TPAL.ink} />
          </g>
          <Cota x1={cx - arm} y1={cy - 46} x2={cx} y2={cy - 46} text={`${CRANK[crank]} cm`} tx={cx - arm / 2} ty={cy - 56} size={16} color={TPAL.muted} />
          <T x={cx + r + 26} y={up ? 172 : 248} size={16} bold anchor="start">
            40 kg
          </T>
          <T x={122} y={308} size={18} bold color={checked ? (ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {!checked ? "cubo a 6 m" : hits ? "la manivela no gira" : `la mano hace ${hand(state)} N`}
          </T>
          <Mandos
            filas={[
              ["Manivela; cm", "manivela", CRANK.map(String), crank, (i) => change({ crank: i })],
              ["Radio del tambor; cm", "tambor", DRUM.map(String), drum, (i) => change({ drum: i })],
            ]}
            title="Subida"
            rows={[
              ["Mano: hasta 150 N", checked ? `${hand(state)} N` : "sin probar", mark(checked, hand(state) <= MAX_F)],
              ["Hasta 12 vueltas", checked ? n(turns(state)) : "sin probar", mark(checked, turns(state) <= MAX_TURNS)],
              ["Manivela: hasta 35 cm", checked ? `${CRANK[crank]} cm` : "sin probar", mark(checked, !hits)],
            ]}
            badge={checked ? (ok ? "cubo arriba" : "torno rechazado") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "par de fuerzas",
    title: "Empujar para girar",
    say: "Un par no mueve el centro del cuerpo de su sitio: solo lo hace girar.",
    doubt: ["¿N·m no es lo mismo que julio?", "La unidad coincide, pero la magnitud no. El momento es un vector, perpendicular al plano de giro; el trabajo es solo un número."],
    steps: [
      <div key="a">
        <p>Dos fuerzas iguales, paralelas y contrarias forman un <strong>par</strong>. Su momento mide el esfuerzo de giro.</p>
        <Formula tex="M=F\,d" />
      </div>,
      <p key="b">Con las mismas fuerzas, un volante el doble de grande da el <strong>doble de par</strong>.</p>,
    ],
    scene: (beat) => <CoupleScene beat={beat} />,
  },
  {
    eyebrow: "trabajo de rotación",
    title: "Par por ángulo",
    say: "Una vuelta entera son 2π radianes, unos 6,28.",
    steps: [
      <div key="a">
        <p>En un giro, el trabajo es el par por el ángulo. El ángulo va en <strong>radianes</strong>: así el arco es θ&nbsp;r.</p>
        <Formula tex="W=M\,\theta" />
      </div>,
      <div key="b">
        <p>Una rueda de 0,25&nbsp;m de <strong>radio</strong> avanza 1000&nbsp;m con un par de 500&nbsp;N·m.</p>
        <Formula tex="\theta=\frac{1000}{0{,}25}=4000\ \text{rad}" />
        <Formula tex="W=500\cdot 4000=2\cdot 10^6\ \text{J}" />
      </div>,
    ],
    scene: (beat) => <AngleScene beat={beat} />,
  },
  {
    eyebrow: "del par a la fuerza",
    title: "La rueda empuja el suelo",
    say: "La rueda empuja el suelo hacia atrás, y el suelo empuja la rueda hacia delante.",
    steps: [
      <div key="a">
        <p>El par del eje llega al asfalto como una <strong>fuerza</strong>. Cuanto menor es el radio, mayor es la fuerza.</p>
        <Formula tex="F=\frac{M}{r}=\frac{500}{0{,}25}=2000\ \text{N}" />
      </div>,
      <div key="b">
        <p>Contado como giro o como avance, el <strong>trabajo</strong> es el mismo.</p>
        <Note tone="purple">Par por ángulo equivale a fuerza por recorrido.</Note>
      </div>,
    ],
    scene: (beat) => <ContactScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "torno de un pozo",
  title: "Pocas vueltas y poca fuerza",
  say: "La manivela y el tambor giran juntos: los dos soportan el mismo par.",
  pista: "El par del cubo es su peso por el radio del tambor. Divídelo entre la manivela.",
  lead: <>Elige la manivela y el tambor para subir 40&nbsp;kg desde 6&nbsp;m con 150&nbsp;N o menos y 12 vueltas como mucho.</>,
  hint: "El cubo pesa 392 N. Junto al brocal caben 35 cm de manivela.",
  action: "Girar la manivela",
  scene: (state, change) => <WellScene state={state} change={change} />,
};

export default function L47Par() {
  return <Leccion2 id="tec2b-47" title="Trabajo de rotación y par" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { crank: 3, drum: 3 })} check={checkWell} hojas={HOJAS} reto={RETO} />;
}
