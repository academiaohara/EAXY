"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Control } from "./laboratorio";
import { Arrow } from "../fq2/fuerzas";
import { CocheVelocidadSketch } from "./tema12-sketches";

/** Física y Química 4.º ESO · 12 Ondas · 5. Aplicaciones y contaminación acústica. */

/** Reto: un compresor llega a la casa vecina con 90 dB; la ordenanza permite 60 dB. Cada panel aislante quita 10 dB. ¿Cuántos paneles como mínimo? → 3. */
export const SOURCE_DB = 90;
export const LIMIT_DB = 60;
export const PANEL_DB = 10;
export const MAX_PANELS = 5;

type State = { panels: boolean[]; checked: boolean };
const INITIAL: State = { panels: Array(MAX_PANELS).fill(false), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State> & { k?: number };
  const ok = typeof s.k === "number" && Number.isInteger(s.k) && s.k >= 0 && s.k <= MAX_PANELS;
  const panels =
    Array.isArray(s.panels) && s.panels.length === MAX_PANELS && s.panels.every((v) => typeof v === "boolean")
      ? s.panels
      : Array.from({ length: MAX_PANELS }, (_, i) => ok && i < (s.k as number));
  return { panels, checked: s.checked === true };
};

/** Nivel sonoro (dB) que llega con k paneles. */
export const levelWith = (k: number) => SOURCE_DB - PANEL_DB * k;
/** Cuántas veces menos intensidad que sin paneles: cada 10 dB, 10 veces. */
export const intensityFactor = (k: number) => 10 ** k;

export function checkPanels(k: number) {
  const db = levelWith(k);
  if (db > LIMIT_DB) return { ok: false, message: `Con ${k} ${k === 1 ? "panel" : "paneles"} llegan ${db} dB: todavía se pasa de 60 dB.` };
  if (db < LIMIT_DB) return { ok: false, message: `Con ${k} paneles llegan ${db} dB: cumple, pero sobra algún panel. Busca el mínimo.` };
  return { ok: true, message: "Conseguido: 90 − 3 · 10 = 60 dB. La intensidad del ruido se ha dividido entre 10³ = 1000." };
}

/** Escala del sonómetro: 0 dB en y = 250, 1 dB = 1,6 px. */
const Y = (db: number) => 250 - db * 1.6;

export default function L55Acustica() {
  const [state, setState] = useNotebookState("fq4-55", INITIAL, validate);
  const count = state.panels.filter(Boolean).length;
  const result = state.checked ? checkPanels(count) : null;
  const solved = result?.ok === true;
  const db = levelWith(count);

  const pages: NotebookPage[] = [
    {
      title: "Ultrasonidos y eco",
      beats: 2,
      tutor: {
        say: ["El eco de los ultrasonidos sirve para medir distancias y para ver dentro del cuerpo."],
        doubts: [
          {
            id: "eco",
            label: "¿Por qué ultrasonidos y no sonido normal?",
            message: "Su longitud de onda es muy pequeña: distinguen detalles pequeños y no molestan al oído.",
          },
        ],
      },
    },
    {
      title: "Contaminación acústica",
      beats: 2,
      tutor: {
        say: ["El ruido excesivo es contaminación: daña el oído, el sueño y la concentración."],
        doubts: [
          {
            id: "decibel",
            label: "¿Por qué 10 dB más es tanto?",
            message: "La escala es logarítmica: cada 10 dB la intensidad se multiplica por 10.",
          },
        ],
      },
    },
    {
      title: "Aísla el compresor",
      done: solved,
      tutor: {
        say: ["Un compresor llega a la casa vecina con 90 dB y la ordenanza permite 60 dB. Pon los paneles justos."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cada panel quita 10 dB. ¿Cuántos decibelios sobran?" }],
      },
    },
  ];

  return (
    <Notebook
      lessonId="fq4-55"
      title="Aplicaciones del sonido y contaminación acústica"
      level="Física y Química; 4.º ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; sonar y ecografía">Ultrasonidos y eco</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Sonar: un barco mide la profundidad con el eco del fondo, d = v · t / 2.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Ecografía: los ultrasonidos rebotan en los órganos y el aparato forma una imagen con los ecos.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ultrasonidos que rebotan en un órgano">
                    <g pointerEvents="none">
                      <rect x={20} y={14} width={440} height={288} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <rect x={110} y={28} width={260} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} />
                      <text x={240} y={44} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                        Ultrasonidos (&gt; 20 kHz) → imagen por ecos
                      </text>
                      <rect x={76} y={66} width={54} height={32} rx={7} fill="#fffef7" stroke={C.curve} strokeWidth={1.8} />
                      <text x={103} y={86} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.curve}>
                        sonda
                      </text>
                      <ellipse cx={300} cy={200} rx={110} ry={70} fill="#f3d9c955" stroke={C.ink} strokeWidth={1.6} />
                      <Arrow x1={130} y1={84} x2={270} y2={180} color={C.secant} />
                      {beat >= 1 && (
                        <>
                          <ellipse cx={300} cy={200} rx={36} ry={22} fill={`${C.derivative}44`} stroke={C.derivative} strokeWidth={1.6} />
                          <Arrow x1={262} y1={196} x2={136} y2={102} color={C.derivative} />
                          <text x="169" y="158" fill={C.derivative} fontSize="14">
                            eco
                          </text>
                        </>
                      )}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; decibelios">Contaminación acústica</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Conversación: unos 60 dB. Tráfico intenso: 85 dB. Por encima de 85 dB durante horas, el oído se daña; 120 dB duele.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Soluciones: aislar con materiales porosos, pantallas acústicas, limitar el tráfico y bajar el volumen.</p>
                    <Note tone="blue">+10 dB = 10 veces más intensidad.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Escala de decibelios">
                    <g pointerEvents="none">
                      <rect x={20} y={14} width={440} height={288} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <rect x={38} y={28} width={404} height={258} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                      <CocheVelocidadSketch x={294} y={92} w={54} opacity={0.8} />
                      <line x1={120} x2={120} y1={Y(0)} y2={Y(120)} stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
                      {[
                        [60, "conversación", C.tangent],
                        [85, "tráfico intenso", C.secant],
                        [120, "umbral de dolor", C.derivative],
                      ].map(([d, label, color]) => (
                        <g key={label as string}>
                          <line
                            x1={112}
                            x2={128}
                            y1={Y(d as number)}
                            y2={Y(d as number)}
                            stroke={color as string}
                            strokeWidth={3}
                            strokeLinecap="round"
                          />
                          <text x={108} y={Y(d as number) + 4} textAnchor="end" fontSize={11} fontWeight={600} fill={C.muted}>
                            {`${d} dB`}
                          </text>
                          <text x={140} y={Y(d as number) + 4} fontSize={13} fontWeight={600} fill={color as string}>
                            {label}
                          </text>
                        </g>
                      ))}
                      {beat >= 1 && (
                        <>
                          <rect x={368} y={72} width={26} height={178} rx={4} fill="#c9b48a" stroke={C.ink} strokeWidth={1.6} />
                          <text x={381} y={270} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.muted}>
                            pantalla
                          </text>
                        </>
                      )}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Aísla el compresor</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Un compresor hace llegar 90 dB a la casa vecina, y la ordenanza permite como máximo 60 dB. Cada panel aislante quita 10 dB. ¿Cuántos
                  paneles hacen falta como mínimo?
                </p>
                <p className="nb-caption">
                  Pulsa los huecos entre el compresor y la casa para colocar paneles. Pulsa un panel para retirarlo. Busca el mínimo que cumpla el
                  límite.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: paneles aislantes para bajar el ruido">
                  <rect x="14" y="10" width="452" height="300" rx="17" fill="#ecf5f8" stroke="#bfd3de" />
                  <text x="240" y="38" textAnchor="middle" fill={C.ink} fontSize="15">
                    Sin barrera · 90 dB / Cada panel · −10 dB
                  </text>
                  <path d="M24 226H455V239H24Z" fill="#a5ccad" />
                  <path d="M24 226H455" stroke={C.ink} strokeWidth="2" />
                  <g stroke={C.ink} strokeWidth="2" strokeLinejoin="round">
                    <rect x="35" y="158" width="72" height="60" rx="8" fill="#edb058" />
                    <path d="M52 157V148H88V157M44 219V225H56V219M87 219V225H99V219" fill="none" />
                    <circle cx="64" cy="188" r="20" fill="#405769" />
                    {[0, 90, 180, 270].map((angle) => (
                      <path key={angle} d="M64 188Q47 171 64 172Q72 172 64 188Z" fill="#bfd3de" transform={`rotate(${angle} 64 188)`} />
                    ))}
                    <path d="M90 174h9M90 181h9M90 188h9" />
                    <path d="M286 226V162L322 135L358 162V226Z" fill="#fff4dd" />
                    <path d="M278 164L322 127L366 164L361 170L322 139L283 170Z" fill="#d87955" />
                    <path d="M297 226V188H315V226" fill="#bd8957" />
                    <rect x="326" y="180" width="22" height="23" fill="#9ad0e4" />
                    <path d="M337 180V203M326 191H348" />
                  </g>
                  {[0, 1, 2].map((j) => (
                    <path
                      key={j}
                      d={`M${109 + j * 7} ${176 - j * 8}q${10 + j * 5} ${12 + j * 8} 0 ${24 + j * 16}`}
                      fill="none"
                      stroke={C.derivative}
                      strokeWidth="2"
                    />
                  ))}
                  {state.panels.map((on, i) => (
                    <Control
                      key={i}
                      label={`${on ? "Retirar" : "Colocar"} panel ${i + 1}`}
                      act={() => setState({ checked: false, panels: state.panels.map((v, j) => (j === i ? !v : v)) })}
                    >
                      <g transform={`translate(${143 + 27 * i} 104)`}>
                        <rect
                          width="23"
                          height="122"
                          rx="4"
                          fill={on ? "#569893" : "#fff"}
                          stroke={on ? C.ink : "#7091aa"}
                          strokeDasharray={on ? undefined : "5 3"}
                        />
                        {on && <path d="M6 9V113M17 9V113" stroke="#92cbc0" strokeWidth="3" />}
                        <circle cx="11.5" cy="61" r="10" fill={on ? C.ink : "#e0eff7"} />
                        <path d={on ? "M6 61h11" : "M6 61h11M11.5 55.5v11"} stroke={on ? "white" : C.ink} strokeWidth="2" />
                      </g>
                    </Control>
                  ))}
                  <rect x="381" y="86" width="67" height="137" rx="11" fill="#213d54" />
                  <text x="414" y="110" textAnchor="middle" fill="white" fontSize="15">
                    {db} dB
                  </text>
                  {Array.from({ length: 9 }, (_, i) => (
                    <rect
                      key={i}
                      x="393"
                      y={205 - i * 10}
                      width="42"
                      height="7"
                      rx="2"
                      fill={i >= db / 10 ? "#46627a" : i < 6 ? "#69d6bb" : "#ffa66d"}
                    />
                  ))}
                  <text x="73" y="257" textAnchor="middle" fontSize="13" fill={C.ink}>
                    Compresor
                  </text>
                  <text x="322" y="257" textAnchor="middle" fontSize="13" fill={C.ink}>
                    Vivienda
                  </text>
                  <text x="240" y="289" textAnchor="middle" fill={solved ? C.tangent : C.ink} fontSize="16">
                    {count} {count === 1 ? "panel" : "paneles"} · límite de 60 dB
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
