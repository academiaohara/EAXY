/**
 * Catálogo de illi university. Cada asignatura tiene sus temas y cada tema sus lecciones,
 * que se abren en formato libreta (clave de `notebook/registry.ts`).
 * Temario y criterios de Máquinas Eléctricas: `docs/university/maquinas-electricas-temario.md`.
 */

import type { NotebookKey } from "@/components/lesson/notebook/registry";

export type UniversityLesson = {
  slug: string;
  title: string;
  summary: string;
  notebook: NotebookKey;
};

export type UniversityTopic = {
  slug: string;
  number: number;
  title: string;
  /** Parcial en el que entra. */
  term: 1 | 2;
  summary: string;
  lessons: UniversityLesson[];
  /** Número de ejercicios resueltos del tema (cuaderno en `notebook/ejercicios/uni-me/`), si los tiene. */
  exercises?: number;
};

export type UniversitySubject = {
  slug: string;
  title: string;
  /** Curso de la carrera. */
  year: number;
  description: string;
  topics: UniversityTopic[];
};

export const UNIVERSITY_SUBJECTS: UniversitySubject[] = [
  {
    slug: "maquinas-electricas",
    title: "Máquinas Eléctricas",
    year: 3,
    description:
      "Transformadores, máquina síncrona y máquina de inducción: de los ensayos y el circuito equivalente a los generadores eólicos y los variadores de frecuencia.",
    topics: [
      {
        slug: "tema-1",
        number: 1,
        title: "Transformadores",
        term: 1,
        summary: "Monofásicos y trifásicos: ensayos, caída de tensión, tomas, rendimiento, paralelo, por unidad y grupos de conexión.",
        exercises: 18,
        lessons: [
          { slug: "flujo-tension-espiras", title: "Flujo, tensión y espiras", summary: "Φ = U/(4,44·f·N), saturación y tomas del primario.", notebook: "me1-01" },
          { slug: "circuito-equivalente-ensayos", title: "Circuito equivalente y ensayos", summary: "Ramas de vacío y serie; ensayos de vacío y cortocircuito, también no normalizados.", notebook: "me1-02" },
          { slug: "caida-tension-ferranti", title: "Caída de tensión y efecto Ferranti", summary: "Triángulo de Kapp con carga inductiva y capacitiva.", notebook: "me1-03" },
          { slug: "tomas-regulacion", title: "Tomas de regulación", summary: "Elegir la toma para una tensión y corriente con otra toma.", notebook: "me1-04" },
          { slug: "rendimiento", title: "Rendimiento", summary: "Pérdidas fijas y variables, potencias absorbidas y rendimiento máximo.", notebook: "me1-05" },
          { slug: "trifasicos-cortocircuito", title: "Trifásicos: conexiones y cortocircuito", summary: "Estrella y triángulo, Dyn y corriente por bobina en un cortocircuito en bornes.", notebook: "me1-06" },
          { slug: "transformadores-paralelo", title: "Transformadores en paralelo", summary: "Condiciones de acoplamiento, reparto de carga y potencia máxima.", notebook: "me1-07" },
          { slug: "valores-por-unidad", title: "Valores por unidad", summary: "Bases por zonas, cambio de base y cortocircuito en una red con varios transformadores.", notebook: "me1-08" },
          { slug: "calentamiento", title: "Calentamiento", summary: "Clase térmica, ambiente, altitud y sobrecargas cortas.", notebook: "me1-09" },
          { slug: "grupos-conexion", title: "Grupos de conexión y otros transformadores", summary: "Índice horario, Dyn y zigzag, banco en V y autotransformador.", notebook: "me1-10" },
        ],
      },
      { slug: "tema-2", number: 2, title: "Generadores I", term: 1, summary: "Generador síncrono conectado a la red: P, Q, Eo y δ.",
        lessons: [
          { slug: "maquina-sincrona", title: "La máquina síncrona", summary: "Rotor, excitación, polos y velocidad de sincronismo.", notebook: "me2-01" },
          { slug: "circuito-diagrama-fasorial", title: "Circuito equivalente y diagrama fasorial", summary: "E₀ detrás de la reactancia síncrona y el ángulo de carga.", notebook: "me2-02" },
          { slug: "potencia-activa-reactiva", title: "Potencia activa y reactiva", summary: "La turbina fija P, la excitación fija Q.", notebook: "me2-03" },
          { slug: "transformador-linea", title: "Generador, transformador y línea", summary: "Reactancias en serie, tensión y reactiva en bornes.", notebook: "me2-04" },
          { slug: "motor-estabilidad", title: "Motor y límite de estabilidad", summary: "Curva P–δ, funcionamiento como motor y excitación mínima.", notebook: "me2-05" },
          { slug: "construccion-ensayos", title: "Construcción y ensayos de la síncrona", summary: "Macizo o de chapa, forma de onda, amortiguador, vacío, cortocircuito y Potier.", notebook: "me2-06" },
        ],
        exercises: 12,
      },
      { slug: "tema-3", number: 3, title: "Motores I", term: 1, summary: "Motor de inducción de jaula conectado a la red.",
        lessons: [
          { slug: "campo-giratorio", title: "Campo giratorio y deslizamiento", summary: "n₁ = 60f/p, deslizamiento y frecuencia del rotor.", notebook: "me3-01" },
          { slug: "circuito-equivalente-par", title: "Circuito equivalente y par", summary: "Thévenin, curva par–velocidad y arranque directo.", notebook: "me3-02" },
          { slug: "balance-potencias", title: "Balance de potencias", summary: "Pérdidas, s·Pa en la jaula, rendimiento y placa.", notebook: "me3-03" },
          { slug: "caracteristica-lineal", title: "Característica lineal y tensión", summary: "M ∝ s cerca del sincronismo y M ∝ U².", notebook: "me3-04" },
          { slug: "estrella-triangulo", title: "Estrella, triángulo y arranque", summary: "Tensión por bobina, arranque Y–Δ, 50/60 Hz y entrehierro.", notebook: "me3-05" },
          { slug: "construccion-placa", title: "Construcción y placa del motor", summary: "Jaula o rotor bobinado, deslizamiento y rendimiento, entrehierro, IP, refrigeración y tamaño.", notebook: "me3-06" },
        ],
        exercises: 13,
      },
      { slug: "tema-4", number: 4, title: "Generadores II", term: 2, summary: "Límites del generador síncrono, redes débiles y generadores eólicos SCIG y DFIG.",
        lessons: [
          { slug: "diagrama-capacidad", title: "Diagrama de capacidad", summary: "Límites del inducido y del inductor; Q máxima para cada P.", notebook: "me4-01" },
          { slug: "potencia-factor-nominales", title: "Potencia y factor de potencia nominales", summary: "Elegir la placa y el regulador de tensión.", notebook: "me4-02" },
          { slug: "perder-una-linea", title: "Perder una línea y redes débiles", summary: "Estabilidad estática al abrir una línea; red aislada o débil.", notebook: "me4-03" },
          { slug: "generador-jaula", title: "Generador de inducción de jaula", summary: "SCIG eólico: deslizamiento negativo y reactiva de la red.", notebook: "me4-04" },
          { slug: "doblemente-alimentado", title: "Generador doblemente alimentado", summary: "DFIG: potencia, frecuencia y tensión del convertidor del rotor.", notebook: "me4-05" },
          { slug: "turbina-eolica", title: "Turbina eólica", summary: "P ∝ v³, coeficiente de potencia, velocidad específica y multiplicadora.", notebook: "me4-06" },
        ],
        exercises: 13,
      },
      { slug: "tema-5", number: 5, title: "Motores II", term: 2, summary: "Variador U/f, motor síncrono y grupos motor-generador.",
        lessons: [
          { slug: "variador-uf", title: "Variador U/f", summary: "Flujo constante, rectas paralelas, arranque y frenado.", notebook: "me5-01" },
          { slug: "variador-conexion-ventiladores", title: "Variador, conexión y ventiladores", summary: "Estrella o triángulo hasta 87 Hz y cargas de par cuadrático.", notebook: "me5-02" },
          { slug: "motor-sincrono", title: "Motor síncrono", summary: "P, δ y Q en la red; curvas en V.", notebook: "me5-03" },
          { slug: "corregir-factor-potencia", title: "Corregir el factor de potencia", summary: "Motor síncrono sobreexcitado y condensador síncrono.", notebook: "me5-04" },
          { slug: "grupo-motor-generador", title: "Grupo motor–generador", summary: "Motor con variador que mueve un generador síncrono en red.", notebook: "me5-05" },
          { slug: "control-vectorial", title: "Control vectorial", summary: "Ejes d–q: flujo con Id y par con Iq; máximo par por amperio.", notebook: "me5-06" },
          { slug: "universal-dahlander", title: "Otros motores: universal y Dahlander", summary: "Motor de colector para CA y CC; dos velocidades cambiando los polos.", notebook: "me5-07" },
        ],
        exercises: 12,
      },
    ],
  },
];

export const universitySubject = (slug: string) => UNIVERSITY_SUBJECTS.find((s) => s.slug === slug) ?? null;

export function universityLesson(subjectSlug: string, topicSlug: string, lessonSlug: string) {
  const subject = universitySubject(subjectSlug);
  const topic = subject?.topics.find((t) => t.slug === topicSlug);
  const lesson = topic?.lessons.find((l) => l.slug === lessonSlug);
  return subject && topic && lesson ? { subject, topic, lesson } : null;
}

export const universityHref = (subject: string, topic?: string, lesson?: string) =>
  ["/universidad", subject, topic, lesson].filter(Boolean).join("/");
