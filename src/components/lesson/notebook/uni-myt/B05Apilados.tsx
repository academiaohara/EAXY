"use client";

import { DraggablePoint, Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Leccion, enRango } from "../uni-alg/hojas";
import { FlechaPx, Lienzo, T } from "./dibujo";
import { Bloque, FZ, Fuerza, PuntoPx, Superficie } from "./escenas";
import { B05_DOUBTS } from "./tema2-dudas";
import { LEVEL, R5, checkR5, fuerzaMaxima } from "./tema2";

/** Mecánica y Termodinámica · Tema 2 · 5. Bloques apilados y cuñas. */

type State = { F: number; checked: boolean };
const INITIAL: State = { F: R5.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { F: enRango(s.F, R5.min, R5.max, R5.step) ? s.F : R5.initial, checked: s.checked === true };
};

function ContactoFigure({ beat }: { beat: number }) {
  if (beat === 0)
    return (
      <Lienzo label="Un bloque apoyado sobre otro del que se tira">
        <Superficie x1={30} y1={250} x2={450} y2={250} />
        <Bloque p={[210, 250]} w={170} h={80} label="M" />
        <Bloque p={[210, 170]} w={100} h={60} label="m" color={CAL.p} />
        <Fuerza p={[295, 210]} v={[96, 0]} color={FZ.T} label="F" off={[16, 6]} />
      </Lienzo>
    );
  return (
    <Lienzo label="Diagramas separados: el rozamiento y la normal aparecen en los dos bloques con sentidos contrarios">
      <Bloque p={[130, 190]} w={100} h={60} label="m" color={CAL.p} />
      <Fuerza p={[104, 130]} v={[0, -62]} color={FZ.N} label="N₁" off={[-20, 10]} />
      <Fuerza p={[156, 190]} v={[0, 62]} color={FZ.P} label="mg" off={[24, 0]} />
      <Fuerza p={[136, 184]} v={[88, 0]} color={FZ.R} label="F_r" off={[-6, 24]} />
      <Bloque p={[356, 190]} w={150} h={80} label="M" />
      <Fuerza p={[404, 46]} v={[0, 62]} color={FZ.N} label="N₁" off={[20, -36]} />
      <Fuerza p={[372, 104]} v={[-92, 0]} color={FZ.R} label="F_r" off={[-4, -12]} />
      <Fuerza p={[431, 150]} v={[40, 0]} color={FZ.T} label="F" off={[-14, -14]} />
      <Fuerza p={[316, 254]} v={[0, -62]} color={FZ.N} label="N₂" off={[-22, 48]} />
      <Fuerza p={[392, 190]} v={[0, 62]} color={FZ.P} label="Mg" off={[24, 0]} />
    </Lienzo>
  );
}

function JuntosFigure({ beat }: { beat: number }) {
  const dx = beat === 0 ? 0 : -58;
  return (
    <Lienzo label="Si la fuerza es pequeña los bloques van juntos; si es grande, el de arriba se queda atrás">
      <Superficie x1={30} y1={250} x2={450} y2={250} />
      {beat > 0 && <Bloque p={[210, 170]} w={90} h={60} dashed color={CAL.muted} />}
      <Bloque p={[210, 250]} w={210} h={80} label="M" />
      <Bloque p={[210 + dx, 170]} w={90} h={60} label="m" color={CAL.p} />
      <Fuerza p={[315, 210]} v={[beat === 0 ? 56 : 104, 0]} color={FZ.T} label="F" off={[16, 6]} />
      <Fuerza p={[180 + dx, 86]} v={[60, 0]} color={FZ.a} label={beat === 0 ? "a" : "a₁"} off={[18, 6]} />
      {beat > 0 && <Fuerza p={[250, 146]} v={[104, 0]} color={FZ.a} label="a₂" off={[20, 6]} />}
      <T x={240} y={306} size={19} bold color={CAL.muted}>{beat === 0 ? "misma aceleración" : "el de arriba se queda atrás"}</T>
    </Lienzo>
  );
}

/** Cuña de altura 60 a la izquierda que se mete bajo un bloque apoyado en una pared. */
function CunaFigure({ beat }: { beat: number }) {
  if (beat === 0)
    return (
      <Lienzo label="Una cuña empujada en horizontal levanta un bloque apoyado en la pared">
        <Superficie x1={60} y1={262} x2={380} y2={262} />
        <Superficie x1={350} y1={40} x2={350} y2={262} lado={-1} />
        <polygon points="130,262 130,196 350,262" fill="#fde68a" stroke={CAL.ink} strokeWidth={1.8} strokeLinejoin="round" />
        <polygon points="200,217 349,261 349,96 200,96" fill="#dbeafe" stroke={CAL.f} strokeWidth={1.8} strokeLinejoin="round" />
        <T x={276} y={172} size={20} bold>P</T>
        <T x={286} y={256} size={16} bold>α</T>
        <Fuerza p={[50, 232]} v={[78, 0]} color={FZ.T} label="F" off={[-44, -12]} />
      </Lienzo>
    );
  const u = [0.287, 0.958] as const;
  return (
    <Lienzo label="Diagramas separados de la cuña y del bloque, sin rozamiento">
      <polygon points="60,232 60,166 280,232" fill="#fde68a" stroke={CAL.ink} strokeWidth={1.8} strokeLinejoin="round" />
      <Fuerza p={[6, 210]} v={[52, 0]} color={FZ.T} label="F" off={[-32, -12]} />
      <Fuerza p={[120 + u[0] * 90, 184 - u[1] * 90]} v={[-u[0] * 90, u[1] * 90]} color={FZ.N} label="N" off={[38, -66]} />
      <Fuerza p={[110, 294]} v={[0, -60]} color={FZ.N} label="N_s" off={[24, 54]} />
      <polygon points="300,185 420,220 420,96 300,96" fill="#dbeafe" stroke={CAL.f} strokeWidth={1.8} strokeLinejoin="round" />
      <Fuerza p={[360, 150]} v={[0, 128]} color={FZ.P} label="P" off={[18, 0]} />
      <Fuerza p={[340 - u[0] * 84, 197 + u[1] * 84]} v={[u[0] * 84, -u[1] * 84]} color={FZ.N} label="N" off={[-34, 70]} />
      <Fuerza p={[474, 140]} v={[-52, 0]} color={FZ.N} label="N_p" off={[32, -14]} />
    </Lienzo>
  );
}

const PXN = 5;
const X0 = 230;

function RetoFigure({ F, checked, solved, onChange }: { F: number; checked: boolean; solved: boolean; onChange: (v: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  const resbala = checked && F > fuerzaMaxima();
  return (
    <Lienzo label="Reto: elegir la mayor fuerza con la que los dos bloques siguen moviéndose juntos" interactive>
      <Superficie x1={20} y1={250} x2={460} y2={250} />
      <Bloque p={[140, 250]} w={180} h={76} label="3 kg" />
      <Bloque p={[resbala ? 88 : 140, 174]} w={90} h={56} label="2 kg" />
      <FlechaPx x1={X0} y1={212} x2={X0 + F * PXN} y2={212} color={color} width={3.4} />
      <Lectura x={350} y={24} w={106} lines={[`F = ${F} N`]} tone={solved ? "ok" : "neutral"} />
      {checked && <T x={240} y={304} size={19} bold color={resbala ? CAL.bad : CAL.ok}>{resbala ? "el de arriba se queda atrás" : "van juntos"}</T>}
      <PuntoPx p={[X0, 212]} />
      <DraggablePoint
        x={X0 + F * PXN}
        y={212}
        label={`Fuerza: ${F} N`}
        color={color}
        step={PXN * R5.step}
        onMove={(mx) => {
          const next = Math.min(R5.max, Math.max(R5.min, Math.round((mx - X0) / PXN / R5.step) * R5.step));
          if (next !== F) onChange(next);
        }}
      />
    </Lienzo>
  );
}

export default function B05Apilados() {
  const [state, setState] = useNotebookState("myt2-05", INITIAL, validate);
  const result = state.checked ? checkR5(state.F) : null;
  return (
    <Leccion
      id="myt2-05"
      title="Bloques apilados y cuñas"
      level={LEVEL}
      dudas={B05_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Fuerzas entre dos bloques",
          eyebrow: "la tercera ley, con dibujos separados",
          textos: [
            <p key="a">Tiras del bloque de abajo y el de arriba lo acompaña. Nadie tira del de arriba: lo que lo mueve es el <strong>rozamiento</strong> con el de abajo.</p>,
            <>
              <p>Al separar los bloques, cada fuerza de contacto sale <strong>dos veces</strong>, una en cada bloque y con sentidos contrarios. Sobre el de arriba el rozamiento va hacia delante; sobre el de abajo, hacia atrás.</p>
              <Formula tex={String.raw`N_1 = mg`} />
              <Formula tex={String.raw`N_2 = N_1 + Mg`} />
              <Note tone="red">El suelo sostiene a los dos bloques: su normal no es solo el peso del de abajo.</Note>
            </>,
          ],
          figura: (beat) => <ContactoFigure beat={beat} />,
        },
        {
          titulo: "¿Se mueven juntos?",
          eyebrow: "hasta dónde aguanta el rozamiento",
          textos: [
            <>
              <p>Mientras van juntos son como un solo cuerpo. En un suelo liso:</p>
              <Formula tex={String.raw`F = (M + m)\,a`} />
              <p>El rozamiento que necesita el de arriba es <M tex="F_r = ma" />.</p>
            </>,
            <>
              <p>Ese rozamiento no puede pasar de <M tex="\mu_e mg" />, así que hay una aceleración máxima:</p>
              <Formula tex={String.raw`ma \le \mu_e mg \Rightarrow a_{\max} = \mu_e g`} />
              <Note tone="blue">Si se tira más fuerte, el de arriba resbala. Entonces cada bloque lleva su aceleración y el rozamiento entre ellos es el dinámico.</Note>
            </>,
          ],
          figura: (beat) => <JuntosFigure beat={beat} />,
        },
        {
          titulo: "Cuñas",
          eyebrow: "una fuerza horizontal que levanta un peso",
          textos: [
            <p key="a">La cuña cambia una fuerza horizontal en otra casi vertical. Se resuelve igual: un diagrama para la <strong>cuña</strong> y otro para el <strong>bloque</strong>.</p>,
            <>
              <p>La normal entre los dos es perpendicular a la cara inclinada. Sin rozamiento y en equilibrio:</p>
              <Formula tex={String.raw`N\cos\alpha = P`} />
              <Formula tex={String.raw`F = N\,\mathrm{sen}\,\alpha = P\,\mathrm{tg}\,\alpha`} />
              <Note tone="blue">Con rozamiento, en cada contacto se añade una fuerza paralela a la superficie, contraria al deslizamiento.</Note>
            </>,
          ],
          figura: (beat) => <CunaFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: dos cuerpos en contacto",
        lead: <>Se conocen las masas, los coeficientes y la fuerza aplicada. Se piden las aceleraciones y el rozamiento entre los bloques.</>,
        caption: "Se supone que van juntos y después se comprueba.",
        steps: [
          { tex: String.raw`a = \frac{\sum F_{\text{ext}}}{M + m}`, reason: "Se supone que se mueven juntos y se calcula la aceleración del conjunto, solo con las fuerzas exteriores." },
          { tex: String.raw`F_r = ma`, reason: "Con el diagrama de uno de los bloques se halla el rozamiento que necesita. Se elige el que tenga menos fuerzas." },
          { tex: String.raw`F_r \le \mu_e N_1`, reason: "Se comprueba. Si se cumple, la suposición era buena." },
          { tex: String.raw`F_r = \mu_d N_1 \Rightarrow a_1 \ne a_2`, reason: "Si no se cumple, hay deslizamiento: se pone el rozamiento dinámico y cada bloque tiene su ecuación." },
        ],
      }}
      reto={{
        titulo: "Reto: sin que resbale",
        lead: <>El suelo es liso y entre los bloques <M tex="\mu_e = 0{,}4" />. Tira del de abajo con la <strong>mayor fuerza</strong> con la que los dos siguen juntos.</>,
        caption: "Arrastra la punta de la fuerza (de 2 en 2 N). Toma g = 10 m/s².",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure F={state.F} checked={state.checked} solved={result?.ok === true} onChange={(F) => setState({ F, checked: false })} />,
      }}
    />
  );
}
