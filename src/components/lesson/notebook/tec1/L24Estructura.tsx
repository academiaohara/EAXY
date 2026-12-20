"use client";

import { useState } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useTween } from "../tween";
import {
  Badge,
  CadBackdrop,
  ForceArrow,
  IsoBlock,
  q,
  TecDefs,
  ToggleChip,
  TPAL,
  useLiveClock,
  useTecId,
} from "./dibujo-tec";

/** Tecnología 1.º ESO · 04 Estructuras · 1. Concepto y función de una estructura.
 *  Lección de explicación con simuladores en vivo de transmisión de cargas y biomímesis (sin pregunta de memoria). */

const BIO_PAIRS = [
  {
    id: "bone",
    nat: "Hueso largo hueco",
    natSub: "resistente y ligero por dentro",
    art: "Tubo de bicicleta",
    artSub: "acero o aluminio hueco",
    note: "El material del centro soporta poco esfuerzo: hacerlo hueco ahorra peso manteniendo rigidez.",
    c: TPAL.blueprint,
  },
  {
    id: "hive",
    nat: "Panal hexagonal",
    natSub: "celdas de cera en red",
    art: "Panel alveolar",
    artSub: "puertas y alas ligeras",
    note: "Los hexágonos reparten cargas con mínimo espesor de material.",
    c: TPAL.warn,
  },
] as const;

export default function L24Estructura() {
  const svgId = useTecId();
  const [heavyLoad, setHeavyLoad] = useState(false);
  const [varLoadOn, setVarLoadOn] = useState(true);
  const [bioIdx, setBioIdx] = useState(0);

  const pages: NotebookPage[] = [
    {
      title: "Qué es una estructura",
      beats: 3,
      tutor: {
        say: ["Una estructura es un conjunto de elementos unidos que soporta cargas y mantiene la forma de un objeto."],
        doubts: [{ id: "mecanismo", label: "¿Y un mecanismo?", message: "Un mecanismo transmite o transforma movimiento. La estructura está para aguantar quieta." }],
      },
    },
    {
      title: "Cargas fijas y variables",
      beats: 2,
      tutor: {
        say: ["Sobre una estructura actúan su propio peso, que siempre está, y cargas que van y vienen."],
        doubts: [{ id: "margen", label: "¿Qué es el margen de seguridad?", message: "Se calcula la estructura para aguantar más de lo que recibirá en el peor caso, por si las cargas o el material no son exactamente los previstos." }],
      },
    },
    {
      title: "Naturales y artificiales",
      beats: 2,
      tutor: {
        say: ["La naturaleza resolvió muchos problemas de estructuras antes que nosotros."],
        doubts: [{ id: "hueso", label: "¿Por qué los huesos son huecos?", message: "El material del centro trabaja poco: quitarlo aligera mucho y apenas resta resistencia. Igual que un tubo de bicicleta." }],
      },
    },
  ];

  const resetAll = () => {
    setHeavyLoad(false);
    setVarLoadOn(true);
    setBioIdx(0);
  };

  return (
    <Notebook lessonId="tec1-24" title="Concepto y función de una estructura" level="Tecnología; 1.º ESO" pages={pages} onReset={resetAll}>
      {(page, beat) => (
        <L24Body
          svgId={svgId}
          page={page}
          beat={beat}
          heavyLoad={heavyLoad}
          setHeavyLoad={setHeavyLoad}
          varLoadOn={varLoadOn}
          setVarLoadOn={setVarLoadOn}
          bioIdx={bioIdx}
          setBioIdx={setBioIdx}
        />
      )}
    </Notebook>
  );
}

function L24Body({
  svgId,
  page,
  beat,
  heavyLoad,
  setHeavyLoad,
  varLoadOn,
  setVarLoadOn,
  bioIdx,
  setBioIdx,
}: {
  svgId: string;
  page: number;
  beat: number;
  heavyLoad: boolean;
  setHeavyLoad: (v: boolean | ((p: boolean) => boolean)) => void;
  varLoadOn: boolean;
  setVarLoadOn: (v: boolean | ((p: boolean) => boolean)) => void;
  bioIdx: number;
  setBioIdx: (v: number) => void;
}) {
  const clock = useLiveClock(page <= 1, 1);
  const sag = useTween(heavyLoad ? 10 : 3, `${page}-${heavyLoad}`);

  if (page === 0) {
    const pulseY = q(154 + ((clock * 64) % 92));
    return (
      <>
        <PageHeading eyebrow="Explicar; soportar, dar forma, proteger">Qué es una estructura</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Soporta cargas externas e internas: peso propio, objetos, personas, nieve o viento.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Mantiene la forma del conjunto sin romperse ni doblarse en exceso.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>Conduce las fuerzas por sus patas o pilares hasta el terreno firme.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Mesa estructural 2.5D conduciendo la carga al suelo">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Transmisión de cargas · prueba la carga" />

              {/* Suelo */}
              <line x1={52} x2={428} y1={250} y2={250} stroke={TPAL.stoneStroke} strokeWidth={2.5} />

              {/* Patas */}
              <rect x={122} y={144} width={16} height={106} fill={`url(#${svgId}-wood)`} stroke={TPAL.woodStroke} strokeWidth={1.3} />
              <rect x={342} y={144} width={16} height={106} fill={`url(#${svgId}-wood)`} stroke={TPAL.woodStroke} strokeWidth={1.3} />

              {/* Tablero que flecta suavemente */}
              <path
                d={`M108,132 Q240,${q(132 + sag)} 372,132 L372,146 Q240,${q(146 + sag)} 108,146 Z`}
                fill={`url(#${svgId}-wood)`}
                stroke={TPAL.woodStroke}
                strokeWidth={1.5}
              />

              {/* Carga encima */}
              <IsoBlock
                x={heavyLoad ? 196 : 210}
                y={q(heavyLoad ? 76 + sag * 0.6 : 92 + sag * 0.6)}
                w={heavyLoad ? 88 : 60}
                h={heavyLoad ? 56 : 40}
                dx={8}
                dy={-5}
                frontFill={heavyLoad ? TPAL.warnSoft : `url(#${svgId}-steel)`}
                topFill={heavyLoad ? "#fed7aa" : TPAL.steelLight}
                sideFill={heavyLoad ? "#fdba74" : TPAL.steelDark}
                stroke={heavyLoad ? TPAL.warn : TPAL.steelStroke}
              />
              <ForceArrow x1={240} y1={40} x2={240} y2={q(heavyLoad ? 72 : 88)} label={heavyLoad ? "40 kg" : "10 kg"} color={heavyLoad ? TPAL.warn : TPAL.blueprint} width={heavyLoad ? 3 : 2.2} />

              {beat >= 1 && (
                <Badge x={456} y={48} text={heavyLoad ? "Flexión visible (dentro de límite)" : "Forma estable"} tone={heavyLoad ? "warn" : "ok"} anchor="end" />
              )}

              {/* Pulsos bajando por las patas */}
              {beat >= 2 && (
                <g pointerEvents="none">
                  <circle cx={130} cy={pulseY} r={4} fill={TPAL.ok} />
                  <circle cx={350} cy={pulseY} r={4} fill={TPAL.ok} />
                  <ForceArrow x1={130} y1={222} x2={130} y2={266} color={TPAL.ok} width={2} />
                  <ForceArrow x1={350} y1={222} x2={350} y2={266} color={TPAL.ok} width={2} />
                  <Badge x={240} y={244} text="Reacción del suelo" tone="ok" />
                </g>
              )}

              <ToggleChip
                x={24}
                y={274}
                w={180}
                label={heavyLoad ? "Carga: Pesada (40 kg)" : "Carga: Ligera (10 kg)"}
                active={heavyLoad}
                color={TPAL.warn}
                ariaLabel="Cambiar entre carga ligera y pesada sobre la mesa"
                onClick={() => setHeavyLoad((v) => !v)}
              />
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const truckX = q(86 + ((clock * 68) % 256));
    const showVars = beat >= 1 && varLoadOn;
    const totalLoad = showVars ? "Peso propio + Tráfico + Viento" : "Solo peso propio (carga fija)";

    return (
      <>
        <PageHeading eyebrow="Explicar; siempre o a veces">Cargas fijas y variables</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Cargas fijas: actúan siempre sin cambiar (peso propio de vigas, pilares y tablero).</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Cargas variables: cambian con el tiempo (vehículos, personas, nieve y rachas de viento).</p>
              <Note tone="blue">Se calcula siempre para fijas + variables máximas, con margen de seguridad.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Puente con cargas fijas de peso propio y cargas variables animadas">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Cargas sobre puente · activa tráfico y viento" />

              {/* Pilares y tablero */}
              <rect x={86} y={182} width={24} height={74} fill={`url(#${svgId}-stone)`} stroke={TPAL.stoneStroke} strokeWidth={1.3} />
              <rect x={370} y={182} width={24} height={74} fill={`url(#${svgId}-stone)`} stroke={TPAL.stoneStroke} strokeWidth={1.3} />
              <IsoBlock
                x={54}
                y={166}
                w={372}
                h={16}
                dx={6}
                dy={-4}
                frontFill={`url(#${svgId}-steel)`}
                topFill={TPAL.steelLight}
                sideFill={TPAL.steelDark}
                stroke={TPAL.steelStroke}
              />

              {/* Peso propio fijo */}
              {[110, 196, 284, 370].map((fx) => (
                <ForceArrow key={fx} x1={fx} y1={134} x2={fx} y2={162} color={TPAL.blueprint} width={2} />
              ))}
              <Badge x={42} y={118} text="Peso propio (fija)" tone="blue" anchor="start" />

              {/* Camión y viento variables */}
              {showVars && (
                <g pointerEvents="none">
                  <rect x={truckX} y={136} width={54} height={26} rx={4} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.5} />
                  <rect x={truckX + 38} y={142} width={14} height={11} rx={2} fill="#ffffff" stroke={TPAL.warn} strokeWidth={0.9} />
                  <circle cx={truckX + 12} cy={164} r={5} fill={TPAL.ink} />
                  <circle cx={truckX + 42} cy={164} r={5} fill={TPAL.ink} />
                  <ForceArrow x1={438} y1={98} x2={384} y2={98} label="viento" color={TPAL.warn} width={2.2} />
                </g>
              )}

              {beat >= 1 && (
                <ToggleChip
                  x={24}
                  y={274}
                  w={200}
                  label={varLoadOn ? "Quitar tráfico y viento" : "Activar tráfico y viento"}
                  active={varLoadOn}
                  color={TPAL.warn}
                  ariaLabel="Activar o quitar cargas variables de camión y viento"
                  onClick={() => setVarLoadOn((v) => !v)}
                />
              )}
              <Badge x={456} y={286} text={totalLoad} tone={showVars ? "warn" : "blue"} anchor="end" />
            </svg>
          </div>
        </div>
      </>
    );
  }

  const activeBio = BIO_PAIRS[bioIdx]!;
  return (
    <>
      <PageHeading eyebrow="Explicar; copiar a la naturaleza">Naturales y artificiales</PageHeading>
      <div className="nb-columns">
        <div>
          <Reveal at={0} beat={beat}>
            <p>Naturales: esqueletos, caparazones, panales, troncos. Artificiales: las diseñadas por las personas.</p>
          </Reveal>
          <Reveal at={1} beat={beat}>
            <p>La ingeniería copia soluciones eficientes de la naturaleza: tubos huecos como huesos o paneles alveolares como panales.</p>
          </Reveal>
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Biomímesis: hueso hueco frente a tubo y panal frente a panel alveolar">
            <TecDefs id={svgId} />
            <CadBackdrop id={svgId} title="Biomímesis estructural · pulsa una fila" />

            {BIO_PAIRS.map((b, i) => {
              const isSel = bioIdx === i;
              const y = 52 + i * 96;
              return (
                <g
                  key={b.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`${b.nat} inspira a ${b.art}`}
                  data-notebook-interactive="true"
                  style={{ cursor: "pointer" }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setBioIdx(i);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      e.stopPropagation();
                      setBioIdx(i);
                    }
                  }}
                >
                  <rect x={24} y={y} width={186} height={74} rx={8} fill="#ffffff" stroke={isSel ? TPAL.ok : TPAL.panelBorder} strokeWidth={isSel ? 1.9 : 1.1} />
                  <text x={38} y={y + 28} fontSize={12} fontWeight={700} fill={TPAL.ok}>
                    {b.nat}
                  </text>
                  <text x={38} y={y + 46} fontSize={9.5} fill={TPAL.muted}>
                    {b.natSub}
                  </text>
                  <Badge x={60} y={y + 62} text="natural" tone="ok" w={62} />

                  {beat >= 1 && (
                    <>
                      <ForceArrow x1={214} y1={y + 37} x2={264} y2={y + 37} color={b.c} width={2} />
                      <rect x={268} y={y} width={188} height={74} rx={8} fill="#ffffff" stroke={isSel ? b.c : TPAL.panelBorder} strokeWidth={isSel ? 1.9 : 1.1} />
                      <text x={282} y={y + 28} fontSize={12} fontWeight={700} fill={b.c}>
                        {b.art}
                      </text>
                      <text x={282} y={y + 46} fontSize={9.5} fill={TPAL.muted}>
                        {b.artSub}
                      </text>
                      <Badge x={312} y={y + 62} text="artificial" tone={i === 0 ? "blue" : "warn"} w={68} />
                    </>
                  )}
                </g>
              );
            })}

            <rect x={24} y={248} width={432} height={46} rx={7} fill="#ffffff" stroke={activeBio.c} strokeWidth={1.2} />
            <text x={36} y={268} fontSize={10.5} fontWeight={700} fill={activeBio.c}>
              {`${activeBio.nat} → ${activeBio.art}`}
            </text>
            <text x={36} y={284} fontSize={10} fill={TPAL.ink}>
              {activeBio.note}
            </text>
          </svg>
        </div>
      </div>
    </>
  );
}
