"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Card, Link } from "./piezas";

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

export default function L60Almacenamiento() {
  const [state, setState] = useNotebookState("tec1-60", INITIAL, validate);
  const result = state.checked ? checkUsb(state.minutes) : null;
  const solved = result?.ok === true;
  const px = 380 / CAPACITY_MB;
  const video = state.minutes * VIDEO_MB_PER_MIN;
  const over = used(state.minutes) > CAPACITY_MB;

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
    <Notebook lessonId="tec1-60" title="Sistema operativo, almacenamiento y copias de seguridad" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · el que organiza el equipo">Qué hace el sistema operativo</PageHeading>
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
                    <Card x={240} y={160} w={170} h={50} label="sistema operativo" color={C.curve} />
                    <Card x={110} y={60} w={160} h={40} label="archivos" color={C.secant} />
                    <Card x={370} y={60} w={160} h={40} label="programas y memoria" color={C.secant} />
                    <Link x1={140} y1={80} x2={200} y2={135} />
                    <Link x1={340} y1={80} x2={280} y2={135} />
                    {beat >= 1 && <Card x={110} y={265} w={160} h={40} label="instalar apps" color={C.tangent} />}
                    {beat >= 1 && <Card x={370} y={265} w={160} h={40} label="actualizaciones" color={C.tangent} />}
                    {beat >= 1 && <Link x1={200} y1={185} x2={140} y2={245} />}
                    {beat >= 1 && <Link x1={280} y1={185} x2={340} y2={245} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · de bit a terabyte">Medir la información</PageHeading>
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
                    {UNITS.map((u, k) => (
                      <g key={u}>
                        <rect x={30 + k * 88} y={200 - k * 36} width={76} height={36} rx={5} fill={`${C.curve}18`} stroke={C.curve} />
                        <text x={68 + k * 88} y={223 - k * 36} textAnchor="middle" fontSize={13} fill={C.curve}>
                          {u}
                        </text>
                        {k > 0 && (
                          <text x={24 + k * 88} y={194 - k * 36} textAnchor="middle" fontSize={10} fill={C.muted}>
                            × 1000
                          </text>
                        )}
                      </g>
                    ))}
                    <text x={68} y={260} textAnchor="middle" fontSize={11} fill={C.muted}>
                      8 bits
                    </text>
                    {beat >= 1 && (
                      <text x={240} y={300} textAnchor="middle" fontSize={12} fill={C.ink}>
                        foto ≈ 4 MB · canción ≈ 5 MB · 1 min de vídeo ≈ 100 MB
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · la regla 3-2-1">Copias de seguridad</PageHeading>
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
                    <rect x={20} y={40} width={290} height={200} rx={10} fill="none" stroke={C.muted} strokeDasharray="5 4" />
                    <text x={34} y={62} fontSize={12} fill={C.muted}>
                      casa
                    </text>
                    <Card x={100} y={140} w={120} h={50} label="portátil" sub="original" color={C.curve} />
                    <Card x={230} y={140} w={120} h={50} label="disco externo" sub="copia 2" color={C.secant} />
                    {beat >= 1 && <Card x={395} y={140} w={130} h={50} label="nube" sub="copia 3, fuera" color={C.tangent} />}
                    {beat >= 1 && (
                      <text x={240} y={280} textAnchor="middle" fontSize={13} fill={C.ink}>
                        3 copias · 2 soportes · 1 fuera de casa
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Llena el USB</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En un USB de 8 GB guardas 500 fotos de 4 MB y 200 canciones de 5 MB. ¿Cuántos minutos de vídeo, a 100 MB el minuto, caben como máximo?</p>
                <p className="nb-caption">Mueve la escala de minutos y mira cómo se llena la barra.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: espacio ocupado en un USB de 8 GB">
                  <text x={50} y={60} fontSize={12} fill={C.ink}>
                    {`USB de 8 GB = 8000 MB · ocupado: ${num(used(state.minutes))} MB`}
                  </text>
                  <rect x={50} y={80} width={380} height={50} fill="#fffef7" stroke={C.ink} strokeWidth={1.5} />
                  <rect x={50} y={80} width={PHOTOS_MB * px} height={50} fill={`${C.secant}55`} />
                  <rect x={50 + PHOTOS_MB * px} y={80} width={SONGS_MB * px} height={50} fill={`${C.point}55`} />
                  <rect x={50 + (PHOTOS_MB + SONGS_MB) * px} y={80} width={Math.min(video, CAPACITY_MB - PHOTOS_MB - SONGS_MB) * px} height={50} fill={`${solved ? C.tangent : C.curve}55`} />
                  {over && <rect x={430} y={80} width={Math.min((used(state.minutes) - CAPACITY_MB) * px, 40)} height={50} fill={`${C.derivative}66`} stroke={C.derivative} />}
                  <text x={50 + (PHOTOS_MB * px) / 2} y={150} textAnchor="middle" fontSize={11} fill={C.secant}>
                    fotos 2000 MB
                  </text>
                  <text x={50 + (PHOTOS_MB + SONGS_MB / 2) * px} y={168} textAnchor="middle" fontSize={11} fill={C.point}>
                    canciones 1000 MB
                  </text>
                  <text x={50 + (PHOTOS_MB + SONGS_MB) * px + 4} y={186} fontSize={11} fill={C.curve}>
                    {`vídeo ${num(video)} MB`}
                  </text>
                  {over && (
                    <text x={430} y={200} textAnchor="end" fontSize={12} fill={C.derivative}>
                      ¡no cabe!
                    </text>
                  )}
                  <Scale x0={130} y={270} width={260} min={0} max={80} step={5} value={state.minutes} label="vídeo" unit="min" color={C.curve} onChange={(minutes) => setState((s) => (s.minutes === minutes ? s : { minutes, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
