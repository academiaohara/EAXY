"use client";

import type { KeyboardEvent } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Wire } from "./circuito";
import { Persona, Pieza } from "./instrumentos";

/** Física y Química 3.º ESO · 09 Electricidad · 6. Efectos de la corriente, seguridad y uso responsable. */

/** Reto: elegir el fusible para una estufa de 2000 W a 230 V: el más pequeño que aguante su corriente. */
export const FUSES = [5, 10, 16, 25];
export const HEATER_W = 2000;
export const MAINS = 230;

type State = { fuse: number; checked: boolean };
const INITIAL: State = { fuse: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.fuse === "number" && Number.isInteger(s.fuse) && s.fuse >= 0 && s.fuse < FUSES.length;
  return { fuse: ok ? (s.fuse as number) : 0, checked: s.checked === true };
};

/** Corriente (A) que consume un aparato de P vatios a V voltios: I = P / V. */
export const current = (P: number, V = MAINS) => P / V;
/** Corriente (mA) que atraviesa el cuerpo con 230 V y una resistencia de la piel R (Ω). */
export const bodyCurrentMA = (R: number, V = MAINS) => (V / R) * 1000;

export function checkFuse(i: number) {
  const I = current(HEATER_W);
  const f = FUSES[i];
  const best = FUSES.find((x) => x > I);
  if (f === best) return { ok: true, message: `Conseguido: la estufa consume 2000 / 230 ${plainRelation(I, 1)} A. 10 A es el menor calibre de la bandeja que supera esa intensidad.` };
  if (f < I) return { ok: false, message: `La estufa consume 2000 / 230 ${plainRelation(I, 1)} A: un fusible de ${f} A se fundiría en este modelo.` };
  return { ok: false, message: `Un fusible de ${f} A supera esa intensidad, pero en la simulación protege peor frente a sobrecargas pequeñas. Busca el menor calibre que supere la corriente de la estufa.` };
}

export default function L45Seguridad() {
  const [state, setState] = useNotebookState("fq3-45", INITIAL, validate);
  const result = state.checked ? checkFuse(state.fuse) : null;
  const solved = result?.ok === true;
  const f = FUSES[state.fuse];
  const I = current(HEATER_W);
  const blown = f < I;
  const next = () => setState((s) => ({ fuse: (s.fuse + 1) % FUSES.length, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Efectos de la corriente",
      beats: 2,
      tutor: {
        say: ["La corriente eléctrica produce efectos térmicos, luminosos, magnéticos, químicos y sobre el cuerpo humano."],
        doubts: [{ id: "peligro", label: "¿Qué hace peligrosa una descarga?", message: "La intensidad que atraviesa el cuerpo, su recorrido y lo que dura. Con la piel mojada, la resistencia baja muchísimo." }],
      },
    },
    {
      title: "Protecciones",
      beats: 2,
      tutor: {
        say: ["Las instalaciones llevan protecciones que cortan o desvían la corriente peligrosa."],
        doubts: [{ id: "112", label: "¿Y si alguien se electrocuta?", message: "Primero, cortar la corriente; nunca tocar a la persona mientras siga en contacto. Después, llamar al 112." }],
      },
    },
    {
      title: "Elige el fusible",
      done: solved,
      tutor: {
        say: ["Una estufa de 2000 W se enchufa a 230 V. Elige el fusible más pequeño que la aguante."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Calcula la corriente con P = V · I. El fusible tiene que ser algo mayor, pero no mucho más." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-45" title="Efectos de la corriente, seguridad y uso responsable" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; lo que hace la corriente">Efectos de la corriente</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Térmico</strong> (estufa), <strong>luminoso</strong> (bombilla), <strong>magnético</strong> (motor, timbre) y <strong>químico</strong> (carga de una batería).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Fisiológico</strong>: con 230 V, la piel seca (≈ 100 000 Ω) deja pasar 2,3 mA; la piel mojada (≈ 1000 Ω), 230 mA: cien veces más.</p>
                    <Formula tex="I = \dfrac{V}{R}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Corriente que atraviesa el cuerpo con la piel seca y mojada">
                    <rect x={24} y={20} width={432} height={276} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                    <text x={240} y={46} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.ink}>
                      Corriente a 230 V · ejemplo simplificado
                    </text>

                    <g pointerEvents="none">
                      <Persona x={68} y={194} w={30} h={46} />
                    </g>
                    <line x1={110} x2={428} y1={246} y2={246} stroke={C.ink} strokeWidth={1.5} />
                    <text x={120} y={140} fontSize={14} fill={C.muted}>I = V / R</text>

                    <rect x={156} y={246 - 1.61} width={60} height={1.61} fill={C.curve} />
                    <text x={186} y={270} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.curve}>
                      piel seca · 2,3 mA
                    </text>

                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <rect x={300} y={246 - 161} width={60} height={161} rx={4} fill={`${C.derivative}66`} stroke={C.derivative} strokeWidth={1.3} />
                      <rect x={290} y={56} width={80} height={22} rx={8} fill={`${C.derivative}18`} />
                      <text x={330} y={71} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.derivative}>
                        ×100
                      </text>
                      <text x={330} y={270} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.derivative}>
                        piel mojada · 230 mA
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; cortar a tiempo">Protecciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Fusible</strong> y <strong>magnetotérmico</strong>: cortan si la intensidad es excesiva (cortocircuito o demasiados aparatos).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Diferencial</strong>: corta si detecta una fuga de unos 30 mA, para proteger a las personas. La <strong>toma de tierra</strong> desvía las fugas de las carcasas.</p>
                    <Note tone="red">Nunca toques enchufes con las manos mojadas ni repares nada sin desenchufar.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fusible entero y fusible fundido">
                    {/* Tarjeta fusible entero */}
                    <rect x={26} y={44} width={200} height={176} rx={12} fill="#fffef7" stroke={C.tangent} strokeWidth={1.4} />
                    <line x1={54} x2={198} y1={128} y2={128} stroke={C.ink} strokeWidth={2} />
                    <rect x={76} y={110} width={100} height={36} rx={12} fill="#fffef7" stroke={C.ink} strokeWidth={1.5} />
                    <rect x={76} y={110} width={14} height={36} rx={4} fill={`${C.muted}44`} stroke={C.ink} strokeWidth={1.3} />
                    <rect x={162} y={110} width={14} height={36} rx={4} fill={`${C.muted}44`} stroke={C.ink} strokeWidth={1.3} />
                    <line x1={90} x2={162} y1={128} y2={128} stroke={C.secant} strokeWidth={2.2} />
                    <text x={126} y={178} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.tangent}>
                      fusible entero · pasa I
                    </text>

                    {/* Tarjeta fusible fundido */}
                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <rect x={254} y={44} width={200} height={176} rx={12} fill="#fffef7" stroke={C.derivative} strokeWidth={1.4} />
                      <line x1={282} x2={426} y1={128} y2={128} stroke={C.ink} strokeWidth={2} />
                      <rect x={304} y={110} width={100} height={36} rx={12} fill="#fffef7" stroke={C.ink} strokeWidth={1.5} />
                      <rect x={304} y={110} width={14} height={36} rx={4} fill={`${C.muted}44`} stroke={C.ink} strokeWidth={1.3} />
                      <rect x={390} y={110} width={14} height={36} rx={4} fill={`${C.muted}44`} stroke={C.ink} strokeWidth={1.3} />
                      <path d="M318,128 h26 m16,0 h30" stroke={C.secant} strokeWidth={2.2} />
                      <circle cx={352} cy={128} r={3} fill={C.derivative} />
                      <text x={354} y={178} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.derivative}>
                        fundido: corta
                      </text>
                    </g>

                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <rect x={36} y={248} width={408} height={34} rx={10} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                      <text x={240} y={269} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.ink}>
                        Diferencial (30 mA) + toma de tierra protegen a las personas
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Elige el fusible</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una estufa de 2000 W se enchufa a 230 V. Tienes fusibles de 5, 10, 16 y 25 A. En este modelo, ¿cuál es el menor calibre que supera la corriente de la estufa?</p>
                <p className="nb-caption">Elige un fusible de la bandeja y observa su filamento. En la simulación se funde si la corriente supera su calibre.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: fusible para una estufa de 2000 vatios">
                  <Wire points={[[64, 100], [64, 236], [416, 236], [416, 100], [300, 100]]} color={solved ? C.tangent : C.ink} />
                  <Wire points={[[180, 100], [64, 100]]} color={solved ? C.tangent : C.ink} />

                  {/* Fuente 230 V */}
                  <circle cx={64} cy={168} r={20} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
                  <text x={64} y={173} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.ink}>
                    230 V
                  </text>

                  {/* Estufa */}
                  <rect x={380} y={136} width={72} height={66} rx={9} fill={blown ? "#fffef7" : "#fbe9df"} stroke={C.ink} strokeWidth={1.6} />
                  {[0, 1, 2].map((k) => (
                    <path key={k} d={`M${394 + k * 22},148 q7,10 0,20 q-7,10 0,20`} fill="none" stroke={blown ? C.muted : C.derivative} strokeWidth={2.2} strokeLinecap="round" />
                  ))}
                  <text x={372} y={165} textAnchor="end" fontSize={12.5} fontWeight={600} fill={C.ink}>
                    estufa
                  </text>
                  <text x={372} y={183} textAnchor="end" fontSize={12.5} fontWeight={600} fill={C.muted}>
                    2000 W
                  </text>

                  <g
                    role="button"
                    tabIndex={0}
                    aria-label={`Fusible de ${f} A. Pulsa para cambiarlo`}
                    style={{ cursor: "pointer" }}
                    onClick={next}
                    onKeyDown={(ev: KeyboardEvent) => {
                      if (ev.key === "Enter" || ev.key === " ") {
                        ev.preventDefault();
                        next();
                      }
                    }}
                  >
                    <rect x={180} y={82} width={120} height={36} rx={12} fill="#efe6d2" stroke={solved ? C.tangent : "#b9a988"} strokeWidth={2} />
                    <rect x={180} y={82} width={14} height={36} rx={4} fill={`${C.muted}44`} stroke={solved ? C.tangent : "#b9a988"} strokeWidth={1.4} />
                    <rect x={286} y={82} width={14} height={36} rx={4} fill={`${C.muted}44`} stroke={solved ? C.tangent : "#b9a988"} strokeWidth={1.4} />
                    {blown ? <path d="M194,100 h34 m18,0 h40" stroke={C.secant} strokeWidth={2.2} /> : <line x1={194} x2={286} y1={100} y2={100} stroke={C.secant} strokeWidth={2.2} />}
                    <text x={240} y={66} textAnchor="middle" fontSize={15} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                      {`fusible de ${f} A`}
                    </text>
                  </g>

                  <rect x={80} y={10} width={320} height={32} rx={10} fill="#fffef7" stroke={blown ? C.derivative : solved ? C.tangent : "#d9d0be"} strokeWidth={1.2} />
                  <text x={240} y={30} textAnchor="middle" fontSize={13} fontWeight={600} fill={blown ? C.derivative : solved ? C.tangent : C.muted}>
                    {blown ? "fundido: la estufa no funciona" : `la estufa funciona · I ${plainRelation(I, 1)} A`}
                  </text>
                  {FUSES.map((amps,i)=>(
                    <Pieza key={amps} label={`Instalar fusible de ${amps} A`} pressed={i===state.fuse}
                      onPress={()=>setState({fuse:i,checked:false})}>
                      <g transform={`translate(${17+113*i} 250)`}>
                        <rect width={104} height={63} rx={10} fill={i===state.fuse?"#dcecff":"#fffef7"}
                          stroke={i===state.fuse?C.curve:"#aebfcd"} strokeWidth={i===state.fuse?2:1} />
                        <rect x={15} y={10} width={74} height={19} rx={4} fill="#e8f7ff" stroke={C.ink} />
                        <path d="M26 20H78" stroke={C.secant} strokeWidth={2} />
                        {[15,77].map(x=><rect key={x} x={x} y={9} width={12} height={21} rx={2} fill="#94acbc" stroke={C.ink} />)}
                        <text x={52} y={51} textAnchor="middle" fill={C.ink} fontSize={16} fontWeight={700}>{amps} A</text>
                      </g>
                    </Pieza>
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
