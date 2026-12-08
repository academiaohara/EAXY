export const NOTEBOOK_TOPICS = [
  {
    id: "pitagoras",
    title: "Pitágoras",
    level: "ESO",
    description:
      "De un triángulo rectángulo a una relación entre áreas. Mueve sus vértices y construye la demostración.",
    focus: "Geometría",
  },
  {
    id: "matrices",
    title: "Matrices",
    level: "Bachillerato",
    description:
      "Productos, operaciones de fila y transformaciones: la misma matriz, vista de tres maneras.",
    focus: "Álgebra",
  },
  {
    id: "derivadas",
    title: "Derivadas",
    level: "Bachillerato",
    description:
      "Acerca dos puntos sobre una curva y descubre cómo una pendiente media se convierte en instantánea.",
    focus: "Análisis",
  },
  {
    id: "integrales",
    title: "Integrales",
    level: "Bachillerato",
    description:
      "Del área de unos rectángulos a la acumulación. Explora qué ocurre a ambos lados del eje.",
    focus: "Análisis",
  },
] as const;

export type NotebookTopicId = (typeof NOTEBOOK_TOPICS)[number]["id"];
