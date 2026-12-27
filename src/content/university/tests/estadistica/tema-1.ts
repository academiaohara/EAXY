import type { TestQuestion } from "../types";

const r = String.raw;

/** Estadística; Tema 1: estadística descriptiva. */
export const TEMA_1: TestQuestion[] = [
  {
    id: "est1-caja-media", lesson: "diagrama-de-caja",
    q: "¿Qué medida no se puede leer en un diagrama de caja?",
    options: ["La mediana","La media","El rango intercuartílico","El primer cuartil"], answer: 1,
    steps: [
      { say: "La caja se dibuja con cuartiles:", tex: r`q_1 , \; Me , \; q_3` },
      { say: "Ninguna línea depende de la suma de los datos." },
    ],
  },
  {
    id: "est1-imposible", lesson: "dispersion",
    q: "¿Qué no puede ocurrir nunca en una muestra?",
    options: ["Desviación mayor que la varianza","Media menor que la mediana","Desviación mayor que el rango","Varianza igual a cero"], answer: 2,
    steps: [
      { say: "La desviación resume distancias a la media:", tex: r`x_i - \bar x \le R` },
      { say: "Un promedio de ellas no llega a pasar del rango.", tex: r`S \le R` },
    ],
  },
  {
    id: "est1-absolutas", lesson: "tabla-de-frecuencias",
    q: "De una tabla solo se conocen las frecuencias relativas acumuladas. ¿Qué no se puede obtener?",
    options: ["Las frecuencias relativas","La mediana","La moda","Las frecuencias absolutas"], answer: 3,
    steps: [
      { say: "Las relativas salen restando:", tex: r`f_i = F_i - F_{i-1}` },
      { say: "Para pasar a absolutas falta el tamaño de la muestra:", tex: r`n_i = f_i \cdot n` },
    ],
  },
  {
    id: "est1-varianza-k", lesson: "dispersion",
    q: "Todos los datos se multiplican por 3. ¿Qué le ocurre a la varianza?",
    options: ["Se multiplica por 3","Se multiplica por 9","Se queda igual","Se le suma 3"], answer: 1,
    steps: [
      { say: "Las distancias a la media se triplican:", tex: r`3 x_i - 3 \bar x = 3 (x_i - \bar x)` },
      { say: "Y la varianza las eleva al cuadrado:", tex: r`3^2 S^2 = 9 S^2` },
    ],
  },
  {
    id: "est1-sin-orden", lesson: "tabla-de-frecuencias",
    q: "¿Con qué variable no tienen sentido las frecuencias acumuladas?",
    options: ["Número de hijos","Color del coche","Altura en cm","Nivel bajo, medio o alto"], answer: 1,
    steps: [
      { say: "Acumular es contar hasta un valor:", tex: r`N_i = n_1 + \cdots + n_i` },
      { say: "Hace falta un orden, y los colores no lo tienen." },
    ],
  },
  {
    id: "est1-de-relativa", lesson: "tabla-de-frecuencias",
    q: "¿Cómo se obtiene una frecuencia absoluta a partir de su relativa?",
    options: ["Se multiplica por el número de datos","Se divide entre el número de datos","Se le suman las relativas anteriores","Se multiplica por el valor de la variable"], answer: 0,
    steps: [
      { say: "La definición es:", tex: r`f_i = \dfrac{n_i}{n}` },
      { say: "Despejamos la absoluta:", tex: r`n_i = f_i \cdot n` },
    ],
  },
  {
    id: "est1-suma-acumuladas", lesson: "tabla-de-frecuencias",
    q: "¿Cuánto suman todas las frecuencias relativas acumuladas de una tabla?",
    options: ["Exactamente 1","Siempre menos de 1","1 o más, según la tabla","El número de datos"], answer: 2,
    steps: [
      { say: "La última acumulada ya es:", tex: r`F_k = 1` },
      { say: "Las demás se suman encima y no son negativas:", tex: r`\sum F_i \ge 1` },
    ],
  },
  {
    id: "est1-puesto", lesson: "tipos-de-variable",
    q: "El puesto de llegada en una carrera es una variable de tipo:",
    options: ["Cuantitativa continua","Cualitativa ordinal","Cualitativa nominal","Cuantitativa continua por intervalos"], answer: 1,
    steps: [
      { say: "El puesto es una categoría:", tex: r`1.º , \; 2.º , \; 3.º` },
      { say: "Van en orden, sin medir distancias entre ellos." },
    ],
  },
  {
    id: "est1-no-cualitativa", lesson: "tipos-de-variable",
    q: "¿Qué gráfico no sirve para una variable cualitativa?",
    options: ["Diagrama de barras","Diagrama de sectores","Histograma","Diagrama de Pareto"], answer: 2,
    steps: [
      { say: "El histograma reparte un eje numérico en intervalos:", tex: r`[a , b)` },
      { say: "Las categorías no forman intervalos." },
    ],
  },
  {
    id: "est1-sectores", lesson: "tipos-de-variable",
    q: "¿Cuál de estas variables no conviene representar con un diagrama de sectores?",
    options: ["Sistema operativo del móvil","Emisiones diarias de una fábrica","Medio de transporte usado","Grupo sanguíneo"], answer: 1,
    steps: [
      { say: "Las emisiones se miden:", tex: r`\text{variable continua}` },
      { say: "Casi todos los valores serían distintos y habría un sector por dato." },
    ],
  },
  {
    id: "est1-maximo", lesson: "media-mediana-moda",
    q: "El dato mayor de una muestra, que es positivo, se multiplica por 100. ¿Qué medida cambia seguro?",
    options: ["La mediana","La moda","La media","El primer cuartil"], answer: 2,
    steps: [
      { say: "La media usa todos los valores:", tex: r`\bar x = \dfrac{\sum x_i}{n}` },
      { say: "Al crecer un sumando, crece la suma y con ella la media." },
    ],
  },
  {
    id: "est1-sobre-q1", lesson: "cuartiles-percentiles",
    q: "¿Qué porcentaje aproximado de los datos es mayor que el primer cuartil?",
    options: ["25 %","50 %","75 %","100 %"], answer: 2,
    steps: [
      { say: "El primer cuartil es el percentil 25:", tex: r`q_1 = P_{25}` },
      { say: "El resto queda por encima:", tex: r`100\% - 25\% = 75\%` },
    ],
  },
  {
    id: "est1-percentil", lesson: "cuartiles-percentiles",
    q: "Un tiempo de 40 min es el percentil 80 de una prueba. ¿Qué significa?",
    options: ["El 80 % tardó 40 min o menos","El 80 % tardó 40 min o más","Se completó el 80 % de la prueba","Tardó 40 min el 80 % del grupo"], answer: 0,
    steps: [
      { say: "El percentil cuenta lo que queda en ese valor o por debajo:", tex: r`P_{80} = 40` },
      { say: "Aquí, por debajo significa tardar menos." },
    ],
  },
  {
    id: "est1-ventaja-cv", lesson: "dispersion",
    q: "¿Cuál es la ventaja principal del coeficiente de variación?",
    options: ["No tiene unidades y permite comparar","No le afectan los datos atípicos","Coincide siempre con la desviación","Se puede calcular con categorías"], answer: 0,
    steps: [
      { say: "Divide dos cantidades en la misma unidad:", tex: r`CV = \dfrac{S}{\bar x}` },
      { say: "Las unidades se cancelan." },
    ],
  },
  {
    id: "est1-sin-bigote", lesson: "diagrama-de-caja",
    q: "En un diagrama de caja no se ve el bigote inferior. ¿Qué significa?",
    options: ["Que no hay ningún dato atípico","Que la mediana coincide con q1","Que el menor dato no atípico es q1","Que faltan la cuarta parte de datos"], answer: 2,
    steps: [
      { say: "El bigote va de la caja al menor dato no atípico:", tex: r`q_1 \to x_{\text{mín}}` },
      { say: "Si tiene longitud cero, los dos coinciden." },
    ],
  },
  {
    id: "est1-mitades", lesson: "media-mediana-moda",
    q: "¿Qué medida deja aproximadamente la mitad de los datos a cada lado?",
    options: ["La media","La mediana","La moda","El rango"], answer: 1,
    steps: [
      { say: "La mediana es el centro de la fila ordenada:", tex: r`Me = P_{50}` },
      { say: "Deja la mitad por debajo y la mitad por encima." },
    ],
  },
];
