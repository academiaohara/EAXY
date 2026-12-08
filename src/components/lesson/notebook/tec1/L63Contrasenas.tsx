"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { Card } from "./piezas";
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
const about = (d: string) => d.replace(/^= /, "").replace(/^≈ /, /horas?$/.test(d) ? "unas " : "unos ");

export function checkPassword(on: readonly boolean[], length: number) {
  const n = alphabet(on);
  const sec = crackSeconds(on, length);
  const base = `${n} caracteres posibles y ${length} de longitud: ${n} elevado a ${length} combinaciones. A mil millones por segundo, se prueban todas en ${about(describe(sec))}`;
  if (sec < YEAR) return { ok: false, message: `${base}. Menos de un año: alárgala o usa más tipos de caracteres.` };
  return { ok: true, message: `Conseguido: ${base}. Cada carácter más multiplica el tiempo por ${n}.` };
}

export default function L63Contrasenas() {
  const [state, setState] = useNotebookState("tec1-63", INITIAL, validate);
  const result = state.checked ? checkPassword(state.on, state.length) : null;
  const solved = result?.ok === true;
  const sec = crackSeconds(state.on, state.length);
  const enabled = SETS.filter((_, k) => state.on[k]);
  const sample = Array.from({ length: state.length }, (_, k) => enabled[k % enabled.length].sample[Math.floor(k / enabled.length) % 10]);
  const lx = (s: number) => 40 + ((Math.max(-6, Math.min(12, Math.log10(s))) + 6) / 18) * 400;
  const toggle = (k: number) => setState((s) => (s.on.filter(Boolean).length === 1 && s.on[k] ? s : { ...s, on: s.on.map((v, i) => (i === k ? !v : v)) as Flags, checked: false }));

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
    <Notebook lessonId="tec1-63" title="Cuentas, contraseñas y datos personales" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · tu entorno digital">Cuentas y datos personales</PageHeading>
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
                    <Card x={240} y={60} w={320} h={50} label="cuenta personal" sub="no se comparte con nadie" color={C.curve} />
                    {beat >= 1 && <Card x={130} y={170} w={180} h={50} label="¿qué datos pide?" sub="nombre, foto, ubicación" color={C.secant} />}
                    {beat >= 1 && <Card x={350} y={170} w={180} h={50} label="¿para qué?" sub="política de privacidad" color={C.secant} />}
                    {beat >= 1 && <Card x={240} y={265} w={320} h={44} label="perfil privado, solo lo necesario" color={C.tangent} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · larga, única y sin datos tuyos">Buenas prácticas</PageHeading>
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
                    <Card x={130} y={60} w={180} h={50} label="123456" sub="débil" color={C.derivative} />
                    <Card x={350} y={60} w={180} h={50} label="Lucas2011" sub="datos personales" color={C.derivative} />
                    <Card x={240} y={150} w={340} h={50} label="tren-nube-lápiz-farol" sub="larga y sin datos tuyos" color={C.tangent} />
                    {beat >= 1 && <Card x={130} y={250} w={180} h={50} label="dos pasos" sub="código en el móvil" color={C.curve} />}
                    {beat >= 1 && <Card x={350} y={250} w={180} h={50} label="gestor" sub="una distinta en cada sitio" color={C.curve} />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Una contraseña que aguante un año</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un ordenador prueba mil millones de contraseñas por segundo. Elige la longitud y los tipos de caracteres para que tarde al menos un año en probarlas todas.</p>
                <p className="nb-caption">Pulsa los tipos de caracteres y mueve la escala de longitud. La barra del tiempo es logarítmica: cada marca es 1000 veces la anterior.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: longitud y tipos de caracteres de una contraseña">
                  {SETS.map((s, k) => (
                    <SvgButton key={s.name} x={20 + k * 113} y={16} w={104} h={26} label={`${state.on[k] ? "✓ " : ""}${s.name}`} aria={`${s.name}: ${state.on[k] ? "sí" : "no"}`} onPress={() => toggle(k)} color={state.on[k] ? C.curve : C.muted} />
                  ))}
                  {sample.map((ch, k) => (
                    <g key={k}>
                      <rect x={240 - (state.length * 26) / 2 + k * 26} y={64} width={22} height={30} rx={3} fill="#fffef7" stroke={C.ink} />
                      <text x={240 - (state.length * 26) / 2 + k * 26 + 11} y={85} textAnchor="middle" fontSize={14} fill={C.ink}>
                        {ch}
                      </text>
                    </g>
                  ))}
                  <text x={240} y={120} textAnchor="middle" fontSize={12} fill={C.ink}>
                    {`${alphabet(state.on)} caracteres posibles · tiempo ${describe(sec)}`}
                  </text>
                  <line x1={40} x2={440} y1={170} y2={170} stroke={C.muted} />
                  {[-6, -3, 0, 3, 6, 9, 12].map((e) => (
                    <line key={e} x1={lx(10 ** e)} x2={lx(10 ** e)} y1={164} y2={176} stroke={C.muted} />
                  ))}
                  <rect x={40} y={150} width={lx(sec) - 40} height={16} fill={`${solved ? C.tangent : sec >= YEAR ? C.curve : C.derivative}55`} stroke={solved ? C.tangent : sec >= YEAR ? C.curve : C.derivative} />
                  {[
                    [1, "1 s"],
                    [3600, "1 h"],
                    [YEAR, "1 año"],
                  ].map(([v, t]) => (
                    <text key={t} x={lx(v as number)} y={194} textAnchor="middle" fontSize={10} fill={t === "1 año" ? C.tangent : C.muted}>
                      {t}
                    </text>
                  ))}
                  <line x1={lx(YEAR)} x2={lx(YEAR)} y1={142} y2={180} stroke={C.tangent} strokeDasharray="4 3" />
                  <Scale x0={130} y={270} width={260} min={MIN_LEN} max={MAX_LEN} step={1} value={state.length} label="longitud" unit="" color={C.point} onChange={(length) => setState((s) => (s.length === length ? s : { ...s, length, checked: false }))} />
                  <text x={240} y={306} textAnchor="middle" fontSize={10} fill={C.muted}>
                    {`${num(alphabet(state.on))} elevado a ${state.length}`}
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
