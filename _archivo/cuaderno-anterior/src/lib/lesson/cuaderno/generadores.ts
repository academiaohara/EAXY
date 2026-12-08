import type {
  CeldaCuaderno,
  DiagnosticoError,
  FichaCuaderno,
  PasoCuaderno,
  ProcedimientoCuaderno,
} from "@/lib/lesson/cuaderno/motor";
import type { ConceptualVisualSpec } from "@/lib/lesson/cuaderno/visuales";

/** Multiplicación o división de dos fracciones `a/b · c/d` o `a/b : c/d`. */
export type FraccionProductoCocienteSpec = {
  kind: "fraccion-producto-cociente";
  a: number;
  b: number;
  c: number;
  d: number;
  op: "*" | "/";
};

/** Ecuación lineal con paréntesis `k(a·x + b) = c·x + d` (con `k ≠ 0`, `k·a ≠ c`). */
export type EcuacionParentesisSpec = {
  kind: "ecuacion-parentesis";
  k: number;
  a: number;
  b: number;
  c?: number;
  d: number;
  variable?: string;
};

/** Ecuación de segundo grado `a·x² + b·x + c = 0` con discriminante cuadrado perfecto (≥ 0). */
export type EcuacionCuadraticaSpec = {
  kind: "ecuacion-cuadratica";
  a: number;
  b: number;
  c: number;
  variable?: string;
};

/** Regla de tres directa o inversa paso a paso (`a → b`, `c → x`). */
export type ReglaDeTresSpec = {
  kind: "regla-de-tres";
  tipo: "directa" | "inversa";
  a: number;
  b: number;
  c: number;
  magnitud1: string;
  magnitud2: string;
  unidad1?: string;
  unidad2?: string;
};

/** Sistema lineal 2×2 resuelto por reducción paso a paso (`a1·x + b1·y = c1`, `a2·x + b2·y = c2`). */
export type SistemaLinealSpec = {
  kind: "sistema-lineal";
  a1: number;
  b1: number;
  c1: number;
  a2: number;
  b2: number;
  c2: number;
  eliminar?: "x" | "y";
};

/**
 * Ejercicio estilo Brilliant: completar pasos tocando fichas (sin teclear ni arrastrar sliders).
 * Cada paso define sus celdas (incluyendo huecos `input`) y la bandeja de `fichas` clicables.
 */
export type CompletarFichasSpec = {
  kind: "completar-fichas";
  rotulo?: string;
  /** Expresión inicial en LaTeX (sin `$`) o celdas personalizadas. */
  inicio: string | CeldaCuaderno[];
  notaInicio?: string;
  pasos: {
    id?: string;
    titulo: string;
    consigna: string;
    explicacion?: string;
    anotacion?: string;
    guia: string;
    pistaDefecto: string;
    errores?: DiagnosticoError[];
    fichas: FichaCuaderno[];
    visual?: ConceptualVisualSpec;
    celdas: CeldaCuaderno[];
  }[];
  visualFinal?: ConceptualVisualSpec;
  resumen: string;
};

function mcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y) [x, y] = [y, x % y];
  return x || 1;
}

function mcm(a: number, b: number): number {
  return Math.abs(a * b) / mcd(a, b);
}

function fmtNum(n: number): string {
  const redondeado = Math.round(n * 10000) / 10000;
  return String(redondeado).replace(".", ",");
}

function fmtNumTex(n: number): string {
  return fmtNum(n).replace(",", "{,}");
}

function miembroLinealTex(k: number, m: number, v: string): string {
  const partes: string[] = [];
  if (k !== 0) {
    if (k === 1) partes.push(v);
    else if (k === -1) partes.push(`-${v}`);
    else partes.push(`${k}${v}`);
  }
  if (m !== 0 || partes.length === 0) {
    if (partes.length === 0) partes.push(String(m));
    else if (m > 0) partes.push(`+ ${m}`);
    else partes.push(`- ${Math.abs(m)}`);
  }
  return partes.join(" ");
}

function signoConNumero(n: number): string {
  return n >= 0 ? `+ ${n}` : `- ${Math.abs(n)}`;
}

function terminoTex(k: number, v: string): string {
  if (k === 1) return v;
  if (k === -1) return `-${v}`;
  return `${k}${v}`;
}

function ecuacionDosIncognitasTex(a: number, b: number, c: number): string {
  const partes: string[] = [];
  if (a !== 0) partes.push(terminoTex(a, "x"));
  if (b !== 0) {
    if (partes.length === 0) partes.push(terminoTex(b, "y"));
    else if (b === 1) partes.push("+ y");
    else if (b === -1) partes.push("- y");
    else if (b > 0) partes.push(`+ ${b}y`);
    else partes.push(`- ${Math.abs(b)}y`);
  }
  return `${partes.join(" ")} = ${c}`;
}

function ecuacionCuadraticaTex(a: number, b: number, c: number, v: string): string {
  const partes: string[] = [];
  if (a === 1) partes.push(`${v}^2`);
  else if (a === -1) partes.push(`-${v}^2`);
  else partes.push(`${a}${v}^2`);

  if (b !== 0) {
    if (b === 1) partes.push(`+ ${v}`);
    else if (b === -1) partes.push(`- ${v}`);
    else if (b > 0) partes.push(`+ ${b}${v}`);
    else partes.push(`- ${Math.abs(b)}${v}`);
  }
  if (c !== 0) {
    if (c > 0) partes.push(`+ ${c}`);
    else partes.push(`- ${Math.abs(c)}`);
  }
  return `${partes.join(" ")} = 0`;
}

/* ───────────── 1. Multiplicación y división de fracciones ───────────── */

export function construirFraccionProductoCociente(
  spec: FraccionProductoCocienteSpec,
): ProcedimientoCuaderno {
  const { a, b, c, d, op } = spec;
  const esDiv = op === "/";
  const num = esDiv ? a * d : a * c;
  const den = esDiv ? b * c : b * d;
  const signoRes = num * den < 0 ? -1 : 1;
  const numAbs = Math.abs(num);
  const denAbs = Math.abs(den);
  const g = mcd(numAbs, denAbs);
  const sn = (signoRes * numAbs) / g;
  const sd = denAbs / g;
  const esEntero = sd === 1;
  const resTex = esEntero ? String(sn) : `\\dfrac{${sn}}{${sd}}`;

  const pasos: PasoCuaderno[] = [];

  if (esDiv) {
    pasos.push({
      id: "invertir",
      titulo: "Multiplicar por la inversa",
      consigna: `Dividir entre $\\dfrac{${c}}{${d}}$ es multiplicar por su **inversa**. Da la vuelta solo a la segunda fracción.`,
      explicacion: `Dejamos $\\dfrac{${a}}{${b}}$ igual y giramos la segunda fracción: $\\dfrac{${a}}{${b}} \\cdot \\dfrac{${d}}{${c}}$.`,
      anotacion: `inversa de ${c}/${d}`,
      guia: `Intercambia numerador y denominador en la segunda fracción: queda ${d}/${c}.`,
      pistaDefecto: `La primera fracción no cambia; en la segunda, el $${d}$ pasa arriba y el $${c}$ abajo.`,
      errores: [
        {
          cuando: { invN: String(c), invD: String(d) },
          pista: "Has dejado la segunda fracción igual. Al pasar de división a producto hay que **darle la vuelta**.",
        },
      ],
      celdas: [
        { kind: "tex", tex: "=" },
        {
          kind: "frac",
          num: [{ kind: "tex", tex: String(a) }],
          den: [{ kind: "tex", tex: String(b) }],
        },
        { kind: "tex", tex: "\\cdot" },
        {
          kind: "frac",
          num: [{ kind: "input", id: "invN", label: "Numerador de la inversa", answer: String(d), width: 2.2, format: "int" }],
          den: [{ kind: "input", id: "invD", label: "Denominador de la inversa", answer: String(c), width: 2.2, format: "int" }],
        },
      ],
    });
  }

  const erroresMult: DiagnosticoError[] = [];
  if (!esDiv && a + c !== num) {
    erroresMult.push({
      cuando: { num: String(a + c), den: String(b + d) },
      pista: "Para multiplicar fracciones se **multiplica** arriba con arriba y abajo con abajo, no se suma.",
    });
  }
  if (!esDiv && a * d !== num) {
    erroresMult.push({
      cuando: { num: String(a * d), den: String(b * c) },
      pista: "Has multiplicado en cruz, pero eso es para **dividir**. En el producto se multiplica en línea.",
    });
  }
  if (esDiv && a * c !== num) {
    erroresMult.push({
      cuando: { num: String(a * c), den: String(b * d) },
      pista: "Has multiplicado la fracción original en línea en vez de multiplicar por la inversa.",
    });
  }

  const f1N = a;
  const f1D = b;
  const f2N = esDiv ? d : c;
  const f2D = esDiv ? c : d;

  pasos.push({
    id: "multiplicar",
    titulo: "Multiplicar en línea",
    consigna: `Multiplica **numerador por numerador** ($${f1N} \\cdot ${f2N}$) y **denominador por denominador** ($${f1D} \\cdot ${f2D}$).`,
    explicacion: `Multiplicamos en línea: $\\dfrac{${f1N} \\cdot ${f2N}}{${f1D} \\cdot ${f2D}} = \\dfrac{${num}}{${den}}$.`,
    anotacion: `${f1N}·${f2N} arriba, ${f1D}·${f2D} abajo`,
    guia: `Calcula ${f1N} × ${f2N} = ${num} arriba y ${f1D} × ${f2D} = ${den} abajo.`,
    pistaDefecto: `Multiplica $${f1N} \\cdot ${f2N}$ para el numerador y $${f1D} \\cdot ${f2D}$ para el denominador.`,
    errores: erroresMult,
    celdas: [
      { kind: "tex", tex: "=" },
      {
        kind: "frac",
        num: [{ kind: "input", id: "num", label: "Numerador del producto", answer: String(num), width: 2.4, format: "int" }],
        den: [{ kind: "input", id: "den", label: "Denominador del producto", answer: String(den), width: 2.4, format: "int" }],
      },
    ],
  });

  if (g > 1 || esEntero) {
    pasos.push({
      id: "simplificar",
      titulo: esEntero ? "Dividir hasta el entero" : "Simplificar hasta irreducible",
      consigna: esEntero
        ? `$\\dfrac{${num}}{${den}}$ es una división exacta. Escribe el **número entero** resultante.`
        : `$\\dfrac{${num}}{${den}}$ se puede simplificar. Divide numerador y denominador entre su divisor común hasta llegar a la **fracción irreducible**.`,
      explicacion: esEntero
        ? `Dividimos $${num} : ${den} = ${sn}$.`
        : `Dividimos arriba y abajo entre $${g}$: $\\dfrac{${sn}}{${sd}}$.`,
      anotacion: esEntero ? `${num} : ${den}` : `dividimos entre ${g}`,
      guia: esEntero
        ? `Divide ${num} : ${den} = ${sn}.`
        : `Divide ${num} : ${g} = ${sn} y ${den} : ${g} = ${sd}.`,
      pistaDefecto: esEntero
        ? `Divide $${num}$ entre $${den}$.`
        : `Busca un divisor común de $${numAbs}$ y $${denAbs}$ (el mayor es $${g}$) y divide ambos entre él.`,
      errores: !esEntero
        ? [
            {
              cuando: { sn: String(num), sd: String(den) },
              pista: `Esa fracción todavía se puede simplificar: prueba a dividir arriba y abajo entre $${g}$.`,
            },
          ]
        : [],
      celdas: esEntero
        ? [
            { kind: "tex", tex: "=" },
            { kind: "input", id: "sn", label: "Resultado entero", answer: String(sn), width: 2.4, format: "int" },
          ]
        : [
            { kind: "tex", tex: "=" },
            {
              kind: "frac",
              num: [{ kind: "input", id: "sn", label: "Numerador simplificado", answer: String(sn), width: 2.2, format: "int" }],
              den: [{ kind: "input", id: "sd", label: "Denominador simplificado", answer: String(sd), width: 2.2, format: "int" }],
            },
          ],
    });
  }

  return {
    rotulo: esDiv ? "División de fracciones" : "Multiplicación de fracciones",
    inicio: [
      {
        kind: "frac",
        num: [{ kind: "tex", tex: String(a) }],
        den: [{ kind: "tex", tex: String(b) }],
      },
      { kind: "tex", tex: esDiv ? ":" : "\\cdot" },
      {
        kind: "frac",
        num: [{ kind: "tex", tex: String(c) }],
        den: [{ kind: "tex", tex: String(d) }],
      },
    ],
    notaInicio: `Calculamos $\\dfrac{${a}}{${b}} ${esDiv ? ":" : "\\cdot"} \\dfrac{${c}}{${d}}$ paso a paso.`,
    pasos,
    resumen: `$\\dfrac{${a}}{${b}} ${esDiv ? ":" : "\\cdot"} \\dfrac{${c}}{${d}} = ${resTex}$.`,
  };
}

/* ───────────── 2. Ecuación con paréntesis k(ax + b) = cx + d ───────────── */

export function construirEcuacionParentesis(
  spec: EcuacionParentesisSpec,
): ProcedimientoCuaderno {
  const v = spec.variable ?? "x";
  const { k, a, b, d } = spec;
  const c = spec.c ?? 0;

  const ka = k * a;
  const kb = k * b;
  const eqInicio = `${k}(${miembroLinealTex(a, b, v)}) = ${miembroLinealTex(c, d, v)}`;
  const ladoDer = miembroLinealTex(c, d, v);

  const invertir = c !== 0 && ka < c;
  const coef = invertir ? c - ka : ka - c;
  const rhs = invertir ? kb - d : d - kb;
  const g = mcd(rhs, coef);
  const sn = rhs / g;
  const sd = coef / g;
  const exacta = sd === 1;
  const solTex = exacta ? String(sn) : `\\dfrac{${sn}}{${sd}}`;

  const erroresDist: DiagnosticoError[] = [];
  if (b !== kb) {
    erroresDist.push({
      cuando: { dx: String(ka), db: String(b) },
      pista: `El $${k}$ multiplica a **todo** el paréntesis: también debes multiplicar $${b}$ por $${k}$.`,
    });
  }
  if (-kb !== kb) {
    erroresDist.push({
      cuando: { dx: String(ka), db: String(-kb) },
      pista: `Revisa el signo del segundo término al multiplicar $${k} \\cdot (${b})$.`,
    });
  }

  const pasos: PasoCuaderno[] = [
    {
      id: "distributiva",
      titulo: "Quitar el paréntesis",
      consigna: `Aplica la **propiedad distributiva**: multiplica $${k}$ por cada término del paréntesis (escribe el segundo número con su signo).`,
      explicacion: `Multiplicamos $${k}$ por $${terminoTex(a, v)}$ y por $${b}$: $${miembroLinealTex(ka, kb, v)} = ${ladoDer}$.`,
      anotacion: `distributiva (×${k})`,
      guia: `Multiplica ${k} · ${a} = ${ka} y ${k} · (${b}) = ${kb}.`,
      pistaDefecto: `Multiplica el factor $${k}$ por $${terminoTex(a, v)}$ y también por $${b}$, cuidando el signo.`,
      errores: erroresDist,
      celdas: [
        {
          kind: "group",
          items: [
            { kind: "input", id: "dx", label: `Coeficiente de ${v} tras distributiva`, answer: String(ka), width: 2.2, format: "int" },
            { kind: "tex", tex: v, tone: "blue" },
          ],
        },
        {
          kind: "input",
          id: "db",
          label: "Término independiente tras distributiva (con signo)",
          answer: kb >= 0 ? `+${kb}` : String(kb),
          accept: kb >= 0 ? [String(kb), `+${kb}`] : [String(kb)],
          width: 2.6,
          format: "int",
        },
        { kind: "tex", tex: `= ${ladoDer}` },
      ],
    },
  ];

  // Paso 2: Agrupar x y números
  const coefSuma = invertir ? c + ka : ka + c;
  const rhsSuma = invertir ? kb + d : d + kb;
  const erroresAgrupar: DiagnosticoError[] = [];
  if (c !== 0 && coefSuma !== coef) {
    erroresAgrupar.push({
      cuando: { coef: String(coefSuma) },
      pista: `Al transponer un término con $${v}$ cambia de signo: no es $${coefSuma}${v}$, sino $${coef}${v}$.`,
    });
  }
  if (rhsSuma !== rhs) {
    erroresAgrupar.push({
      cuando: { rhs: String(rhsSuma) },
      pista: `Al pasar el término independiente al otro lado cambia de signo.`,
    });
  }

  pasos.push({
    id: "agrupar",
    titulo: "Agrupar incógnitas y números",
    consigna:
      c === 0
        ? `Pasa el término independiente $${kb}$ al segundo miembro cambiando su signo y reduce.`
        : invertir
          ? `Lleva las **$${v}$ a la derecha** y los **números a la izquierda**, y reduce cada lado.`
          : `Lleva las **$${v}$ a la izquierda** y los **números a la derecha**, y reduce cada lado.`,
    explicacion: invertir
      ? `Transponemos y reducimos: $${rhs} = ${coef}${v}$.`
      : `Transponemos y reducimos: $${coef}${v} = ${rhs}$.`,
    anotacion: invertir
      ? `${kb} ${signoConNumero(-d)} = ${c}${v} ${signoConNumero(-ka)}${v}`
      : c === 0
        ? `${d} ${signoConNumero(-kb)}`
        : `${ka}${v} ${signoConNumero(-c)}${v} = ${d} ${signoConNumero(-kb)}`,
    guia: invertir
      ? `Calcula ${kb} ${signoConNumero(-d)} = ${rhs} y ${c} ${signoConNumero(-ka)} = ${coef}.`
      : c === 0
        ? `Calcula ${d} ${signoConNumero(-kb)} = ${rhs}.`
        : `Calcula ${ka} ${signoConNumero(-c)} = ${coef} y ${d} ${signoConNumero(-kb)} = ${rhs}.`,
    pistaDefecto: "Cada término que cruza el signo igual pasa con el signo contrario.",
    errores: erroresAgrupar,
    celdas:
      c === 0
        ? [
            { kind: "tex", tex: `${terminoTex(coef, v)} =` },
            { kind: "input", id: "rhs", label: "Segundo miembro", answer: String(rhs), width: 2.5, format: "int" },
          ]
        : invertir
          ? [
              { kind: "input", id: "rhs", label: "Término independiente", answer: String(rhs), width: 2.5, format: "int" },
              { kind: "tex", tex: "=" },
              { kind: "input", id: "coef", label: `Coeficiente de ${v}`, answer: String(coef), width: 2.3, format: "int" },
              { kind: "tex", tex: v, tone: "blue" },
            ]
          : [
              { kind: "input", id: "coef", label: `Coeficiente de ${v}`, answer: String(coef), width: 2.3, format: "int" },
              { kind: "tex", tex: v, tone: "blue" },
              { kind: "tex", tex: "=" },
              { kind: "input", id: "rhs", label: "Término independiente", answer: String(rhs), width: 2.5, format: "int" },
            ],
  });

  if (coef !== 1) {
    pasos.push({
      id: "despejar",
      titulo: `Despejar ${v}`,
      consigna: exacta
        ? `Divide entre $${coef}$ para dejar **$${v}$ sola**.`
        : `Divide entre $${coef}$ y deja el resultado como **fracción irreducible**.`,
      explicacion: `Dividimos entre $${coef}$: $${v} = ${solTex}$.`,
      anotacion: `dividimos entre ${coef}`,
      guia: exacta ? `Divide ${rhs} : ${coef} = ${sn}.` : `Simplifica ${rhs}/${coef} hasta ${sn}/${sd}.`,
      pistaDefecto: `Divide $${rhs}$ entre $${coef}$.`,
      errores: exacta && rhs * coef !== sn
        ? [{ cuando: { sol: String(rhs * coef) }, pista: `$${coef}$ multiplica a $${v}$: pasa **dividiendo**, no multiplicando.` }]
        : [],
      celdas: exacta
        ? [
            { kind: "tex", tex: `${v} =`, tone: "blue" },
            { kind: "input", id: "sol", label: `Valor de ${v}`, answer: String(sn), width: 2.5, format: "int" },
          ]
        : [
            { kind: "tex", tex: `${v} =`, tone: "blue" },
            {
              kind: "frac",
              num: [{ kind: "input", id: "sn", label: "Numerador", answer: String(sn), width: 2.2, format: "int" }],
              den: [{ kind: "input", id: "sd", label: "Denominador", answer: String(sd), width: 2.2, format: "int" }],
            },
          ],
    });
  }

  return {
    rotulo: "Ecuación con paréntesis",
    inicio: [{ kind: "tex", tex: eqInicio }],
    notaInicio: `Quitamos primero el paréntesis en $${eqInicio}$ y después despejamos $${v}$.`,
    pasos,
    resumen: `Solución: $${v} = ${solTex}$.`,
  };
}

/* ───────────── 3. Ecuación de segundo grado ax² + bx + c = 0 ───────────── */

export function construirEcuacionCuadratica(
  spec: EcuacionCuadraticaSpec,
): ProcedimientoCuaderno {
  const v = spec.variable ?? "x";
  const { a, b, c } = spec;
  const delta = b * b - 4 * a * c;
  const raiz = Math.round(Math.sqrt(Math.max(0, delta)));
  const den = 2 * a;
  const nb = -b;

  const formatRoot = (numer: number): { tex: string; exact: boolean; num: number; den: number } => {
    const signo = numer * den < 0 ? -1 : 1;
    const g = mcd(Math.abs(numer), Math.abs(den));
    const sn = (signo * Math.abs(numer)) / g;
    const sd = Math.abs(den) / g;
    return { tex: sd === 1 ? String(sn) : `\\dfrac{${sn}}{${sd}}`, exact: sd === 1, num: sn, den: sd };
  };

  const rMas = formatRoot(nb + raiz);
  const rMenos = formatRoot(nb - raiz);

  const erroresDelta: DiagnosticoError[] = [];
  const sinSignoC = b * b + 4 * a * c;
  if (sinSignoC !== delta) {
    erroresDelta.push({
      cuando: { delta: String(sinSignoC) },
      pista: `Revisa el signo de $-4ac$: multiplica $-4 \\cdot (${a}) \\cdot (${c}) = ${-4 * a * c}$.`,
    });
  }
  const bNegSq = -(b * b) - 4 * a * c;
  if (b < 0 && bNegSq !== delta) {
    erroresDelta.push({
      cuando: { delta: String(bNegSq) },
      pista: `Al elevar $b = ${b}$ al cuadrado queda **positivo**: $(${b})^2 = ${b * b}$.`,
    });
  }

  const erroresFormula: DiagnosticoError[] = [];
  if (b !== 0) {
    erroresFormula.push({
      cuando: { nb: String(b) },
      pista: `En la fórmula aparece **$-b$**: hay que cambiar el signo de $b = ${b}$ (queda $${nb}$).`,
    });
  }
  if (den !== a) {
    erroresFormula.push({
      cuando: { den: String(a) },
      pista: `El denominador de la fórmula es **$2a$** ($2 \\cdot ${a} = ${den}$), no $a$.`,
    });
  }
  if (delta !== raiz) {
    erroresFormula.push({
      cuando: { raiz: String(delta) },
      pista: `Aquí va la **raíz cuadrada** $\\sqrt{${delta}} = ${raiz}$, no el discriminante sin calcular la raíz.`,
    });
  }

  const pasos: PasoCuaderno[] = [
    {
      id: "discriminante",
      titulo: "Calcular el discriminante",
      consigna: `Con $a = ${a}$, $b = ${b}$ y $c = ${c}$, calcula el **discriminante** $\\Delta = b^2 - 4ac$.`,
      explicacion: `Sustituimos en $\\Delta = b^2 - 4ac = (${b})^2 - 4 \\cdot ${a} \\cdot (${c}) = ${b * b} ${signoConNumero(-4 * a * c)} = ${delta}$.`,
      anotacion: `a=${a}, b=${b}, c=${c}`,
      guia: `Calcula (${b})² = ${b * b} y −4·${a}·(${c}) = ${-4 * a * c}; luego súmalos: ${delta}.`,
      pistaDefecto: `Calcula $b^2 = ${b * b}$ y réstale $4 \\cdot ${a} \\cdot (${c})$, prestando atención a los signos.`,
      errores: erroresDelta,
      celdas: [
        { kind: "tex", tex: "\\Delta = b^2 - 4ac =", tone: "muted" },
        { kind: "input", id: "delta", label: "Discriminante", answer: String(delta), width: 2.6, format: "int" },
      ],
    },
    {
      id: "formula",
      titulo: "Sustituir en la fórmula general",
      consigna: `Sustituye **$-b$**, **$\\sqrt{\\Delta}$** y **$2a$** en la fórmula $x = \\dfrac{-b \\pm \\sqrt{\\Delta}}{2a}$.`,
      explicacion: `Como $-b = ${nb}$, $\\sqrt{${delta}} = ${raiz}$ y $2a = ${den}$, queda $${v} = \\dfrac{${nb} \\pm ${raiz}}{${den}}$.`,
      anotacion: `√${delta} = ${raiz}`,
      guia: `Arriba: −b = ${nb} y √${delta} = ${raiz}. Abajo: 2·${a} = ${den}.`,
      pistaDefecto: `Revisa los tres huecos: $-b$ cambia el signo de $b$, $\\sqrt{${delta}}$ es la raíz del discriminante y abajo va $2a$.`,
      errores: erroresFormula,
      celdas: [
        { kind: "tex", tex: `${v} =`, tone: "blue" },
        {
          kind: "frac",
          num: [
            { kind: "input", id: "nb", label: "Valor de -b", answer: String(nb), width: 2.1, format: "int" },
            { kind: "tex", tex: "\\pm" },
            { kind: "input", id: "raiz", label: "Raíz del discriminante", answer: String(raiz), width: 2.1, format: "int" },
          ],
          den: [{ kind: "input", id: "den", label: "Denominador 2a", answer: String(den), width: 2.2, format: "int" }],
        },
      ],
    },
  ];

  if (raiz === 0) {
    pasos.push({
      id: "solucion-doble",
      titulo: "Hallar la solución doble",
      consigna: `Como $\\Delta = 0$, las dos ramas dan la misma **solución doble**. Calcula $${v} = \\dfrac{${nb}}{${den}}$.`,
      explicacion: `La solución doble es $${v} = ${rMas.tex}$.`,
      anotacion: "solución doble",
      guia: `Divide ${nb} : ${den} = ${rMas.exact ? rMas.num : `${rMas.num}/${rMas.den}`}.`,
      pistaDefecto: `Divide $${nb}$ entre $${den}$ y simplifica.`,
      celdas: rMas.exact
        ? [
            { kind: "tex", tex: `${v} =`, tone: "blue" },
            { kind: "input", id: "x1", label: `Solución ${v}`, answer: String(rMas.num), width: 2.4, format: "int" },
          ]
        : [
            { kind: "tex", tex: `${v} =`, tone: "blue" },
            {
              kind: "frac",
              num: [{ kind: "input", id: "x1n", label: "Numerador", answer: String(rMas.num), width: 2.1, format: "int" }],
              den: [{ kind: "input", id: "x1d", label: "Denominador", answer: String(rMas.den), width: 2.1, format: "int" }],
            },
          ],
    });
  } else {
    const valMas = rMas.exact ? String(rMas.num) : `${rMas.num}/${rMas.den}`;
    const valMenos = rMenos.exact ? String(rMenos.num) : `${rMenos.num}/${rMenos.den}`;
    const celdasSol: CeldaCuaderno[] = [
      {
        kind: "group",
        items: [
          { kind: "tex", tex: `${v}_1 =`, tone: "blue" },
          ...(rMas.exact
            ? [{ kind: "input" as const, id: "x1", label: "Primera solución (con +)", answer: String(rMas.num), width: 2.2, format: "int" as const }]
            : [
                {
                  kind: "frac" as const,
                  num: [{ kind: "input" as const, id: "x1n", label: "Numerador x1", answer: String(rMas.num), width: 2, format: "int" as const }],
                  den: [{ kind: "input" as const, id: "x1d", label: "Denominador x1", answer: String(rMas.den), width: 2, format: "int" as const }],
                },
              ]),
          { kind: "text", text: "(con +)", tone: "muted" },
        ],
      },
      { kind: "text", text: ";", tone: "muted" },
      {
        kind: "group",
        items: [
          { kind: "tex", tex: `${v}_2 =`, tone: "blue" },
          ...(rMenos.exact
            ? [{ kind: "input" as const, id: "x2", label: "Segunda solución (con −)", answer: String(rMenos.num), width: 2.2, format: "int" as const }]
            : [
                {
                  kind: "frac" as const,
                  num: [{ kind: "input" as const, id: "x2n", label: "Numerador x2", answer: String(rMenos.num), width: 2, format: "int" as const }],
                  den: [{ kind: "input" as const, id: "x2d", label: "Denominador x2", answer: String(rMenos.den), width: 2, format: "int" as const }],
                },
              ]),
          { kind: "text", text: "(con −)", tone: "muted" },
        ],
      },
    ];

    pasos.push({
      id: "soluciones",
      titulo: "Calcular las dos soluciones",
      consigna: `Separa el signo $\\pm$: calcula **$${v}_1$ con $+$** ($\\frac{${nb} + ${raiz}}{${den}}$) y **$${v}_2$ con $-$** ($\\frac{${nb} - ${raiz}}{${den}}$).`,
      explicacion: `Con $+$: $${v}_1 = \\dfrac{${nb + raiz}}{${den}} = ${rMas.tex}$. Con $-$: $${v}_2 = \\dfrac{${nb - raiz}}{${den}} = ${rMenos.tex}$.`,
      anotacion: `(${nb}+${raiz})/${den} y (${nb}−${raiz})/${den}`,
      guia: `Con +: (${nb} + ${raiz}) / ${den} = ${valMas}. Con −: (${nb} − ${raiz}) / ${den} = ${valMenos}.`,
      pistaDefecto: `Calcula primero el numerador con $+$ y divide entre $${den}$; luego haz lo mismo con $-$.`,
      errores:
        rMas.exact && rMenos.exact
          ? [
              {
                cuando: { x1: String(rMenos.num), x2: String(rMas.num) },
                pista: `Las dos soluciones son correctas, pero las has puesto al revés: en $${v}_1$ va la suma ($+$) y en $${v}_2$ la resta ($-$).`,
              },
            ]
          : [],
      celdas: celdasSol,
    });
  }

  return {
    rotulo: "Ecuación de segundo grado",
    inicio: [{ kind: "tex", tex: ecuacionCuadraticaTex(a, b, c, v) }],
    notaInicio: `Aplicamos la fórmula general a $${ecuacionCuadraticaTex(a, b, c, v)}$.`,
    pasos,
    resumen:
      raiz === 0
        ? `Solución doble: $${v} = ${rMas.tex}$.`
        : `Soluciones: $${v}_1 = ${rMas.tex}$ y $${v}_2 = ${rMenos.tex}$.`,
  };
}

/* ───────────── 4. Regla de tres directa e inversa ───────────── */

export function construirReglaDeTres(spec: ReglaDeTresSpec): ProcedimientoCuaderno {
  const { tipo, a, b, c, magnitud1, magnitud2, unidad1 = "", unidad2 = "" } = spec;
  const directa = tipo === "directa";
  const prod = Math.round((directa ? b * c : a * b) * 10000) / 10000;
  const divisor = directa ? a : c;
  const sol = Math.round((prod / divisor) * 10000) / 10000;
  const otroProd = Math.round((directa ? a * b : b * c) * 10000) / 10000;
  const u1 = unidad1 ? ` ${unidad1}` : "";
  const u2 = unidad2 ? ` ${unidad2}` : "";

  const pasos: PasoCuaderno[] = [
    {
      id: "producto",
      titulo: directa ? "Producto en cruz (directa)" : "Producto por filas (inversa)",
      consigna: directa
        ? `Es proporcionalidad **directa** (a más ${magnitud1.toLowerCase()}, más ${magnitud2.toLowerCase()}). Multiplica en **cruz**: $${fmtNumTex(b)} \\cdot ${fmtNumTex(c)}$.`
        : `Es proporcionalidad **inversa** (el producto de cada pareja se mantiene). Multiplica la fila conocida: $${fmtNumTex(a)} \\cdot ${fmtNumTex(b)}$.`,
      explicacion: directa
        ? `Multiplicamos en cruz: $${fmtNumTex(a)} \\cdot x = ${fmtNumTex(b)} \\cdot ${fmtNumTex(c)} = ${fmtNumTex(prod)}$.`
        : `Igualamos los productos de cada fila: $${fmtNumTex(c)} \\cdot x = ${fmtNumTex(a)} \\cdot ${fmtNumTex(b)} = ${fmtNumTex(prod)}$.`,
      anotacion: directa ? `${fmtNum(b)} · ${fmtNum(c)}` : `${fmtNum(a)} · ${fmtNum(b)}`,
      guia: directa
        ? `Multiplica en cruz: ${fmtNum(b)} × ${fmtNum(c)} = ${fmtNum(prod)}.`
        : `Multiplica la primera pareja: ${fmtNum(a)} × ${fmtNum(b)} = ${fmtNum(prod)}.`,
      pistaDefecto: directa
        ? `En una regla de tres directa multiplicamos en cruz: $${fmtNumTex(b)} \\cdot ${fmtNumTex(c)}$.`
        : `En una regla de tres inversa multiplicamos en línea la pareja conocida: $${fmtNumTex(a)} \\cdot ${fmtNumTex(b)}$.`,
      errores:
        otroProd !== prod
          ? [
              {
                cuando: { prod: String(otroProd) },
                pista: directa
                  ? `Has multiplicado como en una **inversa** ($${fmtNumTex(a)} \\cdot ${fmtNumTex(b)}$). Aquí es **directa**: se multiplica en cruz.`
                  : `Has multiplicado en cruz como en una **directa**. Aquí es **inversa**: se mantiene el producto de cada fila.`,
              },
            ]
          : [],
      celdas: [
        { kind: "tex", tex: `${fmtNumTex(divisor)} \\cdot x =` },
        {
          kind: "input",
          id: "prod",
          label: "Resultado del producto",
          answer: fmtNum(prod),
          accept: [String(prod), fmtNum(prod)],
          width: 3.4,
          format: "number",
        },
      ],
    },
    {
      id: "despejar",
      titulo: "Despejar x",
      consigna: `Divide entre **$${fmtNumTex(divisor)}$** para hallar $x$.`,
      explicacion: `Dividimos: $x = \\dfrac{${fmtNumTex(prod)}}{${fmtNumTex(divisor)}} = ${fmtNumTex(sol)}$${u2}.`,
      anotacion: `dividimos entre ${fmtNum(divisor)}`,
      guia: `Calcula ${fmtNum(prod)} : ${fmtNum(divisor)} = ${fmtNum(sol)}.`,
      pistaDefecto: `Divide $${fmtNumTex(prod)}$ entre $${fmtNumTex(divisor)}$.`,
      celdas: [
        { kind: "tex", tex: "x =", tone: "blue" },
        {
          kind: "input",
          id: "sol",
          label: `Valor de x (${magnitud2})`,
          answer: fmtNum(sol),
          accept: [String(sol), fmtNum(sol)],
          width: 3.2,
          format: "number",
        },
        ...(u2 ? [{ kind: "text" as const, text: u2.trim(), tone: "muted" as const }] : []),
      ],
    },
  ];

  return {
    rotulo: directa ? "Regla de tres directa" : "Regla de tres inversa",
    inicio: [
      { kind: "text", text: `${fmtNum(a)}${u1}  →  ${fmtNum(b)}${u2}`, tone: "main" },
      { kind: "text", text: "   |   ", tone: "muted" },
      { kind: "text", text: `${fmtNum(c)}${u1}  →  x${u2}`, tone: "blue" },
    ],
    notaInicio: `Organizamos los datos (${magnitud1} → ${magnitud2}) y aplicamos la regla de tres **${tipo}**.`,
    pasos,
    resumen: `$x = \\dfrac{${fmtNumTex(prod)}}{${fmtNumTex(divisor)}} = ${fmtNumTex(sol)}$${u2}.`,
  };
}

/* ───────────── 5. Sistema lineal 2×2 por reducción ───────────── */

export function construirSistemaLineal(spec: SistemaLinealSpec): ProcedimientoCuaderno {
  const { a1, b1, c1, a2, b2, c2 } = spec;
  const det = a1 * b2 - a2 * b1;
  const solX = (c1 * b2 - c2 * b1) / det;
  const solY = (a1 * c2 - a2 * c1) / det;
  const elim = spec.eliminar ?? "y";

  // Elegimos multiplicadores enteros m1, m2 para anular la incógnita `elim`.
  const p1 = elim === "y" ? b1 : a1;
  const p2 = elim === "y" ? b2 : a2;
  const comun = mcm(Math.abs(p1), Math.abs(p2));
  const m1 = comun / Math.abs(p1);
  const m2Raw = comun / Math.abs(p2);
  const m2 = p1 * p2 > 0 ? -m2Raw : m2Raw;

  const coefQueda = elim === "y" ? m1 * a1 + m2 * a2 : m1 * b1 + m2 * b2;
  const rhsQueda = m1 * c1 + m2 * c2;
  const vQueda = elim === "y" ? "x" : "y";
  const vSegunda = elim === "y" ? "y" : "x";
  const sol1 = elim === "y" ? solX : solY;
  const sol2 = elim === "y" ? solY : solX;

  const combTexto =
    m1 === 1 && m2 === 1
      ? "Sumando las dos ecuaciones"
      : m1 === 1 && m2 === -1
        ? "Restando la segunda ecuación a la primera"
        : `Combinando (${m1}·Ec.1 ${signoConNumero(m2)}·Ec.2)`;

  const pasos: PasoCuaderno[] = [
    {
      id: "reducir",
      titulo: `Eliminar ${elim} por reducción`,
      consigna: `${combTexto} se elimina **$${elim}$**. Escribe la ecuación reducida que queda en **$${vQueda}$**.`,
      explicacion: `${combTexto} desaparece $${elim}$ y obtenemos $${coefQueda}${vQueda} = ${rhsQueda}$.`,
      anotacion: `${combTexto.toLowerCase()}`,
      guia: `Al combinar las dos ecuaciones queda ${coefQueda}${vQueda} = ${rhsQueda}.`,
      pistaDefecto: `Combina los coeficientes de $${vQueda}$ y los términos independientes respetando los signos.`,
      celdas: [
        { kind: "input", id: "coef", label: `Coeficiente de ${vQueda}`, answer: String(coefQueda), width: 2.3, format: "int" },
        { kind: "tex", tex: `${vQueda} =`, tone: "blue" },
        { kind: "input", id: "rhs", label: "Segundo miembro", answer: String(rhsQueda), width: 2.5, format: "int" },
      ],
    },
    {
      id: "primera",
      titulo: `Despejar ${vQueda}`,
      consigna: `Divide para obtener el valor de **$${vQueda}$**.`,
      explicacion: `Dividimos entre $${coefQueda}$: $${vQueda} = ${sol1}$.`,
      anotacion: `dividimos entre ${coefQueda}`,
      guia: `Divide ${rhsQueda} : ${coefQueda} = ${sol1}.`,
      pistaDefecto: `Divide $${rhsQueda}$ entre $${coefQueda}$.`,
      celdas: [
        { kind: "tex", tex: `${vQueda} =`, tone: "blue" },
        { kind: "input", id: "sol1", label: `Valor de ${vQueda}`, answer: String(sol1), width: 2.4, format: "int" },
      ],
    },
    {
      id: "segunda",
      titulo: `Sustituir y hallar ${vSegunda}`,
      consigna: `Sustituye **$${vQueda} = ${sol1}$** en la primera ecuación ($${ecuacionDosIncognitasTex(a1, b1, c1)}$) y calcula **$${vSegunda}$**.`,
      explicacion: `Sustituyendo $${vQueda} = ${sol1}$ en la primera ecuación sale $${vSegunda} = ${sol2}$.`,
      anotacion: `sustituimos ${vQueda} = ${sol1}`,
      guia: `En ${ecuacionDosIncognitasTex(a1, b1, c1)}, pon ${vQueda} = ${sol1} y despeja ${vSegunda}: sale ${sol2}.`,
      pistaDefecto: `Sustituye $${vQueda} = ${sol1}$ en $${ecuacionDosIncognitasTex(a1, b1, c1)}$ y despeja $${vSegunda}$.`,
      celdas: [
        { kind: "tex", tex: `${vSegunda} =`, tone: "blue" },
        { kind: "input", id: "sol2", label: `Valor de ${vSegunda}`, answer: String(sol2), width: 2.4, format: "int" },
      ],
    },
  ];

  const sisTex = `\\begin{cases} ${ecuacionDosIncognitasTex(a1, b1, c1)} \\\\ ${ecuacionDosIncognitasTex(a2, b2, c2)} \\end{cases}`;

  return {
    rotulo: "Sistema de ecuaciones (reducción)",
    inicio: [{ kind: "tex", tex: sisTex }],
    notaInicio: `Resolvemos el sistema por **reducción**: eliminamos $${elim}$ para hallar primero $${vQueda}$ y después sustituimos.`,
    pasos,
    resumen: `Solución del sistema: $x = ${solX}$, $y = ${solY}$ (es decir, $(${solX}, ${solY})$).`,
  };
}

/* ───────────── 6. Completar con fichas clicables (estilo Brilliant) ───────────── */

export function construirCompletarFichas(spec: CompletarFichasSpec): ProcedimientoCuaderno {
  const inicio: CeldaCuaderno[] =
    typeof spec.inicio === "string" ? [{ kind: "tex", tex: spec.inicio }] : spec.inicio;

  const pasos: PasoCuaderno[] = spec.pasos.map((p, idx) => ({
    id: p.id ?? `ficha-${idx + 1}`,
    titulo: p.titulo,
    consigna: p.consigna,
    explicacion: p.explicacion ?? p.consigna,
    anotacion: p.anotacion,
    guia: p.guia,
    pistaDefecto: p.pistaDefecto,
    errores: p.errores,
    fichas: p.fichas,
    visual: p.visual,
    celdas: p.celdas,
  }));

  return {
    rotulo: spec.rotulo ?? "Completa con fichas",
    inicio,
    notaInicio: spec.notaInicio,
    pasos,
    visualFinal: spec.visualFinal,
    resumen: spec.resumen,
  };
}
