"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, DimLine, ForceArrow, IsoBlock, TPAL, TecDefs, ToggleChip, q, useTecId } from "./dibujo-tec";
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

function NetiquetteIcon({ kind, x, y, color }: { kind: "respeto" | "claridad" | "privacidad" | "verificar"; x: number; y: number; color: string }) {
  if (kind === "respeto") {
    return (
      <g>
        <circle cx={x} cy={y} r={12} fill={`${color}18`} stroke={color} strokeWidth={1.3} />
        <path d={`M${q(x - 5)},${q(y - 2)} h10 v6 h-4 l-3,3 v-3 h-3 z`} fill="none" stroke={color} strokeWidth={1.3} strokeLinejoin="round" />
      </g>
    );
  }
  if (kind === "claridad") {
    return (
      <g>
        <circle cx={x} cy={y} r={12} fill={`${color}18`} stroke={color} strokeWidth={1.3} />
        <line x1={q(x - 6)} x2={q(x + 6)} y1={q(y - 3)} y2={q(y - 3)} stroke={color} strokeWidth={1.6} strokeLinecap="round" />
        <line x1={q(x - 6)} x2={q(x + 4)} y1={q(y + 1)} y2={q(y + 1)} stroke={color} strokeWidth={1.6} strokeLinecap="round" />
        <line x1={q(x - 6)} x2={q(x + 2)} y1={q(y + 5)} y2={q(y + 5)} stroke={color} strokeWidth={1.6} strokeLinecap="round" />
      </g>
    );
  }
  if (kind === "privacidad") {
    return (
      <g>
        <circle cx={x} cy={y} r={12} fill={`${color}18`} stroke={color} strokeWidth={1.3} />
        <rect x={q(x - 5)} y={q(y - 1)} width={10} height={7} rx={1.5} fill="none" stroke={color} strokeWidth={1.3} />
        <path d={`M${q(x - 3)},${q(y - 1)} v-3 a3,3 0 0 1 6,0 v3`} fill="none" stroke={color} strokeWidth={1.3} />
      </g>
    );
  }
  return (
    <g>
      <circle cx={x} cy={y} r={12} fill={`${color}18`} stroke={color} strokeWidth={1.3} />
      <path d={`M${q(x - 5)},${q(y)} l3.5,3.5 l6.5,-7`} fill="none" stroke={color} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function PrecisionScene({ beat }: { beat: number }) {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un mensaje vago y uno técnico con su dibujo">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Comunicación técnica · especificación" />

      {/* Tarjeta superior: mensaje vago */}
      <g>
        <rect x={36} y={36} width={408} height={54} rx={8} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.3} />
        <Badge x={88} y={50} text="MENSAJE VAGO" tone="warn" w={92} />
        <text x={144} y={54} fontSize={12} fontWeight={600} fill={TPAL.ink}>
          «Haz la cosa con un poco de madera»
        </text>
        {[
          [82, "¿pieza?"],
          [192, "¿cuántas?"],
          [306, "¿medida?"],
        ].map(([bx, txt]) => (
          <Badge key={String(txt)} x={Number(bx)} y={74} text={String(txt)} tone="neutral" w={72} />
        ))}
      </g>

      {beat >= 1 && (
        <g>
          <ForceArrow x1={240} y1={94} x2={240} y2={118} color={TPAL.ok} width={2.4} />

          {/* Tarjeta media: orden técnica */}
          <rect x={36} y={122} width={408} height={44} rx={8} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.4} />
          <Badge x={88} y={144} text="ESPECIFICACIÓN" tone="ok" w={92} />
          <text x={144} y={148} fontSize={12} fontWeight={700} fill={TPAL.ink}>
            «Corta 4 listones de pino de 50 cm»
          </text>

          {/* 4 listones de madera en 2.5D */}
          {[0, 1, 2, 3].map((k) => {
            const ly = 182 + k * 23;
            return (
              <g key={k}>
                <IsoBlock
                  x={64}
                  y={ly}
                  w={286}
                  h={12}
                  dx={7}
                  dy={-4}
                  frontFill={`url(#${id}-wood)`}
                  topFill={TPAL.woodLight}
                  sideFill={TPAL.woodDark}
                  stroke={TPAL.woodStroke}
                  strokeWidth={1.1}
                >
                  <line x1={80} x2={334} y1={ly + 4} y2={ly + 4} stroke={TPAL.woodGrain} strokeWidth={0.7} strokeOpacity={0.7} />
                  <line x1={96} x2={316} y1={ly + 8} y2={ly + 8} stroke={TPAL.woodGrain} strokeWidth={0.7} strokeOpacity={0.55} />
                </IsoBlock>
              </g>
            );
          })}

          <Badge x={402} y={224} text="× 4 · pino" tone="blue" w={76} />
          <DimLine x1={64} y1={274} x2={350} y2={274} label="50 cm" offset={16} color={TPAL.blueprint} />
        </g>
      )}
    </svg>
  );
}

function NetiquetaScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [shouting, setShouting] = useState(false);

  const cards: { kind: "respeto" | "claridad" | "privacidad" | "verificar"; x: number; y: number; title: string; sub: string; color: string; minBeat: number }[] = [
    { kind: "respeto", x: 30, y: 40, title: "respeto", sub: "argumentos, no insultos", color: TPAL.blueprint, minBeat: 0 },
    { kind: "claridad", x: 250, y: 40, title: "claridad", sub: "asunto, saludo, sin GRITOS", color: TPAL.ok, minBeat: 0 },
    { kind: "privacidad", x: 30, y: 122, title: "privacidad", sub: "pide permiso antes", color: TPAL.accent, minBeat: 1 },
    { kind: "verificar", x: 250, y: 122, title: "verificar", sub: "comprueba antes de reenviar", color: TPAL.copperMid, minBeat: 1 },
  ];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Normas de la netiqueta y simulación de tono">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Netiqueta · convivencia digital" />

      {cards.map(
        (c) =>
          beat >= c.minBeat && (
            <g key={c.kind}>
              <rect x={c.x} y={c.y} width={200} height={68} rx={8} fill="#ffffff" stroke={c.color} strokeWidth={1.3} />
              <NetiquetteIcon kind={c.kind} x={c.x + 24} y={c.y + 34} color={c.color} />
              <text x={c.x + 46} y={c.y + 29} fontSize={12.5} fontWeight={700} fill={c.color}>
                {c.title}
              </text>
              <text x={c.x + 46} y={c.y + 47} fontSize={10.5} fill={TPAL.muted}>
                {c.sub}
              </text>
            </g>
          ),
      )}

      {/* Simulador de tono en vivo */}
      <rect x={30} y={206} width={420} height={92} rx={8} fill="#ffffff" stroke={shouting ? TPAL.warn : TPAL.ok} strokeWidth={1.4} />
      <text x={44} y={226} fontSize={10.5} fontWeight={700} fill={TPAL.muted}>
        VISTA PREVIA DEL MENSAJE
      </text>
      <ToggleChip
        x={286}
        y={212}
        w={154}
        h={22}
        label={shouting ? "Tono normal" : "Simular MAYÚSCULAS"}
        active={shouting}
        color={TPAL.warn}
        ariaLabel="Simular tono en mayúsculas"
        onClick={() => setShouting((v) => !v)}
      />
      <rect x={44} y={244} width={250} height={38} rx={6} fill={shouting ? TPAL.warnSoft : TPAL.okSoft} stroke={shouting ? TPAL.warn : TPAL.ok} strokeWidth={1} />
      <text x={56} y={267} fontSize={12.5} fontWeight={700} fill={shouting ? TPAL.warn : TPAL.ink}>
        {shouting ? "NO ME SALE NADA!!!" : "¿El listón mide 50 cm?"}
      </text>
      <Badge x={372} y={263} text={shouting ? "se lee como un grito" : "claro y respetuoso"} tone={shouting ? "warn" : "ok"} w={132} />
    </svg>
  );
}

function EmailChallengeScene({
  state,
  solved,
  onCycle,
}: {
  state: State;
  solved: boolean;
  onCycle: (index: number) => void;
}) {
  const id = useTecId();
  const readyCount = state.pick.filter((v) => v === 2).length;
  const rowTone = (v: number): "neutral" | "warn" | "ok" => (v === 0 ? "neutral" : v === 1 ? "warn" : "ok");
  const rowStatus = (v: number) => (v === 0 ? "vacío" : v === 1 ? "vago" : "claro");

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: partes de un correo a la profesora">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Bandeja de salida · correo técnico" />

      {/* Ventana de correo */}
      <rect x={24} y={38} width={432} height={208} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.3} />
      <path d="M24,46 a8,8 0 0 1 8,-8 h416 a8,8 0 0 1 8,8 v20 h-432 z" fill={solved ? TPAL.okSoft : TPAL.blueprintSoft} stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={1} />
      <text x={38} y={56} fontSize={11} fontWeight={700} fill={TPAL.ink}>
        Para: Marta · profesora de Tecnología
      </text>
      <Badge x={412} y={51} text={`${readyCount}/3`} tone={readyCount === 3 ? "ok" : "blue"} w={56} />

      {PARTS.map((p, k) => {
        const y = 75 + k * 45;
        const val = state.pick[k];
        return (
          <g key={p.key}>
            <rect x={34} y={y} width={412} height={37} rx={6} fill={TPAL.panel} stroke={TPAL.panelBorder} strokeWidth={0.9} />
            <text x={44} y={y + 15} fontSize={9.5} fontWeight={700} fill={TPAL.muted}>
              {p.label.toUpperCase()}
            </text>
            <text x={44} y={y + 30} fontSize={12} fontWeight={k === 0 ? 700 : 500} fill={val === 0 && k < 2 ? TPAL.muted : TPAL.ink}>
              {p.options[val]}
            </text>
            <Badge x={406} y={y + 18.5} text={rowStatus(val)} tone={rowTone(val)} w={62} />
          </g>
        );
      })}

      <text x={38} y={234} fontSize={11.5} fill={TPAL.muted}>
        Gracias. Un saludo, Leo
      </text>

      {PARTS.map((p, k) => (
        <SvgButton
          key={p.key}
          x={24 + k * 148}
          y={260}
          w={136}
          h={30}
          label={`cambiar ${p.label.toLowerCase()}`}
          aria={`${p.key}: ${p.options[state.pick[k]]}`}
          onPress={() => onCycle(k)}
          color={TPAL.blueprint}
        />
      ))}
    </svg>
  );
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
    <Notebook lessonId="tec1-66" title="Comunicación técnica y etiqueta digital" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; qué, cuánto y cómo">Hablar y escribir con precisión</PageHeading>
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
                  <PrecisionScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; normas de convivencia en línea">La netiqueta</PageHeading>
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
                  <NetiquetaScene beat={beat} />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Un correo que se pueda responder</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">No sabes qué medida tiene el listón de la práctica 3. Escribe a tu profesora, Marta, un correo que pueda contestar sin pedirte más datos.</p>
                <p className="nb-caption">Pulsa cada parte del correo para cambiarla. El correo se reescribe al momento.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <EmailChallengeScene
                  state={state}
                  solved={solved}
                  onCycle={(k) =>
                    setState((s) => ({
                      pick: s.pick.map((v, i) => (i === k ? (v + 1) % 3 : v)) as Choice,
                      checked: false,
                    }))
                  }
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
