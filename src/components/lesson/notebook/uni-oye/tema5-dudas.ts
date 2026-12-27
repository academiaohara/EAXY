import type { NotebookDoubt } from "../tutor";

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const E01_DOUBTS: Pages = [
  [d("mano", "¿Cómo pongo la mano?", "El pulgar de la mano derecha va con la corriente.", "Los otros dedos, al cerrarse, giran como las líneas de B.")],
  [d("distancia", "¿Qué distancia es d?", "La distancia más corta del punto al hilo, en perpendicular.", "En un dibujo de frente es el segmento que une el punto con el hilo.")],
  [d("producto", "¿Por qué el producto vectorial?", "Da a la vez la dirección y el sentido, sin dibujar la mano.", "El campo es perpendicular al hilo y también al radio que va del hilo al punto.")],
  [d("unidades", "¿En qué unidades sale?", "En teslas, con I en amperios y d en metros.", "Pasa siempre los centímetros a metros antes de operar.")],
  [d("pista", "Dame una pista", "Piensa primero a qué distancia y después a qué lado.", "B es tangente a un círculo centrado en el hilo.")],
];
export const E02_DOUBTS: Pages = [
  [d("modulos", "¿Puedo sumar los módulos?", "No: cada campo es un vector con su dirección.", "Solo se suman los módulos si los dos apuntan igual.")],
  [d("simetria", "¿Cuándo se anula una componente?", "Cuando hay dos campos iguales con esa componente opuesta.", "Dibújalos antes de calcular: ahorra cuentas.")],
  [d("lado", "¿Dónde puede anularse B?", "Con corrientes del mismo sentido, entre los hilos; con sentidos contrarios, fuera.", "Siempre del lado del hilo de menor corriente.")],
  [d("orden", "¿Por dónde empiezo?", "Por un dibujo con una flecha por hilo en el punto pedido.", "Después se descompone cada flecha.")],
  [d("pista", "Dame una pista", "El campo del hilo 2 debe ser igual y opuesto al del hilo 1 en P.", "Lleva el doble de corriente: compara las distancias.")],
];
export const E03_DOUBTS: Pages = [
  [d("dl", "¿Qué es dl?", "Un trocito de hilo, con la dirección de la corriente.", "Cada trocito crea un poco de campo y se suman todos.")],
  [d("fraccion", "¿Y un arco cualquiera?", "Es la fracción θ/2π de una espira completa.", "Con θ en radianes: media vuelta es π.")],
  [d("recto", "¿Por qué el tramo recto no cuenta?", "Porque dl y el vector hacia O son paralelos.", "El producto vectorial de dos vectores paralelos es cero.")],
  [d("signo", "¿Cuándo resto?", "Cuando un arco gira en sentido horario alrededor de O y el otro no.", "Mira cada arco por separado con la mano derecha.")],
  [d("pista", "Dame una pista", "El arco grande crea menos campo que el pequeño.", "Decide primero si los dos campos se suman o se restan.")],
];
export const E04_DOUBTS: Pages = [
  [d("curva", "¿Qué curva elijo?", "Una circunferencia centrada en el eje, que pase por tu punto.", "En ella B es tangente y vale lo mismo en todas partes.")],
  [d("area", "¿Por qué r² entre a²?", "La corriente se reparte por la sección, así que va con el área.", "El área encerrada es πr² de un total de πa².")],
  [d("fuera", "¿La capa crea campo dentro de ella?", "No: una curva interior no encierra su corriente.", "Por eso entre los dos conductores solo cuenta el de dentro.")],
  [d("signo", "¿Qué signo lleva cada corriente?", "Las de un sentido suman y las del contrario restan.", "Se elige como positiva la del conductor interior.")],
  [d("pista", "Dame una pista", "Entre los dos conductores la curva solo encierra la corriente interior.", "Allí B cae como 1/r.")],
];
export const E05_DOUBTS: Pages = [
  [d("fuera", "¿Por qué fuera no hay campo?", "En un solenoide muy largo las aportaciones de fuera se cancelan.", "Es la aproximación ideal: largo frente a su radio.")],
  [d("r", "¿Dentro del toroide B es uniforme?", "No: cae como 1/r desde la cara interior a la exterior.", "Por eso el flujo se calcula integrando.")],
  [d("n", "¿Por qué multiplico el flujo por N?", "Porque el mismo flujo atraviesa las N espiras.", "L es el flujo total entre la corriente.")],
  [d("cual", "¿n o N?", "n son espiras por metro; N son las espiras totales.", "En un solenoide, n = N/ℓ.")],
  [d("pista", "Dame una pista", "Solo hay campo dentro del núcleo, entre los dos radios.", "Compara 1/r con su valor en r = 2.")],
];
export const E06_DOUBTS: Pages = [
  [d("regla", "¿No se atraen los contrarios?", "Con cargas sí, pero con corrientes es al revés.", "Corrientes del mismo sentido se atraen; contrarias, se repelen.")],
  [d("vector", "¿Cómo sumo varias fuerzas?", "Como vectores: una por cada hilo vecino.", "Cada fuerza va en la línea que une los dos hilos.")],
  [d("lados", "¿Y los lados perpendiculares de la espira?", "Sus fuerzas son iguales y opuestas: se anulan.", "Solo quedan los dos lados paralelos al hilo.")],
  [d("longitud", "¿Fuerza o fuerza por metro?", "Con hilos muy largos solo tiene sentido por unidad de longitud.", "Para un tramo de longitud ℓ se multiplica por ℓ.")],
  [d("pista", "Dame una pista", "Decide si cada hilo atrae o repele al 2.", "Las dos fuerzas tienen el mismo módulo.")],
];
