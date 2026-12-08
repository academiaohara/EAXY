"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Arrow } from "../fq2/fuerzas";
import { num } from "../fq2/movimiento";
import { Card } from "./piezas";
import { Fuse, PAPER } from "./circuitos";

/** Tecnología 1.º ESO · 06 Iniciación a la electricidad · 7. Seguridad eléctrica. */

/** Reto: elegir el fusible de una línea con una lámpara (0,5 A), un ordenador (1,5 A) y una estufa (8 A),
 *  hecha con un cable que aguanta 12 A. El fusible no debe saltar con 10 A ni dejar pasar más de 12 A: 10 A. */
export const FUSES = [6, 10, 16, 20] as const;
export const LOADS = [
  { name: "lámpara", amps: 0.5 },
  { name: "ordenador", amps: 1.5 },
  { name: "estufa", amps: 8 },
] as const;
export const CABLE = 12;
export const TOTAL = LOADS.reduce((a, l) => a + l.amps, 0);

type State = { fuse: number; checked: boolean };
const INITIAL: State = { fuse: 3, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { fuse: typeof s.fuse === "number" && Number.isInteger(s.fuse) && s.fuse >= 0 && s.fuse < FUSES.length ? s.fuse : 3, checked: s.checked === true };
};

export function checkFuse(amps: number) {
  if (amps < TOTAL) return { ok: false, message: `Con todo encendido pasan 0,5 + 1,5 + 8 = 10 A. Un fusible de ${amps} A salta sin que haya ninguna avería.` };
  if (amps > CABLE) return { ok: false, message: `El cable aguanta 12 A. Con un fusible de ${amps} A, una sobrecarga de 14 A calentaría el cable sin que el fusible saltara.` };
  return { ok: true, message: "Conseguido: un fusible de 10 A aguanta los 0,5 + 1,5 + 8 = 10 A de los tres aparatos y salta antes de que el cable pase de sus 12 A." };
}

export default function L44Seguridad() {
  const [state, setState] = useNotebookState("tec1-44", INITIAL, validate);
  const amps = FUSES[state.fuse];
  const result = state.checked ? checkFuse(amps) : null;
  const solved = result?.ok === true;
  const blown = amps < TOTAL;
  const next = () => setState((s) => ({ fuse: (s.fuse + 1) % FUSES.length, checked: false }));
  const line = blown ? C.muted : solved ? C.tangent : C.ink;

  const pages: NotebookPage[] = [
    {
      title: "Por qué es peligrosa",
      beats: 2,
      tutor: {
        say: ["El cuerpo conduce la corriente: si cierra un circuito, la corriente pasa por él."],
        doubts: [{ id: "112", label: "¿Qué hago si alguien recibe una descarga?", message: "No lo toques. Corta la corriente y llama al 112; si no puedes cortarla, sepáralo con algo aislante y seco, como un palo de madera." }],
      },
    },
    {
      title: "Dispositivos de protección",
      beats: 3,
      tutor: {
        say: ["Cada dispositivo vigila un peligro distinto: demasiada corriente o una fuga."],
        doubts: [{ id: "salta", label: "¿Por qué salta el automático?", message: "Por una sobrecarga (demasiados aparatos a la vez) o por un cortocircuito. Se rearma subiendo la palanca." }],
      },
    },
    {
      title: "Elige el fusible",
      done: solved,
      tutor: {
        say: ["Cambia el fusible de la línea y mira qué pasa."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Suma lo que consumen los tres aparatos. El fusible debe aguantar eso y no más de lo que aguanta el cable." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-44" title="Seguridad eléctrica" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · el cuerpo también conduce">Por qué es peligrosa</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si una persona toca dos puntos con distinta tensión, la corriente pasa por su cuerpo. Unas decenas de miliamperios bastan para causar daños graves.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La red de casa (230 V) es peligrosa; las pilas de clase (1,5 V o 4,5 V) no. El agua y la humedad multiplican el riesgo.</p>
                    <Note tone="blue">Los montajes de clase se hacen siempre con pilas, nunca con la red.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La corriente pasa por la mano y el cuerpo hasta el suelo">
                    <circle cx={240} cy={70} r={20} fill={PAPER} stroke={C.ink} strokeWidth={1.8} />
                    <path d="M240,90 L240,190 M240,190 L215,270 M240,190 L265,270 M240,115 L300,90 M240,115 L190,150" fill="none" stroke={C.ink} strokeWidth={3} strokeLinecap="round" />
                    <rect x={300} y={70} width={60} height={40} rx={4} fill={`${C.muted}33`} stroke={C.ink} />
                    <text x={330} y={95} textAnchor="middle" fontSize={12} fill={C.ink}>
                      230 V
                    </text>
                    <line x1={120} x2={360} y1={272} y2={272} stroke={C.ink} />
                    <Arrow x1={296} y1={96} x2={248} y2={120} color={C.derivative} width={2} />
                    <Arrow x1={242} y1={140} x2={242} y2={185} color={C.derivative} width={2} />
                    <Arrow x1={250} y1={205} x2={262} y2={262} color={C.derivative} width={2} />
                    {beat >= 1 && <Card x={100} y={60} w={130} h={44} label="1,5 V · 4,5 V" sub="seguro" color={C.tangent} />}
                    {beat >= 1 && <Card x={100} y={130} w={130} h={44} label="230 V" sub="peligroso" color={C.derivative} />}
                    {beat >= 1 && <Card x={390} y={200} w={130} h={44} label="agua" sub="más riesgo" color={C.curve} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · fusible, automático, diferencial">Dispositivos de protección</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Fusible: un hilo fino que se funde si pasa más corriente de la que aguanta. Después hay que cambiarlo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Magnetotérmico («el automático»): corta la corriente si hay sobrecarga o cortocircuito, y se vuelve a subir.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Diferencial: corta si detecta una fuga, por ejemplo la corriente que pasa por una persona. La toma de tierra lleva esas fugas al suelo.</p>
                    <Note tone="blue">Nunca se repara nada de la red sin cortar la corriente.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fusible, interruptor magnetotérmico e interruptor diferencial">
                    <Card x={240} y={60} w={260} h={52} label="fusible" sub="se funde con demasiada corriente" color={C.secant} />
                    {beat >= 1 && <Card x={240} y={150} w={260} h={52} label="magnetotérmico" sub="sobrecarga o cortocircuito" color={C.curve} />}
                    {beat >= 2 && <Card x={240} y={240} w={260} h={52} label="diferencial" sub="fuga por una persona" color={C.tangent} />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Elige el fusible</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una línea de casa alimenta una lámpara, un ordenador y una estufa, todos encendidos a la vez. Su cable aguanta 12 A. Elige el fusible que deja funcionar todo y protege el cable.</p>
                <p className="nb-caption">Pulsa el fusible para cambiarlo por otro.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: fusible de una línea con tres aparatos">
                  <rect x={20} y={70} width={70} height={60} rx={4} fill={`${C.muted}22`} stroke={C.ink} />
                  <text x={55} y={104} textAnchor="middle" fontSize={11} fill={C.ink}>
                    cuadro
                  </text>
                  <line x1={90} x2={124} y1={100} y2={100} stroke={line} strokeWidth={2} />
                  <line x1={156} x2={440} y1={100} y2={100} stroke={line} strokeWidth={2} />
                  <g role="button" tabIndex={0} aria-label={`fusible: ${amps} A`} onClick={next} onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      next();
                    }
                  }} style={{ cursor: "pointer" }}>
                    <rect x={118} y={78} width={44} height={44} fill="transparent" />
                    <Fuse x={140} y={100} blown={blown} color={solved ? C.tangent : C.ink} />
                    <text x={140} y={70} textAnchor="middle" fontSize={13} fill={blown ? C.derivative : C.ink}>
                      {`${amps} A`}
                    </text>
                  </g>
                  {LOADS.map((l, k) => {
                    const x = 230 + k * 95;
                    return (
                      <g key={l.name}>
                        <line x1={x} x2={x} y1={100} y2={170} stroke={line} strokeWidth={2} />
                        <rect x={x - 36} y={170} width={72} height={40} rx={6} fill={blown ? PAPER : `${C.secant}22`} stroke={C.ink} />
                        <text x={x} y={194} textAnchor="middle" fontSize={11} fill={C.ink}>
                          {l.name}
                        </text>
                        <text x={x} y={228} textAnchor="middle" fontSize={11} fill={C.muted}>
                          {`${num(l.amps)} A`}
                        </text>
                      </g>
                    );
                  })}
                  <text x={300} y={88} textAnchor="middle" fontSize={11} fill={C.muted}>
                    cable: aguanta 12 A
                  </text>
                  <text x={240} y={272} textAnchor="middle" fontSize={12} fill={blown ? C.derivative : C.ink}>
                    {blown ? "el fusible ha saltado: todo apagado" : "todo funciona"}
                  </text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
