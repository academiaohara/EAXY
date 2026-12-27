"use client";

import { useState } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { Badge, CadBackdrop, ForceArrow, IsoBlock, TPAL, TecDefs, ToggleChip, q, useLiveClock, useTecId } from "./dibujo-tec";

/** Tecnología 1.º ESO · 07 Pensamiento computacional · 1. Algoritmos.
 *  Lección de explicación: no lleva reto; la práctica con programas empieza en la lección siguiente. */

const TOAST = ["sacar el pan", "meterlo en la tostadora", "bajar la palanca", "esperar a que salte", "untar la mantequilla"];
const SWAPPED = [0, 4, 1, 2, 3];

function L45Body({ page, beat }: { page: number; beat: number }) {
  const id = useTecId();
  const [vagueDemo, setVagueDemo] = useState(false);
  const t = useLiveClock(true, 1.2);

  if (page === 0) {
    const pulseStep = Math.floor(t * 1.4) % 3;
    return (
      <>
        <PageHeading eyebrow="Explicar; descomponer, buscar patrones, abstraer">Pensar como un ordenador</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Descomponer: partir un problema grande en partes pequeñas que se resuelven por separado.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Buscar patrones y abstraer: ver qué pasos se repiten y quedarse solo con lo importante.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>Diseñar el algoritmo: la lista de pasos que resuelve el problema, y comprobar que funciona.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Las fases del pensamiento computacional">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="PILARES DEL PENSAMIENTO COMPUTACIONAL" />

              {/* 1. Descomponer */}
              <rect x={28} y={42} width={424} height={74} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.3} />
              <IsoBlock x={44} y={54} w={42} h={42} dx={4} dy={-3} frontFill={`url(#${id}-blueprint)`} topFill={TPAL.blueprintSoft} sideFill="#bfdbfe" stroke={TPAL.blueprint} />
              <ForceArrow x1={94} y1={75} x2={116} y2={75} color={TPAL.blueprint} width={2} />
              {[0, 1, 2].map((k) => (
                <rect key={k} x={122 + k * 24} y={64} width={18} height={22} rx={3} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.3} />
              ))}
              <Badge x={312} y={64} text="1. descomponer" tone="blue" w={128} />
              <text x={312} y={94} textAnchor="middle" fontSize={11} fill={TPAL.muted}>
                partes pequeñas independientes
              </text>

              {/* 2. Patrones y abstracción */}
              {beat >= 1 && (
                <g>
                  <ForceArrow x1={240} y1={116} x2={240} y2={132} color={TPAL.steelStroke} width={2} />
                  <rect x={28} y={132} width={424} height={74} rx={8} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.3} />
                  {[0, 1, 2, 3].map((k) => (
                    <rect
                      key={k}
                      x={48 + k * 34}
                      y={156}
                      width={26}
                      height={26}
                      rx={5}
                      fill={k === 1 ? "#f1f5f9" : TPAL.accentSoft}
                      stroke={k === 1 ? TPAL.muted : TPAL.accent}
                      strokeDasharray={k === 1 ? "3 2" : undefined}
                      strokeWidth={1.4}
                    />
                  ))}
                  <Badge x={312} y={154} text="2. patrones y abstracción" tone="accent" w={168} />
                  <text x={312} y={184} textAnchor="middle" fontSize={11} fill={TPAL.muted}>
                    qué se repite, qué importa
                  </text>
                </g>
              )}

              {/* 3. Algoritmo con pulso en vivo */}
              {beat >= 2 && (
                <g>
                  <ForceArrow x1={240} y1={206} x2={240} y2={222} color={TPAL.steelStroke} width={2} />
                  <rect x={28} y={222} width={424} height={78} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.3} />
                  {[0, 1, 2].map((k) => (
                    <g key={k}>
                      <rect
                        x={46 + k * 46}
                        y={246}
                        width={36}
                        height={28}
                        rx={5}
                        fill={pulseStep === k ? TPAL.ok : TPAL.okSoft}
                        stroke={TPAL.ok}
                        strokeWidth={1.4}
                      />
                      <text x={64 + k * 46} y={264} textAnchor="middle" fontSize={11} fontWeight={700} fill={pulseStep === k ? "#ffffff" : TPAL.ok}>
                        {`p${k + 1}`}
                      </text>
                    </g>
                  ))}
                  <Badge x={312} y={244} text="3. algoritmo" tone="ok" w={118} />
                  <text x={312} y={276} textAnchor="middle" fontSize={11} fill={TPAL.muted}>
                    pasos ordenados y comprobados
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const scaleFill = vagueDemo ? 28 + Math.sin(t * 3) * 18 : 68;
    return (
      <>
        <PageHeading eyebrow="Explicar; tres condiciones de un algoritmo">Ordenado, preciso y finito</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Ordenado: cada paso tiene su lugar, y se sabe cuál va después.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Preciso: no deja nada a la interpretación. «Echa 5 g de sal», no «echa un poco».</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>Finito: termina después de un número de pasos.</p>
              <Note tone="blue">Un ordenador no adivina: hace exactamente lo que dice el algoritmo.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ejemplos de pasos precisos y vagos">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="CONDICIONES · ORDENADO, PRECISO Y FINITO" />

              {/* 1. Ordenado */}
              <rect x={28} y={44} width={424} height={66} rx={8} fill="#ffffff" stroke={TPAL.blueprint} />
              <Badge x={92} y={77} text="ordenado" tone="blue" w={98} />
              <text x={294} y={81} textAnchor="middle" fontSize={12} fontWeight={600} fill={TPAL.ink}>
                1. abrir  →  2. entrar  →  3. cerrar
              </text>

              {/* 2. Preciso vs vago */}
              {beat >= 1 && (
                <g>
                  <rect x={28} y={122} width={424} height={106} rx={8} fill="#ffffff" stroke={vagueDemo ? TPAL.warn : TPAL.ok} strokeWidth={1.3} />
                  <ToggleChip
                    x={226}
                    y={132}
                    w={212}
                    h={24}
                    label={vagueDemo ? "Modo: instrucción vaga" : "Comparar instrucción vaga"}
                    ariaLabel="Comparar instrucción precisa frente a instrucción vaga"
                    active={vagueDemo}
                    color={TPAL.warn}
                    onClick={() => setVagueDemo((v) => !v)}
                  />
                  <Badge
                    x={116}
                    y={144}
                    text={vagueDemo ? "«echa un poco»" : "«echa 5 g»"}
                    tone={vagueDemo ? "warn" : "ok"}
                    w={144}
                  />
                  <rect x={54} y={178} width={220} height={16} rx={8} fill="#f1f5f9" stroke={TPAL.panelBorder} />
                  <rect x={56} y={180} width={q(Math.max(8, scaleFill * 2.2))} height={12} rx={6} fill={vagueDemo ? TPAL.warn : TPAL.ok} />
                  <Badge x={364} y={186} text={vagueDemo ? "vago · ? g" : "preciso · 5,0 g"} tone={vagueDemo ? "warn" : "ok"} w={132} />
                </g>
              )}

              {/* 3. Finito */}
              {beat >= 2 && (
                <g>
                  <rect x={28} y={240} width={424} height={60} rx={8} fill="#ffffff" stroke={TPAL.accent} />
                  <Badge x={92} y={270} text="finito" tone="accent" w={98} />
                  <text x={294} y={274} textAnchor="middle" fontSize={12} fontWeight={600} fill={TPAL.ink}>
                    acaba tras un número concreto de pasos
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const activeRow = Math.floor(t * 1.1) % TOAST.length;
  const smokeY = Math.sin(t * 4) * 3;

  return (
    <>
      <PageHeading eyebrow="Explicar; mismos pasos, otro orden">El orden cambia el resultado</PageHeading>
      <div className="nb-columns">
        <div>
          <Reveal at={0} beat={beat}>
            <p>El algoritmo de una tostada tiene cinco pasos en un orden concreto.</p>
          </Reveal>
          <Reveal at={1} beat={beat}>
            <p>Si «untar la mantequilla» pasa al segundo lugar, se unta el pan frío y luego se tuesta: la mantequilla se quema en la tostadora.</p>
            <Note tone="blue">Cambiar el orden es cambiar el algoritmo.</Note>
          </Reveal>
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Algoritmo de la tostada en orden y con un paso cambiado de sitio">
            <TecDefs id={id} />
            <CadBackdrop id={id} title="TRAZA EN VIVO · EL ORDEN DE LOS PASOS" />

            <Badge x={128} y={48} text="en orden" tone="ok" w={104} />
            {TOAST.map((stepText, k) => {
              const cur = k === activeRow;
              return (
                <g key={stepText}>
                  <rect
                    x={22}
                    y={66 + k * 40}
                    width={212}
                    height={32}
                    rx={6}
                    fill={cur ? TPAL.ok : TPAL.okSoft}
                    stroke={TPAL.ok}
                    strokeWidth={cur ? 1.8 : 1.1}
                  />
                  <text x={128} y={86 + k * 40} textAnchor="middle" fontSize={11} fontWeight={cur ? 700 : 500} fill={cur ? "#ffffff" : TPAL.ink}>
                    {`${k + 1}. ${stepText}`}
                  </text>
                </g>
              );
            })}
            <Badge x={128} y={284} text="✓ tostada lista" tone="ok" w={132} />

            {beat >= 1 && (
              <g>
                <Badge x={352} y={48} text="un paso fuera de sitio" tone="warn" w={164} />
                {SWAPPED.map((idx, k) => {
                  const isBad = idx === 4;
                  const cur = k === activeRow;
                  return (
                    <g key={TOAST[idx]}>
                      <rect
                        x={246}
                        y={66 + k * 40}
                        width={212}
                        height={32}
                        rx={6}
                        fill={isBad ? (cur ? TPAL.warn : TPAL.warnSoft) : cur ? "#e2e8f0" : "#ffffff"}
                        stroke={isBad ? TPAL.warn : TPAL.panelBorder}
                        strokeWidth={cur || isBad ? 1.6 : 1.1}
                      />
                      <text x={352} y={86 + k * 40} textAnchor="middle" fontSize={11} fontWeight={cur || isBad ? 700 : 500} fill={isBad && cur ? "#ffffff" : TPAL.ink}>
                        {`${k + 1}. ${TOAST[idx]}`}
                      </text>
                    </g>
                  );
                })}
                <path d={`M294,274 Q${q(298 + smokeY)},265 294,258`} fill="none" stroke={TPAL.warn} strokeWidth={1.6} />
                <Badge x={364} y={284} text="✗ mantequilla quemada" tone="warn" w={166} />
              </g>
            )}
          </svg>
        </div>
      </div>
    </>
  );
}

export default function L45Algoritmos() {
  const pages: NotebookPage[] = [
    {
      title: "Pensar como un ordenador",
      beats: 3,
      tutor: {
        say: ["El pensamiento computacional es una forma de resolver problemas que también sirve sin ordenador."],
        doubts: [{ id: "abstraer", label: "¿Qué es abstraer?", message: "Quedarse con lo que importa. Para ir al instituto importan las calles y los giros, no el color de las casas." }],
      },
    },
    {
      title: "Ordenado, preciso y finito",
      beats: 3,
      tutor: {
        say: ["Un algoritmo es una secuencia de pasos que cualquiera, persona o máquina, puede seguir sin dudar."],
        doubts: [{ id: "receta", label: "¿Una receta es un algoritmo?", message: "Si da cantidades y tiempos exactos y los pasos en orden, sí. «Un poco de sal» no es preciso." }],
      },
    },
    {
      title: "El orden cambia el resultado",
      beats: 2,
      tutor: {
        say: ["Los mismos pasos en otro orden pueden dar un resultado distinto."],
        doubts: [{ id: "siempre", label: "¿Siempre importa el orden?", message: "No siempre: ponerse el calcetín izquierdo o el derecho primero da igual. Pero hay que comprobarlo, no suponerlo." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-45" title="Algoritmos" level="Tecnología; 1.º ESO" pages={pages} onReset={() => {}}>
      {(page, beat) => <L45Body page={page} beat={beat} />}
    </Notebook>
  );
}
