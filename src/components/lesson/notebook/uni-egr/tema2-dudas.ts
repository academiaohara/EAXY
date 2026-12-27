import type { NotebookDoubt } from "../tutor";

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const B01_DOUBTS: Pages = [
  [d("corta", "¿Por qué se ve más corta?", "Porque la proyección solo recoge lo que la recta avanza paralela a ese plano.", "Solo se ve entera si es paralela al plano de proyección.")],
  [d("eje", "¿Por qué el eje es vertical?", "Con un eje vertical las cotas no cambian y la planta gira sin deformarse.", "Lo que en planta es un arco, en alzado es un movimiento horizontal.")],
  [d("otro", "¿Y si piden el ángulo con el vertical?", "Se gira con un eje de punta hasta que la recta sea horizontal y se lee en la planta.", "Es el mismo método con los papeles cambiados.")],
  [d("radio", "Pista", "¿Cuánto mide M′A′ en diagonal?", "Es la hipotenusa de 24 y 32.")],
];
export const B02_DOUBTS: Pages = [
  [d("recto", "¿Siempre se ve el ángulo recto?", "No. Solo cuando uno de sus lados es paralelo al plano en que se mira.", "Aquí r es horizontal, así que vale la planta.")],
  [d("vm", "¿Ya no es P′Q′ la distancia?", "P′Q′ es solo la parte horizontal. P está además más alto que Q.", "Falta la diferencia de cotas.")],
  [d("oblicua", "¿Y si la tubería es oblicua?", "Primero un cambio de plano la deja paralela al nuevo plano.", "En esa vista vuelve a verse el ángulo recto.")],
  [d("pista", "Pista", "Desde P′ traza la perpendicular a r′.", "Q′ es el corte de las dos.")],
];
export const B03_DOUBTS: Pages = [
  [d("cota", "¿Qué se conserva?", "Si cambias el plano vertical, las cotas. Si cambias el horizontal, los alejamientos.", "Se conserva la medida respecto al plano que no se toca.")],
  [d("orden", "¿Puedo ir directo al punto?", "No desde una recta oblicua: primero paralela y después perpendicular.", "Son dos cambios, en ese orden.")],
  [d("canto", "¿Por qué perpendicular a AB?", "AB es horizontal: mirando a lo largo de ella se ve como un punto y el plano como una línea.", "Sirve cualquier horizontal del plano.")],
  [d("lado", "¿A qué lado pongo la línea?", "Donde haya sitio. La medida no cambia.", "Lo que importa es que sea paralela o perpendicular, según lo que busques.")],
  [d("pista", "Pista", "La referencia de B′ ya tiene dirección. ¿Qué cota tiene B″?", "Se mide desde la nueva línea, no desde B′.")],
];
export const B04_DOUBTS: Pages = [
  [d("lmp", "¿Qué es la línea de máxima pendiente?", "La recta del plano por donde caería el agua: perpendicular a las horizontales.", "Su ángulo con el suelo es el del plano.")],
  [d("otra", "¿Valdría girar AB?", "No. AB tiene menos pendiente que la línea de máxima pendiente.", "Solo la perpendicular a las horizontales da el ángulo del plano.")],
  [d("vert", "¿Y con el plano vertical?", "Se usa una frontal del plano y la perpendicular a ella en el alzado.", "Después se gira con un eje de punta.")],
  [d("pista", "Pista", "El eje pasa por E. ¿A qué distancia de él está A en planta?", "Es la hipotenusa de 24 y 32.")],
];
export const B05_DOUBTS: Pages = [
  [d("radio", "¿Por qué el radio no es O B′?", "O B′ es la sombra del radio. El radio real está inclinado.", "Se saca con el triángulo de distancia en planta y diferencia de cotas.")],
  [d("charnela", "¿Cómo elijo la charnela?", "Una horizontal del plano: si no hay dos puntos a igual cota, se traza.", "Los puntos de la charnela no se mueven.")],
  [d("angulo", "¿Puedo medir el ángulo en planta?", "No, salvo que el plano de las dos rectas sea horizontal.", "Por eso se abate.")],
  [d("pista", "Pista", "¿Cuánto hay en planta de B′ a la charnela y cuánto de cota?", "El radio es la hipotenusa de esos dos.")],
];
export const B06_DOUBTS: Pages = [
  [d("punta", "¿Por qué mirar a lo largo de la arista?", "Porque así cada cara se ve como una línea y el ángulo entre las líneas es el real.", "La arista se reduce a un punto.")],
  [d("dos", "¿Cuándo hacen falta dos cambios?", "Cuando la arista no es horizontal ni frontal.", "El primero la deja en verdadera magnitud; el segundo, en punta.")],
  [d("cual", "¿Qué ángulo doy?", "El que forman las caras. Si piden lo que se dobla desde la chapa plana, es 180° menos ese.", "Escribe cuál de los dos estás dando.")],
  [d("pista", "Pista", "¿Qué medida de C se conserva en este cambio?", "Mírala en el alzado.")],
];
export const B07_DOUBTS: Pages = [
  [d("mayor", "¿Por qué un diámetro no se acorta?", "El diámetro horizontal del plano es paralelo al suelo: se ve entero en planta.", "Es el eje mayor de la elipse.")],
  [d("ocho", "¿De dónde salen los 8 puntos?", "De dividir la circunferencia abatida cada 45°.", "Cada uno se devuelve con su referencia.")],
  [d("trazo", "¿Cómo se une la elipse?", "A mano o con plantilla, pasando por los 8 puntos, sin picos en los extremos de los ejes.", "En los extremos la tangente es paralela al otro eje.")],
  [d("pista", "Pista", "El eje menor sale de bajar en vertical los extremos del alzado.", "Mira dónde están.")],
];
export const B08_DOUBTS: Pages = [
  [d("seccion", "¿Para qué la sección recta?", "Al desplegar queda en línea recta, y todas las aristas salen perpendiculares a ella.", "Sin ella no sabrías a qué altura empieza cada arista.")],
  [d("apertura", "¿Por dónde abro?", "Por la arista que diga el enunciado. Se repite al principio y al final.", "Si no dice nada, por la más corta: menos soldadura.")],
  [d("arco", "¿Se miden cuerdas o arcos?", "El ángulo del sector sale exacto con θ = 360 · r / g.", "Llevar cuerdas con el compás solo aproxima.")],
  [d("pista", "Pista", "El arco del desarrollo es la circunferencia de la base.", "Iguala las dos longitudes.")],
];
