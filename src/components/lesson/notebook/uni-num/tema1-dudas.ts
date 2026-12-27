import type { NotebookDoubt } from "../tutor";

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const A01_DOUBTS: Pages = [
  [d("signo", "¿El error puede ser negativo?", "No: se toma el valor absoluto.", "Solo importa a qué distancia queda la aproximación, no por qué lado.")],
  [d("media", "¿Por qué media unidad?", "Porque al redondear se elige el número escrito más cercano.", "Si x se alejara más de 0,05 de 2,1, quedaría más cerca de 2,0 o de 2,2.")],
  [d("exacta", "¿Aproximar es hacerlo mal?", "No, si sabes cuánto puede fallar.", "Un resultado numérico va siempre acompañado de su error.")],
  [d("cerca", "¿Puedo dividir entre a?", "Como estimación sí, pero la cota segura usa |a| − δ.", "El valor exacto podría ser algo menor que a, y entonces el cociente sería mayor.")],
];

export const A02_DOUBTS: Pages = [
  [d("resta", "¿Al restar no se compensan?", "Podrían, pero la cota mira el peor caso.", "Uno puede estar pasado y el otro corto, y entonces en la resta se acumulan.")],
  [d("esquina", "¿Por qué se tira la esquina?", "Porque es el producto de dos cosas pequeñas.", "Si cada dato falla un 1 %, la esquina es un 0,01 %.")],
  [d("centro", "¿Por qué no es simétrico?", "Porque dividir no es lineal.", "Bajar el denominador sube más el cociente de lo que subirlo lo baja.")],
  [d("negativos", "¿Y si algún dato es negativo?", "Busca igual el menor y el mayor cociente posibles.", "Con datos positivos están en las esquinas que se escriben aquí; con otros signos cambian de esquina.")],
];

export const A03_DOUBTS: Pages = [
  [d("cero", "¿Cuentan los ceros de delante?", "No: la mantisa empieza en la primera cifra no nula.", "0,00482 es 4,82 · 10⁻³: tres cifras.")],
  [d("cinco", "¿Y si sobra justo un 5?", "Se redondea hacia arriba.", "Es el convenio que se usa en este curso.")],
  [d("potencia", "¿Por qué cambia el paso en 1000?", "Porque el exponente pasa de 2 a 3 y la última cifra vale diez veces más.", "Antes la última cifra son décimas; después, unidades.")],
  [d("abierto", "¿Por qué el extremo derecho va abierto?", "Porque el punto medio se redondea hacia arriba.", "Ese número ya pertenece al vecino siguiente.")],
];

export const A04_DOUBTS: Pages = [
  [d("datos", "¿También se redondean los datos?", "Sí, antes de la primera operación.", "La máquina no puede guardar más de k cifras, ni siquiera de un dato.")],
  [d("columna", "¿Contra qué se compara el error?", "Contra la columna con todas las cifras.", "Hace de valor exacto.")],
  [d("asoc", "¿No daba igual el orden al sumar?", "Con números exactos sí; redondeando, no.", "Cada redondeo intermedio depende de lo que se lleve sumado.")],
  [d("cual", "¿Qué entrego?", "La tabla entera y un comentario.", "El comentario señala la operación donde crece el error.")],
  [d("pista", "Dame una pista", "Piensa cuál es el sumando que se traga a los demás.", "Ese conviene que llegue cuando los otros ya se han juntado.")],
];

export const A05_DOUBTS: Pages = [
  [d("siempre", "¿Toda resta es peligrosa?", "No, solo si los dos números son casi iguales.", "3,5 − 1,2 no pierde ninguna cifra importante.")],
  [d("producto", "¿De dónde sale x₁x₂ = c/a?", "De factorizar el polinomio.", "a(x − x₁)(x − x₂) tiene término independiente a·x₁·x₂, que debe ser c.")],
  [d("cubica", "¿Sirve el conjugado con raíces cúbicas?", "Se puede con a³ − b³, pero Taylor suele ser más corto.", "Y además Taylor te deja acotar el error.")],
  [d("justificar", "¿Qué tipo de error queda al usar Taylor?", "Error de truncamiento.", "Aparece por cortar la serie, aunque se calculara con infinitas cifras.")],
];
