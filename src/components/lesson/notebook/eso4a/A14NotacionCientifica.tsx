"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { nat, natTex } from "../naturales-1eso/shared";

import { hsub } from "../svg-sub";
const PLANETA_SRC = "/lesson/notebook/decimales-2-4esoa/planeta-tierra.png";

function PlanetaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={19} fill="#dbeafe" stroke={C.ink} strokeWidth={1.7} />
      <path
        d={`M${x - 10},${y - 8} Q${x - 2},${y - 12} ${x + 4},${y - 4} Q${x + 10},${y + 2} ${x + 2},${y + 10} Q${x - 8},${y + 8} ${x - 10},${y - 8}Z`}
        fill="#bbf7d0"
        stroke={C.tangent}
        strokeWidth={1.2}
      />
      <ellipse cx={x} cy={y} rx={26} ry={7} fill="none" stroke={C.point} strokeWidth={1.3} transform={`rotate(-18 ${x} ${y})`} />
    </g>
  );
}

/** Mantisa obtenida al colocar la coma tras el índice `comma` de `digits`. */
export function mantissaAt(digits: number[], comma: number): string {
  let intPart = digits.slice(0, comma + 1).join("").replace(/^0+(?=\d)/, "");
  if (intPart === "") intPart = "0";
  const fracPart = digits.slice(comma + 1).join("").replace(/0+$/, "");
  return fracPart ? `${intPart},${fracPart}` : intPart;
}

const DIGITS_263M = [2, 6, 3, 0, 0, 0, 0, 0, 0];

type State = { comma: number; expBig: number; expElecG: number; checked: boolean };
const INITIAL: State = { comma: 8, expBig: 0, expElecG: -31, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    comma: Math.round(num(s.comma, INITIAL.comma, 0, DIGITS_263M.length - 1)),
    expBig: Math.round(num(s.expBig, INITIAL.expBig, 0, 10)),
    expElecG: Math.round(num(s.expElecG, INITIAL.expElecG, -35, -25)),
    checked: s.checked === true,
  };
};

/** Reto: 263 000 000 = 2,63 · 10⁸ y electrón 9,10 · 10⁻³¹ kg = 9,10 · 10⁻²⁸ g. */
export function checkNotacion4Eso(comma: number, expBig: number, expElecG: number) {
  const m = mantissaAt(DIGITS_263M, comma);
  if (comma !== 0) {
    return {
      ok: false,
      message: `En 263 000 000 tienes la mantisa ${m}. La notación científica exige 1 ≤ a < 10: coloca la coma justo detrás del 2 (2,63).`,
    };
  }
  if (expBig !== 8) {
    return {
      ok: false,
      message: `Para 2,63 · 10^(${es(expBig)}), la coma salta 8 lugares desde el final hasta quedar tras el 2, luego el exponente es 8.`,
    };
  }
  if (expElecG === -34) {
    return {
      ok: false,
      message: "Has restado 3 al exponente (−34). Como 1 kg = 10³ g, al pasar de kg a gramos multiplicas por 10³: −31 + 3 = −28.",
    };
  }
  if (expElecG !== -28) {
    return {
      ok: false,
      message: `Has marcado 9,10 · 10^(${es(expElecG)}) g. Como 1 kg = 10³ g, suma 3 al exponente: −31 + 3 = −28.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: 263 000 000 = 2,63 · 10⁸ y 9,10 · 10⁻³¹ kg = 9,10 · 10⁻²⁸ g.",
  };
}

export default function A14NotacionCientifica() {
  const [state, setState] = useNotebookState("n4a-14", INITIAL, validate);
  const result = state.checked
    ? checkNotacion4Eso(state.comma, state.expBig, state.expElecG)
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Escribir lo muy grande y lo muy pequeño",
      beats: 3,
      tutor: {
        say: ["La notación científica a · 10ⁿ evita contar cadenas largas de ceros."],
        doubts: [
          {
            id: "mantisa",
            label: "¿Qué valores puede tomar la mantisa a?",
            message: "Siempre 1 ≤ a < 10 (una sola cifra entera distinta de cero): 6,34 vale, pero 63,4 o 0,634 no.",
          },
        ],
      },
    },
    {
      title: "Pasar de decimal a científica y comparar",
      beats: 3,
      tutor: {
        say: ["Primero se comparan los exponentes; con exponentes negativos, −8 es mayor que −9."],
        doubts: [
          {
            id: "negativos",
            label: "¿Por qué 7,5 · 10⁻⁸ es mayor que 9,9 · 10⁻⁹?",
            message: "Porque −8 está a la derecha de −9 en la recta: 7,5 · 10⁻⁸ = 75 · 10⁻⁹ > 9,9 · 10⁻⁹.",
          },
        ],
      },
    },
    {
      title: "Órdenes de magnitud y prefijos",
      beats: 3,
      tutor: {
        say: ["Los prefijos (kilo, mega, giga, mili, micro, nano) abrevian potencias de 10 de 3 en 3."],
        doubts: [
          {
            id: "tierra",
            label: "¿Cómo se pasa 5 974 trillones de t a gramos?",
            message: "5 974 = 5,974 · 10³, trillón = 10¹⁸ y 1 t = 10⁶ g: sumas exponentes 3 + 18 + 6 = 27.",
          },
        ],
      },
    },
    {
      title: "Reto: normaliza y cambia de unidad",
      done: solved,
      tutor: {
        say: ["Coloca la coma detrás de la primera cifra distinta de cero y ajusta cada exponente."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "En 263 000 000 la coma va tras el 2 (salta 8 lugares). Para pasar de kg a g, multiplica por 10³ (−31 + 3).",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-14"
      title="Notación científica"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar; mantisa y exponente">Escribir lo muy grande y lo muy pequeño</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Un número en <strong>notación científica</strong> tiene la forma:
                    </p>
                    <Formula tex="a \cdot 10^n \qquad (1 \le |a| < 10,\; n \in \mathbb{Z})" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El factor <em>a</em> se llama <strong>mantisa</strong>; <em>n</em> da el orden de magnitud:</p>
                    <Formula tex="A = 6{,}34 \cdot 10^{10} \qquad B = 9{,}28 \cdot 10^{9}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Los exponentes negativos representan números diminutos:</p>
                    <Formula tex="M = 9{,}8 \cdot 10^{-11} = 0{,}000000000098" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación de órdenes de magnitud con exponentes positivos y negativos">
                    <Sketch
                      src={PLANETA_SRC}
                      x={404}
                      y={56}
                      w={54}
                      fallback={<PlanetaFallback x={404} y={56} />}
                    />
                    <rect x={36} y={40} width={316} height={58} rx={8} fill={`${C.curve}16`} stroke={C.curve} strokeWidth={1.6} />
                    <text x={52} y={66} fontSize={14} fontWeight={600} fill={C.curve}>
                      {hsub("A = 6,34 · 10¹⁰ = 63 400 000 000")}
                    </text>
                    <text x={52} y={86} fontSize={12} fill={C.ink}>
                      11 cifras en total (exponente 10)
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={36} y={118} width={316} height={58} rx={8} fill={`${C.tangent}16`} stroke={C.tangent} strokeWidth={1.6} />
                        <text x={52} y={144} fontSize={14} fontWeight={600} fill={C.tangent}>
                          {hsub("B = 9,28 · 10⁹ = 9 280 000 000")}
                        </text>
                        <text x={52} y={164} fontSize={12} fill={C.ink}>
                          10 &gt; 9 ⇒ A &gt; B sin contar ceros
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={36} y={196} width={408} height={68} rx={8} fill={`${C.point}16`} stroke={C.point} strokeWidth={1.6} />
                        <text x={52} y={224} fontSize={14} fontWeight={600} fill={C.point}>
                          {hsub("M = 9,8 · 10⁻¹¹ (exponente negativo → entre 0 y 1)")}
                        </text>
                        <text x={52} y={248} fontSize={12} fill={C.ink}>
                          11 ceros delante del 9 (contando el de la parte entera)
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
          const smallDigits = ["0", "0", "0", "0", "0", "0", "0", "0", "0", "1", "5", "9"];
          return (
            <>
              <PageHeading eyebrow="Explicar; desplazamiento de la coma">Pasar a científica y comparar</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Mueve la coma hasta detrás del primer dígito no nulo y cuenta los lugares (positivo si era ≥ 10; negativo si estaba entre 0 y 1):
                    </p>
                    <Formula tex="0{,}000000001586 \approx 1{,}59 \cdot 10^{-9}\;(3\text{ cifras sig.})" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Note tone="purple">
                      <strong>Regla para comparar:</strong> con 1 ≤ a &lt; 10, gana el mayor exponente; si empatan, gana la mayor mantisa.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Cuidado con los negativos: <strong>−8 &gt; −9 &gt; −10</strong>, luego{" "}
                      <span style={{ whiteSpace: "nowrap" }}>7,5 · 10⁻⁸ &gt; 9,9 · 10⁻⁹</span>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Desplazamiento de la coma 9 lugares a la derecha y comparación de exponentes negativos">
                    <text x={36} y={42} fontSize={13} fill={C.curve}>
                      0,000000001586 → 9 lugares a la derecha (n = −9)
                    </text>
                    {smallDigits.map((d, i) => (
                      <g key={i}>
                        <rect
                          x={36 + i * 34}
                          y={56}
                          width={30}
                          height={36}
                          rx={4}
                          fill={i >= 9 ? `${C.curve}1f` : "#fffef7"}
                          stroke={i === 9 ? C.curve : "#cbd5e1"}
                        />
                        <text x={51 + i * 34} y={80} textAnchor="middle" fontSize={16} fill={C.ink}>
                          {d}
                        </text>
                      </g>
                    ))}
                    <text x={beat >= 1 ? 372 : 68} y={100} textAnchor="middle" fontSize={24} fontWeight={700} fill={INK.red}>
                      ,
                    </text>
                    {beat >= 1 && (
                      <path d="M68,110 Q220,136 372,110" fill="none" stroke={C.curve} strokeWidth={2} />
                    )}

                    {beat >= 2 && (
                      <g>
                        <text x={36} y={176} fontSize={13} fill={C.muted}>
                          Recta de exponentes negativos (más a la derecha = mayor):
                        </text>
                        <line x1={56} y1={222} x2={424} y2={222} stroke={C.ink} strokeWidth={1.6} />
                        {[-11, -10, -9, -8, -7].map((n, idx) => {
                          const px = 84 + idx * 78;
                          const isTop = n === -8;
                          return (
                            <g key={n}>
                              <line x1={px} y1={215} x2={px} y2={229} stroke={C.ink} />
                              <text x={px} y={248} textAnchor="middle" fontSize={13} fontWeight={isTop ? 700 : 400} fill={isTop ? C.tangent : C.muted}>
                                {es(n)}
                              </text>
                            </g>
                          );
                        })}
                        <circle cx={84 + 3 * 78} cy={222} r={6} fill={C.tangent} />
                        <text x={84 + 3 * 78} y={204} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.tangent}>
                          {hsub("7,5 · 10⁻⁸ (mayor)")}
                        </text>
                        <circle cx={84 + 2 * 78} cy={222} r={5.5} fill={INK.red} />
                        <text x={84 + 2 * 78} y={276} textAnchor="middle" fontSize={12} fill={INK.red}>
                          {hsub("9,9 · 10⁻⁹")}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const prefixes = [
            { name: "nano", exp: "10⁻⁹", col: C.point },
            { name: "micro", exp: "10⁻⁶", col: C.point },
            { name: "mili", exp: "10⁻³", col: C.point },
            { name: "kilo", exp: "10³", col: C.curve },
            { name: "mega", exp: "10⁶", col: C.curve },
            { name: "giga", exp: "10⁹", col: C.curve },
          ];
          return (
            <>
              <PageHeading eyebrow="Ejemplo desarrollado; cambios de unidad">Órdenes de magnitud y prefijos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los prefijos del sistema métrico abrevian potencias de 10:</p>
                    <Formula tex="\text{giga}=10^{9}\quad \text{mega}=10^{6}\quad \text{kilo}=10^{3}\quad \text{mili}=10^{-3}\quad \text{micro}=10^{-6}\quad \text{nano}=10^{-9}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Masa de un electrón en gramos (1 kg = 10³ g):</p>
                    <Formula tex="9{,}10 \cdot 10^{-31}\text{ kg} = 9{,}10 \cdot 10^{-31} \cdot 10^{3}\text{ g} = 9{,}10 \cdot 10^{-28}\text{ g}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Masa de la Tierra ({nat(5974)} trillones de t; 1 trillón = 10¹⁸, 1 t = 10⁶ g):</p>
                    <Formula tex={`5\\,974\\text{ trill. t} = 5{,}974 \\cdot 10^{3} \\cdot 10^{18} \\cdot 10^{6}\\text{ g} = 5{,}974 \\cdot 10^{27}\\text{ g}`} />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Escalera de prefijos métricos y conversión de kg a gramos">
                    <text x={36} y={40} fontSize={13} fill={C.muted}>
                      Prefijos frecuentes (de 3 en 3 en el exponente):
                    </text>
                    {prefixes.map((p, i) => (
                      <g key={p.name}>
                        <rect
                          x={36 + i * 69}
                          y={56}
                          width={63}
                          height={54}
                          rx={6}
                          fill={`${p.col}16`}
                          stroke={p.col}
                          strokeWidth={1.4}
                        />
                        <text x={67.5 + i * 69} y={78} textAnchor="middle" fontSize={12} fontWeight={600} fill={p.col}>
                          {p.name}
                        </text>
                        <text x={67.5 + i * 69} y={98} textAnchor="middle" fontSize={13} fill={C.ink}>
                          {p.exp}
                        </text>
                      </g>
                    ))}

                    {beat >= 1 && (
                      <g>
                        <rect x={36} y={138} width={408} height={64} rx={8} fill={`${C.tangent}14`} stroke={C.tangent} strokeWidth={1.5} />
                        <text x={54} y={164} fontSize={13} fontWeight={600} fill={C.tangent}>
                          {hsub("Electrón: 1 kg = 10³ g ⇒ se suma +3 al exponente")}
                        </text>
                        <text x={54} y={188} fontSize={14} fill={C.ink}>
                          {hsub("9,10 · 10⁻³¹ kg = 9,10 · 10⁻³¹⁺³ g = 9,10 · 10⁻²⁸ g")}
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={36} y={220} width={408} height={64} rx={8} fill={`${C.curve}14`} stroke={C.curve} strokeWidth={1.5} />
                        <text x={54} y={246} fontSize={13} fontWeight={600} fill={C.curve}>
                          {hsub("Tierra: 5,974 · 10³ · 10¹⁸ · 10⁶ g")}
                        </text>
                        <text x={54} y={270} fontSize={14} fill={C.ink}>
                          {hsub("Suma de exponentes: 3 + 18 + 6 = 27 ⇒ 5,974 · 10²⁷ g")}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const X_DIG = 122;
        const W_CELL = 34;
        const commaPx = X_DIG + (state.comma + 1) * W_CELL;

        const EXP1_L = 122;
        const EXP1_R = 426;
        const xExp1 = (n: number) => EXP1_L + (n / 10) * (EXP1_R - EXP1_L);

        const EXP2_L = 84;
        const EXP2_R = 424;
        const xExp2 = (n: number) => EXP2_L + ((n + 35) / 10) * (EXP2_R - EXP2_L);

        const col1 = solved ? C.tangent : C.curve;
        const col2 = solved ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Normaliza y cambia de unidad</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  1. Escribe <strong>{nat(263000000)}</strong> en notación científica moviendo la coma roja y el exponente <em>n</em>:
                </p>
                <Formula tex={`${natTex(263000000)} = ${mantissaAt(DIGITS_263M, state.comma).replace(",", "{,}")} \\cdot 10^{${state.expBig}}`} />
                <p>
                  2. Pasa la masa del electrón <strong>9,10 · 10⁻³¹ kg</strong> a <strong>gramos</strong> ajustando su exponente:
                </p>
                <Formula tex={`9{,}10 \\cdot 10^{${state.expElecG}}\\text{ g}`} />
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: normalizar 263 000 000 y convertir la masa del electrón a gramos">
                  <Sketch
                    src={PLANETA_SRC}
                    x={58}
                    y={60}
                    w={48}
                    fallback={<PlanetaFallback x={58} y={60} />}
                  />
                  <text x={X_DIG} y={24} fontSize={12} fontWeight={600} fill={C.ink} pointerEvents="none">
                    1. {nat(263000000)}: coloca la coma y el exponente n
                  </text>
                  {DIGITS_263M.map((d, i) => (
                    <g key={i} pointerEvents="none">
                      <rect
                        x={X_DIG + i * W_CELL}
                        y={32}
                        width={W_CELL - 3}
                        height={34}
                        rx={4}
                        fill={i === state.comma ? `${col1}18` : "#fffef7"}
                        stroke="#264e8238"
                      />
                      <text x={X_DIG + i * W_CELL + (W_CELL - 3) / 2} y={55} textAnchor="middle" fontSize={18} fill={C.ink}>
                        {d}
                      </text>
                    </g>
                  ))}
                  <text x={commaPx - 1.5} y={70} textAnchor="middle" fontSize={26} fontWeight={700} fill={INK.red} pointerEvents="none">
                    ,
                  </text>
                  <DraggablePoint
                    x={commaPx - 1.5}
                    y={84}
                    label="Coma de 263 000 000"
                    color={INK.red}
                    step={W_CELL}
                    onMove={(mx) => {
                      const k = Math.round((mx - X_DIG) / W_CELL) - 1;
                      setState((s) => ({ ...s, comma: Math.max(0, Math.min(DIGITS_263M.length - 1, k)), checked: false }));
                    }}
                  />

                  <line x1={EXP1_L} y1={134} x2={EXP1_R} y2={134} stroke={C.ink} strokeWidth={1.5} pointerEvents="none" />
                  {Array.from({ length: 11 }, (_, n) => (
                    <g key={`e1${n}`} pointerEvents="none">
                      <line x1={xExp1(n)} y1={129} x2={xExp1(n)} y2={139} stroke={C.ink} />
                      {n % 2 === 0 && (
                        <text x={xExp1(n)} y={154} textAnchor="middle" fontSize={11} fill={C.muted}>
                          {n}
                        </text>
                      )}
                    </g>
                  ))}
                  <text x={xExp1(state.expBig)} y={118} textAnchor="middle" fontSize={12} fontWeight={600} fill={col1} pointerEvents="none">
                    n = {es(state.expBig)}
                  </text>
                  <DraggablePoint
                    x={xExp1(state.expBig)}
                    y={134}
                    label="Exponente de 263 000 000"
                    color={col1}
                    step={(EXP1_R - EXP1_L) / 10}
                    onMove={(mx) => {
                      const n = Math.round(((mx - EXP1_L) / (EXP1_R - EXP1_L)) * 10);
                      setState((s) => ({ ...s, expBig: Math.max(0, Math.min(10, n)), checked: false }));
                    }}
                  />

                  <line x1={32} y1={182} x2={448} y2={182} stroke="#e3e5f3" strokeWidth={1.4} pointerEvents="none" />

                  <text x={EXP2_L} y={214} fontSize={12} fontWeight={600} fill={C.ink} pointerEvents="none">
                    {hsub("2. Electrón: 9,10 · 10⁻³¹ kg → 9,10 · 10ⁿ g (1 kg = 10³ g)")}
                  </text>
                  <line x1={EXP2_L} y1={256} x2={EXP2_R} y2={256} stroke={C.ink} strokeWidth={1.6} pointerEvents="none" />
                  {Array.from({ length: 11 }, (_, k) => {
                    const n = k - 35;
                    return (
                      <g key={`e2${n}`} pointerEvents="none">
                        <line x1={xExp2(n)} y1={251} x2={xExp2(n)} y2={261} stroke={C.ink} />
                        {k % 2 === 0 && (
                          <text x={xExp2(n)} y={278} textAnchor="middle" fontSize={11} fill={C.muted}>
                            {es(n)}
                          </text>
                        )}
                      </g>
                    );
                  })}
                  <text x={xExp2(state.expElecG)} y={238} textAnchor="middle" fontSize={12} fontWeight={600} fill={col2} pointerEvents="none">
                    n = {es(state.expElecG)}
                  </text>
                  <DraggablePoint
                    x={xExp2(state.expElecG)}
                    y={256}
                    label="Exponente en gramos del electrón"
                    color={col2}
                    step={(EXP2_R - EXP2_L) / 10}
                    onMove={(mx) => {
                      const n = Math.round(((mx - EXP2_L) / (EXP2_R - EXP2_L)) * 10) - 35;
                      setState((s) => ({ ...s, expElecG: Math.max(-35, Math.min(-25, n)), checked: false }));
                    }}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
