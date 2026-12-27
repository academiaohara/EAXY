"use client";

import { Note } from "../primitives";
import { Badge, TPAL } from "../tec1/dibujo-tec";
import { Chip, Lienzo, T } from "../tec3/hoja";
import { Caption } from "../tec3/piezas";
import { Code, Consola, K, Listing } from "../tec4/programacion";
import { Linea } from "./informatica";
import { Leccion, type Hoja, type Reto } from "./leccion";

/** Tecnología e Ingeniería I · 05 Sistemas informáticos · 9. Pruebas, depuración y calidad del código. */

export const YEARS = [1996, 2000, 2019, 2022, 2023, 2024, 2100, 2200] as const;
export const MAX_TESTS = 4;
export const leap = (a: number) => (a % 4 === 0 && a % 100 !== 0) || a % 400 === 0;
/** Versiones defectuosas de la función, con el código que se enseña. */
export const BUGS: readonly { code: string; f: (a: number) => boolean; hint: string }[] = [
  { code: "a % 4 == 0", f: (a) => a % 4 === 0, hint: "Cree que todos los múltiplos de 4 son bisiestos. Falla en los años acabados en 00 que no son múltiplos de 400." },
  { code: "a % 4 == 0 and a % 100 != 0", f: (a) => a % 4 === 0 && a % 100 !== 0, hint: "Cree que ningún año acabado en 00 es bisiesto. Se olvida de los múltiplos de 400." },
  { code: "a % 2 == 0 and a % 100 != 0 or a % 400 == 0", f: (a) => (a % 2 === 0 && a % 100 !== 0) || a % 400 === 0, hint: "Divide entre 2 en lugar de entre 4. Falla en los años pares que no son múltiplos de 4." },
  { code: "a % 400 == 0", f: (a) => a % 400 === 0, hint: "Solo acepta los múltiplos de 400. Falla en un bisiesto corriente." },
];
const LETTER = ["A", "B", "C", "D"] as const;
export type Tests = readonly boolean[];
export const caughtBy = (bug: number, year: number) => BUGS[bug].f(year) !== leap(year);

export function checkTests(t: Tests) {
  const years = YEARS.filter((_, k) => t[k]);
  if (years.length > MAX_TESTS) return { ok: false, message: `Hay ${years.length} pruebas y solo puedes usar ${MAX_TESTS}. Quita las que no descubren nada nuevo.` };
  const free = BUGS.findIndex((_, b) => !years.some((y) => caughtBy(b, y)));
  if (free >= 0) return { ok: false, message: `La versión ${LETTER[free]} acierta en todas tus pruebas y nadie nota el fallo. ${BUGS[free].hint}` };
  return { ok: true, message: `Cada prueba descubre un fallo que las demás no ven: un bisiesto corriente, un par que no lo es, un año acabado en 00 y el 2000.` };
}

type State = { tests: boolean[]; checked: boolean };
const INITIAL: State = { tests: YEARS.map((y) => y === 1996 || y === 2019 || y === 2023 || y === 2024), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { tests: INITIAL.tests.map((d, k) => (Array.isArray(s.tests) && typeof s.tests[k] === "boolean" ? s.tests[k] : d)), checked: s.checked === true };
};

function KindsScene({ beat }: { beat: number }) {
  const rows = [
    { t: "de sintaxis", code: "print(\"hola\"", out: "SyntaxError", d: "no arranca" },
    { t: "de ejecución", code: "print(10 / 0)", out: "ZeroDivisionError", d: "se para a mitad" },
    { t: "de lógica", code: "media = a + b / 2", out: "7.0", d: "acaba, pero está mal" },
  ];
  return (
    <Lienzo label={["Error de sintaxis: falta un paréntesis", "Error de ejecución: división entre cero", "Error de lógica: la media está mal calculada"][beat]}>
      {() => (
        <>
          {rows.slice(0, beat + 1).map((r, k) => (
            <g key={r.t}>
              <T x={24} y={42 + k * 98} size={20} bold anchor="start" color={[TPAL.blueprint, TPAL.accent, TPAL.warn][k]}>
                {r.t}
              </T>
              <T x={456} y={42 + k * 98} size={18} anchor="end">
                {r.d}
              </T>
              <Linea x={24} y={53 + k * 98} w={222} text={r.code} bad={k < 2} />
              <Consola x={258} y={56 + k * 98} w={198} lines={[r.out]} tone="bad" size={17} />
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

function TraceScene({ beat }: { beat: number }) {
  const bad = ["4", "6", "8"];
  const good = ["4", "10", "18"];
  const vals = beat === 0 ? bad : good;
  return (
    <Lienzo label={beat === 0 ? "El total pasa por 4, 6 y 8: no acumula" : "Corregido, el total pasa por 4, 10 y 18"}>
      {() => (
        <>
          <Listing x={18} y={44} w={300} lines={["total = 0", "for n in [4, 6, 8]:", beat === 0 ? "    total = n" : "    total = total + n", "print(total / 3)"]} size={17} row={36} bad={beat === 0 ? 2 : -1} active={beat === 0 ? [] : [2]} />
          <T x={396} y={56} size={20} bold color={TPAL.accent}>
            total
          </T>
          {vals.map((v, k) => (
            <T key={k} x={396} y={96 + k * 40} size={27} bold color={beat === 0 ? TPAL.warn : TPAL.ok}>
              {v}
            </T>
          ))}
          <Consola x={18} y={222} w={300} lines={[beat === 0 ? "2.6666666666666665" : "6.0"]} tone={beat === 0 ? "bad" : "ok"} size={18} />
          <T x={168} y={286} size={19} bold>
            la media de 4, 6 y 8 es 6
          </T>
        </>
      )}
    </Lienzo>
  );
}

function EdgeScene({ beat }: { beat: number }) {
  const px = (v: number) => 40 + v * 40;
  const cases = [
    { v: 0, l: "0" },
    { v: 4.9, l: "4,9" },
    { v: 5, l: "5" },
    { v: 10, l: "10" },
  ];
  return (
    <Lienzo label={beat === 0 ? "Una nota de 0 a 10 cambia de suspenso a aprobado en el 5" : "Se prueban los límites y valores imposibles"}>
      {() => (
        <>
          <rect x={px(0)} y={120} width={200} height={40} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={2} />
          <rect x={px(5)} y={120} width={200} height={40} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={2} />
          <T x={px(2.5)} y={147} size={20} bold color={TPAL.warn}>
            suspenso
          </T>
          <T x={px(7.5)} y={147} size={20} bold color={TPAL.ok}>
            aprobado
          </T>
          {beat === 0 ? (
            <T x={px(5)} y={104} size={24} bold>
              5
            </T>
          ) : (
            <g>
              {cases.map((c) => (
                <g key={c.l}>
                  <path d={`M${px(c.v)},116 l-6,-11 h12 Z`} fill={TPAL.accent} />
                  <T x={px(c.v) + (c.v === 4.9 ? -14 : c.v === 5 ? 10 : 0)} y={94} size={21} bold color={TPAL.accent}>
                    {c.l}
                  </T>
                </g>
              ))}
              <T x={240} y={214} size={20} bold>
                y lo que no debería llegar
              </T>
              <Consola x={110} y={232} w={260} lines={["-1    11    \"siete\""]} tone="bad" size={18} />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

const colX = (k: number) => 14 + k * 57;

function HuntScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { tests, checked } = state;
  const ok = checkTests(tests).ok;
  const used = tests.filter(Boolean).length;
  return (
    <Lienzo label={`Pruebas elegidas: ${YEARS.filter((_, k) => tests[k]).join(", ") || "ninguna"}`}>
      {() => (
        <>
          <Caption x={14} y={20} text={`Años de prueba; ${used} de ${MAX_TESTS}`} />
          {YEARS.map((y, k) => (
            <Chip key={y} x={colX(k)} y={27} w={53} text={String(y)} label={`probar ${y}`} active={tests[k]} onPress={() => change({ tests: tests.map((t, j) => (j === k ? !t : t)) })} />
          ))}
          {BUGS.map((b, i) => {
            const y = 60 + i * 53;
            const hit = checked && YEARS.some((v, k) => tests[k] && caughtBy(i, v));
            return (
              <g key={b.code} pointerEvents="none">
                <rect x={12} y={y} width={456} height={48} rx={7} fill={!checked ? "#ffffff" : hit ? TPAL.okSoft : TPAL.warnSoft} stroke={!checked ? TPAL.steelMid : hit ? TPAL.ok : TPAL.warn} strokeWidth={1.6} />
                <T x={26} y={y + 18} size={15} bold>
                  {LETTER[i]}
                </T>
                <Code x={42} y={y + 17} text={b.code} size={12.5} bold />
                {checked && (
                  <T x={458} y={y + 18} size={13.5} bold anchor="end" color={hit ? TPAL.ok : TPAL.warn}>
                    {hit ? "descubierta" : "se escapa"}
                  </T>
                )}
                {YEARS.map((v, k) => {
                  if (!tests[k]) return null;
                  const c = checked && caughtBy(i, v);
                  return (
                    <g key={v}>
                      <circle cx={colX(k) + 26} cy={y + 34} r={c ? 8 : 4} fill={c ? TPAL.ok : "#ffffff"} stroke={c ? TPAL.ok : TPAL.steelDark} strokeWidth={1.6} />
                      {c && <path d={`M${colX(k) + 22},${y + 34} l3,3.4 l5.4,-6.6`} fill="none" stroke="#ffffff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />}
                    </g>
                  );
                })}
              </g>
            );
          })}
          {checked ? (
            <Badge x={240} y={294} text={ok ? "cuatro fallos descubiertos" : used > MAX_TESTS ? "demasiadas pruebas" : "se escapan fallos"} tone={ok ? "ok" : "warn"} />
          ) : (
            <T x={240} y={298} size={14} color={TPAL.muted}>
              el signo % da el resto de una división
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "errores",
    title: "Tres clases de fallo",
    say: "El tercero es el peor, porque nadie te avisa.",
    steps: [
      <p key="a">Si falta un signo, el programa ni empieza. Es un error de <strong>sintaxis</strong>.</p>,
      <p key="b">Si pide algo imposible, se para en esa línea. Es un error de <strong>ejecución</strong>. El mensaje dice cuál es y dónde está.</p>,
      <p key="c">Si el resultado es falso, el error es de <strong>lógica</strong>. Con 4 y 6 la media es 5, y aquí sale 7.</p>,
    ],
    scene: (beat) => <KindsScene beat={beat} />,
  },
  {
    eyebrow: "depuración",
    title: "Seguir la variable sospechosa",
    say: "Haz una hipótesis, compruébala y cambia una sola cosa cada vez.",
    doubt: ["¿Hay que hacerlo a mano?", "No. Un depurador para el programa en la línea que elijas, con un punto de interrupción, y enseña las variables."],
    steps: [
      <p key="a">La media sale mal. Al anotar <K>total</K> en cada vuelta se ve que no acumula: guarda solo el último número.</p>,
      <p key="b">Se corrige esa línea y se repite la misma prueba.</p>,
    ],
    scene: (beat) => <TraceScene beat={beat} />,
  },
  {
    eyebrow: "pruebas",
    title: "Probar donde puede fallar",
    say: "Mil pruebas parecidas descubren lo mismo que una.",
    steps: [
      <p key="a">Una <strong>prueba</strong> compara lo que da el programa con lo que debería dar. Interesan los puntos donde cambia la respuesta.</p>,
      <div key="b">
        <p>Se prueban los límites, los valores a cada lado y los datos imposibles.</p>
        <Note tone="blue">Unos nombres claros y unas funciones cortas también evitan errores.</Note>
      </div>,
    ],
    scene: (beat) => <EdgeScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "años bisiestos",
  title: "Pruebas que descubren fallos",
  say: "Una prueba es buena si alguna versión defectuosa falla en ella.",
  pista: "Mira qué parte de la regla le falta a cada versión y busca un año en el que esa parte importe.",
  lead: "Un año es bisiesto si es múltiplo de 4, salvo los acabados en 00, que además deben ser múltiplos de 400. Descubre las cuatro versiones que fallan.",
  hint: "Elige cuatro años como máximo. Cada versión debe fallar al menos en uno.",
  action: "Pasar las pruebas",
  scene: (state, change) => <HuntScene state={state} change={change} />,
};

export default function L48Pruebas() {
  return <Leccion id="tec1b-48" title="Pruebas y depuración" initial={INITIAL} validate={validate} check={(s) => checkTests(s.tests)} hojas={HOJAS} reto={RETO} />;
}
