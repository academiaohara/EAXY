import type { NotebookDoubt } from "../tutor";

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const D01_DOUBTS: Pages = [
  [d("kelvin", "¿Por qué no valen los °C?", "La ecuación cuenta la temperatura desde el cero absoluto.", "Con 0 °C saldría un volumen nulo, y no es así: son 273 K.")],
  [d("constante", "¿Y si la temperatura no cambia?", "Se tacha T a los dos lados.", "Queda P por V constante: es la ley de Boyle.")],
  [d("real", "¿Cuándo deja de servir?", "Cuando las moléculas están cerca y se atraen.", "A temperatura alta y presión baja es cuando mejor se cumple.")],
  [d("cual", "¿Qué forma uso?", "Cuenta los estados del gas.", "Uno solo: la ecuación completa. Dos: el cociente entre ellos.")],
  [d("pista1", "No sé por dónde empezar", "Mira qué se mantiene constante.", "Si P y n no cambian, V y T crecen en la misma proporción.")],
];

export const D02_DOUBTS: Pages = [
  [d("solo", "¿Ocupa A todo el recipiente?", "Sí: cada gas ocupa el volumen entero.", "Por eso en su presión parcial se usa el volumen total.")],
  [d("vol", "¿Porcentaje en volumen o en masa?", "En volumen va con los moles; en masa, con los gramos.", "Dos gases con los mismos moles pesan distinto si su masa molar es distinta.")],
  [d("llave", "¿Y si las temperaturas son distintas?", "Entonces cuenta los moles de cada recipiente y aplica la ecuación al volumen total.", "La fórmula corta solo vale a temperatura constante.")],
  [d("suma", "¿Cómo compruebo el resultado?", "Las parciales deben sumar la total.", "Y las fracciones molares deben sumar 1.")],
  [d("pista2", "¿Sobre qué se calcula la fracción?", "Sobre todos los moles que hay.", "El total incluye los de A y los de B.")],
];

export const D03_DOUBTS: Pages = [
  [d("secar", "¿De dónde sale el vapor?", "Del agua de la cuba.", "El gas está en contacto con el líquido y este se evapora hasta saturarlo.")],
  [d("orden", "¿Resto presiones o moles?", "Presiones, antes de calcular nada.", "Los dos gases comparten volumen y temperatura.")],
  [d("volumen", "¿Cambia la presión de vapor si hay más agua?", "No.", "Solo depende de la temperatura mientras quede líquido.")],
  [d("secado", "¿Y si luego secan el gas?", "La masa que pesan es solo la del gas.", "Los moles se siguen calculando con la presión sin el agua.")],
];

export const D04_DOUBTS: Pages = [
  [d("tope", "¿Puede pasar del tope?", "En equilibrio no.", "Lo que sobra condensa hasta que la presión vuelve a la de vapor.")],
  [d("cien", "¿Puede salir más de 100 %?", "No.", "Si te sale, hay líquido y el grado es exactamente 100 %.")],
  [d("liquido", "¿Y si ya había líquido?", "Al expandir se evapora parte.", "Mientras quede una gota, la presión sigue siendo la de vapor.")],
  [d("primero", "¿Siempre hago la prueba?", "Siempre que no sepas si hay líquido.", "Es una línea de cuentas y evita el error.")],
  [d("pista4", "No sé qué volumen poner", "Piensa cuánto tiene que crecer la presión.", "Sin líquido, presión por volumen no cambia.")],
];

export const D05_DOUBTS: Pages = [
  [d("total", "¿La presión total también se duplica?", "Solo mientras no condense nada.", "Después la parte del vapor ya no crece.")],
  [d("puente", "¿Por qué no uso el vapor para enlazar?", "Porque parte se va al líquido.", "Sus moles en el gas cambian.")],
  [d("volliq", "¿El líquido quita volumen al gas?", "Muy poco: se desprecia.", "Un mol de vapor ocupa litros; como líquido, unos mililitros.")],
  [d("demostrar", "¿Cómo demuestro que condensa?", "Compara los moles que había con los que caben.", "Si caben menos, la diferencia es líquido.")],
  [d("pista5", "¿Cuánto vapor cabe?", "La presión de vapor por el volumen.", "Tiene que caber justo la mitad de lo que había.")],
];
