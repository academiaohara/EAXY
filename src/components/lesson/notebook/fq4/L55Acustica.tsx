"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Rail } from "../fq2/atomo";
import { Arrow } from "../fq2/fuerzas";

/** Física y Química 4.º ESO · 12 Ondas · 5. Aplicaciones y contaminación acústica. */

/** Reto: un compresor llega a la casa vecina con 90 dB; la ordenanza permite 60 dB. Cada panel aislante quita 10 dB. ¿Cuántos paneles como mínimo? → 3. */
export const SOURCE_DB = 90;
export const LIMIT_DB = 60;
export const PANEL_DB = 10;
export const MAX_PANELS = 5;

type State = { k: number; checked: boolean };
const INITIAL: State = { k: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.k === "number" && Number.isInteger(s.k) && s.k >= 0 && s.k <= MAX_PANELS;
  return { k: ok ? (s.k as number) : 0, checked: s.checked === true };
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

/** Escala del sonómetro: 0 dB en y = 250, 1 dB = 2 px. */
const Y = (db: number) => 250 - db * 2;

export default function L55Acustica() {
  const [state, setState] = useNotebookState("fq4-55", INITIAL, validate);
  const result = state.checked ? checkPanels(state.k) : null;
  const solved = result?.ok === true;
  const db = levelWith(state.k);

  const pages: NotebookPage[] = [
    {
      title: "Ultrasonidos y eco",
      beats: 2,
      tutor: {
        say: ["El eco de los ultrasonidos sirve para medir distancias y para ver dentro del cuerpo."],
        doubts: [{ id: "eco", label: "¿Por qué ultrasonidos y no sonido normal?", message: "Su longitud de onda es muy pequeña: distinguen detalles pequeños y no molestan al oído." }],
      },
    },
    {
      title: "Contaminación acústica",
      beats: 2,
      tutor: {
        say: ["El ruido excesivo es contaminación: daña el oído, el sueño y la concentración."],
        doubts: [{ id: "decibel", label: "¿Por qué 10 dB más es tanto?", message: "La escala es logarítmica: cada 10 dB la intensidad se multiplica por 10." }],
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
    <Notebook lessonId="fq4-55" title="Aplicaciones del sonido y contaminación acústica" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · sonar y ecografía">Ultrasonidos y eco</PageHeading>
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
                    <rect x={80} y={60} width={50} height={30} rx={6} fill={`${C.curve}33`} stroke={C.ink} />
                    <ellipse cx={300} cy={200} rx={110} ry={70} fill="#f3d9c955" stroke={C.ink} />
                    <Arrow x1={130} y1={80} x2={270} y2={180} color={C.secant} />
                    {beat >= 1 && <ellipse cx={300} cy={200} rx={34} ry={22} fill={`${C.derivative}44`} stroke={C.derivative} />}
                    {beat >= 1 && <Arrow x1={262} y1={196} x2={136} y2={100} color={C.derivative} label="eco" />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · decibelios">Contaminación acústica</PageHeading>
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
                    <line x1={120} x2={120} y1={Y(0)} y2={Y(120)} stroke={C.ink} strokeWidth={2} />
                    {[
                      [60, "conversación", C.tangent],
                      [85, "tráfico intenso", C.secant],
                      [120, "umbral de dolor", C.derivative],
                    ].map(([d, label, color]) => (
                      <g key={label as string}>
                        <line x1={112} x2={128} y1={Y(d as number)} y2={Y(d as number)} stroke={color as string} strokeWidth={3} />
                        <text x={108} y={Y(d as number) + 4} textAnchor="end" fontSize={11} fill={C.muted}>
                          {`${d} dB`}
                        </text>
                        <text x={140} y={Y(d as number) + 4} fontSize={13} fill={color as string}>
                          {label}
                        </text>
                      </g>
                    ))}
                    {beat >= 1 && <rect x={330} y={80} width={24} height={170} fill="#c9b48a" stroke={C.ink} />}
                    {beat >= 1 && (
                      <text x={342} y={272} textAnchor="middle" fontSize={12} fill={C.muted}>
                        pantalla
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Aísla el compresor</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un compresor hace llegar 90 dB a la casa vecina, y la ordenanza permite como máximo 60 dB. Cada panel aislante quita 10 dB. ¿Cuántos paneles hacen falta como mínimo?</p>
                <p className="nb-caption">Arrastra el punto del carril para poner o quitar paneles; el sonómetro mide en la casa.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: paneles aislantes para bajar el ruido">
                  <rect x={40} y={170} width={70} height={60} fill="#9aa3ad" stroke={C.ink} />
                  <text x={75} y={250} textAnchor="middle" fontSize={12} fill={C.muted}>
                    compresor
                  </text>
                  {Array.from({ length: state.k }, (_, i) => (
                    <rect key={i} x={140 + i * 18} y={140} width={12} height={90} fill="#c9b48a" stroke={C.ink} />
                  ))}
                  <path d="M260,230 V170 l40,-30 l40,30 V230 z" fill="#fffef7" stroke={C.ink} />
                  <line x1={40} x2={440} y1={230} y2={230} stroke={C.ink} />
                  <rect x={380} y={Y(120)} width={24} height={Y(0) - Y(120)} fill="none" stroke={C.muted} strokeDasharray="3 4" />
                  <rect x={380} y={Y(db)} width={24} height={Y(0) - Y(db)} fill={`${solved ? C.tangent : db > LIMIT_DB ? C.derivative : C.curve}66`} stroke={solved ? C.tangent : C.ink} />
                  <line x1={372} x2={412} y1={Y(LIMIT_DB)} y2={Y(LIMIT_DB)} stroke={C.derivative} strokeDasharray="4 3" strokeWidth={2} />
                  <text x={418} y={Y(LIMIT_DB) + 4} fontSize={11} fill={C.derivative}>
                    60
                  </text>
                  <text x={392} y={Y(db) - 6} textAnchor="middle" fontSize={12} fill={C.ink}>
                    {`${db} dB`}
                  </text>
                  <Rail x0={150} y={290} width={200} value={state.k} max={MAX_PANELS} label="paneles" color={C.point} onChange={(k) => setState((s) => (s.k === k ? s : { k, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
