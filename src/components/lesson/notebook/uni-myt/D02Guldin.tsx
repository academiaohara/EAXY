"use client";

import { DraggablePoint, Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Lienzo, T } from "./dibujo";
import { Linea } from "./escenas";
import { CentroMasas, Giro, RELLENO } from "./solido";
import { D02_DOUBTS } from "./tema4-dudas";
import { LEVEL, R2, checkR2 } from "./tema4";

/** Mecánica y Termodinámica · Tema 4 · 2. Teoremas de Guldin. */

type State = { c: number; checked: boolean };
const INITIAL: State = { c: R2.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { c: enRango(s.c, R2.min, R2.max, R2.step) ? s.c : R2.initial, checked: s.checked === true };
};

const Eje = ({ x, y1 = 26, y2 = 300 }: { x: number; y1?: number; y2?: number }) => (
  <line x1={x} y1={y1} x2={x} y2={y2} stroke={CAL.bad} strokeWidth={1.8} strokeDasharray="12 4 3 4" />
);

function SuperficieFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Un segmento que gira alrededor de un eje genera la superficie lateral de un tronco de cono">
      {beat >= 1 && (
        <>
          <path d="M160,80 L110,250 A130,26 0 0 0 370,250 L320,80 Z" fill={CAL.f} fillOpacity={0.12} />
          <ellipse cx={240} cy={80} rx={80} ry={16} fill="#eff6ff" stroke={CAL.f} strokeWidth={1.4} />
          <path d="M110,250 A130,26 0 0 0 370,250" fill="none" stroke={CAL.f} strokeWidth={1.4} />
          <path d="M110,250 A130,26 0 0 1 370,250" fill="none" stroke={CAL.f} strokeWidth={1.4} strokeDasharray="5 4" />
          <line x1={160} y1={80} x2={110} y2={250} stroke={CAL.f} strokeWidth={1.4} />
          <ellipse cx={240} cy={165} rx={105} ry={21} fill="none" stroke={CAL.g} strokeWidth={2} strokeDasharray="6 5" />
        </>
      )}
      <Eje x={240} />
      <line x1={320} y1={80} x2={370} y2={250} stroke={CAL.f} strokeWidth={4} />
      <T x={372} y={130} size={19} bold color={CAL.f}>L</T>
      <Linea a={[240, 165]} b={[345, 165]} color={CAL.g} />
      <T x={290} y={beat >= 1 ? 214 : 157} size={19} bold color={CAL.g}>y_C</T>
      <CentroMasas p={[345, 165]} color={CAL.g} />
    </Lienzo>
  );
}

function VolumenFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Un círculo que gira alrededor de un eje exterior genera un toro">
      {beat >= 1 && (
        <>
          <ellipse cx={240} cy={165} rx={170} ry={74} fill={CAL.f} fillOpacity={0.12} stroke={CAL.f} strokeWidth={1.6} />
          <path d="M165,156 Q240,196 315,156" fill="none" stroke={CAL.f} strokeWidth={1.6} />
          <path d="M178,162 Q240,134 302,162" fill="#ffffff" stroke={CAL.f} strokeWidth={1.6} />
          <ellipse cx={240} cy={165} rx={124} ry={44} fill="none" stroke={CAL.g} strokeWidth={2} strokeDasharray="6 5" />
        </>
      )}
      <Eje x={240} />
      <circle cx={364} cy={165} r={42} fill={RELLENO} stroke={CAL.f} strokeWidth={2} />
      <Linea a={[240, 165]} b={[364, 165]} color={CAL.g} />
      <CentroMasas p={[364, 165]} color={CAL.g} />
      <T x={beat >= 1 ? 272 : 282} y={beat >= 1 ? 194 : 157} size={19} bold color={CAL.g}>y_C</T>
      <T x={364} y={150} size={19} bold color={CAL.f}>S</T>
    </Lienzo>
  );
}

function ReversoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Un semicírculo que gira alrededor de su diámetro genera una esfera; de su volumen sale el centro de masas">
      {beat >= 1 && (
        <>
          <circle cx={200} cy={165} r={120} fill={CAL.f} fillOpacity={0.1} stroke={CAL.f} strokeWidth={1.4} strokeDasharray="6 5" />
          <ellipse cx={200} cy={165} rx={120} ry={24} fill="none" stroke={CAL.f} strokeWidth={1.2} strokeDasharray="5 4" />
        </>
      )}
      <path d="M200,45 A120,120 0 0 1 200,285 Z" fill={RELLENO} stroke={CAL.f} strokeWidth={2} />
      <Eje x={200} y1={20} y2={312} />
      <Linea a={[200, 165]} b={[285, 80]} />
      <T x={256} y={92} size={19} bold color={CAL.muted}>R</T>
      <Linea a={[200, 165]} b={[251, 165]} color={CAL.g} />
      <CentroMasas p={[251, 165]} color={CAL.g} />
      <T x={228} y={190} size={19} bold color={CAL.g}>y_C</T>
      {beat >= 1 && <T x={402} y={170} size={19} bold color={CAL.g}>y_C ≈ 0,42 R</T>}
    </Lienzo>
  );
}

const PX = 74;
const EX = 60;
const YC = 160;

function RetoFigure({ c, solved, onChange }: { c: number; solved: boolean; onChange: (v: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  const x = EX + c * PX;
  const [w, h] = [R2.ancho * PX, R2.alto * 52];
  const texto = String(c).replace(".", ",");
  return (
    <Lienzo label="Reto: distancia al eje a la que hay que poner un rectángulo para que genere un volumen dado" interactive>
      <Eje x={EX} y1={36} y2={262} />
      <Giro c={[EX, 40]} r={18} desde={200} hasta={-20} color={CAL.bad} width={2} />
      <line x1={EX} y1={264} x2={EX + 5.6 * PX} y2={264} stroke={CAL.axis} strokeWidth={1.6} />
      {[0, 1, 2, 3, 4, 5].map((k) => (
        <g key={k}>
          <line x1={EX + k * PX} y1={259} x2={EX + k * PX} y2={269} stroke={CAL.axis} strokeWidth={1.6} />
          <T x={EX + k * PX} y={290} size={17} color={CAL.muted}>{k === 5 ? "5 m" : k}</T>
        </g>
      ))}
      <rect x={x - w / 2} y={YC - h / 2} width={w} height={h} fill={RELLENO} stroke={color} strokeWidth={2} />
      <T x={x} y={YC - h / 2 - 10} size={17} bold color={CAL.muted}>1 m</T>
      <T x={x + w / 2 + 8} y={YC + 34} size={17} bold color={CAL.muted} anchor="start">2 m</T>
      <Linea a={[EX, YC]} b={[x, YC]} color={color} />
      <Linea a={[x, YC]} b={[x, 264]} color={color} />
      <Lectura x={330} y={8} w={128} lines={[`y_C = ${texto} m`]} tone={solved ? "ok" : "neutral"} />
      <DraggablePoint
        x={x}
        y={YC}
        label={`Centro del rectángulo a ${texto} m del eje`}
        color={color}
        step={PX * R2.step}
        onMove={(mx) => {
          const next = Math.min(R2.max, Math.max(R2.min, Math.round((mx - EX) / PX / R2.step) * R2.step));
          if (next !== c) onChange(next);
        }}
      />
    </Lienzo>
  );
}

export default function D02Guldin() {
  const [state, setState] = useNotebookState("myt4-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.c) : null;
  return (
    <Leccion
      id="myt4-02"
      title="Teoremas de Guldin"
      level={LEVEL}
      dudas={D02_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Superficie de revolución",
          eyebrow: "una línea que gira",
          textos: [
            <p key="a">Una línea plana de longitud L gira alrededor de un eje de su plano que no la corta. Su centro de masas está a una distancia <M tex="y_C" /> del eje.</p>,
            <>
              <p>El área que genera es la longitud por el <strong>camino del centro</strong>, una circunferencia:</p>
              <Formula tex={String.raw`S_{\text{rev}} = 2\pi\,y_C\,L`} />
            </>,
          ],
          figura: (beat) => <SuperficieFigure beat={beat} />,
        },
        {
          titulo: "Volumen de revolución",
          eyebrow: "una superficie que gira",
          textos: [
            <p key="a">Si lo que gira es una superficie plana de área S, genera un volumen. El eje tampoco puede cortarla; sí puede tocar su borde.</p>,
            <>
              <p>El volumen es el área por el camino de su centro:</p>
              <Formula tex={String.raw`V_{\text{rev}} = 2\pi\,y_C\,S`} />
              <Note tone="red">El centro de una línea y el de la superficie que encierra no son, en general, el mismo punto.</Note>
            </>,
          ],
          figura: (beat) => <VolumenFigure beat={beat} />,
        },
        {
          titulo: "Al revés",
          eyebrow: "del volumen al centro de masas",
          textos: [
            <p key="a">Si el volumen se conoce, el teorema da el centro de masas sin integrar. Un semicírculo que gira alrededor de su diámetro genera una <strong>esfera</strong>.</p>,
            <>
              <Formula tex={String.raw`\frac{4}{3}\pi R^3 = 2\pi\,y_C\,\frac{\pi R^2}{2}`} />
              <Formula tex={String.raw`y_C = \frac{4R}{3\pi}`} />
              <Note tone="blue">Con la superficie de la esfera sale el centro de la semicircunferencia: 2R/π, más lejos del eje.</Note>
            </>,
          ],
          figura: (beat) => <ReversoFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: con los teoremas de Guldin",
        lead: <>Se pide el área o el volumen de un cuerpo de revolución, o el centro de masas de la figura que lo genera.</>,
        caption: "La figura generadora tiene que ser homogénea y plana, y el eje no puede atravesarla.",
        steps: [
          { tex: String.raw`L\ \text{o}\ S`, reason: "Se identifica qué gira: una línea da un área y una superficie da un volumen." },
          { tex: String.raw`y_C`, reason: "Se halla la distancia del centro de masas al eje, si es un dato conocido." },
          { tex: String.raw`V = 2\pi\,y_C\,S`, reason: "Se multiplica por el camino del centro. Con una línea, L en lugar de S." },
          { tex: String.raw`y_C = \frac{V}{2\pi\,S}`, reason: "Si lo que se conoce es el volumen, se despeja la distancia al eje." },
        ],
      }}
      reto={{
        titulo: "Reto: el volumen de un anillo",
        lead: <>Al girar alrededor del eje, este rectángulo de <strong>1 m × 2 m</strong> tiene que generar un volumen de <strong>12π m³</strong>. Colócalo a la distancia adecuada.</>,
        caption: "Arrastra el rectángulo por su centro (de 0,5 en 0,5 m).",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure c={state.c} solved={result?.ok === true} onChange={(c) => setState({ c, checked: false })} />,
      }}
    />
  );
}
