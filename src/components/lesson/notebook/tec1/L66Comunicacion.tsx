"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Card } from "./piezas";
import { SvgButton } from "./robot";

/** Tecnología 1.º ESO · 10 Comunicación y difusión de ideas · 1. Comunicación técnica y etiqueta digital. */

/** Reto: montar un correo al profesor que se pueda responder. Cada parte tiene tres versiones; la última de cada una es la buena. */
export const PARTS = [
  { key: "asunto", label: "Asunto", options: ["(sin asunto)", "ayuda", "Duda sobre la práctica 3"] },
  { key: "saludo", label: "Saludo", options: ["(sin saludo)", "Ey", "Buenos días, Marta:"] },
  { key: "pregunta", label: "Pregunta", options: ["NO ME SALE NADA!!!", "Lo de ayer no me sale.", "¿El listón mide 50 cm o 60 cm?"] },
] as const;

type Choice = [number, number, number];
type State = { pick: Choice; checked: boolean };
const INITIAL: State = { pick: [0, 0, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.pick) && s.pick.length === 3 && s.pick.every((v) => v === 0 || v === 1 || v === 2);
  return { pick: ok ? (s.pick as Choice) : INITIAL.pick, checked: s.checked === true };
};

const WHY = [
  ["Sin asunto, el correo se pierde entre los demás.", "«ayuda» no dice de qué va el correo."],
  ["Empezar sin saludo resulta brusco.", "«Ey» es demasiado informal para escribir a un profesor."],
  ["Escribir todo en mayúsculas se lee como un grito, y no dice qué falla.", "«Lo de ayer» no dice qué falla: no se puede responder."],
];

export function checkEmail(pick: readonly number[]) {
  const k = pick.findIndex((v) => v !== 2);
  if (k === -1) return { ok: true, message: "Conseguido: asunto claro, saludo educado y una pregunta concreta que se responde con una medida." };
  return { ok: false, message: `${PARTS[k].label}: ${WHY[k][pick[k]]}` };
}

export default function L66Comunicacion() {
  const [state, setState] = useNotebookState("tec1-66", INITIAL, validate);
  const result = state.checked ? checkEmail(state.pick) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Hablar y escribir con precisión",
      beats: 2,
      tutor: {
        say: ["Un mensaje técnico tiene que permitir que otra persona fabrique lo mismo sin preguntarte nada."],
        doubts: [{ id: "vocabulario", label: "¿Tanto importa la palabra exacta?", message: "Sí: atornillar no es clavar, y resistencia no es dureza. Una palabra mal elegida cambia la pieza." }],
      },
    },
    {
      title: "La netiqueta",
      beats: 2,
      tutor: {
        say: ["La netiqueta son las normas de educación cuando nos comunicamos en línea."],
        doubts: [{ id: "reenviar", label: "¿Qué tiene de malo reenviar algo?", message: "Si es falso, lo difundes tú también. Y si sale otra persona, necesitas su permiso." }],
      },
    },
    {
      title: "Un correo que se pueda responder",
      done: solved,
      tutor: {
        say: ["Quien lee tu correo no sabe lo que tú sabes: dale todo lo que necesita para contestar."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Piensa si tu profesora podría contestar con una sola frase sin preguntarte nada." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-66" title="Comunicación técnica y etiqueta digital" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · qué, cuánto y cómo">Hablar y escribir con precisión</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>«Haz la cosa con un poco de madera» no se puede fabricar: no dice qué pieza, cuántas ni de qué medida.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un mensaje técnico usa el vocabulario adecuado, da datos con unidades y sigue un orden: objetivo, materiales, pasos y resultado. Y se acompaña de un dibujo.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un mensaje vago y uno técnico con su dibujo">
                    <Card x={240} y={44} w={380} h={40} label="«Haz la cosa con un poco de madera»" color={C.derivative} />
                    {beat >= 1 && (
                      <>
                        <Card x={240} y={110} w={380} h={40} label="«Corta 4 listones de pino de 50 cm»" color={C.tangent} />
                        {[0, 1, 2, 3].map((k) => (
                          <rect key={k} x={90} y={160 + k * 26} width={300} height={14} rx={2} fill={`${C.secant}33`} stroke={C.secant} />
                        ))}
                        <line x1={90} x2={390} y1={276} y2={276} stroke={C.ink} />
                        <line x1={90} x2={90} y1={270} y2={282} stroke={C.ink} />
                        <line x1={390} x2={390} y1={270} y2={282} stroke={C.ink} />
                        <text x={240} y={296} textAnchor="middle" fontSize={12} fill={C.ink}>
                          50 cm
                        </text>
                        <text x={400} y={210} fontSize={12} fill={C.secant}>
                          × 4
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · normas de convivencia en línea">La netiqueta</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Respeto: se debate con argumentos, sin insultos ni burlas. Claridad: asunto explícito, saludo y despedida, y nada de escribir todo en mayúsculas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Privacidad: pide permiso antes de compartir fotos o datos de otros. Comprueba lo que reenvías y respeta los horarios y los canales de cada grupo.</p>
                    <Note tone="blue">Escribe como si la otra persona estuviera delante.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Normas de la netiqueta">
                    <Card x={130} y={90} w={190} h={56} label="respeto" sub="argumentos, no insultos" color={C.curve} />
                    <Card x={350} y={90} w={190} h={56} label="claridad" sub="asunto, saludo, sin GRITOS" color={C.tangent} />
                    {beat >= 1 && <Card x={130} y={210} w={190} h={56} label="privacidad" sub="pide permiso" color={C.secant} />}
                    {beat >= 1 && <Card x={350} y={210} w={190} h={56} label="verificar" sub="antes de reenviar" color={C.point} />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Un correo que se pueda responder</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">No sabes qué medida tiene el listón de la práctica 3. Escribe a tu profesora, Marta, un correo que pueda contestar sin pedirte más datos.</p>
                <p className="nb-caption">Pulsa cada parte del correo para cambiarla. El correo se reescribe al momento.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: partes de un correo a la profesora">
                  <rect x={20} y={14} width={440} height={180} rx={8} fill="#fffef7" stroke={solved ? C.tangent : C.ink} strokeWidth={solved ? 2 : 1} />
                  <text x={34} y={40} fontSize={11} fill={C.muted}>
                    Para: profesora de Tecnología
                  </text>
                  <line x1={20} x2={460} y1={52} y2={52} stroke={`${C.muted}66`} />
                  {PARTS.map((p, k) => (
                    <text key={p.key} x={34} y={78 + k * 40} fontSize={13} fill={state.pick[k] === 0 && k < 2 ? C.muted : C.ink} fontWeight={k === 0 ? 600 : undefined}>
                      {k === 0 ? `Asunto: ${p.options[state.pick[k]]}` : p.options[state.pick[k]]}
                    </text>
                  ))}
                  <text x={34} y={180} fontSize={13} fill={C.ink}>
                    Gracias. Un saludo, Leo
                  </text>
                  {PARTS.map((p, k) => (
                    <SvgButton
                      key={p.key}
                      x={20 + k * 150}
                      y={220}
                      w={140}
                      h={30}
                      label={`cambiar ${p.label.toLowerCase()}`}
                      aria={`${p.key}: ${p.options[state.pick[k]]}`}
                      onPress={() => setState((s) => ({ pick: s.pick.map((v, i) => (i === k ? (v + 1) % 3 : v)) as Choice, checked: false }))}
                      color={C.curve}
                    />
                  ))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
