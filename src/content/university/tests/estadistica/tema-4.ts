import type { TestQuestion } from "../types";

const r = String.raw;

/** Estadística; Tema 4: estimación. */
export const TEMA_4: TestQuestion[] = [
  {
    id: "est4-insesgado", lesson: "muestra-y-estimador",
    q: "Se llama insesgado a un estimador cuando...",
    options: ["su varianza es igual a cero", "su esperanza es igual al parámetro", "siempre acierta el valor real", "solo usa una parte de los datos"], answer: 1,
    steps: [
      { say: "Miramos qué pasa en promedio entre todas las muestras:", tex: r`E(\hat\theta) = \theta` },
      { say: "El sesgo es la diferencia entre ese promedio y el parámetro, y aquí es cero.", tex: r`E(\hat\theta) - \theta = 0` },
    ],
  },
  {
    id: "est4-media-vale-5", lesson: "muestra-y-estimador",
    q: "En una muestra aleatoria la media vale 5. ¿Qué puede decirse de la media de la población?",
    options: ["Que vale exactamente 5", "Que es menor que 5", "Que estará en torno a 5", "Que no tiene relación con 5"], answer: 2,
    steps: [
      { say: "La media muestral estima la de la población:", tex: r`\hat\mu = \bar x = 5` },
      { say: "Con otra muestra saldría otro valor cercano.", tex: r`\bar x \approx \mu` },
    ],
  },
  {
    id: "est4-mejores-notas", lesson: "muestra-y-estimador",
    q: "Con las notas de los 20 mejores alumnos de un curso se quiere inferir la nota media de todos. ¿Qué se hace?",
    options: ["No puede inferirse: la muestra no es aleatoria", "Un intervalo con la t de 19 grados de libertad", "Un intervalo con la normal, porque son 20 datos", "Un intervalo de la proporción de aprobados"], answer: 0,
    steps: [
      { say: "Toda la inferencia parte de una muestra aleatoria.", tex: r`X_1, \ldots, X_n` },
      { say: "Los mejores no representan al curso: la media saldría demasiado alta.", tex: r`\bar x > \mu` },
    ],
  },
  {
    id: "est4-error-tipico", lesson: "media-muestral",
    q: "Una población tiene desviación 12. ¿Cuál es la desviación de la media de muestras de tamaño 36?",
    options: ["12", "0,33", "6", "2"], answer: 3,
    steps: [
      { say: "Dividimos la desviación entre la raíz de n:", tex: r`\dfrac{\sigma}{\sqrt n}` },
      { say: "Sustituimos:", tex: r`\dfrac{12}{\sqrt{36}} = 2` },
    ],
  },
  {
    id: "est4-z-o-t", lesson: "media-muestral",
    q: "Población normal, desviación poblacional desconocida y muestra de 12 datos. ¿Qué se usa para el intervalo de la media?",
    options: ["La normal con la desviación muestral", "La t de Student con 11 grados de libertad", "La t de Student con 12 grados de libertad", "La chi cuadrado con 11 grados de libertad"], answer: 1,
    steps: [
      { say: "Como falta σ, usamos S y la t:", tex: r`T = \dfrac{\bar X - \mu}{S/\sqrt n}` },
      { say: "Restamos 1 al tamaño:", tex: r`gl = 12 - 1 = 11` },
    ],
  },
  {
    id: "est4-significado", lesson: "intervalo-proporcion-y-confianza",
    q: "¿Qué significa un nivel de confianza del 95 %?",
    options: ["La probabilidad de que el parámetro cambie es 0,05", "El 95 % de los datos cae dentro del intervalo", "El 95 % de los intervalos así construidos contiene el parámetro", "El 95 % de las muestras tiene la misma media"], answer: 2,
    steps: [
      { say: "El parámetro es fijo; lo que cambia de muestra a muestra es el intervalo.", tex: r`\mu` },
      { say: "La confianza cuenta cuántos de esos intervalos lo atrapan:", tex: r`1 - \alpha = 0{,}95` },
    ],
  },
  {
    id: "est4-sube-confianza", lesson: "intervalo-sigma-conocida",
    q: "Con la misma muestra, si se sube el nivel de confianza del 90 % al 99 %, la longitud del intervalo...",
    options: ["aumenta", "disminuye", "no cambia", "depende de la media"], answer: 0,
    steps: [
      { say: "Más confianza pide un valor crítico mayor:", tex: r`1{,}6449 < 2{,}5758` },
      { say: "Con él crece el error:", tex: r`E = z\,\dfrac{\sigma}{\sqrt n}` },
    ],
  },
  {
    id: "est4-sube-alfa", lesson: "intervalo-sigma-conocida",
    q: "Si se aumenta el nivel de significación α, el intervalo de confianza...",
    options: ["se alarga", "se acorta", "se desplaza a la derecha", "no cambia de tamaño"], answer: 1,
    steps: [
      { say: "La confianza es lo que queda:", tex: r`1 - \alpha` },
      { say: "Si α sube, baja la confianza y también el valor crítico.", tex: r`\alpha \uparrow \Rightarrow z_{1-\alpha/2} \downarrow` },
    ],
  },
  {
    id: "est4-sube-n", lesson: "intervalo-sigma-conocida",
    q: "Con la misma confianza y la misma desviación, si el tamaño de la muestra se multiplica por 4, la longitud del intervalo...",
    options: ["se divide entre 4", "se multiplica por 2", "no cambia", "se divide entre 2"], answer: 3,
    steps: [
      { say: "La longitud es dos veces el error:", tex: r`L = 2z\,\dfrac{\sigma}{\sqrt n}` },
      { say: "La raíz de 4 queda dividiendo:", tex: r`\sqrt{4n} = 2\sqrt n` },
    ],
  },
  {
    id: "est4-dos-extremos", lesson: "intervalo-sigma-desconocida",
    q: "Con los mismos datos se calculan los intervalos al 95 % y al 99 %, y sus cuatro extremos son 1; 2; 3 y 4. ¿Cuál es cada uno?",
    options: ["95 %: (1; 2); 99 %: (3; 4)", "95 %: (1; 4); 99 %: (2; 3)", "95 %: (2; 3); 99 %: (1; 4)", "95 %: (1; 3); 99 %: (2; 4)"], answer: 2,
    steps: [
      { say: "Los dos están centrados en la misma media:", tex: r`\bar x = 2{,}5` },
      { say: "El de más confianza es más ancho y contiene al otro.", tex: r`1 < 2 < 3 < 4` },
    ],
  },
  {
    id: "est4-veinte-encuestados", lesson: "intervalo-proporcion-y-confianza",
    q: "De 20 encuestados, el 65 % elige un sabor. Se pide el intervalo al 95 % para la proporción. ¿Qué se responde?",
    options: ["0,65 ± 0,21", "No se cumplen las condiciones para calcularlo", "0,65 ± 0,11", "Se usa la t con 19 grados de libertad"], answer: 1,
    steps: [
      { say: "La fórmula necesita una muestra de 30 o más:", tex: r`n \ge 30` },
      { say: "Aquí no llegamos:", tex: r`20 < 30` },
    ],
  },
  {
    id: "est4-juntar-muestras", lesson: "intervalo-proporcion-y-confianza",
    q: "En una muestra salen 12 éxitos de 40 y en otra 45 de 90, de la misma población. ¿Cuál es la mejor estimación de la proporción?",
    options: ["0,40", "0,30", "0,50", "0,44"], answer: 3,
    steps: [
      { say: "Juntamos las dos muestras en una:", tex: r`\hat p = \dfrac{12 + 45}{40 + 90}` },
      { say: "Así la muestra grande pesa más.", tex: r`\hat p = \dfrac{57}{130} \approx 0{,}44` },
    ],
  },
  {
    id: "est4-caso-peor", lesson: "tamano-de-la-muestra",
    q: "Para fijar el tamaño de la muestra de una proporción sin información previa se toma p igual a...",
    options: ["0", "1", "0,5", "0,05"], answer: 2,
    steps: [
      { say: "El tamaño crece con este producto:", tex: r`p\,(1-p)` },
      { say: "Es máximo en el punto medio:", tex: r`0{,}5 \cdot 0{,}5 = 0{,}25` },
    ],
  },
  {
    id: "est4-redondeo", lesson: "tamano-de-la-muestra",
    q: "La fórmula del tamaño mínimo de muestra da 96,04. ¿Cuántos datos se toman?",
    options: ["96", "97", "96,04", "100"], answer: 1,
    steps: [
      { say: "Con 96 el error aún pasa del máximo:", tex: r`96 < 96{,}04` },
      { say: "Tomamos el primer entero que lo cumple:", tex: r`n = 97` },
    ],
  },
];
