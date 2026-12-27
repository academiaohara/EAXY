"use client";

import type { Dispatch, KeyboardEvent, SetStateAction } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { Badge, CadBackdrop, ForceArrow, IsoBlock, TPAL, TecDefs, q, useLiveClock, useTecId } from "./dibujo-tec";

/** Tecnología 1.º ESO · 09 Digitalización del entorno personal · 2. Sistema operativo, almacenamiento y copias. */

/** Reto: en un USB de 8 GB con 500 fotos y 200 canciones, cuántos minutos de vídeo caben como máximo (50). */
export const CAPACITY_MB = 8000;
export const PHOTOS_MB = 500 * 4;
export const SONGS_MB = 200 * 5;
export const VIDEO_MB_PER_MIN = 100;
export const used = (minutes: number) => PHOTOS_MB + SONGS_MB + minutes * VIDEO_MB_PER_MIN;

type State = { minutes: number; checked: boolean };
const INITIAL: State = { minutes: 10, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const minutes = typeof s.minutes === "number" && Number.isInteger(s.minutes / 5) && s.minutes >= 0 && s.minutes <= 80 ? s.minutes : INITIAL.minutes;
  return { minutes, checked: s.checked === true };
};

export function checkUsb(minutes: number) {
  const u = used(minutes);
  if (u > CAPACITY_MB) return { ok: false, message: `No cabe: 2000 + 1000 + ${minutes} · 100 = ${num(u)} MB, más que los 8000 MB del USB.` };
  if (u < CAPACITY_MB) return { ok: false, message: `Cabe, pero quedan ${num(CAPACITY_MB - u)} MB libres: aún caben más minutos de vídeo.` };
  return { ok: true, message: `Conseguido: 2000 + 1000 + ${minutes} · 100 = 8000 MB = 8 GB. El USB queda lleno.` };
}

const UNITS = ["byte", "KB", "MB", "GB", "TB"];

function L60Body({
  page,
  beat,
  state,
  setState,
}: {
  page: number;
  beat: number;
  state: State;
  setState: Dispatch<SetStateAction<State>>;
}) {
  const id = useTecId();
  const t = useLiveClock(page === 0 || page === 2, 1.3);

  if (page === 0) {
    const pulse = (t * 24) % 44;
    return (
      <>
        <PageHeading eyebrow="Explicar; el que organiza el equipo">Qué hace el sistema operativo</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Gestiona archivos y carpetas: crear, copiar, mover, renombrar y borrar. Controla los programas, la memoria y los periféricos.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Permite instalar y desinstalar aplicaciones, solo de fuentes fiables, y se actualiza para corregir fallos de seguridad.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tareas del sistema operativo">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="GESTIÓN DEL SISTEMA OPERATIVO" />

              <rect x={22} y={42} width={436} height={254} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />

              {/* Enlaces animados */}
              <ForceArrow x1={206} y1={144} x2={150} y2={98} color={TPAL.warn} width={2} />
              <ForceArrow x1={274} y1={144} x2={330} y2={98} color={TPAL.warn} width={2} />
              <circle cx={q(206 - pulse * 1.1)} cy={q(144 - pulse * 0.9)} r={3} fill={TPAL.warn} />

              {beat >= 1 && (
                <g>
                  <ForceArrow x1={206} y1={188} x2={150} y2={236} color={TPAL.ok} width={2} />
                  <ForceArrow x1={274} y1={188} x2={330} y2={236} color={TPAL.ok} width={2} />
                </g>
              )}

              {/* Núcleo central SO */}
              <IsoBlock x={156} y={144} w={168} h={46} dx={5} dy={-4} frontFill={TPAL.blueprintSoft} topFill="#eff6ff" sideFill="#bfdbfe" stroke={TPAL.blueprint} />
              <text x={240} y={171} textAnchor="middle" fontSize={13} fontWeight={700} fill={TPAL.blueprintDark}>
                sistema operativo
              </text>

              <Badge x={116} y={76} text="archivos" tone="warn" w={120} />
              <Badge x={364} y={76} text="programas y memoria" tone="warn" w={164} />

              {beat >= 1 && (
                <g>
                  <Badge x={116} y={256} text="instalar apps" tone="ok" w={132} />
                  <Badge x={364} y={256} text="actualizaciones" tone="ok" w={144} />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    return (
      <>
        <PageHeading eyebrow="Explicar; de bit a terabyte">Medir la información</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>1 byte = 8 bits. Desde ahí, cada unidad es unas 1000 veces la anterior: KB, MB, GB, TB.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Una foto ocupa unos 4 MB, una canción unos 5 MB y un minuto de vídeo en alta definición unos 100 MB.</p>
              <Note tone="blue">16 GB = 16 000 MB: caben 16 000 ÷ 4 = 4000 fotos.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Escalera de unidades de almacenamiento">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="ESCALERA DE CAPACIDAD (× 1000)" />

              <rect x={22} y={42} width={436} height={254} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              {UNITS.map((u, k) => {
                const bx = 34 + k * 84;
                const by = 186 - k * 30;
                return (
                  <g key={u}>
                    <IsoBlock
                      x={bx}
                      y={by}
                      w={72}
                      h={36}
                      dx={5}
                      dy={-4}
                      frontFill={TPAL.blueprintSoft}
                      topFill="#eff6ff"
                      sideFill="#bfdbfe"
                      stroke={TPAL.blueprint}
                    />
                    <text x={bx + 36} y={by + 22} textAnchor="middle" fontSize={13} fontWeight={700} fill={TPAL.blueprintDark}>
                      {u}
                    </text>
                    {k > 0 && (
                      <text x={bx - 8} y={by + 28} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={TPAL.warn}>
                        ×1000
                      </text>
                    )}
                  </g>
                );
              })}
              <Badge x={70} y={244} text="8 bits" tone="neutral" w={68} />
              {beat >= 1 && <Badge x={240} y={276} text="foto ≈ 4 MB · canción ≈ 5 MB · 1 min vídeo ≈ 100 MB" tone="blue" w={374} />}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 2) {
    const syncX = 240 + ((t * 48) % 108);
    return (
      <>
        <PageHeading eyebrow="Explicar; la regla 3-2-1">Copias de seguridad</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Tres copias de los archivos importantes, en dos soportes distintos, por ejemplo el portátil y un disco externo.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Y una de ellas fuera de casa: en la nube o en otro lugar. Así un robo o un incendio no se lleva todas.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Regla 3-2-1: tres copias, dos soportes, una fuera de casa">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="REGLA 3-2-1 DE COPIAS DE SEGURIDAD" />

              {/* Zona casa */}
              <rect x={24} y={48} width={286} height={192} rx={10} fill="#ffffff" stroke={TPAL.blueprint} strokeDasharray="5 4" strokeWidth={1.5} />
              <Badge x={64} y={66} text="casa" tone="neutral" w={60} />

              <IsoBlock x={42} y={108} w={106} h={58} dx={5} dy={-4} frontFill={TPAL.blueprintSoft} topFill="#eff6ff" sideFill="#bfdbfe" stroke={TPAL.blueprint} />
              <text x={95} y={134} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.blueprintDark}>
                portátil
              </text>
              <text x={95} y={152} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
                original (1)
              </text>

              <ForceArrow x1={154} y1={137} x2={182} y2={137} color={TPAL.warn} width={2} />

              <IsoBlock x={186} y={108} w={108} h={58} dx={5} dy={-4} frontFill={`url(#${id}-steel)`} topFill={TPAL.steelLight} sideFill={TPAL.steelDark} stroke={TPAL.warn} />
              <text x={240} y={134} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.ink}>
                disco externo
              </text>
              <text x={240} y={152} textAnchor="middle" fontSize={10} fill={TPAL.warn}>
                copia 2
              </text>

              {/* Zona fuera de casa */}
              {beat >= 1 && (
                <g>
                  <line x1={296} x2={346} y1={137} y2={137} stroke={TPAL.ok} strokeWidth={2} strokeDasharray="4 3" />
                  <circle cx={q(syncX)} cy={137} r={4} fill={TPAL.ok} />
                  <rect x={324} y={48} width={132} height={192} rx={10} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.4} />
                  <Badge x={390} y={66} text="fuera de casa" tone="ok" w={104} />
                  <IsoBlock x={340} y={108} w={100} h={58} dx={5} dy={-4} frontFill={TPAL.okSoft} topFill="#d1fae5" sideFill="#a7f3d0" stroke={TPAL.ok} />
                  <text x={390} y={134} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.ok}>
                    nube
                  </text>
                  <text x={390} y={152} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
                    copia 3
                  </text>
                  <Badge x={240} y={272} text="3 copias · 2 soportes · 1 fuera de casa" tone="ok" w={276} />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const result = state.checked ? checkUsb(state.minutes) : null;
  const solved = result?.ok === true;
  const totalUsed = used(state.minutes);
  const px = 360 / CAPACITY_MB;
  const video = state.minutes * VIDEO_MB_PER_MIN;
  const over = totalUsed > CAPACITY_MB;

  const changeMinutes = (next: number) => {
    const clamped = Math.max(0, Math.min(80, Math.round(next / 5) * 5));
    setState((s) => (s.minutes === clamped ? s : { minutes: clamped, checked: false }));
  };
  const onMinutesKey = (e: KeyboardEvent<SVGGElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      e.stopPropagation();
      changeMinutes(state.minutes + 5);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      e.stopPropagation();
      changeMinutes(state.minutes - 5);
    } else if (e.key === "Home") {
      e.preventDefault();
      e.stopPropagation();
      changeMinutes(0);
    } else if (e.key === "End") {
      e.preventDefault();
      e.stopPropagation();
      changeMinutes(80);
    }
  };

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Llena el USB</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">En un USB de 8 GB guardas 500 fotos de 4 MB y 200 canciones de 5 MB. ¿Cuántos minutos de vídeo, a 100 MB el minuto, caben como máximo?</p>
          <p className="nb-caption">Ajusta los minutos de vídeo y mira cómo se llena la barra.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: espacio ocupado en un USB de 8 GB">
            <TecDefs id={id} />
            <CadBackdrop id={id} title="PENDRIVE 8 GB (8000 MB) · CAPACIDAD" />

            <rect x={22} y={40} width={436} height={206} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
            <Badge
              x={240}
              y={62}
              text={`USB de 8 GB = 8000 MB · ocupado: ${num(totalUsed)} MB`}
              tone={over ? "warn" : solved || totalUsed === CAPACITY_MB ? "ok" : "blue"}
              w={316}
            />

            {/* Carcasa del pendrive */}
            <rect x={402} y={96} width={28} height={34} rx={3} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.4} />
            <rect x={42} y={88} width={360} height={50} rx={6} fill="#f8fafc" stroke={TPAL.ink} strokeWidth={1.8} />
            <rect x={44} y={90} width={q(PHOTOS_MB * px)} height={46} fill={TPAL.warn} fillOpacity={0.35} />
            <rect x={q(44 + PHOTOS_MB * px)} y={90} width={q(SONGS_MB * px)} height={46} fill={TPAL.accent} fillOpacity={0.35} />
            <rect
              x={q(44 + (PHOTOS_MB + SONGS_MB) * px)}
              y={90}
              width={q(Math.min(video, CAPACITY_MB - PHOTOS_MB - SONGS_MB) * px)}
              height={46}
              fill={solved || totalUsed === CAPACITY_MB ? TPAL.ok : TPAL.blueprint}
              fillOpacity={0.45}
            />
            {over && (
              <rect
                x={402}
                y={88}
                width={q(Math.min((totalUsed - CAPACITY_MB) * px, 42))}
                height={50}
                rx={3}
                fill={TPAL.warn}
                fillOpacity={0.6}
                stroke={TPAL.warn}
                strokeWidth={1.4}
              />
            )}

            <Badge x={90} y={160} text="fotos 2000 MB" tone="warn" w={106} />
            <Badge x={208} y={160} text="canciones 1000 MB" tone="accent" w={122} />
            <Badge x={342} y={160} text={`vídeo ${num(video)} MB`} tone={over ? "warn" : "blue"} w={118} />
            {over && <Badge x={392} y={206} text="¡no cabe!" tone="warn" w={86} />}

            {/* Barra de control de minutos de vídeo */}
            <g>
              <rect x={64} y={264} width={352} height={34} rx={9} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.2} />
              <g
                role="button"
                tabIndex={state.minutes > 0 ? 0 : -1}
                aria-label="Restar 5 minutos de vídeo"
                aria-disabled={state.minutes <= 0}
                data-notebook-interactive="true"
                style={{ cursor: state.minutes > 0 ? "pointer" : "default", opacity: state.minutes > 0 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.minutes > 0) changeMinutes(state.minutes - 5);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.minutes > 0) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeMinutes(state.minutes - 5);
                  }
                }}
              >
                <rect x={68} y={268} width={88} height={26} rx={6} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.3} />
                <text x={112} y={285} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.blueprintDark} pointerEvents="none">
                  − 5 min
                </text>
              </g>

              <g
                role="button"
                tabIndex={0}
                aria-label={`vídeo: ${state.minutes} min`}
                data-notebook-interactive="true"
                style={{ cursor: "ew-resize" }}
                onKeyDown={onMinutesKey}
              >
                <rect
                  x={164}
                  y={268}
                  width={152}
                  height={26}
                  rx={6}
                  fill={over ? TPAL.warnSoft : solved || totalUsed === CAPACITY_MB ? TPAL.okSoft : TPAL.blueprintSoft}
                  stroke={over ? TPAL.warn : solved || totalUsed === CAPACITY_MB ? TPAL.ok : TPAL.blueprint}
                  strokeWidth={1.3}
                />
                <text x={240} y={285} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
                  {`vídeo: ${state.minutes} min`}
                </text>
              </g>

              <g
                role="button"
                tabIndex={state.minutes < 80 ? 0 : -1}
                aria-label="Sumar 5 minutos de vídeo"
                aria-disabled={state.minutes >= 80}
                data-notebook-interactive="true"
                style={{ cursor: state.minutes < 80 ? "pointer" : "default", opacity: state.minutes < 80 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.minutes < 80) changeMinutes(state.minutes + 5);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.minutes < 80) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeMinutes(state.minutes + 5);
                  }
                }}
              >
                <rect x={324} y={268} width={88} height={26} rx={6} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.3} />
                <text x={368} y={285} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.blueprintDark} pointerEvents="none">
                  + 5 min
                </text>
              </g>
            </g>
          </svg>
        </div>
      </div>
    </>
  );
}

export default function L60Almacenamiento() {
  const [state, setState] = useNotebookState("tec1-60", INITIAL, validate);
  const solved = state.checked && checkUsb(state.minutes).ok;

  const pages: NotebookPage[] = [
    {
      title: "Qué hace el sistema operativo",
      beats: 2,
      tutor: {
        say: ["El sistema operativo organiza el equipo: archivos, programas, memoria y periféricos."],
        doubts: [{ id: "actualizar", label: "¿Hace falta actualizar?", message: "Sí: las actualizaciones corrigen fallos y agujeros de seguridad. Posponerlas deja el equipo expuesto." }],
      },
    },
    {
      title: "Medir la información",
      beats: 2,
      tutor: {
        say: ["La unidad mínima es el bit, un 0 o un 1. Ocho bits forman un byte."],
        doubts: [{ id: "1024", label: "¿No eran 1024?", message: "En informática a veces se usa 1024, pero para hacer cuentas a mano basta con 1000." }],
      },
    },
    {
      title: "Copias de seguridad",
      beats: 2,
      tutor: {
        say: ["Una copia de seguridad es un duplicado de los archivos en otro sitio, por si se pierden los originales."],
        doubts: [{ id: "carpeta", label: "¿Vale copiarlo en otra carpeta?", message: "No: si se estropea el disco o te roban el equipo, se pierden las dos." }],
      },
    },
    {
      title: "Llena el USB",
      done: solved,
      tutor: {
        say: ["Pasa todo a la misma unidad, MB, antes de sumar."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Fotos y canciones ya ocupan 3000 MB. ¿Cuántos MB quedan para el vídeo?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-60" title="Sistema operativo, almacenamiento y copias de seguridad" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => <L60Body page={page} beat={beat} state={state} setState={setState} />}
    </Notebook>
  );
}
