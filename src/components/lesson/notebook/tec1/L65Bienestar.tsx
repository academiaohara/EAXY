"use client";

import type { Dispatch, SetStateAction } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { Badge, CadBackdrop, ForceArrow, IsoBlock, TPAL, TecDefs, q, useTecId } from "./dibujo-tec";
import { SvgButton } from "./robot";

/** Tecnología 1.º ESO · 09 Digitalización del entorno personal · 7. Bienestar digital y propiedad intelectual. */

/** Reto: licencia Creative Commons de una foto que se puede usar citando, modificar compartiendo igual y sin uso comercial (CC BY-NC-SA). */
export const MODIFY = ["sí", "sí, compartiendo igual", "no"] as const;
export const license = (commercial: boolean, modify: number) => ["CC BY", commercial ? "" : "-NC", modify === 1 ? "-SA" : modify === 2 ? "-ND" : ""].join("");
export const TARGET = "CC BY-NC-SA";

type State = { commercial: boolean; modify: number; checked: boolean };
const INITIAL: State = { commercial: true, modify: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const modify = s.modify === 0 || s.modify === 1 || s.modify === 2 ? s.modify : INITIAL.modify;
  return { commercial: typeof s.commercial === "boolean" ? s.commercial : INITIAL.commercial, modify, checked: s.checked === true };
};

export function checkLicense(commercial: boolean, modify: number) {
  const l = license(commercial, modify);
  if (l === TARGET) return { ok: true, message: "Conseguido: CC BY-NC-SA. Hay que citarte, no se puede vender y las versiones modificadas llevan la misma licencia." };
  if (commercial) return { ok: false, message: `${l} permite que una empresa use la foto para ganar dinero, y tú no quieres.` };
  if (modify === 0) return { ok: false, message: `${l} permite modificarla, pero no obliga a compartir las versiones con la misma licencia.` };
  return { ok: false, message: `${l} prohíbe modificarla, y tú sí quieres que se pueda.` };
}

const PARTS = [
  { code: "BY", text: "citar al autor", color: TPAL.blueprint, tone: "blue" as const },
  { code: "NC", text: "sin uso comercial", color: TPAL.accent, tone: "accent" as const },
  { code: "SA", text: "compartir igual", color: TPAL.ok, tone: "ok" as const },
  { code: "ND", text: "sin obras derivadas", color: TPAL.warn, tone: "warn" as const },
];

function L65Body({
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

  if (page === 0) {
    const tiles = [
      { label: "descanso", sub: "sin pantalla antes de dormir", tone: "blue" as const, x: 24, y: 46, show: true },
      { label: "equilibrio", sub: "deporte y amistades", tone: "ok" as const, x: 250, y: 46, show: true },
      { label: "intimidad", sub: "la tuya y la de los demás", tone: "accent" as const, x: 24, y: 176, show: beat >= 1 },
      { label: "huella digital", sub: "difícil de borrar", tone: "warn" as const, x: 250, y: 176, show: beat >= 1 },
    ];
    return (
      <>
        <PageHeading eyebrow="Explicar; descanso, equilibrio e intimidad">Cuidarte en el mundo digital</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Descanso: menos pantallas antes de dormir y pausas frecuentes. Equilibrio: combinar el tiempo en línea con deporte y amistades en persona.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Intimidad: tu imagen y tus datos son tuyos, y los de los demás también. Lo que publicas deja una huella difícil de borrar.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Descanso, equilibrio, intimidad y huella digital">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="HÁBITOS SALUDABLES EN LÍNEA" />

              {tiles.map((item) =>
                item.show ? (
                  <g key={item.label}>
                    <rect x={item.x} y={item.y} width={206} height={114} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
                    <Badge x={item.x + 103} y={item.y + 38} text={item.label} tone={item.tone} w={144} />
                    <text x={item.x + 103} y={item.y + 78} textAnchor="middle" fontSize={11} fontWeight={600} fill={TPAL.muted}>
                      {item.sub}
                    </text>
                  </g>
                ) : null,
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const steps = ["1. no responder", "2. guardar pruebas", "3. bloquear y denunciar", "4. contarlo a un adulto"];
    return (
      <>
        <PageHeading eyebrow="Explicar; no responder, guardar, contar">Ciberacoso: qué hacer</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Ciberacoso: insultos, rumores o exclusión repetidos por medios digitales. Sextorsión: amenazar con difundir imágenes íntimas para conseguir algo.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>No respondas, guarda pruebas con capturas, bloquea y denuncia en la plataforma, y cuéntalo a un adulto de confianza o al centro.</p>
              <Note tone="blue">Pedir ayuda es la forma más rápida de pararlo.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pasos ante el ciberacoso">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="PROTOCOLO ANTE EL CIBERACOSO" />

              {steps.map((label, k) => {
                if (k > 0 && beat === 0) return null;
                const y = 46 + k * 64;
                const isLast = k === 3;
                return (
                  <g key={label}>
                    {k > 0 && <ForceArrow x1={240} y1={y - 16} x2={240} y2={y} color={TPAL.steelStroke} width={2} />}
                    <rect
                      x={74}
                      y={y}
                      width={332}
                      height={46}
                      rx={8}
                      fill={isLast ? TPAL.okSoft : "#ffffff"}
                      stroke={isLast ? TPAL.ok : TPAL.blueprint}
                      strokeWidth={1.5}
                    />
                    <text x={240} y={y + 28} textAnchor="middle" fontSize={13} fontWeight={700} fill={isLast ? TPAL.ok : TPAL.blueprintDark}>
                      {label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 2) {
    return (
      <>
        <PageHeading eyebrow="Explicar; derechos de autor y licencias">Propiedad intelectual</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Una obra tiene autor y está protegida por derechos de autor. Para usarla hay que pedir permiso o comprobar su licencia, y siempre citar la fuente.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Las licencias Creative Commons dejan usar una obra con las condiciones que fija el autor, combinando cuatro piezas.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Piezas de las licencias Creative Commons">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="DERECHOS DE AUTOR Y CREATIVE COMMONS" />

              <rect x={44} y={44} width={392} height={54} rx={8} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={1.4} />
              <Badge x={240} y={71} text="© todos los derechos reservados" tone="neutral" w={250} />

              {beat >= 1 &&
                PARTS.map((p, k) => {
                  const x = 44 + (k % 2) * 202;
                  const y = 114 + Math.floor(k / 2) * 92;
                  return (
                    <g key={p.code}>
                      <rect x={x} y={y} width={190} height={78} rx={8} fill="#ffffff" stroke={p.color} strokeWidth={1.4} />
                      <Badge x={x + 95} y={y + 28} text={p.code} tone={p.tone} w={68} />
                      <text x={x + 95} y={y + 60} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={TPAL.ink}>
                        {p.text}
                      </text>
                    </g>
                  );
                })}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const result = state.checked ? checkLicense(state.commercial, state.modify) : null;
  const solved = result?.ok === true;
  const l = license(state.commercial, state.modify);
  const codes = l.replace("CC ", "").split("-");

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Elige la licencia</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">Publicas una foto tuya. Quieres que cualquiera la use citándote y que pueda modificarla, siempre que comparta su versión en las mismas condiciones. Pero nadie debe ganar dinero con ella.</p>
          <p className="nb-caption">Pulsa cada condición para cambiarla. La licencia se monta al momento.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: condiciones de una licencia Creative Commons">
            <TecDefs id={id} />
            <CadBackdrop id={id} title="GENERADOR DE LICENCIA CREATIVE COMMONS" />

            <text x={32} y={56} fontSize={12.5} fontWeight={700} fill={TPAL.ink}>
              ¿Uso comercial?
            </text>
            <SvgButton
              x={224}
              y={38}
              w={226}
              h={28}
              label={state.commercial ? "sí" : "no"}
              aria={`uso comercial: ${state.commercial ? "sí" : "no"}`}
              onPress={() => setState((s) => ({ ...s, commercial: !s.commercial, checked: false }))}
              color={TPAL.accent}
            />

            <text x={32} y={102} fontSize={12.5} fontWeight={700} fill={TPAL.ink}>
              ¿Se puede modificar?
            </text>
            <SvgButton
              x={224}
              y={84}
              w={226}
              h={28}
              label={MODIFY[state.modify]}
              aria={`modificar: ${MODIFY[state.modify]}`}
              onPress={() => setState((s) => ({ ...s, modify: (s.modify + 1) % 3, checked: false }))}
              color={TPAL.ok}
            />

            {/* Placa ensamblada de la licencia */}
            <IsoBlock
              x={44}
              y={136}
              w={392}
              h={154}
              dx={6}
              dy={-5}
              frontFill="#ffffff"
              topFill={TPAL.steelLight}
              sideFill={TPAL.steelMid}
              stroke={solved || l === TARGET ? TPAL.ok : TPAL.ink}
            />
            <text x={240} y={176} textAnchor="middle" fontSize={21} fontWeight={700} fill={solved || l === TARGET ? TPAL.ok : TPAL.ink}>
              {l}
            </text>

            {codes.map((c, k) => {
              const p = PARTS.find((part) => part.code === c);
              if (!p) return null;
              const x = 240 + (k - (codes.length - 1) / 2) * 116;
              return (
                <g key={c}>
                  <rect x={q(x - 52)} y={200} width={104} height={68} rx={7} fill={TPAL.panel} stroke={p.color} strokeWidth={1.3} />
                  <Badge x={x} y={222} text={c} tone={p.tone} w={54} />
                  <text x={q(x)} y={252} textAnchor="middle" fontSize={10} fontWeight={600} fill={TPAL.ink}>
                    {p.text}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </>
  );
}

export default function L65Bienestar() {
  const [state, setState] = useNotebookState("tec1-65", INITIAL, validate);
  const solved = state.checked && checkLicense(state.commercial, state.modify).ok;

  const pages: NotebookPage[] = [
    {
      title: "Cuidarte en el mundo digital",
      beats: 2,
      tutor: {
        say: ["El bienestar digital es usar la tecnología cuidando la salud física, emocional y social."],
        doubts: [{ id: "huella", label: "¿Se puede borrar lo que publico?", message: "Es difícil: alguien puede haberlo copiado o guardado. Piensa antes de publicar." }],
      },
    },
    {
      title: "Ciberacoso: qué hacer",
      beats: 2,
      tutor: {
        say: ["Ante el ciberacoso o la sextorsión, quien lo sufre no tiene la culpa y no está solo."],
        doubts: [{ id: "testigo", label: "¿Y si solo lo veo?", message: "No lo difundas ni le des «me gusta», apoya a la víctima y cuéntalo a un adulto." }],
      },
    },
    {
      title: "Propiedad intelectual",
      beats: 2,
      tutor: {
        say: ["Una foto, una canción o un texto tienen autor, aunque estén en internet."],
        doubts: [{ id: "internet", label: "¿Si está en internet es libre?", message: "No: que se pueda descargar no significa que se pueda usar. Hay que mirar la licencia." }],
      },
    },
    {
      title: "Elige la licencia",
      done: solved,
      tutor: {
        say: ["Creative Commons combina condiciones: citar (BY), sin uso comercial (NC), compartir igual (SA) o sin cambios (ND)."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Quieres que se pueda modificar, pero solo si la versión nueva se comparte en las mismas condiciones." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-65" title="Bienestar digital y propiedad intelectual" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => <L65Body page={page} beat={beat} state={state} setState={setState} />}
    </Notebook>
  );
}
