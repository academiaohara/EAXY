import type { NotebookDoubt } from "../tutor";

/** Dudas del tutor para las lecciones del Tema 5: una lista por hoja. */
type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const E01_DOUBTS: Pages = [
  [
    d("para-que", "¿Por qué no basta con las ocultas?", "Con un agujero se entienden. Con tres, las líneas a trazos se amontonan y no se sabe cuál es de cuál.", "Además, no se debe acotar sobre líneas ocultas. En el corte, esas aristas quedan vistas."),
    d("cuantas-vistas", "¿Sigue haciendo falta la planta?", "Sí: dice que la brida es ovalada y dónde están los taladros. El corte solo sustituye al alzado.", "En piezas de revolución sí puede bastar una vista cortada con sus diámetros."),
  ],
  [
    d("otra-direccion", "¿Hacia dónde apuntan las flechas?", "Hacia donde se mira. Aquí el alzado se mira desde delante, así que apuntan al fondo.", "Lo que queda detrás de las flechas es lo que se retira."),
    d("quitar-planta", "¿La planta también se dibuja cortada?", "No. La mitad se retira solo para dibujar el alzado: la planta sale entera.", "Cada corte es imaginario y afecta a una sola vista."),
  ],
  [
    d("escalon", "¿Por qué cruza una línea el agujero?", "Es el borde del escalón, visto de canto. Detrás del plano queda media circunferencia, y de frente se ve como una recta.", "Pasa siempre que cambia el diámetro dentro de un agujero."),
    d("brida-cilindro", "¿Y la línea entre la brida y el cilindro?", "Dentro de lo cortado no hay arista: es una sola pieza y el rayado sigue sin interrumpirse.", "Fuera del corte, en los lados, sí se ve la cara de arriba de la brida."),
  ],
  [d("rayado-angulo", "¿Siempre a 45 grados?", "Sí, salvo que el contorno también vaya a 45 grados: entonces se cambia la inclinación para que no se confundan.", "Todas las zonas de una misma pieza llevan la misma inclinación y la misma separación.")],
  [
    d("por-donde", "¿Por dónde paso el plano?", "Busca en la planta las cruces de los ejes. El plano tiene que pasar por las tres.", "La mitad de la base no dice nada: importan los agujeros."),
    d("que-borro", "¿Cómo sé qué línea borro?", "Pregunta qué hay a los dos lados. Si a los dos lados hay material cortado, ahí no hay arista.", "Las que limitan un agujero no se borran: pasan a gruesas."),
  ],
  [d("escala", "¿Cómo saco la escala?", "Mide en el papel la única línea acotada y compárala con su cota.", "Dibujo entre realidad: si mide 40 y pone 80, es 1:2.")],
];

export const E02_DOUBTS: Pages = [
  [d("e02-simetria", "¿Cuándo vale el medio corte?", "Cuando la pieza es simétrica respecto a un plano que se ve como un eje en esa vista.", "Si las dos mitades fueran distintas, se perdería información.")],
  [d("e02-linea-eje", "¿Qué línea separa las dos mitades?", "El eje, a trazo y punto. No es una arista de la pieza.", "Una línea gruesa ahí diría que la pieza está partida.")],
  [d("e02-rotura", "¿Cómo se traza la rotura?", "Con línea fina irregular, a mano alzada, rodeando solo el detalle.", "No debe seguir una arista ni acabar justo en ella.")],
  [d("e02-que-lado", "¿Qué mitad corto?", "Con el eje vertical, la derecha. Con el eje horizontal, la de arriba o la de abajo según se vea mejor.", "Aquí, la derecha.")],
  [d("e02-ocultas-izq", "¿Borro las ocultas de la izquierda?", "Sí: esa información ya está en la mitad cortada.", "Solo se dejan si sin ellas no se entendiera la pieza.")],
  [d("e02-punta", "¿Por qué acaba en punta?", "La broca deja un cono de 120° al fondo de un agujero ciego.", "Se dibuja, pero no suele acotarse.")],
];

export const E03_DOUBTS: Pages = [
  [d("e03-un-plano", "¿Y si corto con un solo plano?", "Solo pasaría por uno de los dos agujeros: el otro seguiría oculto.", "Por eso el plano se quiebra.")],
  [d("e03-salto", "¿Dónde pongo el salto?", "Entre los dos agujeros, en zona maciza.", "El salto no se dibuja en la vista cortada.")],
  [d("e03-girar", "¿Por qué se gira?", "Para que el taladro se vea con su distancia real al eje.", "Proyectado sin girar parecería más cerca del centro.")],
  [d("e03-letras", "¿Cuántas letras pongo?", "Una pareja, A-A, en los extremos de toda la traza.", "Los quiebros llevan trazo grueso, sin letra.")],
  [d("e03-elegir", "¿Cómo elijo?", "Cuenta los ejes que atraviesa cada opción en la planta.", "El corte bueno atraviesa los dos.")],
  [d("e03-angulo", "¿Qué ángulo hay entre los planos?", "Con tres taladros a 120°, desde la vertical de abajo hasta el taladro hay 60°.", "180° menos 120° son 60°.")],
];

export const E04_DOUBTS: Pages = [
  [d("e04-que-es", "¿Qué es un nervio?", "Una pared delgada que une y refuerza dos partes.", "Suele ser triangular.")],
  [d("e04-de-traves", "¿Y si el plano lo cruza?", "Si lo corta de través, se raya como cualquier material.", "La excepción es solo a lo largo.")],
  [d("e04-por-que", "¿Por qué el eje va entero?", "Es macizo: su corte no enseña nada y taparía que es otra pieza.", "La norma lo manda también para tornillos y chavetas.")],
  [d("e04-aristas", "¿Dónde acaba el rayado?", "En la arista que separa el nervio del cuerpo, que se dibuja gruesa.", "Sin esa línea no se distinguirían.")],
  [d("e04-zonas", "¿Qué zonas raya?", "La base y la pared, que son macizas y el plano las toca.", "El triángulo del nervio queda en blanco.")],
];

export const E05_DOUBTS: Pages = [
  [d("e05-seccion-corte", "¿Sección o corte?", "La sección enseña solo la cara cortada. El corte añade lo que se ve detrás.", "En un eje basta la sección.")],
  [d("e05-donde", "¿Dónde coloco la sección?", "Alineada con el plano o en cualquier hueco con su nombre A-A.", "Con su nombre no hay confusión.")],
  [d("e05-escala", "¿Qué escala lleva el detalle?", "Una ampliación normalizada: 2:1, 5:1 o 10:1.", "Se escribe junto a la letra.")],
  [d("e05-orden", "¿Qué dibujo primero?", "El alzado completo, porque desde él se sitúan la sección y el detalle.", "Deja sitio a la derecha.")],
  [d("e05-cualquier-x", "¿Por dónde paso el plano?", "Por cualquier punto del chavetero donde el fondo sea plano.", "Fuera de él la sección es un círculo entero.")],
];

export const E06_DOUBTS: Pages = [
  [d("e06-mirar", "¿Por dónde empiezo?", "Por la planta: allí se ve dónde está el plano y qué atraviesa.", "Después, línea por línea en el alzado.")],
  [d("e06-fondo", "¿Cómo encuentro la arista que falta?", "Sigue la pared de cada agujero: donde cambia el diámetro hay un borde que se ve de frente.", "Es una recta que cruza el agujero.")],
  [d("e06-lista", "¿En qué orden repaso?", "Plano, ocultas, aristas, rayado y ejes.", "Siempre igual, para no dejar ninguno.")],
  [d("e06-tres", "¿Qué está mal aquí?", "Hay ocultas que sobran, falta una arista y los nervios están rayados.", "Arréglalo en ese orden.")],
];
