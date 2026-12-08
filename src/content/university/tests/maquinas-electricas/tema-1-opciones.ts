import type { OptionWhy } from "../types";

/** «¿por qué no?» de las opciones que no valen del test del tema 1 (transformadores), en el orden de `options`. */
export const OPCIONES_TEMA_1: Record<string, OptionWhy> = {
  "t1-frecuencia": [
    "La tensión fija el producto f · Φ, no el flujo solo. Si la frecuencia baja con la misma tensión, el flujo tiene que subir.",
    "Es al revés: el flujo va como 1/f. Con 40 Hz en vez de 50 Hz sube un 25 %, no baja.",
    null,
    "El flujo del núcleo lo fijan la tensión y la frecuencia. La carga apenas lo cambia.",
  ],
  "t1-ferromagnetico": [
    "El núcleo no aísla nada: es metal. El aislamiento entre primario y secundario lo dan los barnices, papeles y aceite de las bobinas. El núcleo solo lleva flujo de una a otra.",
    null,
    "Las pérdidas en el cobre dependen de la resistencia de los devanados y de la corriente de carga. El núcleo de hierro añade pérdidas propias, las del hierro, no quita las del cobre.",
    "La tensión de cortocircuito sale de la resistencia y la reactancia de dispersión de los devanados. No es para lo que se elige el material del núcleo.",
  ],
  "t1-conexion": [
    "Con carga o sin ella, el flujo de régimen lo fija la tensión. El pico de conexión viene del flujo del núcleo, no de la carga.",
    "Una red débil limita algo el pico, no lo agranda. Lo que decide el pico es el instante del cierre y el flujo remanente.",
    "Es el mejor instante: ahí el flujo de régimen vale cero, el flujo arranca donde debe y no hay pico.",
    null,
  ],
  "t1-vacio": [
    null,
    "En vacío la corriente es muy pequeña, así que las pérdidas en el cobre son despreciables. Esas se miden en el ensayo de cortocircuito.",
    "La tensión de cortocircuito se mide en el ensayo de cortocircuito, con el secundario en corto y corriente nominal.",
    "Las resistencias de los devanados salen del ensayo de cortocircuito (o de medirlas en continua), no del de vacío.",
  ],
  "t1-cortocircuito": [
    "En el ensayo de cortocircuito el secundario está en corto, no abierto. Con el secundario abierto es el ensayo de vacío.",
    null,
    "Se hace a la frecuencia nominal. Lo que se reduce es la tensión, no la frecuencia.",
    "Con la tensión tan baja el flujo es pequeño: el núcleo está lejos de saturarse.",
  ],
  "t1-laminado": [
    "La histéresis depende del material, por eso se usa acero al silicio de grano orientado. El laminado no la cambia.",
    "La permeabilidad la da el material. Las capas de aislante entre chapas, si acaso, la bajan un poco.",
    null,
    "El flujo de dispersión se cierra por el aire, fuera del núcleo. Depende de cómo se colocan los devanados, no de las chapas.",
  ],
  "t1-ferranti": [
    "Las pérdidas en el hierro casi no cambian con la carga y no suben la tensión.",
    "La relación de transformación es la de espiras: no depende de la carga.",
    "La corriente de vacío no se anula con carga, y aunque lo hiciera no subiría la tensión del secundario.",
    null,
  ],
  "t1-dispersion": [
    null,
    "Al revés: la reactancia de dispersión frena la corriente. A más dispersión, menos corriente de cortocircuito.",
    "Sí influye: da la reactancia de cortocircuito, que limita la corriente de corto y hace caer la tensión en carga.",
    "Las pérdidas en el hierro las da el flujo principal, el que va por el núcleo. La dispersión va por el aire.",
  ],
  "t1-toma": [
    "Con menos espiras en alta, cada espira aguanta más tensión: el flujo sube más todavía y el secundario se pasa más.",
    null,
    "La central es la nominal. Con más tensión de red el flujo y la tensión del secundario se pasarían.",
    "Las tomas van en el lado de alta, donde la corriente es menor y es más fácil cambiarlas.",
  ],
  "t1-rend-max": [
    "A plena carga las pérdidas en el cobre suelen ser mayores que las del hierro, así que el rendimiento ya ha empezado a bajar.",
    "En vacío no da potencia útil y hay pérdidas en el hierro: el rendimiento es cero.",
    null,
    "El factor de potencia cambia el valor del rendimiento, pero no la carga a la que es máximo.",
  ],
  "t1-perdidas-fijas": [
    "Las del cobre van con el cuadrado de la corriente: dependen mucho de la carga.",
    null,
    "Las del hierro dependen de la tensión y la frecuencia, que no cambian con la carga.",
    "Solo las del hierro son fijas. Las del cobre crecen con la carga.",
  ],
  "t1-bobina-triangulo": [
    "En triángulo, la corriente de línea es la suma de las de dos bobinas: cada bobina lleva menos que la línea.",
    "Eso pasa al revés: es la línea la que lleva raíz de tres veces la corriente de cada bobina.",
    "En vacío también circula la corriente de vacío, pequeña pero no nula.",
    null,
  ],
  "t1-paralelo-reparto": [
    "La potencia no decide el reparto proporcional: lo decide la tensión de cortocircuito.",
    null,
    "El de mayor tensión de cortocircuito tiene más impedancia en proporción y se carga menos.",
    "Solo se reparten por igual, en proporción a su potencia, si tienen la misma tensión de cortocircuito.",
  ],
  "t1-pu": [
    null,
    "Al pasar de un lado al otro, la impedancia y la base cambian con el mismo factor, la relación al cuadrado. El cociente no cambia.",
    "La impedancia de cortocircuito es del transformador, no de lo que se le conecta.",
    "Vale lo que diga la tensión de cortocircuito, por ejemplo 0,06. Lo que vale 1 son la tensión y la corriente nominales.",
  ],
  "t1-altitud": [
    "En altura el aire es menos denso y se lleva menos calor, aunque esté más frío. Admite menos carga, no más.",
    "La potencia nominal vale para las condiciones de la norma. Por encima de 1 000 m hay que reducirla.",
    null,
    "La tensión de cortocircuito depende de los devanados, no del aire de alrededor.",
  ],
  "t1-onaf": [
    "La potencia mayor solo vale con los ventiladores en marcha: sin ellos se calentaría por encima de lo permitido.",
    null,
    "Sin ventiladores no hay ventilación forzada, pero el rendimiento no mejora: lo que importa es que se calienta más.",
    "No se desconecta solo: hay que bajarle la carga, a mano o con las protecciones térmicas.",
  ],
  "t1-indice": [
    "Las espiras no aparecen en el grupo de conexión: van en la relación de transformación de la placa.",
    null,
    "La relación de transformación se da aparte, como cociente de tensiones.",
    "La tensión de cortocircuito se da aparte, en %. El número del grupo es un ángulo.",
  ],
  "t1-paralelo-indice": [
    "Pueden tener distinta potencia, mientras no sea muy distinta: se reparten la carga según su tensión de cortocircuito.",
    "La refrigeración no influye en cómo se reparten la carga ni en las corrientes entre ellos.",
    "Conviene que sean parecidas, para repartir bien la carga, pero no hace falta que sean exactamente iguales.",
    null,
  ],
  "t1-dyn": [
    "El triángulo no tiene neutro: el neutro sale de la estrella, en el lado de baja.",
    "Las pérdidas dependen del diseño del núcleo y de los devanados, no de la conexión.",
    null,
    "El índice de Dyn suele ser 11 (o 5), no 0. Y el índice no es lo que la hace útil.",
  ],
  "t1-zigzag": [
    null,
    "El zigzag gasta más cobre: cada fase va repartida en dos columnas y necesita unas 1,15 veces más espiras.",
    "La dispersión depende de la geometría de los devanados. El zigzag no la elimina.",
    "Para el paralelo hace falta el mismo índice horario, sea cual sea la conexión. El zigzag no lo evita.",
  ],
  "t1-banco-v": [
    "Con dos bobinas en V, cada una tendría que llevar más de su corriente nominal: se sobrecargarían.",
    "No es la mitad de 300. En V cada bobina lleva la corriente de línea, y se llega a raíz de tres por 100.",
    null,
    "Eso es lo que da el banco completo. Con un transformador menos no se puede llegar.",
  ],
  "t1-auto": [
    "Al contrario: comparte devanado entre los dos lados, así que no los aísla.",
    null,
    "Tiene menos impedancia de cortocircuito, por eso las corrientes de corto son mayores.",
    "Compensa justo al revés: cuanto más parecidas son las tensiones, más cobre se ahorra.",
  ],
};
