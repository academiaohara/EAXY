/** Estadística; Tema 5: árbol de contrastes, datos y corrección de los retos. */
import type { Check } from "../uni-inf/tema1";
import { tStudent } from "./distribuciones";

export const LEVEL = "Estadística; Tema 5";

export type Hoja = { nombre: string; r: string; estadistico: string; regla: string };
export type Pregunta = { pregunta: string; opciones: readonly { texto: string; sigue: Nodo }[] };
export type Nodo = Pregunta | Hoja;
export const esHoja = (n: Nodo): n is Hoja => "nombre" in n;

const PVALOR = "Se rechaza H_0 si p-valor < α";
const T_UNA: Hoja = { nombre: "t de una muestra", r: "t.test(x, mu = m0)", estadistico: "T = (x̄ − m_0) / (S / √n); t con n − 1 g. l.", regla: "Región: la cola (o colas) que señala H_1" };
const WIL_UNA: Hoja = { nombre: "Wilcoxon de una muestra", r: "wilcox.test(x, mu = m0)", estadistico: "Estadístico V (rangos); habla de la mediana", regla: PVALOR };
const PAREADA: Hoja = { nombre: "t para datos relacionados", r: "t.test(x, y, paired = TRUE)", estadistico: "T = d̄ / (S_d / √n); d = x − y", regla: PVALOR };
const WIL_PAR: Hoja = { nombre: "Wilcoxon para datos relacionados", r: "wilcox.test(x, y, paired = TRUE)", estadistico: "Estadístico V sobre las diferencias", regla: PVALOR };
const T_IND: Hoja = { nombre: "t de muestras independientes", r: "t.test(x, y, var.equal = TRUE)", estadistico: "T = (x̄₁ − x̄₂) / error típico común", regla: PVALOR };
const WELCH: Hoja = { nombre: "t de Welch", r: "t.test(x, y)", estadistico: "T = (x̄₁ − x̄₂) / √(S₁²/n₁ + S₂²/n₂)", regla: PVALOR };
const MANN: Hoja = { nombre: "Wilcoxon de dos muestras (Mann-Whitney)", r: "wilcox.test(x, y)", estadistico: "Estadístico W (rangos); habla de las medianas", regla: PVALOR };
const PROP_UNA: Hoja = { nombre: "Contraste de una proporción", r: "prop.test(x, n, p = p0)", estadistico: "Z = (p̂ − p_0) / √(p_0(1 − p_0)/n)", regla: "Región: la cola (o colas) que señala H_1" };
const PROP_DOS: Hoja = { nombre: "Contraste de dos proporciones", r: "prop.test(c(x1, x2), c(n1, n2))", estadistico: "Compara p̂₁ con p̂₂", regla: PVALOR };
const VAR_F: Hoja = { nombre: "F de comparación de varianzas", r: "var.test(x, y)", estadistico: "F = S₁² / S₂²", regla: PVALOR };
const LEVENE: Hoja = { nombre: "Test de Levene", r: "leveneTest(valor ~ grupo)", estadistico: "No necesita normalidad", regla: PVALOR };

export const ARBOL: Pregunta = {
  pregunta: "¿Qué se compara?",
  opciones: [
    { texto: "una media", sigue: { pregunta: "¿La variable es normal?", opciones: [{ texto: "sí", sigue: T_UNA }, { texto: "no", sigue: WIL_UNA }] } },
    {
      texto: "dos promedios",
      sigue: {
        pregunta: "¿Cómo son las dos muestras?",
        opciones: [
          { texto: "relacionadas", sigue: { pregunta: "¿La diferencia es normal?", opciones: [{ texto: "sí", sigue: PAREADA }, { texto: "no", sigue: WIL_PAR }] } },
          {
            texto: "independientes",
            sigue: {
              pregunta: "¿Las dos son normales?",
              opciones: [
                { texto: "sí", sigue: { pregunta: "¿Varianzas iguales?", opciones: [{ texto: "sí", sigue: T_IND }, { texto: "no", sigue: WELCH }] } },
                { texto: "no", sigue: MANN },
              ],
            },
          },
        ],
      },
    },
    { texto: "proporciones", sigue: { pregunta: "¿Cuántas poblaciones?", opciones: [{ texto: "una", sigue: PROP_UNA }, { texto: "dos", sigue: PROP_DOS }] } },
    { texto: "varianzas", sigue: { pregunta: "¿Las dos son normales?", opciones: [{ texto: "sí", sigue: VAR_F }, { texto: "no", sigue: LEVENE }] } },
  ],
};

/** Preguntas que se ven con las respuestas dadas y, si se llega, el contraste final. */
export function recorrer(camino: readonly string[]): { filas: { p: Pregunta; elegida?: string }[]; hoja: Hoja | null } {
  const filas: { p: Pregunta; elegida?: string }[] = [];
  let nodo: Nodo = ARBOL;
  for (let k = 0; !esHoja(nodo); k += 1) {
    const elegida: string | undefined = camino[k];
    const op: { texto: string; sigue: Nodo } | undefined = nodo.opciones.find((o) => o.texto === elegida);
    filas.push({ p: nodo, ...(op ? { elegida: op.texto } : {}) });
    if (!op) return { filas, hoja: null };
    nodo = op.sigue;
  }
  return { filas, hoja: nodo };
}

/* Reto 1: montar el contraste. */
export const OPS_H0 = ["?", "μ ≥ 4", "μ ≤ 4", "μ = 4"] as const;
export const OPS_H1 = ["?", "μ < 4", "μ > 4", "μ ≠ 4"] as const;
export const OPS_DEC = ["?", "rechazo H_0", "no rechazo H_0"] as const;
export function checkR1(h0: string, h1: string, dec: string): Check {
  if (h1 !== "μ < 4") return { ok: false, message: "En H1 va lo que se quiere probar: que la media es menor que 4." };
  if (h0 === "μ = 4") return { ok: false, message: "H0 recoge todo lo contrario de H1: faltan los valores mayores que 4." };
  if (h0 !== "μ ≥ 4") return { ok: false, message: "H0 es lo contrario de H1 y lleva el igual." };
  if (dec !== "rechazo H_0") return { ok: false, message: "Compara el p-valor con α: 0,03 es menor que 0,05." };
  return { ok: true, message: "Eso es: hay evidencia de que la media es menor que 4." };
}

/* Reto 4: región de rechazo. */
export const R4 = { gl: 20, alfa: 0.05 } as const;
export type Lado = "izquierda" | "derecha";
export const CRITICO = tStudent(R4.gl).inv(R4.alfa);
export function checkR4(lado: Lado, x: number): Check {
  if (lado !== "izquierda") return { ok: false, message: "H1 dice «menor»: la región va en la cola izquierda." };
  if (Math.abs(x - CRITICO) < 0.001) return { ok: true, message: "Eso es: se rechaza H0 si T < −1,7247." };
  return { ok: false, message: "El área de la región de rechazo tiene que ser exactamente α = 0,05." };
}

/* Reto 7: independientes o relacionadas. */
export const CLASES = ["?", "independientes", "relacionadas"] as const;
export const ENCARGOS = [
  { t: "Peso antes y después de una dieta", c: "relacionadas", pista: "Son las mismas personas dos veces." },
  { t: "Sueldo en dos empresas", c: "independientes", pista: "Son personas distintas." },
  { t: "Un piloto en dos circuitos, vuelta a vuelta", c: "relacionadas", pista: "Es el mismo piloto y cada vuelta tiene pareja." },
  { t: "Piezas de la máquina 1 y de la 2", c: "independientes", pista: "Ninguna pieza sale de las dos máquinas." },
] as const;
export function checkR7(valor: readonly string[]): Check {
  const mal = ENCARGOS.find((e, k) => valor[k] !== e.c);
  if (!mal) return { ok: true, message: "Eso es: hay pareja cuando cada dato de un grupo va unido a uno del otro." };
  return { ok: false, message: `Revisa «${mal.t}». ${mal.pista}` };
}

/* Reto 8: recorrer el árbol. */
export const META = ["dos promedios", "independientes", "no"] as const;
export function checkR8(camino: readonly string[]): Check {
  if (camino[0] !== META[0]) return { ok: false, message: "Se comparan los tiempos típicos de dos talleres: dos promedios." };
  if (camino[1] !== META[1]) return { ok: false, message: "Las reparaciones de un taller no tienen pareja en el otro." };
  if (camino[2] !== META[2]) return { ok: false, message: "Shapiro-Wilk da p < 0,05 en los dos: no son normales." };
  return { ok: true, message: "Eso es: Wilcoxon de dos muestras, sobre las medianas." };
}
