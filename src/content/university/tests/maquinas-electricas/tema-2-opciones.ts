import type { OptionWhy } from "../types";

/** «¿por qué no?» de las opciones que no valen del test del tema 2 (generadores síncronos), en el orden de `options`. */
export const OPCIONES_TEMA_2: Record<string, OptionWhy> = {
  "t2-velocidad": [
    "3 000 r/min es la velocidad de una máquina de 2 polos. Con 24 polos gira mucho más despacio.",
    null,
    "Sale de dividir entre 24 donde va el número de pares de polos. 24 polos son 12 pares.",
    "Es la velocidad de 12 polos: se ha tomado el número de pares como si fuera el de polos.",
  ],
  "t2-turbo": [
    null,
    "La excitación hace falta igual: sin corriente en el rotor no hay campo.",
    "Al revés: las turbinas de vapor y de gas giran muy deprisa, a 3 000 o 1 500 r/min.",
    "Con turbinas rápidas bastan 2 o 4 polos. Los muchos polos son de las máquinas lentas, como las hidráulicas.",
  ],
  "t2-fasorial": [
    "La rama magnetizante en paralelo es del transformador. En la síncrona el campo lo pone el rotor.",
    "La corriente del inducido sale hacia la red pasando por la reactancia síncrona: va en serie, no en paralelo.",
    "La resistencia del inducido es pequeña y muchas veces se desprecia. Faltan lo que manda: E_0 y la reactancia síncrona.",
    null,
  ],
  "t2-cede-q": [
    null,
    "No basta con comparar E_0 y U: lo que cuenta es E_0 · cos δ. Y si es menor que U, la máquina absorbe reactiva.",
    "Pasar de 90° es perder el sincronismo. No tiene que ver con ceder reactiva.",
    "Subexcitado, el generador absorbe reactiva de la red.",
  ],
  "t2-excitacion": [
    "La activa la da la turbina. Si no se toca la turbina, la activa no cambia.",
    "La frecuencia la impone la red de potencia infinita: el generador no la puede mover.",
    null,
    "Al revés: con más excitación sube E_0 y se cede más reactiva.",
  ],
  "t2-mas-p": [
    "La excitación cambia la reactiva, no la activa.",
    null,
    "La red de potencia infinita impone la frecuencia: el generador no la puede subir.",
    "Bajar la excitación cambia la reactiva y acerca al límite de estabilidad. La activa sigue igual.",
  ],
  "t2-regulador": [
    "La admisión de la turbina la mueve el regulador de velocidad, que controla la activa y la frecuencia.",
    "La frecuencia la controla el regulador de velocidad, a través de la turbina.",
    "Las tomas del transformador las mueve su propio regulador, no el del alternador.",
    null,
  ],
  "t2-sobreexcitado": [
    null,
    "En régimen permanente por el amortiguador no circula corriente: no se calienta.",
    "La reactiva sí calienta: es corriente, y la corriente da pérdidas en el cobre.",
    "La excitatriz da la corriente del rotor, pero quien la lleva y se calienta es el devanado del rotor.",
  ],
  "t2-trafo": [
    "El transformador consume reactiva en su reactancia de dispersión. El generador tiene que dar además esa reactiva.",
    "Si absorbiera reactiva, en el punto de conexión se absorbería todavía más: no saldría factor de potencia 1.",
    null,
    "Para ceder reactiva, el generador necesita más tensión en bornes que la red, no menos.",
  ],
  "t2-limite": [
    "A 45° la potencia todavía sube con el ángulo: la máquina es estable, no está en el límite.",
    null,
    "A 180° la potencia vuelve a cero. El sincronismo se ha perdido mucho antes, al pasar de 90°.",
    "A 30° hay mucho margen: la potencia sigue subiendo con el ángulo hasta 90°.",
  ],
  "t2-motor": [
    "E_0 por delante de U es funcionar como generador: la máquina entrega potencia.",
    "Con el ángulo en 0 la máquina no da ni toma potencia activa: está en vacío.",
    null,
    "E_0 la da la excitación del rotor: no se anula por funcionar como motor.",
  ],
  "t2-subexcitar": [
    "Al revés: baja E_0 y con ella la potencia máxima, así que el margen se estrecha.",
    "Subexcitado, el generador absorbe reactiva de la red.",
    "Cambian la reactiva y la potencia máxima, aunque la activa siga igual.",
    null,
  ],
  "t2-macizo": [
    "El estátor ve un flujo alterno: macizo, las corrientes de Foucault lo calentarían mucho. Va de chapas.",
    "El estátor no puede: ve flujo alterno y tiene que ir de chapas.",
    null,
    "El rotor sí puede: ve un flujo fijo, que gira con él, y casi no tiene pérdidas en el hierro.",
  ],
  "t2-onda-salientes": [
    null,
    "Eso se hace en los rotores cilíndricos. En los polos salientes la excitación va concentrada en cada polo.",
    "Subir la excitación cambia el tamaño de la onda, no su forma.",
    "El amortiguador frena las oscilaciones. No da forma a la onda del campo.",
  ],
  "t2-onda-cilindrico": [
    "Los grandes alternadores no usan imanes: se excitan con corriente para poder regular la tensión y la reactiva.",
    null,
    "Las zapatas son de los polos salientes. El rotor cilíndrico no tiene.",
    "La pregunta dice que el entrehierro es constante: aquí la forma la da el reparto del devanado.",
  ],
  "t2-pendulares": [
    "Aparecen siempre que cambia la carga. El amortiguador no las crea: las frena.",
    null,
    "El amortiguador las frena: da un par en contra de la diferencia de velocidad.",
    "Aparecen en generadores y en motores: cualquier síncrona oscila cuando le cambia la carga.",
  ],
  "t2-par-amortiguador": [
    "La excitación da el par síncrono, no el del amortiguador.",
    "El ángulo de carga da el par síncrono. El amortiguador solo actúa cuando la velocidad se separa del sincronismo.",
    null,
    "El amortiguador trabaja como la jaula de un motor de inducción: su par va con el deslizamiento, no con la tensión.",
  ],
  "t2-amortiguador-regimen": [
    null,
    "En sincronismo el amortiguador gira con el campo: no ve flujo variable y no se induce corriente en él.",
    "La excitación va por su propio devanado del rotor. El amortiguador no la lleva.",
    "La reactiva va por el inducido, en el estátor.",
  ],
  "t2-amortiguador-cuando": [
    "En régimen permanente equilibrado el campo gira con el rotor: en la jaula no se induce nada.",
    null,
    "La excitación cambia el flujo, no su velocidad: sobreexcitada, el campo sigue girando con el rotor.",
    "En vacío y en sincronismo el campo también gira con el rotor: la jaula no trabaja.",
  ],
  "t2-cortocircuito": [
    "La resistencia del inducido es pequeña. Lo que limita la corriente es la reactancia síncrona.",
    "Se ensaya a la velocidad nominal. Además, la corriente de corto casi no depende de la velocidad: E_0 y la reactancia crecen a la par.",
    "La excitación es continua.",
    null,
  ],
  "t2-potier": [
    "La de cortocircuito da la reactancia síncrona no saturada. Potier necesita la característica reactiva.",
    "La curva de potencia y ángulo es del funcionamiento en red. No sale de los ensayos que usa Potier.",
    "Las curvas en V relacionan la corriente del inducido con la excitación, a potencia fija. No son el triángulo de Potier.",
    null,
  ],
  "t2-potier-obtiene": [
    "La síncrona no saturada sale de la curva de vacío y la de cortocircuito, en su zona recta.",
    null,
    "El ángulo de carga depende del punto de trabajo, no de un ensayo con carga inductiva pura.",
    "Las pérdidas en el hierro se miden en vacío, con potencia, no salen de estas curvas.",
  ],
  "t2-tamano": [
    "Tiene más polos, pero es más grande: necesita más par para la misma potencia.",
    "Para la misma potencia, girar despacio pide más par, y el par pide tamaño.",
    null,
    "Girar despacio lo hace más grande, no más pequeño: la potencia es el par por la velocidad.",
  ],
};
