"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

import { hsub } from "../svg-sub";
const CALC_SRC = "/lesson/notebook/reales-4esoa/calculadora.png";

function CalculadoraFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x - 20} y={y - 26} width={40} height={52} rx={5} fill="#f7f8fd" stroke={C.ink} strokeWidth={1.8} />
      <rect x={x - 14} y={y - 20} width={28} height={12} rx={2} fill="#dfe9f7" stroke={C.curve} strokeWidth={1.2} />
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <rect
            key={`${r}-${c}`}
            x={x - 13 + c * 10}
            y={y - 2 + r * 8}
            width={6}
            height={5}
            rx={1}
            fill={r === 0 && c === 2 ? C.point : C.muted}
            fillOpacity={0.55}
          />
        )),
      )}
    </g>
  );
}

const EXP_L = 136;
const EXP_R = 426;
const xM = (m: number) => EXP_L + ((m - 1) / 5) * (EXP_R - EXP_L);
const xN = (n: number) => EXP_L + ((n - 2) / 4) * (EXP_R - EXP_L);

const VAL_L = 46;
const VAL_R = 434;
const xVal = (v: number) => VAL_L + (v / 30) * (VAL_R - VAL_L);

type State = { m: number; n: number; val: number; checked: boolean };
const INITIAL: State = { m: 4, n: 3, val: 12, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    m: Math.round(num(s.m, INITIAL.m, 1, 6)),
    n: Math.round(num(s.n, INITIAL.n, 2, 6)),
    val: Math.round(num(s.val, INITIAL.val, 0, 30)),
    checked: s.checked === true,
  };
};

/** Validador puro: expresar ⁴√(81³) como 81^(3/4) y situar su valor (27) en la recta. */
export function checkFormaExponencial(m: number, n: number, val: number) {
  if (m === 4 && n === 3) {
    return {
      ok: false,
      message: "Has intercambiado índice y exponente: en ⁴√(81³), el exponente del radicando (3) va en el numerador y el índice (4) en el denominador.",
    };
  }
  if (m !== 3 || n !== 4) {
    return {
      ok: false,
      message: `Tienes 81^(${m}/${n}). En ⁴√(81³), el numerador es el exponente 3 y el denominador es el índice 4.`,
    };
  }
  if (val !== 27) {
    return {
      ok: false,
      message: `El exponente 3/4 ya es correcto, pero has marcado ${es(val)}. Calcula primero la raíz cuarta: ⁴√81 = 3, y luego 3³ = 27.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: ⁴√(81³) = 81^(3/4) = (⁴√81)³ = 3³ = 27.",
  };
}

export default function A20FormaExponencial() {
  const [state, setState] = useNotebookState("n4a-20", INITIAL, validate);
  const result = state.checked ? checkFormaExponencial(state.m, state.n, state.val) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Un exponente fraccionario es una raíz",
      beats: 3,
      tutor: {
        say: ["Toda raíz ⁿ√(aᵐ) equivale a la potencia a^(m/n): el índice pasa al denominador del exponente."],
        doubts: [
          {
            id: "donde-va",
            label: "¿Qué va arriba y qué va abajo en m/n?",
            message: "El exponente del radicando (m) va en el numerador; el índice de la raíz (n) va en el denominador.",
          },
        ],
      },
    },
    {
      title: "Simplificar y calcular primero la raíz",
      beats: 3,
      tutor: {
        say: ["Al pasar a exponente fraccionario puedes simplificar la fracción y elegir calcular la raíz antes que la potencia."],
        doubts: [
          {
            id: "raiz-primero",
            label: "¿Por qué conviene hacer primero la raíz?",
            message: "En 125^(2/3), hacer ∛125 = 5 y luego 5² = 25 es inmediato, mientras que 125² = 15 625 resulta incómodo.",
          },
        ],
      },
    },
    {
      title: "Raíces con la calculadora",
      beats: 3,
      tutor: {
        say: ["Con la tecla de potencia ^, escribe el exponente fraccionario entre paréntesis para que divida dentro del exponente."],
        doubts: [
          {
            id: "parentesis",
            label: "¿Qué pasa si olvido los paréntesis?",
            message: "32 ^ 3 ÷ 5 calcula (32³) ÷ 5 = 6 553,6 en vez de 32^(3/5) = 8.",
          },
        ],
      },
    },
    {
      title: "Construye y comprueba: pasa ⁴√(81³) a potencia",
      done: solved,
      tutor: {
        say: ["Ajusta numerador m y denominador n de 81^(m/n) y marca su valor exacto en la recta."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Índice 4 → denominador 4; exponente 3 → numerador 3. Luego calcula (⁴√81)³ = 3³.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-20"
      title="4. Radicales como potencias"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar; forma exponencial">Un exponente fraccionario es una raíz</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Como (a^(1/2))² = a^(2/2) = a, elevar a 1/2 equivale a la raíz cuadrada. En general:
                    </p>
                    <Formula tex="\sqrt[n]{a^m} = a^{\,m/n}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      El <strong>numerador m</strong> es el exponente del radicando y el <strong>denominador n</strong> es el <strong>índice</strong> de la raíz:
                    </p>
                    <Formula tex="\sqrt{5} = 5^{1/2} \qquad \sqrt[5]{2^3} = 2^{3/5}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Si el radicando es potencia, la fracción puede dar un entero:</p>
                    <Formula tex="\sqrt[3]{64} = \sqrt[3]{2^6} = 2^{6/3} = 2^2 = 4" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Correspondencia entre índice y denominador en radicales como potencias">
                    <rect x={44} y={38} width={392} height={116} rx={12} fill="#f7f8fd" stroke="#d9deef" strokeWidth={1.5} />
                    <text x={148} y={108} textAnchor="middle" fontSize={30} fontWeight={700} fill={C.ink}>
                      {hsub("ⁿ√(aᵐ)")}
                    </text>
                    <text x={240} y={106} textAnchor="middle" fontSize={26} fontWeight={600} fill={C.muted}>
                      =
                    </text>
                    <text x={332} y={108} textAnchor="middle" fontSize={30} fontWeight={700} fill={C.ink}>
                      a^(m/n)
                    </text>

                    {beat >= 1 && (
                      <g>
                        <path d="M108,74 Q220,44 378,76" fill="none" stroke={C.point} strokeWidth={2.2} />
                        <text x={240} y={56} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.point}>
                          índice n → denominador
                        </text>
                        <path d="M180,124 Q256,144 344,124" fill="none" stroke={C.curve} strokeWidth={2.2} />
                        <text x={262} y={144} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                          exponente m → numerador
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={44} y={182} width={392} height={96} rx={12} fill={`${C.tangent}12`} stroke={C.tangent} strokeWidth={1.6} />
                        <text x={240} y={214} textAnchor="middle" fontSize={14} fill={C.muted}>
                          {hsub("Ejemplo: ³√64 = ³√(2⁶)")}
                        </text>
                        <text x={240} y={248} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.tangent}>
                          {hsub("2^(6/3) = 2² = 4")}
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
              <PageHeading eyebrow="Explicar; simplificar y evaluar">Simplificar y calcular primero la raíz</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Si simplificas la fracción m/n, simplificas el radical. Si m es múltiplo de n, la raíz desaparece:
                    </p>
                    <Formula tex="\sqrt[4]{a^6} = a^{6/4} = a^{3/2} = \sqrt{a^3}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Para calcular potencias numéricas, saca <strong>primero la raíz</strong> y eleva después:
                    </p>
                    <Formula tex="125^{2/3} = (\sqrt[3]{125})^2 = 5^2 = 25" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="36^{3/2} = (\sqrt{36})^3 = 6^3 = 216 \qquad 81^{3/4} = (\sqrt[4]{81})^3 = 27" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cálculo en dos pasos de 125 elevado a dos tercios y simplificación de fracción">
                    <text x={240} y={48} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.muted}>
                      Simplificar la fracción del exponente
                    </text>
                    <rect x={60} y={64} width={160} height={54} rx={10} fill={`${C.curve}14`} stroke={C.curve} strokeWidth={1.5} />
                    <text x={140} y={97} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.curve}>
                      {hsub("⁴√(a⁶) = a^(6/4)")}
                    </text>
                    <path d="M228,91 H252" stroke={C.ink} strokeWidth={2} />
                    <path d="M252,91 l-7,-4 v8 z" fill={C.ink} />
                    <rect x={260} y={64} width={160} height={54} rx={10} fill={`${C.tangent}14`} stroke={C.tangent} strokeWidth={1.5} />
                    <text x={340} y={97} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.tangent}>
                      {hsub("a^(3/2) = √(a³)")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <text x={240} y={166} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.muted}>
                          Camino cómodo para 125^(2/3): primero la raíz
                        </text>
                        <rect x={44} y={182} width={116} height={56} rx={10} fill="#f7f8fd" stroke={C.ink} strokeWidth={1.5} />
                        <text x={102} y={216} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.ink}>
                          125
                        </text>

                        <path d="M166,210 H198" stroke={C.point} strokeWidth={2} />
                        <path d="M198,210 l-7,-4 v8 z" fill={C.point} />
                        <text x={182} y={198} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.point}>
                          ∛
                        </text>

                        <rect x={204} y={182} width={86} height={56} rx={10} fill={`${C.point}16`} stroke={C.point} strokeWidth={1.6} />
                        <text x={247} y={216} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.point}>
                          5
                        </text>

                        <path d="M296,210 H328" stroke={C.tangent} strokeWidth={2} />
                        <path d="M328,210 l-7,-4 v8 z" fill={C.tangent} />
                        <text x={312} y={198} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.tangent}>
                          {hsub("( )²")}
                        </text>

                        <rect x={334} y={182} width={102} height={56} rx={10} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.8} />
                        <text x={385} y={216} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.tangent}>
                          25
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={240} y={278} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                        {hsub("36^(3/2) = 6³ = 216   ·   81^(3/4) = 3³ = 27")}
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Explicar; uso de la calculadora">Raíces con la calculadora</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Con la tecla de potencia (xʸ o ^) puedes calcular cualquier raíz escribiéndola como exponente fraccionario:
                    </p>
                    <Formula tex="\sqrt[5]{32^3} = 32^{3/5}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con decimales se procede igual y se redondea al orden pedido:</p>
                    <Formula tex="0{,}8^{3/5} \approx 0{,}8747 \approx 0{,}875" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Pon el exponente fraccionario entre paréntesis: teclea 32 ^ (3 ÷ 5) = 8. Sin paréntesis, 32 ^ 3 ÷ 5 hace (32³) ÷ 5.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Calculadora mostrando el efecto de los paréntesis en exponentes fraccionarios">
                    <Sketch
                      src={CALC_SRC}
                      x={74}
                      y={84}
                      w={56}
                      h={68}
                      fallback={<CalculadoraFallback x={74} y={84} />}
                    />
                    <rect x={128} y={44} width={316} height={82} rx={12} fill={`${C.tangent}14`} stroke={C.tangent} strokeWidth={1.8} />
                    <text x={148} y={70} fontSize={13} fontWeight={600} fill={C.tangent}>
                      Con paréntesis (correcto)
                    </text>
                    <text x={286} y={104} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.ink}>
                      32 ^ (3 ÷ 5) = 8
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={44} y={150} width={400} height={64} rx={12} fill={`${C.curve}12`} stroke={C.curve} strokeWidth={1.5} />
                        <text x={244} y={176} textAnchor="middle" fontSize={13} fill={C.muted}>
                          Con decimales (redondeo a milésimas)
                        </text>
                        <text x={244} y={200} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.curve}>
                          0,8 ^ (3 ÷ 5) ≈ 0,8747 ≈ 0,875
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={44} y={232} width={400} height={64} rx={12} fill={`${INK.red}12`} stroke={INK.red} strokeWidth={1.6} />
                        <text x={244} y={258} textAnchor="middle" fontSize={13} fontWeight={600} fill={INK.red}>
                          Sin paréntesis (error frecuente)
                        </text>
                        <text x={244} y={282} textAnchor="middle" fontSize={16} fontWeight={700} fill={INK.red}>
                          32 ^ 3 ÷ 5 = 32 768 ÷ 5 = 6 553,6
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const expCol = solved ? C.tangent : C.curve;
        const valCol = solved ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">De radical a potencia y su valor</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Expresa <strong>⁴√(81³)</strong> como potencia <strong>81^(m/n)</strong> ajustando el numerador <strong>m</strong> y el denominador <strong>n</strong>, y marca su valor exacto en la recta:
                </p>
                <Formula tex={`\\sqrt[4]{81^3} \\quad\\longrightarrow\\quad 81^{${state.m}/${state.n}}`} />
                <Note tone="blue">Calcula primero la raíz y después la potencia para situar el valor.</Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: exponente fraccionario de raíz cuarta de 81 al cubo y su valor">
                  <Sketch
                    src={CALC_SRC}
                    x={68}
                    y={72}
                    w={48}
                    h={58}
                    fallback={<CalculadoraFallback x={68} y={72} />}
                  />
                  {/* Numerador m */}
                  <text x={EXP_L} y={38} fontSize={13} fontWeight={600} fill={C.muted} pointerEvents="none">
                    1. Numerador m (exponente) = {state.m}
                  </text>
                  <line x1={EXP_L} y1={68} x2={EXP_R} y2={68} stroke={C.ink} strokeWidth={1.6} pointerEvents="none" />
                  {[1, 2, 3, 4, 5, 6].map((k) => (
                    <g key={`m${k}`} pointerEvents="none">
                      <line x1={xM(k)} y1={62} x2={xM(k)} y2={74} stroke={C.ink} />
                      <text x={xM(k)} y={90} textAnchor="middle" fontSize={12} fill={C.ink}>
                        {k}
                      </text>
                    </g>
                  ))}
                  <DraggablePoint
                    x={xM(state.m)}
                    y={68}
                    label="Numerador m"
                    color={expCol}
                    step={(EXP_R - EXP_L) / 5}
                    onMove={(mx) => {
                      const raw = 1 + ((mx - EXP_L) / (EXP_R - EXP_L)) * 5;
                      setState((s) => ({ ...s, m: Math.max(1, Math.min(6, Math.round(raw))), checked: false }));
                    }}
                  />

                  {/* Denominador n */}
                  <text x={EXP_L} y={124} fontSize={13} fontWeight={600} fill={C.muted} pointerEvents="none">
                    2. Denominador n (índice) = {state.n}
                  </text>
                  <line x1={EXP_L} y1={154} x2={EXP_R} y2={154} stroke={C.ink} strokeWidth={1.6} pointerEvents="none" />
                  {[2, 3, 4, 5, 6].map((k) => (
                    <g key={`n${k}`} pointerEvents="none">
                      <line x1={xN(k)} y1={148} x2={xN(k)} y2={160} stroke={C.ink} />
                      <text x={xN(k)} y={176} textAnchor="middle" fontSize={12} fill={C.ink}>
                        {k}
                      </text>
                    </g>
                  ))}
                  <DraggablePoint
                    x={xN(state.n)}
                    y={154}
                    label="Denominador n"
                    color={expCol}
                    step={(EXP_R - EXP_L) / 4}
                    onMove={(mx) => {
                      const raw = 2 + ((mx - EXP_L) / (EXP_R - EXP_L)) * 4;
                      setState((s) => ({ ...s, n: Math.max(2, Math.min(6, Math.round(raw))), checked: false }));
                    }}
                  />

                  <line x1={32} y1={198} x2={448} y2={198} stroke="#e3e5f3" strokeWidth={1.4} pointerEvents="none" />

                  {/* Recta numérica para el valor exacto */}
                  <text x={VAL_L} y={224} fontSize={13} fontWeight={600} fill={C.muted} pointerEvents="none">
                    3. Valor exacto en la recta: {es(state.val)}
                  </text>
                  <line x1={VAL_L - 10} y1={262} x2={VAL_R + 12} y2={262} stroke={C.ink} strokeWidth={1.8} pointerEvents="none" />
                  {Array.from({ length: 31 }, (_, v) => {
                    const px = xVal(v);
                    const major = v % 3 === 0;
                    return (
                      <g key={v} pointerEvents="none">
                        <line x1={px} y1={major ? 254 : 258} x2={px} y2={major ? 270 : 266} stroke={C.ink} strokeWidth={major ? 1.4 : 0.7} />
                        {major && (
                          <text x={px} y={288} textAnchor="middle" fontSize={12} fill={C.ink}>
                            {v}
                          </text>
                        )}
                      </g>
                    );
                  })}
                  <DraggablePoint
                    x={xVal(state.val)}
                    y={262}
                    label="Valor exacto de ⁴√(81³)"
                    color={valCol}
                    step={(VAL_R - VAL_L) / 30}
                    onMove={(mx) => {
                      const raw = ((mx - VAL_L) / (VAL_R - VAL_L)) * 30;
                      setState((s) => ({ ...s, val: Math.max(0, Math.min(30, Math.round(raw))), checked: false }));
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
