/**
 * Motor declarativo del Cuaderno de Matemáticas (equivalente a `construcciones-datos.ts` en Dibujo Técnico).
 *
 * Una misma especificación (`MathWorkSpec`) genera:
 *  - la **explicación animada paso a paso** sobre la hoja (`CuadernoAnim`, bloque `{ kind: "cuaderno" }`);
 *  - la **práctica guiada línea a línea** (`CuadernoTrabajo`, paso `type: "math_work"`), con
 *    diagnóstico de errores típicos, guía visual en la hoja (2.º fallo) y desatasco suave (3.er fallo).
 */

import type { ConceptualVisualSpec } from "@/lib/lesson/cuaderno/visuales";
import {
  construirCompletarFichas,
  construirEcuacionCuadratica,
  construirEcuacionParentesis,
  construirFraccionProductoCociente,
  construirReglaDeTres,
  construirSistemaLineal,
  type CompletarFichasSpec,
  type EcuacionCuadraticaSpec,
  type EcuacionParentesisSpec,
  type FraccionProductoCocienteSpec,
  type ReglaDeTresSpec,
  type SistemaLinealSpec,
} from "@/lib/lesson/cuaderno/generadores";

export type {
  CompletarFichasSpec,
  EcuacionCuadraticaSpec,
  EcuacionParentesisSpec,
  FraccionProductoCocienteSpec,
  ReglaDeTresSpec,
  SistemaLinealSpec,
};

export type TintaLinea = "main" | "muted" | "blue" | "green" | "amber" | "red" | "purple";

/** Ficha clicable estilo Brilliant para rellenar huecos sin teclear. */
export type FichaCuaderno = string | { valor: string; etiqueta?: string };

export function valorFicha(ficha: FichaCuaderno): string {
  return typeof ficha === "string" ? ficha : ficha.valor;
}

export function etiquetaFicha(ficha: FichaCuaderno): string {
  return typeof ficha === "string" ? ficha : (ficha.etiqueta ?? ficha.valor);
}

export type CeldaInput = {
  kind: "input";
  id: string;
  label: string;
  /** Respuesta canónica (se muestra en modo explicación y al desatascar). */
  answer: string;
  /** Formas equivalentes válidas (p. ej. "x=4" o "0,5"). */
  accept?: string[];
  /** Ancho aproximado en `em` (por defecto 2.4). */
  width?: number;
  /** Normalización de entrada: entero, número decimal o texto algebraico. */
  format?: "int" | "number" | "text";
  /** Fichas clicables específicas para este hueco (estilo Brilliant). */
  fichas?: FichaCuaderno[];
};

export type CeldaCuaderno =
  | { kind: "tex"; tex: string; tone?: TintaLinea }
  | { kind: "text"; text: string; tone?: TintaLinea }
  | { kind: "frac"; num: CeldaCuaderno[]; den: CeldaCuaderno[]; tone?: TintaLinea }
  | { kind: "group"; items: CeldaCuaderno[] }
  | CeldaInput;

export type DiagnosticoError = {
  /** Mapa `idInput -> valorErróneo`: si coincide todo el patrón, se muestra `pista`. */
  cuando: Record<string, string>;
  pista: string;
};

export type PasoCuaderno = {
  id: string;
  titulo: string;
  /** Qué debe escribir el alumno en esta línea (modo práctica). */
  consigna: string;
  /** Explicación en modo diapositiva animada (si falta, usa `consigna`). */
  explicacion?: string;
  /** Nota marginal en tinta ámbar al lado de la línea (p. ej. `pasamos 2x restando`). */
  anotacion?: string;
  /** Guía visual que se muestra en la hoja a partir del 2.º fallo en este paso. */
  guia: string;
  /** Pista por defecto en el 1.er fallo si no aplica ningún diagnóstico específico. */
  pistaDefecto: string;
  errores?: DiagnosticoError[];
  /** Bandeja de fichas clicables estilo Brilliant para completar los huecos de este paso. */
  fichas?: FichaCuaderno[];
  /** Visual conceptual asociado a este paso (se actualiza al avanzar, p. ej. quitar una pesa de la báscula). */
  visual?: ConceptualVisualSpec;
  celdas: CeldaCuaderno[];
};

export type ProcedimientoCuaderno = {
  rotulo: string;
  inicio: CeldaCuaderno[];
  notaInicio?: string;
  pasos: PasoCuaderno[];
  /** Visual conceptual al terminar todos los pasos (p. ej. la báscula ya despejada). */
  visualFinal?: ConceptualVisualSpec;
  resumen: string;
};

/**
 * Ecuación de primer grado `a·x + b = c·x + d` (con `a ≠ c`, `c = 0` por defecto).
 * Genera automáticamente transposición, reducción y despeje con diagnóstico de errores de signo y división.
 */
export type EcuacionLinealSpec = {
  kind: "ecuacion-lineal";
  a: number;
  b: number;
  c?: number;
  d: number;
  variable?: string;
};

/**
 * Reducción de una operación combinada línea a línea respetando la jerarquía de operaciones.
 */
export type OperacionCombinadaSpec = {
  kind: "operacion-combinada";
  rotulo?: string;
  /** Expresión inicial en LaTeX (sin delimitadores `$`). */
  inicio: string;
  notaInicio?: string;
  pasos: {
    id?: string;
    titulo: string;
    /** Parte fija antes del hueco (LaTeX sin `$`). */
    antes?: string;
    /** Parte fija después del hueco (LaTeX sin `$`). */
    despues?: string;
    /** Resultado que debe escribir el alumno en el hueco. */
    resultado: string;
    accept?: string[];
    consigna: string;
    explicacion?: string;
    anotacion?: string;
    guia: string;
    pistaDefecto?: string;
    errores?: { valor: string; pista: string }[];
  }[];
  resumen?: string;
};

/**
 * Suma o resta de dos fracciones `a/b ± c/d` (incluye resultados negativos o sin simplificación).
 */
export type FraccionPasosSpec = {
  kind: "fraccion-pasos";
  a: number;
  b: number;
  c: number;
  d: number;
  op: "+" | "-";
};

/** Procedimiento a medida definido directamente con líneas y celdas tipadas. */
export type ProcedimientoLibreSpec = {
  kind: "procedimiento";
  procedimiento: ProcedimientoCuaderno;
};

export type MathWorkSpec =
  | EcuacionLinealSpec
  | EcuacionParentesisSpec
  | EcuacionCuadraticaSpec
  | OperacionCombinadaSpec
  | FraccionPasosSpec
  | FraccionProductoCocienteSpec
  | ReglaDeTresSpec
  | SistemaLinealSpec
  | CompletarFichasSpec
  | ProcedimientoLibreSpec;

export type RevisionPaso = { ok: true } | { ok: false; mal: string[]; pista: string };

function mcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) [x, y] = [y, x % y];
  return x || 1;
}

function mcm(a: number, b: number): number {
  return Math.abs(a * b) / mcd(a, b);
}

/** Formatea un miembro lineal `k·x + m` en LaTeX limpio (p. ej. `6x + 5`, `-x + 4`, `21`). */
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

function terminoTex(k: number, v: string): string {
  if (k === 1) return v;
  if (k === -1) return `-${v}`;
  return `${k}${v}`;
}

function signoConNumero(n: number): string {
  return n >= 0 ? `+ ${n}` : `- ${Math.abs(n)}`;
}

function opuestoAccion(n: number, sufijo = ""): string {
  if (n > 0) return `restamos $${n}${sufijo}$`;
  return `sumamos $${Math.abs(n)}${sufijo}$`;
}

function construirEcuacionLineal(spec: EcuacionLinealSpec): ProcedimientoCuaderno {
  const v = spec.variable ?? "x";
  const a = spec.a;
  const b = spec.b;
  const c = spec.c ?? 0;
  const d = spec.d;

  // Elegimos llevar la incógnita al lado donde el coeficiente quede positivo cuando ambos lados tienen x.
  const invertir = c !== 0 && a < c;
  const coef = invertir ? c - a : a - c;
  const rhs = invertir ? b - d : d - b;
  const g = mcd(rhs, coef);
  const sn = rhs / g;
  const sd = coef / g;
  const exacta = sd === 1;
  const solTex = exacta ? String(sn) : `\\dfrac{${sn}}{${sd}}`;

  const eqInicio = `${miembroLinealTex(a, b, v)} = ${miembroLinealTex(c, d, v)}`;
  const pasos: PasoCuaderno[] = [];

  if (c !== 0 && b !== 0) {
    // Dos términos a transponer: agrupamos incógnitas en un miembro y números en el otro.
    const erroresAgrupar: DiagnosticoError[] = [];
    const coefSuma = invertir ? c + a : a + c;
    const rhsSuma = invertir ? b + d : d + b;
    if (coefSuma !== coef) {
      erroresAgrupar.push({
        cuando: { coef: String(coefSuma) },
        pista: `Al pasar un término con $${v}$ al otro miembro cambia de signo: no es $${coefSuma}${v}$, sino $${coef}${v}$.`,
      });
    }
    if (rhsSuma !== rhs) {
      erroresAgrupar.push({
        cuando: { rhs: String(rhsSuma) },
        pista: `Al transponer el término independiente cambia de signo: revisa la operación con $${b}$ y $${d}$.`,
      });
    }

    const guiaAgrupar = invertir
      ? `Lleva $${terminoTex(a, v)}$ a la derecha (${c} ${signoConNumero(-a)} = ${coef}) y $${d}$ a la izquierda (${b} ${signoConNumero(-d)} = ${rhs}).`
      : `Lleva $${terminoTex(c, v)}$ a la izquierda (${a} ${signoConNumero(-c)} = ${coef}) y $${b}$ a la derecha (${d} ${signoConNumero(-b)} = ${rhs}).`;

    const celdasAgrupar: CeldaCuaderno[] = invertir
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
        ];

    pasos.push({
      id: "agrupar",
      titulo: "Agrupar incógnitas y números",
      consigna: invertir
        ? `Lleva las **$${v}$ a la derecha** (para que queden positivas) y los **números a la izquierda**, y reduce cada lado.`
        : `Lleva las **$${v}$ a la izquierda** y los **números a la derecha**, y reduce cada lado.`,
      explicacion: invertir
        ? `Transponemos $${terminoTex(a, v)}$ y $${d}$ cambiando de signo y reducimos: $${rhs} = ${coef}${v}$.`
        : `Transponemos $${terminoTex(c, v)}$ y $${b}$ cambiando de signo y reducimos: $${coef}${v} = ${rhs}$.`,
      anotacion: invertir
        ? `${b} ${signoConNumero(-d)} = ${c}${v} ${signoConNumero(-a)}${v}`
        : `${a}${v} ${signoConNumero(-c)}${v} = ${d} ${signoConNumero(-b)}`,
      guia: guiaAgrupar,
      pistaDefecto: "Recuerda: cada término que cambia de miembro pasa haciendo la operación contraria (cambia de signo).",
      errores: erroresAgrupar,
      celdas: celdasAgrupar,
    });
  } else if (c !== 0) {
    const coefSuma = invertir ? c + a : a + c;
    pasos.push({
      id: "agrupar-x",
      titulo: `Juntar los términos en ${v}`,
      consigna: `Transpón para reunir todas las **$${v}$** en un mismo miembro y escribe el coeficiente resultante.`,
      explicacion: `Reunimos las $${v}$ cambiando de signo al transponer: $${coef}${v} = ${rhs}$.`,
      anotacion: `${a}${v} ${signoConNumero(-c)}${v}`,
      guia: `Calcula ${invertir ? `${c} ${signoConNumero(-a)}` : `${a} ${signoConNumero(-c)}`} = ${coef}.`,
      pistaDefecto: `Pasa el término en $${v}$ al otro miembro cambiando su signo y suma los coeficientes.`,
      errores:
        coefSuma !== coef
          ? [{ cuando: { coef: String(coefSuma) }, pista: `Al pasar al otro lado el signo cambia: no se suma, se opera con el signo opuesto.` }]
          : [],
      celdas: [
        { kind: "input", id: "coef", label: `Coeficiente de ${v}`, answer: String(coef), width: 2.3, format: "int" },
        { kind: "tex", tex: `${v} = ${rhs}`, tone: "main" },
      ],
    });
  } else if (b !== 0) {
    const rhsSuma = d + b;
    pasos.push({
      id: "transponer-num",
      titulo: "Transponer el número",
      consigna: `Deja el término en **$${v}$** solo a la izquierda: ${opuestoAccion(b)} en los dos miembros.`,
      explicacion: `Pasamos $${b}$ al segundo miembro con signo contrario: $${terminoTex(coef, v)} = ${rhs}$.`,
      anotacion: `${d} ${signoConNumero(-b)}`,
      guia: `Calcula ${d} ${signoConNumero(-b)} = ${rhs}.`,
      pistaDefecto: `Pasa $${b}$ al otro lado con la operación contraria (${b > 0 ? "restando" : "sumando"}).`,
      errores:
        rhsSuma !== rhs
          ? [
              {
                cuando: { rhs: String(rhsSuma) },
                pista: `Has hecho la operación al revés: al transponer $${b}$ cambia de signo (${d} ${signoConNumero(-b)}).`,
              },
            ]
          : [],
      celdas: [
        { kind: "tex", tex: `${terminoTex(coef, v)} =`, tone: "main" },
        { kind: "input", id: "rhs", label: "Segundo miembro", answer: String(rhs), width: 2.5, format: "int" },
      ],
    });
  }

  // Último paso: despejar x (salvo que coef ya sea 1).
  if (coef !== 1) {
    if (exacta) {
      const erroresDespeje: DiagnosticoError[] = [];
      if (rhs * coef !== sn) {
        erroresDespeje.push({
          cuando: { sol: String(rhs * coef) },
          pista: `$${coef}$ está multiplicando a $${v}$, así que pasa **dividiendo**, no multiplicando.`,
        });
      }
      if (rhs - coef !== sn) {
        erroresDespeje.push({
          cuando: { sol: String(rhs - coef) },
          pista: `$${coef}$ multiplica a $${v}$, no suma: para despejar hay que **dividir** $${rhs} : ${coef}$.`,
        });
      }
      if (-sn !== sn) {
        erroresDespeje.push({
          cuando: { sol: String(-sn) },
          pista: `Revisa el signo del cociente $${rhs} : ${coef}$.`,
        });
      }

      pasos.push({
        id: "despejar",
        titulo: `Despejar ${v}`,
        consigna: `El $${coef}$ multiplica a $${v}$: **divide** entre $${coef}$ para dejar $${v}$ sola.`,
        explicacion: `Dividimos los dos miembros entre $${coef}$: $${v} = \\dfrac{${rhs}}{${coef}} = ${sn}$.`,
        anotacion: `dividimos entre ${coef}`,
        guia: `Divide ${rhs} : ${coef} = ${sn}.`,
        pistaDefecto: `Divide el término independiente ($${rhs}$) entre el coeficiente de $${v}$ ($${coef}$).`,
        errores: erroresDespeje,
        celdas: [
          { kind: "tex", tex: `${v} =`, tone: "blue" },
          { kind: "input", id: "sol", label: `Valor de ${v}`, answer: String(sn), width: 2.5, format: "int" },
        ],
      });
    } else {
      pasos.push({
        id: "despejar",
        titulo: `Despejar ${v} como fracción irreducible`,
        consigna: `Divide entre $${coef}$ y deja el resultado como **fracción irreducible**.`,
        explicacion: `Dividimos entre $${coef}$ y simplificamos: $${v} = ${solTex}$.`,
        anotacion: g > 1 ? `dividimos entre ${coef} y simplificamos (÷${g})` : `dividimos entre ${coef}`,
        guia:
          g > 1
            ? `Escribe ${rhs}/${coef} simplificada dividiendo entre ${g}: ${sn}/${sd}.`
            : `El numerador es ${sn} y el denominador es ${sd}.`,
        pistaDefecto: `Divide $${rhs}$ entre $${coef}$ y simplifica la fracción al máximo.`,
        errores:
          g > 1
            ? [
                {
                  cuando: { sn: String(rhs), sd: String(coef) },
                  pista: `Es equivalente, pero todavía se puede simplificar dividiendo arriba y abajo entre $${g}$.`,
                },
              ]
            : [],
        celdas: [
          { kind: "tex", tex: `${v} =`, tone: "blue" },
          {
            kind: "frac",
            num: [{ kind: "input", id: "sn", label: "Numerador", answer: String(sn), width: 2.2, format: "int" }],
            den: [{ kind: "input", id: "sd", label: "Denominador", answer: String(sd), width: 2.2, format: "int" }],
          },
        ],
      });
    }
  }

  return {
    rotulo: "Ecuación de primer grado",
    inicio: [{ kind: "tex", tex: eqInicio }],
    notaInicio: `Queremos hallar el valor de $${v}$ que hace iguales los dos miembros de $${eqInicio}$.`,
    pasos,
    resumen: `Solución: $${v} = ${solTex}$. Comprobando en la ecuación original se cumple la igualdad.`,
  };
}

function construirOperacionCombinada(spec: OperacionCombinadaSpec): ProcedimientoCuaderno {
  const pasos: PasoCuaderno[] = spec.pasos.map((p, idx) => {
    const celdas: CeldaCuaderno[] = [{ kind: "tex", tex: "=" }];
    if (p.antes) celdas.push({ kind: "tex", tex: p.antes });
    celdas.push({
      kind: "input",
      id: "val",
      label: p.titulo,
      answer: p.resultado,
      accept: p.accept,
      width: Math.max(2.2, p.resultado.length * 0.75 + 1.2),
      format: "number",
    });
    if (p.despues) celdas.push({ kind: "tex", tex: p.despues });

    return {
      id: p.id ?? `paso-${idx + 1}`,
      titulo: p.titulo,
      consigna: p.consigna,
      explicacion: p.explicacion ?? p.consigna,
      anotacion: p.anotacion,
      guia: p.guia,
      pistaDefecto: p.pistaDefecto ?? "Respeta la jerarquía: paréntesis → potencias → productos y divisiones → sumas y restas.",
      errores: (p.errores ?? []).map((e) => ({ cuando: { val: e.valor }, pista: e.pista })),
      celdas,
    };
  });

  const ultimo = spec.pasos[spec.pasos.length - 1];
  return {
    rotulo: spec.rotulo ?? "Operación combinada",
    inicio: [{ kind: "tex", tex: spec.inicio }],
    notaInicio: spec.notaInicio ?? `Resolvemos $${spec.inicio}$ respetando la jerarquía de operaciones.`,
    pasos,
    resumen: spec.resumen ?? (ultimo ? `$${spec.inicio} = ${ultimo.resultado}$.` : `$${spec.inicio}$.`),
  };
}

function construirFraccionPasos(spec: FraccionPasosSpec): ProcedimientoCuaderno {
  const { a, b, c, d, op } = spec;
  const signo = op === "+" ? "+" : "-";
  const m = mcm(b, d);
  const k1 = m / b;
  const k2 = m / d;
  const n1 = a * k1;
  const n2 = c * k2;
  const res = op === "+" ? n1 + n2 : n1 - n2;
  const g = mcd(res, m);
  const sn = res / g;
  const sd = m / g;
  const pasos: PasoCuaderno[] = [];

  if (b !== d) {
    pasos.push({
      id: "denominador",
      titulo: "Denominador común (m.c.m.)",
      consigna: `Calcula el **m.c.m.** de $${b}$ y $${d}$ para igualar el tamaño de los trozos.`,
      explicacion: `Buscamos el mínimo común múltiplo de $${b}$ y $${d}$: $\\text{m.c.m.}(${b}, ${d}) = ${m}$.`,
      anotacion: `m.c.m.(${b}, ${d}) = ${m}`,
      guia: `El primer múltiplo común de ${b} y ${d} es ${m}.`,
      pistaDefecto: `Busca el menor número positivo divisible entre $${b}$ y entre $${d}$ a la vez.`,
      errores: [
        {
          cuando: { m: String(b + d) },
          pista: `Los denominadores **no se suman**. Busca el m.c.m. de $${b}$ y $${d}$.`,
        },
      ],
      celdas: [
        { kind: "text", text: "m.c.m.", tone: "muted" },
        { kind: "tex", tex: `(${b}, ${d}) =`, tone: "muted" },
        { kind: "input", id: "m", label: "Denominador común", answer: String(m), width: 2.3, format: "int" },
      ],
    });

    pasos.push({
      id: "equivalentes",
      titulo: "Fracciones equivalentes",
      consigna: `Pasa cada fracción a denominador $${m}$ multiplicando **arriba y abajo por lo mismo**.`,
      explicacion: `Multiplicamos numerador y denominador: $\\dfrac{${a}}{${b}} = \\dfrac{${n1}}{${m}}$ y $\\dfrac{${c}}{${d}} = \\dfrac{${n2}}{${m}}$.`,
      anotacion: `×${k1} y ×${k2}, arriba y abajo`,
      guia: `Calcula ${a}×${k1} = ${n1} y ${c}×${k2} = ${n2}.`,
      pistaDefecto: `Divide $${m}$ entre cada denominador antiguo y multiplica su numerador por ese factor.`,
      errores: [
        {
          cuando: { n1: String(a), n2: String(c) },
          pista: "Si cambias el denominador también debes multiplicar el numerador por el mismo factor.",
        },
      ],
      celdas: [
        { kind: "tex", tex: "=" },
        {
          kind: "frac",
          num: [{ kind: "input", id: "n1", label: "Primer numerador", answer: String(n1), width: 2.2, format: "int" }],
          den: [{ kind: "tex", tex: String(m), tone: "amber" }],
        },
        { kind: "tex", tex: signo },
        {
          kind: "frac",
          num: [{ kind: "input", id: "n2", label: "Segundo numerador", answer: String(n2), width: 2.2, format: "int" }],
          den: [{ kind: "tex", tex: String(m), tone: "amber" }],
        },
      ],
    });
  }

  const otra = op === "+" ? n1 - n2 : n1 + n2;
  pasos.push({
    id: "numeradores",
    titulo: op === "+" ? "Sumar numeradores" : "Restar numeradores",
    consigna: `Con el mismo denominador ($${m}$), ${op === "+" ? "suma" : "resta"} los **numeradores**.`,
    explicacion: `Operamos solo arriba: $${n1} ${signo} ${n2} = ${res}$, manteniendo el denominador $${m}$.`,
    anotacion: `${n1} ${op === "+" ? "+" : "−"} ${n2}`,
    guia: `Calcula ${n1} ${op === "+" ? "+" : "−"} ${n2} = ${res}.`,
    pistaDefecto: `Deja el denominador $${m}$ quieto y calcula $${n1} ${signo} ${n2}$.`,
    errores:
      otra !== res
        ? [{ cuando: { res: String(otra) }, pista: `Fíjate en el signo: aquí se **${op === "+" ? "suma" : "resta"}**.` }]
        : [],
    celdas: [
      { kind: "tex", tex: "=" },
      {
        kind: "frac",
        num: [{ kind: "tex", tex: `${n1} ${signo} ${n2}`, tone: "blue" }],
        den: [{ kind: "tex", tex: String(m), tone: "amber" }],
      },
      { kind: "tex", tex: "=" },
      {
        kind: "frac",
        num: [{ kind: "input", id: "res", label: "Numerador resultado", answer: String(res), width: 2.3, format: "int" }],
        den: [{ kind: "tex", tex: String(m), tone: "amber" }],
      },
    ],
  });

  if (g > 1) {
    pasos.push({
      id: "simplificar",
      titulo: "Simplificar hasta irreducible",
      consigna: `$\\dfrac{${res}}{${m}}$ se puede simplificar. Escribe la **fracción irreducible**.`,
      explicacion: `Dividimos numerador y denominador entre $${g}$: $\\dfrac{${sn}}{${sd}}$.`,
      anotacion: `dividimos entre ${g}`,
      guia: `Divide ${res} : ${g} = ${sn} y ${m} : ${g} = ${sd}.`,
      pistaDefecto: `Busca un divisor común de $${Math.abs(res)}$ y $${m}$ y divide los dos entre él.`,
      celdas: [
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
    rotulo: "Operación con fracciones",
    inicio: [
      {
        kind: "frac",
        num: [{ kind: "tex", tex: String(a) }],
        den: [{ kind: "tex", tex: String(b) }],
      },
      { kind: "tex", tex: signo },
      {
        kind: "frac",
        num: [{ kind: "tex", tex: String(c) }],
        den: [{ kind: "tex", tex: String(d) }],
      },
    ],
    notaInicio: `Operamos $\\dfrac{${a}}{${b}} ${signo} \\dfrac{${c}}{${d}}$ línea a línea.`,
    pasos,
    resumen: `$\\dfrac{${a}}{${b}} ${signo} \\dfrac{${c}}{${d}} = \\dfrac{${sn}}{${sd}}$.`,
  };
}

/** Convierte cualquier `MathWorkSpec` en un `ProcedimientoCuaderno` ejecutable. */
export function construirProcedimiento(spec: MathWorkSpec): ProcedimientoCuaderno {
  switch (spec.kind) {
    case "ecuacion-lineal":
      return construirEcuacionLineal(spec);
    case "ecuacion-parentesis":
      return construirEcuacionParentesis(spec);
    case "ecuacion-cuadratica":
      return construirEcuacionCuadratica(spec);
    case "operacion-combinada":
      return construirOperacionCombinada(spec);
    case "fraccion-pasos":
      return construirFraccionPasos(spec);
    case "fraccion-producto-cociente":
      return construirFraccionProductoCociente(spec);
    case "regla-de-tres":
      return construirReglaDeTres(spec);
    case "sistema-lineal":
      return construirSistemaLineal(spec);
    case "completar-fichas":
      return construirCompletarFichas(spec);
    case "procedimiento":
      return spec.procedimiento;
  }
}

/** Extrae todas las celdas `input` de una línea (incluyendo las que van dentro de fracciones o grupos). */
export function inputsDeCeldas(celdas: CeldaCuaderno[]): CeldaInput[] {
  const out: CeldaInput[] = [];
  for (const celda of celdas) {
    if (celda.kind === "input") out.push(celda);
    else if (celda.kind === "frac") {
      out.push(...inputsDeCeldas(celda.num));
      out.push(...inputsDeCeldas(celda.den));
    } else if (celda.kind === "group") {
      out.push(...inputsDeCeldas(celda.items));
    }
  }
  return out;
}

export function normalizarValor(raw: string, format: CeldaInput["format"] = "number"): string {
  const base = raw.trim().replace(/−/g, "-").replace(/\s+/g, "");
  if (format === "int" || format === "number") {
    const conPunto = base.replace(",", ".");
    if (/^[+-]?\d+(\.\d+)?$/.test(conPunto)) {
      const n = Number(conPunto);
      if (Number.isFinite(n)) return Object.is(n, -0) ? "0" : String(n);
    }
    return conPunto;
  }
  return base.toLowerCase();
}

/** Comprueba los valores introducidos en un paso contra sus respuestas válidas y diagnósticos de error. */
export function revisarPasoCuaderno(
  paso: PasoCuaderno,
  valores: Record<string, string>,
): RevisionPaso {
  const inputs = inputsDeCeldas(paso.celdas);
  const mal: string[] = [];

  for (const inp of inputs) {
    const escrito = normalizarValor(valores[inp.id] ?? "", inp.format);
    const validos = [inp.answer, ...(inp.accept ?? [])].map((v) => normalizarValor(v, inp.format));
    if (!validos.includes(escrito)) mal.push(inp.id);
  }

  if (mal.length === 0) return { ok: true };

  for (const diag of paso.errores ?? []) {
    const coincide = Object.entries(diag.cuando).every(([id, esperado]) => {
      const inp = inputs.find((c) => c.id === id);
      return normalizarValor(valores[id] ?? "", inp?.format) === normalizarValor(esperado, inp?.format);
    });
    if (coincide) return { ok: false, mal, pista: diag.pista };
  }

  return { ok: false, mal, pista: paso.pistaDefecto };
}

/** Mapa de respuestas canónicas de un paso (útil para explicación animada y desatasco). */
export function respuestasDePaso(paso: PasoCuaderno): Record<string, string> {
  return Object.fromEntries(inputsDeCeldas(paso.celdas).map((inp) => [inp.id, inp.answer]));
}
