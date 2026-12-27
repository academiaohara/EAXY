"use client";

import { Note } from "../primitives";
import { TPAL } from "../tec1/dibujo-tec";
import { Lienzo, T, index } from "../tec3/hoja";
import { Caption, Press, SpecRow, n } from "../tec3/piezas";
import { mark } from "./fila";
import { Code, Consola, K, Leccion, Listing, Var } from "./programacion";

/** Tecnología 4.º ESO · 05 Pensamiento computacional · 8. Depuración, pruebas y proyecto. */

/** Tarifa: hasta 30 minutos, gratis; después, 0,05 € por cada minuto; 12 € como máximo al día. */
export const tariff = (m: number) => (m <= 30 ? 0 : Math.min(12, m * 0.05));
export const CASES = [20, 30, 60, 240, 600] as const;
/** Versiones de las líneas que se pueden cambiar (la primera es la del programa inicial). */
export const FIXES = [
  { line: 1, code: ["    if m < 30:", "    if m <= 30:", "    if m > 30:"] },
  { line: 3, code: ["    total = m * 0.05", "    total = (m - 30) * 0.05", "    total = m / 0.05"] },
  { line: 4, code: ["    if total < 12:", "    if m > 12:", "    if total > 12:"] },
] as const;
export type Park = { fix: number[]; probe: number };

export const parkCode = (fix: readonly number[]) => ["def coste(m):", FIXES[0].code[fix[0]], "        return 0", FIXES[1].code[fix[1]], FIXES[2].code[fix[2]], "        total = 12", "    return total"];

/** Ejecuta la función con `m` minutos: valor devuelto y líneas por las que pasa. */
export function runPark(fix: readonly number[], m: number) {
  const path = [0, 1];
  if (fix[0] === 0 ? m < 30 : fix[0] === 1 ? m <= 30 : m > 30) return { value: 0, path: [...path, 2] };
  let total = fix[1] === 0 ? m * 0.05 : fix[1] === 1 ? (m - 30) * 0.05 : m / 0.05;
  path.push(3, 4);
  if (fix[2] === 0 ? total < 12 : fix[2] === 1 ? m > 12 : total > 12) {
    total = 12;
    path.push(5);
  }
  return { value: total, path: [...path, 6] };
}
export const passes = (fix: readonly number[], m: number) => Math.abs(runPark(fix, m).value - tariff(m)) < 1e-9;

export function checkPark({ fix }: Park) {
  const bad = CASES.find((m) => !passes(fix, m));
  if (bad === undefined) return { ok: true, message: "Las cinco pruebas pasan, también las de los límites: 30 minutos justos y el máximo de 12 €." };
  const count = CASES.filter((m) => !passes(fix, m)).length;
  return { ok: false, message: `${count === 1 ? "Falla una prueba" : `Fallan ${count} pruebas`}. Con ${bad} minutos cobra ${n(runPark(fix, bad).value)} € y debería cobrar ${n(tariff(bad))} €. Púlsala y sigue las líneas por las que pasa.` };
}

const INITIAL: Park = { fix: [0, 0, 0], probe: 1 };
const read = (s: Partial<Park>): Park => ({ fix: FIXES.map((_, k) => index(s.fix?.[k], 3, 0)), probe: index(s.probe, CASES.length, 1) });

function ErrorScene({ beat }: { beat: number }) {
  const kinds = [
    { name: "de sintaxis", lines: ["if nota >= 5", '    print("apto")'], bad: 0, out: "SyntaxError: expected ':'", note: "no llega a arrancar" },
    { name: "de ejecución", lines: ["notas = [7, 5, 8]", "print(notas[3])"], bad: 1, out: "IndexError: list index out of range", note: "se detiene a la mitad" },
    { name: "lógico", lines: ["notas = [7, 5, 9]", "media = sum(notas) / 2", "print(media)"], bad: 1, out: "10.5", note: "acaba, pero el resultado es falso" },
  ];
  const e = kinds[beat];
  return (
    <Lienzo label={`Error ${e.name}: ${e.out}`}>
      {() => (
        <>
          <T x={240} y={44} size={21} bold color={TPAL.warn}>
            {`error ${e.name}`}
          </T>
          <Listing x={80} y={68} w={320} lines={e.lines} bad={e.bad} size={17} row={34} />
          <Consola x={80} y={200} w={320} size={14} tone={beat === 2 ? "plain" : "bad"} lines={[e.out]} />
          <T x={240} y={266} size={19} bold color={TPAL.blueprint}>
            {e.note}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function TraceScene({ beat }: { beat: number }) {
  const fixed = beat === 1;
  const rows = [
    ["−5", fixed ? "−5" : "0"],
    ["−2", fixed ? "−2" : "0"],
    ["−8", fixed ? "−2" : "0"],
  ];
  return (
    <Lienzo label={fixed ? "Si el máximo empieza en el primer dato, el resultado es −2" : "Si el máximo empieza en 0, ninguna temperatura negativa lo supera"}>
      {() => (
        <>
          <Listing x={14} y={44} w={236} lines={[fixed ? "mayor = temps[0]" : "mayor = 0", "for t in temps:", "    if t > mayor:", "        mayor = t", "print(mayor)"]} active={fixed ? [0] : []} bad={fixed ? -1 : 0} size={16} row={32} />
          <rect x={276} y={44} width={190} height={170} rx={8} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={2} />
          <path d="M276,84 H466 M371,44 V214" stroke={TPAL.steelMid} strokeWidth={1.6} />
          <Code x={323} y={70} text="t" size={17} bold anchor="middle" color={TPAL.muted} />
          <Code x={418} y={70} text="mayor" size={17} bold anchor="middle" color={TPAL.muted} />
          {rows.map(([t, m], k) => (
            <g key={t}>
              <T x={323} y={114 + k * 42} size={20} bold>
                {t}
              </T>
              <T x={418} y={114 + k * 42} size={20} bold color={fixed ? TPAL.ok : TPAL.warn}>
                {m}
              </T>
            </g>
          ))}
          <T x={240} y={262} size={19} bold color={fixed ? TPAL.ok : TPAL.warn}>
            {fixed ? "máximo; −2 °C" : "sale 0 °C, que no está en la lista"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function CasesScene({ beat }: { beat: number }) {
  const rows = [
    ["caso normal", "[4, 8]", "6.0", true],
    ["un solo dato", "[5]", "5.0", true],
    ["lista vacía", "[]", "error", false],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "La función media acierta en un caso normal" : "Con la lista vacía, la función divide entre cero"}>
      {() => (
        <>
          <Var x={150} y={44} w={180} name="media(t)" value="sum(t)/len(t)" tone="on" />
          {rows.slice(0, beat === 0 ? 1 : 3).map(([name, data, out, good], k) => {
            const y = 112 + k * 56;
            return (
              <g key={name}>
                <rect x={30} y={y} width={420} height={44} rx={8} fill={good ? TPAL.okSoft : TPAL.warnSoft} stroke={good ? TPAL.ok : TPAL.warn} strokeWidth={2} />
                <T x={48} y={y + 29} size={19} bold anchor="start">
                  {name}
                </T>
                <Code x={256} y={y + 28} text={data} size={18} bold anchor="middle" color={TPAL.blueprintDark} />
                <Code x={390} y={y + 28} text={out} size={18} bold anchor="middle" color={good ? TPAL.ok : TPAL.warn} />
              </g>
            );
          })}
        </>
      )}
    </Lienzo>
  );
}

function ParkScene({ state, tested, onChange }: { state: Park; tested: boolean; onChange: (s: Park, keep?: boolean) => void }) {
  const { fix, probe } = state;
  const code = parkCode(fix);
  const trace = runPark(fix, CASES[probe]);
  const count = CASES.filter((m) => passes(fix, m)).length;
  return (
    <Lienzo label={`Función coste de un aparcamiento: ${code.join("; ")}`}>
      {() => (
        <>
          <Caption x={12} y={18} text="Programa; cambia lo morado" />
          {code.map((line, k) => {
            const y = 28 + k * 33;
            const f = FIXES.findIndex((x) => x.line === k);
            const on = tested && trace.path.includes(k);
            const box = <rect x={12} y={y} width={242} height={28} rx={5} fill={on ? "#fef3c7" : "#ffffff"} stroke={f >= 0 ? TPAL.accent : TPAL.steelMid} strokeWidth={f >= 0 ? 1.8 : 1.1} />;
            const text = <Code x={22} y={y + 19} text={line} size={13} bold={f >= 0} color={f >= 0 ? TPAL.accent : TPAL.ink} />;
            return f >= 0 ? (
              <Press key={k} label={`cambiar la línea ${k + 1}: ${line.trim()}`} onPress={() => onChange({ ...state, fix: fix.map((v, i) => (i === f ? (v + 1) % 3 : v)) })}>
                {box}
                {text}
              </Press>
            ) : (
              <g key={k}>
                {box}
                {text}
              </g>
            );
          })}
          <Caption x={272} y={18} text="Pruebas" />
          {["minutos", "debe", "cobra"].map((h, k) => (
            <T key={h} x={[304, 366, 432][k]} y={44} size={13} bold color={TPAL.muted}>
              {h}
            </T>
          ))}
          {CASES.map((m, k) => {
            const y = 52 + k * 36;
            const good = passes(fix, m);
            const active = tested && probe === k;
            return (
              <Press key={m} label={`seguir la prueba de ${m} minutos`} pressed={probe === k} disabled={!tested} onPress={() => onChange({ ...state, probe: k }, true)}>
                <rect x={270} y={y} width={198} height={30} rx={6} fill={!tested ? "#ffffff" : good ? TPAL.okSoft : TPAL.warnSoft} stroke={active ? TPAL.ink : !tested ? TPAL.panelBorder : good ? TPAL.ok : TPAL.warn} strokeWidth={active ? 2.4 : 1.2} />
                <T x={304} y={y + 20} size={14} bold>
                  {String(m)}
                </T>
                <T x={366} y={y + 20} size={14}>
                  {`${n(tariff(m))} €`}
                </T>
                <T x={432} y={y + 20} size={14} bold color={!tested ? TPAL.muted : good ? TPAL.ok : TPAL.warn}>
                  {tested ? `${n(runPark(fix, m).value)} €` : "?"}
                </T>
              </Press>
            );
          })}
          <T x={369} y={252} size={12.5} color={TPAL.muted}>
            {tested ? `amarillo; camino con ${CASES[probe]} min` : "ejecuta las pruebas"}
          </T>
          <SpecRow x={12} y={280} w={456} label="pruebas superadas; 5" value={tested ? String(count) : "sin probar"} status={mark(tested, count === 5)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L37Depuracion() {
  return (
    <Leccion
      id="tec4-37"
      title="Depuración y pruebas"
      teoria={[
        {
          eyebrow: "errores",
          title: "Tres clases de error",
          tutor: { say: ["Lee el mensaje: suele decir la línea y el motivo."] },
          scene: (beat) => <ErrorScene beat={beat} />,
          steps: [
            <p key="a"><strong>De sintaxis</strong>: la línea está mal escrita. Aquí faltan los dos puntos.</p>,
            <p key="b"><strong>De ejecución</strong>: el programa arranca y pide algo imposible. En una lista de tres, el índice 3 no existe.</p>,
            <p key="c"><strong>Lógico</strong>: no hay mensaje. La media de tres notas no puede ser 10,5; había que dividir entre 3.</p>,
          ],
        },
        {
          eyebrow: "traza",
          title: "Seguir las variables",
          tutor: { say: ["Usa pocos datos para poder seguir la traza a mano."] },
          scene: (beat) => <TraceScene beat={beat} />,
          steps: [
            <p key="a"><strong>Depurar</strong> es buscar y corregir errores. La <strong>traza</strong> anota cuánto vale cada variable en cada vuelta. Con temperaturas bajo cero, <K>mayor</K> no cambia nunca.</p>,
            <p key="b">El fallo está en la línea 1: empezaba en 0. Si empieza en el primer dato, el resultado es correcto.</p>,
          ],
        },
        {
          eyebrow: "pruebas",
          title: "Probar los casos límite",
          tutor: { say: ["Cada vez que corrijas algo, repite todas las pruebas."], doubts: [{ id: "vacia", label: "¿Cómo se arregla la lista vacía?", message: "Antes de dividir se comprueba si len(t) es 0. En ese caso la función puede devolver None o avisar de que no hay datos." }] },
          scene: (beat) => <CasesScene beat={beat} />,
          steps: [
            <p key="a">Una <strong>prueba</strong> compara lo que devuelve el programa con el resultado que ya conoces.</p>,
            <div key="b">
              <p>Los errores se esconden en los <strong>casos límite</strong>: un solo dato, una lista vacía o un valor justo en la frontera.</p>
              <Note tone="blue">Con la lista vacía se divide entre 0 y Python da un ZeroDivisionError.</Note>
            </div>,
          ],
        },
      ]}
      reto={{
        eyebrow: "un aparcamiento",
        title: "Corrige el cajero de un aparcamiento",
        lead: <>Hasta 30 minutos es gratis. Si se pasa, se cobran todos los minutos a 0,05&nbsp;€, con un máximo de 12&nbsp;€. El programa cobra mal.</>,
        hint: "Ejecuta las pruebas. Pulsa una para ver por qué líneas pasa y cambia las que fallen. Cada pulsación en una línea morada muestra otra versión.",
        action: "Ejecutar las pruebas",
        initial: INITIAL,
        read,
        check: checkPark,
        scene: (s, tested, onChange) => <ParkScene state={s} tested={tested} onChange={onChange} />,
        tutor: { say: ["Hay más de un error. Corrige uno, prueba y sigue con el siguiente."], doubts: [{ id: "pista", label: "Dame una pista", message: "Fíjate en la prueba de 30 minutos justos y en la de 600. Cada una señala una condición distinta." }] },
      }}
    />
  );
}
