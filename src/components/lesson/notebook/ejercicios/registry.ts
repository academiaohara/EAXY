/**
 * Ejercicios resueltos de cada tema (sin React, para usarlo también en el
 * servidor). La clave es `curso/tema` con los slugs del currículo; el
 * componente de cada cuaderno se registra en `ExercisesView.tsx`.
 */

export type ExerciseSetId =
  | "e1e-naturales"
  | "e1e-potencias"
  | "e1e-divisibilidad"
  | "e1e-enteros"
  | "e1e-decimales"
  | "e1e-fracciones"
  | "e1e-metrico"
  | "e1e-opfracciones"
  | "e1e-proporcionalidad"
  | "e1e-algebra"
  | "e1e-rectas"
  | "e1e-figuras"
  | "e1e-areas"
  | "e1e-graficas"
  | "e1e-probabilidad"
  | "e2e-enteros"
  | "e2e-sexagesimal"
  | "e2e-fracciones"
  | "e2e-proporcionalidad"
  | "e2e-algebra"
  | "e2e-ecuaciones"
  | "e2e-sistemas"
  | "e2e-pitagoras"
  | "e2e-cuerpos"
  | "e2e-volumen"
  | "e2e-funciones"
  | "e2e-estadistica"
  | "e3e-fracciones"
  | "e3e-potencias"
  | "e3e-progresiones"
  | "e3e-algebra"
  | "e3e-ecuaciones"
  | "e3e-sistemas"
  | "e3e-graficas"
  | "e3e-lineales"
  | "e3e-metricos"
  | "e3e-cuerpos"
  | "e4e-enteros"
  | "e4e-decimales"
  | "e4e-reales"
  | "e4e-aritmeticos"
  | "e4e-expresiones"
  | "e4e-ecuaciones"
  | "e4e-sistemas"
  | "e4e-funciones"
  | "e4e-lineales"
  | "e4e-elementales"
  | "e4e-semejanza"
  | "e4e-analitica"
  | "e4e-estadistica"
  | "e4e-probabilidad"
  | "e4b-reales"
  | "e4b-polinomios"
  | "e4b-ecuaciones"
  | "e4b-trigonometria"
  | "e4b-combinatoria"
  | "e1b-numeros"
  | "e1b-algebra"
  | "e1b-sucesiones"
  | "e1b-trigonometria"
  | "e1b-geometria"
  | "e1b-funciones"
  | "e1b-limites"
  | "e1b-derivadas"
  | "e1b-probabilidad"
  | "e1b-estadistica"
  | "e2b-matrices"
  | "e2b-determinantes"
  | "e2b-sistemas"
  | "e2b-vectores"
  | "e2b-rectasplanos"
  | "e2b-metrica"
  | "e2b-limites"
  | "e2b-derivadas"
  | "e2b-representacion"
  | "e2b-integrales"
  | "e2b-probabilidad"
  | "e2b-distribuciones"
  | "e1c-numeros"
  | "e1c-financiera"
  | "e1c-derivadas"
  | "e1c-combinatoria"
  | "e2c-programacion"
  | "e2c-estimacion"
  | "f2e-cientifica"
  | "f2e-materia"
  | "f2e-mezclas"
  | "f2e-estructura"
  | "t2b-ensayos"
  | "t2b-aleaciones"
  | "t2b-noferreos"
  | "t2b-tratamientos"
  | "t2b-principios"
  | "t2b-termicos"
  | "t2b-electricos"
  | "t2b-neumatica"
  | "t2b-hidraulica"
  | "t2b-automaticos"
  | "t2b-componentes"
  | "t2b-boole"
  | "t2b-secuenciales"
  | "t2b-ordenador";

export type ExerciseSet = {
  id: ExerciseSetId;
  /** Número de ejercicios del cuaderno. */
  count: number;
};

const SETS: Record<string, ExerciseSet> = {
  "matematicas-1-eso/numeros-naturales": { id: "e1e-naturales", count: 6 },
  "matematicas-1-eso/potencias-y-raices": { id: "e1e-potencias", count: 6 },
  "matematicas-1-eso/divisibilidad": { id: "e1e-divisibilidad", count: 6 },
  "matematicas-1-eso/numeros-enteros": { id: "e1e-enteros", count: 6 },
  "matematicas-1-eso/numeros-decimales": { id: "e1e-decimales", count: 6 },
  "matematicas-1-eso/fracciones": { id: "e1e-fracciones", count: 6 },
  "matematicas-1-eso/sistema-metrico-decimal": { id: "e1e-metrico", count: 6 },
  "matematicas-1-eso/operaciones-con-fracciones": { id: "e1e-opfracciones", count: 6 },
  "matematicas-1-eso/proporcionalidad-y-porcentajes": { id: "e1e-proporcionalidad", count: 6 },
  "matematicas-1-eso/algebra": { id: "e1e-algebra", count: 6 },
  "matematicas-1-eso/rectas-y-angulos": { id: "e1e-rectas", count: 6 },
  "matematicas-1-eso/figuras-geometricas": { id: "e1e-figuras", count: 12 },
  "matematicas-1-eso/areas-y-perimetros": { id: "e1e-areas", count: 14 },
  "matematicas-1-eso/tablas-y-graficas": { id: "e1e-graficas", count: 11 },
  "matematicas-1-eso/probabilidad": { id: "e1e-probabilidad", count: 14 },
  "matematicas-2-eso/divisibilidad-y-numeros-enteros": { id: "e2e-enteros", count: 12 },
  "matematicas-2-eso/sistema-decimal-y-sexagesimal": { id: "e2e-sexagesimal", count: 11 },
  "matematicas-2-eso/las-fracciones": { id: "e2e-fracciones", count: 12 },
  "matematicas-2-eso/proporcionalidad-y-porcentajes": { id: "e2e-proporcionalidad", count: 12 },
  "matematicas-2-eso/algebra": { id: "e2e-algebra", count: 11 },
  "matematicas-2-eso/ecuaciones": { id: "e2e-ecuaciones", count: 12 },
  "matematicas-2-eso/sistemas-de-ecuaciones": { id: "e2e-sistemas", count: 11 },
  "matematicas-2-eso/teorema-de-pitagoras-y-semejanza": { id: "e2e-pitagoras", count: 12 },
  "matematicas-2-eso/cuerpos-geometricos": { id: "e2e-cuerpos", count: 11 },
  "matematicas-2-eso/medida-del-volumen": { id: "e2e-volumen", count: 11 },
  "matematicas-2-eso/funciones": { id: "e2e-funciones", count: 10 },
  "matematicas-2-eso/estadistica": { id: "e2e-estadistica", count: 10 },
  "matematicas-3-eso/fracciones-y-decimales": { id: "e3e-fracciones", count: 12 },
  "matematicas-3-eso/potencias-y-raices": { id: "e3e-potencias", count: 11 },
  "matematicas-3-eso/progresiones": { id: "e3e-progresiones", count: 12 },
  "matematicas-3-eso/lenguaje-algebraico": { id: "e3e-algebra", count: 12 },
  "matematicas-3-eso/ecuaciones": { id: "e3e-ecuaciones", count: 13 },
  "matematicas-3-eso/sistemas-de-ecuaciones": { id: "e3e-sistemas", count: 13 },
  "matematicas-3-eso/funciones-y-graficas": { id: "e3e-graficas", count: 11 },
  "matematicas-3-eso/funciones-lineales": { id: "e3e-lineales", count: 11 },
  "matematicas-3-eso/problemas-metricos-en-el-plano": { id: "e3e-metricos", count: 12 },
  "matematicas-3-eso/cuerpos-geometricos": { id: "e3e-cuerpos", count: 13 },
  "matematicas-4-eso/numeros-enteros-y-racionales": { id: "e4e-enteros", count: 11 },
  "matematicas-4-eso/numeros-decimales": { id: "e4e-decimales", count: 11 },
  "matematicas-4-eso/numeros-reales": { id: "e4e-reales", count: 11 },
  "matematicas-4-eso/problemas-aritmeticos": { id: "e4e-aritmeticos", count: 12 },
  "matematicas-4-eso/expresiones-algebraicas": { id: "e4e-expresiones", count: 11 },
  "matematicas-4-eso/ecuaciones-e-inecuaciones": { id: "e4e-ecuaciones", count: 13 },
  "matematicas-4-eso/sistemas-de-ecuaciones": { id: "e4e-sistemas", count: 13 },
  "matematicas-4-eso/funciones-caracteristicas": { id: "e4e-funciones", count: 9 },
  "matematicas-4-eso/las-funciones-lineales": { id: "e4e-lineales", count: 9 },
  "matematicas-4-eso/otras-funciones-elementales": { id: "e4e-elementales", count: 9 },
  "matematicas-4-eso/la-semejanza-aplicaciones": { id: "e4e-semejanza", count: 11 },
  "matematicas-4-eso/geometria-analitica": { id: "e4e-analitica", count: 10 },
  "matematicas-4-eso/estadistica": { id: "e4e-estadistica", count: 9 },
  "matematicas-4-eso/calculo-de-probabilidades": { id: "e4e-probabilidad", count: 11 },
  "matematicas-4-eso-b/numeros-reales": { id: "e4b-reales", count: 10 },
  "matematicas-4-eso-b/polinomios-y-fracciones-algebraicas": { id: "e4b-polinomios", count: 11 },
  "matematicas-4-eso-b/ecuaciones-inecuaciones-y-sistemas": { id: "e4b-ecuaciones", count: 11 },
  "matematicas-4-eso-b/trigonometria": { id: "e4b-trigonometria", count: 11 },
  "matematicas-4-eso-b/combinatoria": { id: "e4b-combinatoria", count: 12 },
  // Temas de 4.º ESO B iguales a los de 4.º ESO: comparten cuaderno de ejercicios.
  "matematicas-4-eso-b/funciones-caracteristicas": { id: "e4e-funciones", count: 9 },
  "matematicas-4-eso-b/funciones-elementales": { id: "e4e-elementales", count: 9 },
  "matematicas-4-eso-b/la-semejanza-aplicaciones": { id: "e4e-semejanza", count: 11 },
  "matematicas-4-eso-b/geometria-analitica": { id: "e4e-analitica", count: 10 },
  "matematicas-4-eso-b/estadistica": { id: "e4e-estadistica", count: 9 },
  "matematicas-4-eso-b/calculo-de-probabilidades": { id: "e4e-probabilidad", count: 11 },
  "matematicas-1-bachillerato/numeros-reales-y-complejos": { id: "e1b-numeros", count: 11 },
  "matematicas-1-bachillerato/algebra": { id: "e1b-algebra", count: 11 },
  "matematicas-1-bachillerato/sucesiones": { id: "e1b-sucesiones", count: 11 },
  "matematicas-1-bachillerato/trigonometria": { id: "e1b-trigonometria", count: 11 },
  "matematicas-1-bachillerato/geometria": { id: "e1b-geometria", count: 10 },
  "matematicas-1-bachillerato/funciones": { id: "e1b-funciones", count: 10 },
  "matematicas-1-bachillerato/limites-y-continuidad": { id: "e1b-limites", count: 10 },
  "matematicas-1-bachillerato/derivadas": { id: "e1b-derivadas", count: 11 },
  "matematicas-1-bachillerato/probabilidad": { id: "e1b-probabilidad", count: 11 },
  "matematicas-1-bachillerato/estadistica": { id: "e1b-estadistica", count: 9 },
  "matematicas-2-bachillerato/matrices": { id: "e2b-matrices", count: 10 },
  "matematicas-2-bachillerato/determinantes": { id: "e2b-determinantes", count: 9 },
  "matematicas-2-bachillerato/sistemas-de-ecuaciones": { id: "e2b-sistemas", count: 9 },
  "matematicas-2-bachillerato/vectores-en-el-espacio": { id: "e2b-vectores", count: 9 },
  "matematicas-2-bachillerato/rectas-y-planos": { id: "e2b-rectasplanos", count: 9 },
  "matematicas-2-bachillerato/geometria-metrica": { id: "e2b-metrica", count: 9 },
  "matematicas-2-bachillerato/limites-y-continuidad": { id: "e2b-limites", count: 9 },
  "matematicas-2-bachillerato/derivadas": { id: "e2b-derivadas", count: 10 },
  "matematicas-2-bachillerato/representacion-de-funciones": { id: "e2b-representacion", count: 9 },
  "matematicas-2-bachillerato/integrales": { id: "e2b-integrales", count: 10 },
  "matematicas-2-bachillerato/probabilidad-y-combinatoria": { id: "e2b-probabilidad", count: 10 },
  "matematicas-2-bachillerato/distribuciones-de-probabilidad": { id: "e2b-distribuciones", count: 10 },
  "matematicas-ccss-1-bachillerato/numeros-reales": { id: "e1c-numeros", count: 10 },
  "matematicas-ccss-1-bachillerato/matematica-financiera": { id: "e1c-financiera", count: 11 },
  "matematicas-ccss-1-bachillerato/derivadas": { id: "e1c-derivadas", count: 10 },
  "matematicas-ccss-1-bachillerato/combinatoria": { id: "e1c-combinatoria", count: 10 },
  // Temas de 1.º CCSS con el mismo contenido que en 1.º y 2.º de Bachillerato: comparten cuaderno.
  "matematicas-ccss-1-bachillerato/algebra": { id: "e1b-algebra", count: 11 },
  "matematicas-ccss-1-bachillerato/funciones": { id: "e1b-funciones", count: 10 },
  "matematicas-ccss-1-bachillerato/limites-y-continuidad": { id: "e1b-limites", count: 10 },
  "matematicas-ccss-1-bachillerato/estadistica": { id: "e1b-estadistica", count: 9 },
  "matematicas-ccss-1-bachillerato/probabilidad": { id: "e1b-probabilidad", count: 11 },
  "matematicas-ccss-1-bachillerato/distribuciones": { id: "e2b-distribuciones", count: 10 },
  "matematicas-ccss-2-bachillerato/programacion-lineal": { id: "e2c-programacion", count: 10 },
  "matematicas-ccss-2-bachillerato/estimacion": { id: "e2c-estimacion", count: 11 },
  // Temas de 2.º CCSS con el mismo contenido que en 2.º de Bachillerato: comparten cuaderno.
  "matematicas-ccss-2-bachillerato/matrices": { id: "e2b-matrices", count: 10 },
  "matematicas-ccss-2-bachillerato/sistemas-de-ecuaciones": { id: "e2b-sistemas", count: 9 },
  "matematicas-ccss-2-bachillerato/limites-y-continuidad": { id: "e2b-limites", count: 9 },
  "matematicas-ccss-2-bachillerato/derivadas": { id: "e2b-derivadas", count: 10 },
  "matematicas-ccss-2-bachillerato/integrales": { id: "e2b-integrales", count: 10 },
  "matematicas-ccss-2-bachillerato/probabilidad": { id: "e2b-probabilidad", count: 10 },
  // Física y Química
  "fisica-2-eso/actividad-cientifica": { id: "f2e-cientifica", count: 6 },
  "fisica-2-eso/materia-propiedades": { id: "f2e-materia", count: 6 },
  "fisica-2-eso/sustancias-puras-mezclas": { id: "f2e-mezclas", count: 6 },
  "fisica-2-eso/estructura-materia": { id: "f2e-estructura", count: 6 },
  "tecnologia-industrial-2-bachillerato/estructura-materiales-ensayos": { id: "t2b-ensayos", count: 13 },
  "tecnologia-industrial-2-bachillerato/aleaciones-diagramas-equilibrio": { id: "t2b-aleaciones", count: 10 },
  "tecnologia-industrial-2-bachillerato/materiales-no-ferreos-reciclaje": { id: "t2b-noferreos", count: 11 },
  "tecnologia-industrial-2-bachillerato/tratamientos-termicos-corrosion": { id: "t2b-tratamientos", count: 11 },
  "tecnologia-industrial-2-bachillerato/principios-generales-maquinas": { id: "t2b-principios", count: 12 },
  "tecnologia-industrial-2-bachillerato/motores-termicos-circuitos-frigorificos": { id: "t2b-termicos", count: 13 },
  "tecnologia-industrial-2-bachillerato/magnetismo-motores-electricos": { id: "t2b-electricos", count: 15 },
  "tecnologia-industrial-2-bachillerato/automatizacion-neumatica": { id: "t2b-neumatica", count: 11 },
  "tecnologia-industrial-2-bachillerato/automatismos-oleohidraulicos": { id: "t2b-hidraulica", count: 12 },
  "tecnologia-industrial-2-bachillerato/sistemas-automaticos": { id: "t2b-automaticos", count: 13 },
  "tecnologia-industrial-2-bachillerato/componentes-sistema-control": { id: "t2b-componentes", count: 13 },
  "tecnologia-industrial-2-bachillerato/circuitos-combinacionales-boole": { id: "t2b-boole", count: 11 },
  "tecnologia-industrial-2-bachillerato/circuitos-secuenciales-control-cableado": { id: "t2b-secuenciales", count: 11 },
  "tecnologia-industrial-2-bachillerato/ordenador-microprocesador-automatas": { id: "t2b-ordenador", count: 11 },
};

export function exerciseSetFor(courseSlug: string, moduleSlug: string): ExerciseSet | null {
  return SETS[`${courseSlug}/${moduleSlug}`] ?? null;
}

export function exercisesHref(courseSlug: string, moduleSlug: string): string {
  return `/aprender/curso/${courseSlug}/tema/${moduleSlug}/ejercicios`;
}

/** Un ejercicio suelto del tema (`numero` desde 1), para abrirlo directamente desde la página del tema. */
export function exerciseHref(courseSlug: string, moduleSlug: string, numero: number): string {
  return `${exercisesHref(courseSlug, moduleSlug)}/${numero}`;
}

export const EXERCISE_SET_KEYS = Object.keys(SETS);
