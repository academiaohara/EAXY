"use client";

import type { Dispatch, KeyboardEvent, SetStateAction } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { Badge, CadBackdrop, IsoBlock, TPAL, TecDefs, q, useTecId } from "./dibujo-tec";
import { SvgButton } from "./robot";

/** Tecnología 1.º ESO · 09 Digitalización del entorno personal · 5. Cuentas, contraseñas y datos personales. */

/** Reto: elegir longitud y tipos de caracteres para que un ordenador que prueba mil millones de contraseñas por segundo tarde un año o más. */
export const SETS = [
  { name: "minúsculas", size: 26, sample: "kqmrtvxbdh" },
  { name: "mayúsculas", size: 26, sample: "PLWZNGQSEA" },
  { name: "números", size: 10, sample: "7395184620" },
  { name: "símbolos", size: 32, sample: "#%&!?$*@+=" },
] as const;
export const PER_SECOND = 1e9;
export const YEAR = 365 * 24 * 3600;
export const MIN_LEN = 4;
export const MAX_LEN = 16;

export const alphabet = (on: readonly boolean[]) => SETS.reduce((n, s, k) => n + (on[k] ? s.size : 0), 0);
/** Segundos en probar todas las combinaciones. */
export const crackSeconds = (on: readonly boolean[], length: number) => alphabet(on) ** length / PER_SECOND;

/** Tiempo en la unidad más legible. */
export function describe(sec: number) {
  if (sec >= 1e6 * YEAR) return "más de un millón de años";
  const units: [number, string, string][] = [
    [YEAR, "año", "años"],
    [24 * 3600, "día", "días"],
    [3600, "hora", "horas"],
    [60, "minuto", "minutos"],
    [1, "s", "s"],
  ];
  const [size, one, many] = units.find(([u]) => sec >= u) ?? [1, "s", "s"];
  const v = sec / size;
  const digits = v < 10 ? 1 : 0;
  return `${plainRelation(v, digits)} ${Number(v.toFixed(digits)) === 1 ? one : many}`;
}

type Flags = [boolean, boolean, boolean, boolean];
type State = { on: Flags; length: number; checked: boolean };
const INITIAL: State = { on: [true, false, false, false], length: 6, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const on = Array.isArray(s.on) && s.on.length === 4 && s.on.every((v) => typeof v === "boolean") && s.on.some(Boolean) ? (s.on as Flags) : INITIAL.on;
  const length = typeof s.length === "number" && Number.isInteger(s.length) && s.length >= MIN_LEN && s.length <= MAX_LEN ? s.length : INITIAL.length;
  return { on, length, checked: s.checked === true };
};

/** «≈ 15 horas» → «unas 15 horas»; «= 3 años» → «3 años». */
const about = (d: string) => d.replace(/^=\s/, "").replace(/^≈\s/, /horas?$/.test(d) ? "unas " : "unos ");

export function checkPassword(on: readonly boolean[], length: number) {
  const n = alphabet(on);
  const sec = crackSeconds(on, length);
  const base = `${n} caracteres posibles y ${length} de longitud: ${n} elevado a ${length} combinaciones. A mil millones por segundo, se prueban todas en ${about(describe(sec))}`;
  if (sec < YEAR) return { ok: false, message: `${base}. Menos de un año: alárgala o usa más tipos de caracteres.` };
  return { ok: true, message: `Conseguido: ${base}. Cada carácter más multiplica el tiempo por ${n}.` };
}

function L63Body({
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
    return (
      <>
        <PageHeading eyebrow="Explicar; tu entorno digital">Cuentas y datos personales</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>El entorno digital de aprendizaje son el correo y el aula virtual del centro, los documentos en la nube y las aplicaciones de clase. Cada cuenta es personal: no se comparte.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Antes de crear una cuenta, mira qué datos pide y para qué. Revisa la privacidad: quién ve tu perfil y si comparte tus datos con otros.</p>
              <Note tone="blue">Un servicio gratis suele pagarse con tus datos.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuentas del centro y datos personales">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="PRIVACIDAD Y CONTROL DE CUENTAS" />

              <rect x={26} y={46} width={428} height={74} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.4} />
              <IsoBlock x={44} y={60} w={42} h={42} dx={4} dy={-3} frontFill={TPAL.blueprintSoft} topFill="#eff6ff" sideFill="#bfdbfe" stroke={TPAL.blueprint} />
              <text x={65} y={86} textAnchor="middle" fontSize={14} fontWeight={700} fill={TPAL.blueprintDark}>
                ID
              </text>
              <Badge x={182} y={70} text="cuenta personal" tone="blue" w={132} />
              <text x={346} y={88} textAnchor="middle" fontSize={11} fontWeight={600} fill={TPAL.muted}>
                no se comparte con nadie
              </text>

              {beat >= 1 && (
                <g>
                  <rect x={26} y={134} width={206} height={76} rx={8} fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.3} />
                  <Badge x={129} y={158} text="¿qué datos pide?" tone="warn" w={146} />
                  <text x={129} y={188} textAnchor="middle" fontSize={11} fill={TPAL.muted}>
                    nombre, foto, ubicación
                  </text>

                  <rect x={248} y={134} width={206} height={76} rx={8} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.3} />
                  <Badge x={351} y={158} text="¿para qué?" tone="accent" w={122} />
                  <text x={351} y={188} textAnchor="middle" fontSize={11} fill={TPAL.muted}>
                    política de privacidad
                  </text>

                  <rect x={26} y={224} width={428} height={64} rx={8} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.4} />
                  <text x={240} y={261} textAnchor="middle" fontSize={13} fontWeight={700} fill={TPAL.ok}>
                    ✓ perfil privado · solo los datos necesarios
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
    return (
      <>
        <PageHeading eyebrow="Explicar; larga, única y sin datos tuyos">Buenas prácticas</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Larga: una frase de cuatro palabras es mejor que una palabra rara de ocho letras. Única: si se filtra una, no caen las demás. Sin nombre, fecha de nacimiento ni mascota.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Activa la verificación en dos pasos, usa un gestor de contraseñas y cierra la sesión en equipos que no son tuyos.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Contraseñas débiles y fuertes">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="FORTALEZA DE CONTRASEÑAS Y 2FA" />

              <rect x={24} y={46} width={206} height={68} rx={8} fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.4} />
              <Badge x={127} y={68} text="123456 · débil" tone="warn" w={144} />
              <text x={127} y={96} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
                cae al instante
              </text>

              <rect x={250} y={46} width={206} height={68} rx={8} fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.4} />
              <Badge x={353} y={68} text="Lucas2011" tone="warn" w={122} />
              <text x={353} y={96} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
                datos personales
              </text>

              <rect x={24} y={128} width={432} height={74} rx={8} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.6} />
              <text x={240} y={158} textAnchor="middle" fontSize={15} fontWeight={700} fill={TPAL.ok}>
                tren-nube-lápiz-farol
              </text>
              <text x={240} y={182} textAnchor="middle" fontSize={11} fontWeight={600} fill={TPAL.ink}>
                ✓ larga, única y sin datos tuyos
              </text>

              {beat >= 1 && (
                <g>
                  <rect x={24} y={216} width={206} height={72} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.3} />
                  <Badge x={127} y={240} text="dos pasos (2FA)" tone="blue" w={142} />
                  <text x={127} y={268} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
                    código extra en el móvil
                  </text>

                  <rect x={250} y={216} width={206} height={72} rx={8} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.3} />
                  <Badge x={353} y={240} text="gestor" tone="accent" w={110} />
                  <text x={353} y={268} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
                    una distinta en cada sitio
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const result = state.checked ? checkPassword(state.on, state.length) : null;
  const solved = result?.ok === true;
  const sec = crackSeconds(state.on, state.length);
  const enabled = SETS.filter((_, k) => state.on[k]);
  const sample = Array.from({ length: state.length }, (_, k) => enabled[k % enabled.length].sample[Math.floor(k / enabled.length) % 10]);
  const lx = (s: number) => 42 + ((Math.max(-6, Math.min(12, Math.log10(s))) + 6) / 18) * 396;
  const toggle = (k: number) => setState((s) => (s.on.filter(Boolean).length === 1 && s.on[k] ? s : { ...s, on: s.on.map((v, i) => (i === k ? !v : v)) as Flags, checked: false }));
  const strongEnough = sec >= YEAR;

  const changeLen = (next: number) => {
    const clamped = Math.max(MIN_LEN, Math.min(MAX_LEN, Math.round(next)));
    setState((s) => (s.length === clamped ? s : { ...s, length: clamped, checked: false }));
  };
  const onLenKey = (e: KeyboardEvent<SVGGElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      e.stopPropagation();
      changeLen(state.length + 1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      e.stopPropagation();
      changeLen(state.length - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      e.stopPropagation();
      changeLen(MIN_LEN);
    } else if (e.key === "End") {
      e.preventDefault();
      e.stopPropagation();
      changeLen(MAX_LEN);
    }
  };

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Una contraseña que aguante un año</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">Un ordenador prueba mil millones de contraseñas por segundo. Elige la longitud y los tipos de caracteres para que tarde al menos un año en probarlas todas.</p>
          <p className="nb-caption">Pulsa los tipos de caracteres y ajusta la longitud. La barra del tiempo es logarítmica: cada marca es 1000 veces la anterior.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: longitud y tipos de caracteres de una contraseña">
            <TecDefs id={id} />
            <CadBackdrop id={id} title="ENTROPÍA · MIL MILLONES DE INTENTOS/S" />

            {SETS.map((s, k) => (
              <SvgButton
                key={s.name}
                x={20 + k * 113}
                y={40}
                w={104}
                h={26}
                label={`${state.on[k] ? "✓ " : ""}${s.name}`}
                aria={`${s.name}: ${state.on[k] ? "sí" : "no"}`}
                onPress={() => toggle(k)}
                color={state.on[k] ? TPAL.blueprint : TPAL.muted}
              />
            ))}

            {/* Celdas de muestra */}
            {sample.map((ch, k) => {
              const cx = 240 - (state.length * 25) / 2 + k * 25;
              return (
                <g key={k}>
                  <rect x={q(cx)} y={78} width={21} height={28} rx={4} fill="#ffffff" stroke={strongEnough ? TPAL.ok : TPAL.ink} strokeWidth={1.3} />
                  <text x={q(cx + 10.5)} y={97} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={TPAL.ink}>
                    {ch}
                  </text>
                </g>
              );
            })}

            <Badge
              x={240}
              y={130}
              text={`${alphabet(state.on)} caracteres posibles; tiempo ${describe(sec)}`}
              tone={solved || strongEnough ? "ok" : "warn"}
              w={316}
            />

            {/* Escala logarítmica */}
            <rect x={42} y={156} width={396} height={18} rx={4} fill="#f1f5f9" stroke={TPAL.panelBorder} />
            <rect
              x={44}
              y={158}
              width={q(Math.max(4, lx(sec) - 44))}
              height={14}
              rx={3}
              fill={solved || strongEnough ? `url(#${id}-ok-bar)` : `url(#${id}-warn-bar)`}
            />
            <line x1={42} x2={438} y1={182} y2={182} stroke={TPAL.steelStroke} strokeWidth={1.4} />
            {[-6, -3, 0, 3, 6, 9, 12].map((e) => (
              <line key={e} x1={q(lx(10 ** e))} x2={q(lx(10 ** e))} y1={176} y2={188} stroke={TPAL.steelStroke} />
            ))}
            {[
              [1, "1 s"],
              [3600, "1 h"],
              [YEAR, "1 año"],
            ].map(([v, lbl]) => (
              <text key={lbl} x={q(lx(v as number))} y={204} textAnchor="middle" fontSize={10} fontWeight={700} fill={lbl === "1 año" ? TPAL.ok : TPAL.muted}>
                {lbl}
              </text>
            ))}
            <line x1={q(lx(YEAR))} x2={q(lx(YEAR))} y1={148} y2={188} stroke={TPAL.ok} strokeWidth={2} strokeDasharray="4 3" />

            {/* Barra de control de longitud */}
            <g>
              <rect x={76} y={224} width={328} height={34} rx={9} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.2} />
              <g
                role="button"
                tabIndex={state.length > MIN_LEN ? 0 : -1}
                aria-label="Restar 1 carácter"
                aria-disabled={state.length <= MIN_LEN}
                data-notebook-interactive="true"
                style={{ cursor: state.length > MIN_LEN ? "pointer" : "default", opacity: state.length > MIN_LEN ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.length > MIN_LEN) changeLen(state.length - 1);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.length > MIN_LEN) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeLen(state.length - 1);
                  }
                }}
              >
                <rect x={82} y={228} width={72} height={26} rx={6} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.3} />
                <text x={118} y={245} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.accent} pointerEvents="none">
                  − 1
                </text>
              </g>

              <g
                role="button"
                tabIndex={0}
                aria-label={`longitud: ${state.length}`}
                data-notebook-interactive="true"
                style={{ cursor: "ew-resize" }}
                onKeyDown={onLenKey}
              >
                <rect
                  x={160}
                  y={228}
                  width={160}
                  height={26}
                  rx={6}
                  fill={solved || strongEnough ? TPAL.okSoft : TPAL.accentSoft}
                  stroke={solved || strongEnough ? TPAL.ok : TPAL.accent}
                  strokeWidth={1.3}
                />
                <text x={240} y={245} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
                  {`longitud: ${state.length} caracteres`}
                </text>
              </g>

              <g
                role="button"
                tabIndex={state.length < MAX_LEN ? 0 : -1}
                aria-label="Sumar 1 carácter"
                aria-disabled={state.length >= MAX_LEN}
                data-notebook-interactive="true"
                style={{ cursor: state.length < MAX_LEN ? "pointer" : "default", opacity: state.length < MAX_LEN ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.length < MAX_LEN) changeLen(state.length + 1);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.length < MAX_LEN) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeLen(state.length + 1);
                  }
                }}
              >
                <rect x={326} y={228} width={72} height={26} rx={6} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.3} />
                <text x={362} y={245} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.accent} pointerEvents="none">
                  + 1
                </text>
              </g>
            </g>

            <text x={240} y={284} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={TPAL.muted}>
              {`${num(alphabet(state.on))} elevado a ${state.length}`}
            </text>
          </svg>
        </div>
      </div>
    </>
  );
}

export default function L63Contrasenas() {
  const [state, setState] = useNotebookState("tec1-63", INITIAL, validate);
  const solved = state.checked && checkPassword(state.on, state.length).ok;

  const pages: NotebookPage[] = [
    {
      title: "Cuentas y datos personales",
      beats: 2,
      tutor: {
        say: ["Tus cuentas son personales y tus datos valen mucho: da solo los necesarios."],
        doubts: [{ id: "gratis", label: "¿Por qué tantas aplicaciones son gratis?", message: "Muchas se pagan con tus datos: los usan para mostrarte anuncios o los venden a otras empresas." }],
      },
    },
    {
      title: "Buenas prácticas",
      beats: 2,
      tutor: {
        say: ["Una contraseña segura es larga, única y no tiene datos tuyos."],
        doubts: [{ id: "dos", label: "¿Qué es la verificación en dos pasos?", message: "Además de la contraseña, el servicio pide un código que llega al móvil. Aunque roben la contraseña, no basta para entrar." }],
      },
    },
    {
      title: "Una contraseña que aguante un año",
      done: solved,
      tutor: {
        say: ["Cada carácter más multiplica las combinaciones por el número de caracteres posibles."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Prueba a alargarla de uno en uno y mira cuánto crece el tiempo." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-63" title="Cuentas, contraseñas y datos personales" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => <L63Body page={page} beat={beat} state={state} setState={setState} />}
    </Notebook>
  );
}
