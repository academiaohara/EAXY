"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 03 Materiales y fabricación · 4. Metales, plásticos y materiales compuestos. */

export function checkBikeMaterials(frameCarbon: boolean, cableCopper: boolean, gripRubber: boolean, bottlePet: boolean) {
  if (!frameCarbon) return { ok: false, message: "El cuadro de fundición es muy pesado y frágil: usa fibra de carbono." };
  if (!cableCopper) return { ok: false, message: "El PVC es aislante: la conducción eléctrica necesita cobre." };
  if (!gripRubber) return { ok: false, message: "La baquelita es rígida y dura: los puños necesitan caucho elastómero." };
  if (!bottlePet) return { ok: false, message: "La melamina es termoestable y no se moldea por soplado reciclable: usa PET termoplástico." };
  return { ok: true, message: "Conseguido: carbono (ligero y fuerte), cobre (conductor), caucho (elástico) y PET (termoplástico reciclable)." };
}

type State = { frameCarbon: boolean; cableCopper: boolean; gripRubber: boolean; bottlePet: boolean; checked: boolean };
const INITIAL: State = { frameCarbon: false, cableCopper: false, gripRubber: false, bottlePet: false, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    frameCarbon: s.frameCarbon === true,
    cableCopper: s.cableCopper === true,
    gripRubber: s.gripRubber === true,
    bottlePet: s.bottlePet === true,
    checked: s.checked === true,
  };
};

function MetalsScene() {
  const id = useTecId();
  const rows = [
    { name: "Férricos", desc: "acero (Fe + C < 2 %) · fundición (frágil)", color: TPAL.blueprint },
    { name: "No férricos", desc: "aluminio (ligero) · cobre (conductor)", color: TPAL.ok },
    { name: "Aleaciones", desc: "latón (Cu + Zn) · bronce (Cu + Sn)", color: TPAL.copperMid },
  ] as const;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Clasificación de metales férricos, no férricos y aleaciones">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Metales y aleaciones" />
      {rows.map((r, k) => {
        const y = 58 + k * 74;
        return (
          <g key={r.name}>
            <rect x={28} y={y} width={424} height={58} rx={8} fill="#ffffff" stroke={r.color} strokeWidth={1.4} />
            <Badge x={96} y={y + 29} text={r.name} tone={k === 0 ? "blue" : k === 1 ? "ok" : "warn"} w={106} />
            <text x={166} y={y + 33} fontSize={11} fill={TPAL.ink}>
              {r.desc}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function PlasticsHeatScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [hot, setHot] = useState(false);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Efecto del calor sobre termoplásticos, termoestables y elastómeros">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Plásticos frente al calor" />

      {[
        { name: "Termoplásticos", ex: "PET · PVC · PLA", state: hot ? "se ablandan y moldean" : "sólido rígido", color: TPAL.ok },
        { name: "Termoestables", ex: "baquelita · melamina · epoxi", state: hot ? "NO funden (se queman)" : "sólido rígido", color: TPAL.warn },
        { name: "Elastómeros", ex: "caucho · silicona", state: hot ? "se degradan si pasa el límite" : "elástico y flexible", color: TPAL.accent },
      ].map((p, k) => {
        const y = 48 + k * 72;
        return (
          <g key={p.name}>
            <rect x={28} y={y} width={424} height={60} rx={8} fill={hot ? `${p.color}18` : "#ffffff"} stroke={p.color} strokeWidth={1.4} />
            <Badge x={102} y={y + 20} text={p.name} tone={k === 0 ? "ok" : k === 1 ? "warn" : "accent"} w={122} />
            <text x={180} y={y + 24} fontSize={10.5} fill={TPAL.muted}>
              {p.ex}
            </text>
            <text x={44} y={y + 46} fontSize={11} fontWeight={700} fill={p.color}>
              {p.state}
            </text>
          </g>
        );
      })}

      {beat >= 1 && (
        <ToggleChip
          x={140}
          y={274}
          w={200}
          h={26}
          label={hot ? "Enfriar a 20 °C" : "Calentar a 180 °C"}
          active={hot}
          color={TPAL.warn}
          ariaLabel="Calentar a 180 °C"
          onClick={() => setHot((v) => !v)}
        />
      )}
    </svg>
  );
}

function CompositesScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Materiales compuestos: matriz y refuerzo">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Materiales compuestos" />

      <rect x={32} y={62} width={186} height={116} rx={8} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.4} />
      <Badge x={125} y={88} text="MATRIZ" tone="blue" w={88} />
      <text x={125} y={128} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ink}>
        resina / hormigón
      </text>
      <text x={125} y={148} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
        da forma y protege
      </text>

      <rect x={262} y={62} width={186} height={116} rx={8} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.4} />
      <Badge x={355} y={88} text="REFUERZO" tone="ok" w={98} />
      <text x={355} y={128} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ink}>
        fibras / acero
      </text>
      <text x={355} y={148} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
        aporta resistencia
      </text>

      <Badge x={240} y={232} text="Fibra de carbono · fibra de vidrio · hormigón armado" tone="accent" w={354} />
    </svg>
  );
}

function BikeChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const okCount = [state.frameCarbon, state.cableCopper, state.gripRubber, state.bottlePet].filter(Boolean).length;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: elegir materiales de una bicicleta de competición">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Bicicleta · selección de materiales" />

      <Badge x={392} y={25} text={`${okCount} / 4 correctos`} tone={solved ? "ok" : okCount === 4 ? "blue" : "warn"} w={116} />

      {/* Esquema geométrico de bicicleta */}
      <rect x={28} y={48} width={424} height={162} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.2} />
      <circle cx={146} cy={156} r={38} fill="none" stroke={TPAL.ink} strokeWidth={4} />
      <circle cx={322} cy={156} r={38} fill="none" stroke={TPAL.ink} strokeWidth={4} />
      {/* Cuadro */}
      <polygon
        points="146,156 226,156 286,98 194,98"
        fill="none"
        stroke={state.frameCarbon ? TPAL.ok : TPAL.warn}
        strokeWidth={5}
        strokeLinejoin="round"
      />
      <line x1={286} y1={98} x2={322} y2={156} stroke={state.frameCarbon ? TPAL.ok : TPAL.warn} strokeWidth={4} />
      {/* Puño / manillar */}
      <line x1={274} y1={84} x2={308} y2={84} stroke={state.gripRubber ? TPAL.ok : TPAL.warn} strokeWidth={6} strokeLinecap="round" />
      {/* Cable eléctrico luz */}
      <path d="M280,98 Q298,128 312,118" fill="none" stroke={state.cableCopper ? TPAL.ok : TPAL.warn} strokeWidth={2.6} />
      {/* Botella */}
      <rect x={228} y={118} width={18} height={28} rx={4} fill={state.bottlePet ? TPAL.okSoft : TPAL.warnSoft} stroke={state.bottlePet ? TPAL.ok : TPAL.warn} strokeWidth={1.8} />

      <Badge x={92} y={76} text="cuadro" tone={state.frameCarbon ? "ok" : "warn"} w={68} />
      <Badge x={368} y={76} text="puños" tone={state.gripRubber ? "ok" : "warn"} w={68} />
      <Badge x={386} y={118} text="cable" tone={state.cableCopper ? "ok" : "warn"} w={68} />
      <Badge x={92} y={118} text="botella" tone={state.bottlePet ? "ok" : "warn"} w={68} />

      {/* 4 botones 2×2 */}
      <SvgButton x={28} y={228} w={204} h={30} label={`cuadro: ${state.frameCarbon ? "fibra carbono" : "fundición"}`} aria={`cuadro: ${state.frameCarbon ? "fibra carbono" : "fundición"}`} onPress={() => onSet({ frameCarbon: !state.frameCarbon })} color={state.frameCarbon ? TPAL.ok : TPAL.warn} />
      <SvgButton x={248} y={228} w={204} h={30} label={`cable: ${state.cableCopper ? "cobre" : "PVC"}`} aria={`cable: ${state.cableCopper ? "cobre" : "PVC"}`} onPress={() => onSet({ cableCopper: !state.cableCopper })} color={state.cableCopper ? TPAL.ok : TPAL.warn} />
      <SvgButton x={28} y={268} w={204} h={30} label={`puños: ${state.gripRubber ? "caucho" : "baquelita"}`} aria={`puños: ${state.gripRubber ? "caucho" : "baquelita"}`} onPress={() => onSet({ gripRubber: !state.gripRubber })} color={state.gripRubber ? TPAL.ok : TPAL.warn} />
      <SvgButton x={248} y={268} w={204} h={30} label={`botella: ${state.bottlePet ? "PET" : "melamina"}`} aria={`botella: ${state.bottlePet ? "PET" : "melamina"}`} onPress={() => onSet({ bottlePet: !state.bottlePet })} color={state.bottlePet ? TPAL.ok : TPAL.warn} />
    </svg>
  );
}

export default function L17MetalesPlasticos() {
  const [state, setState] = useNotebookState("tec2-17", INITIAL, validate);
  const result = state.checked ? checkBikeMaterials(state.frameCarbon, state.cableCopper, state.gripRubber, state.bottlePet) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Metales y aleaciones",
      beats: 1,
      tutor: {
        say: ["Férricos llevan hierro (acero, fundición). Las aleaciones mejoran dureza o corrosión."],
        doubts: [{ id: "laton", label: "¿Qué lleva el latón?", message: "Cobre y zinc. El bronce combina cobre y estaño." }],
      },
    },
    {
      title: "Plásticos y calor",
      beats: 2,
      tutor: {
        say: ["Termoplásticos se ablandan y reciclan; termoestables no vuelven a fundir; elastómeros son elásticos."],
        doubts: [{ id: "pla", label: "¿El PLA es termoplástico?", message: "Sí: por eso se funde en las impresoras 3D." }],
      },
    },
    {
      title: "Materiales compuestos",
      beats: 1,
      tutor: {
        say: ["Unen una matriz y un refuerzo para conseguir ligereza y gran resistencia a la vez."],
        doubts: [{ id: "hormigon", label: "¿El hormigón armado es compuesto?", message: "Sí: hormigón (matriz a compresión) + barras de acero (refuerzo a tracción)." }],
      },
    },
    {
      title: "Equipa la bici de competición",
      done: solved,
      tutor: {
        say: ["Asigna el material más adecuado a cuadro, cable de luz, puños y botella."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Fibra de carbono, cobre, caucho y PET." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-17" title="Metales, plásticos y materiales compuestos" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; familias metálicas">Metales y aleaciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Los metales férricos contienen hierro (acero, fundición). Los no férricos (aluminio, cobre) y las aleaciones (latón, bronce) aportan ligereza o conductividad.</p>
                </div>
                <div>
                  <MetalsScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; comportamiento térmico">Plásticos y calor</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Según cómo reaccionan al calor distinguimos termoplásticos, termoestables y elastómeros.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsa «Calentar a 180 °C» para ver qué sucede con cada familia.</p>
                  </Reveal>
                </div>
                <div>
                  <PlasticsHeatScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; sumar ventajas">Materiales compuestos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Un material compuesto combina una matriz y un refuerzo para lograr propiedades que ninguno tiene por separado.</p>
                  <Note tone="blue">Fibra de carbono = resina + fibras de carbono (ligera y muy resistente).</Note>
                </div>
                <div>
                  <CompositesScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Equipa la bici de competición</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Elige el material adecuado para cada parte: cuadro ligero y resistente, cable conductor, puños elásticos y botella reciclable.</p>
                <p className="nb-caption">Pulsa los cuatro botones de selección.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <BikeChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
