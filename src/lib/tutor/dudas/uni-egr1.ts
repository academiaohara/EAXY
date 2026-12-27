import { dudasExtra } from "@/components/lesson/notebook/uni-extra/ejercicios";
import { EJ_EGR } from "@/components/lesson/notebook/uni-extra/ej-egr";
/** Dudas de los ejercicios del tema 1 de Expresión Gráfica: una por paso. */
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

const COURSE = "Ingeniería; Expresión Gráfica";
type D = [string, string[], string];
const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uegr1-${slug}`, setId: "egr1-ejercicios", index, course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const steps = pasos.map((say): DoubtStep => ({ say }));
    const doubt: Doubt = { id: `uegr1-${slug}-${k + 1}`, question, steps, result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_EGR1: ExerciseDoubts[] = [
  ejercicio(0, "tramos", [
    ["¿Por qué subimos B′ si B está «menos» alejado?", ["En la planta medimos el alejamiento hacia abajo.", "Si hay menos, nos quedamos más arriba."], "Menos alejamiento es subir en la planta."],
    ["¿Cómo sé la altura de C″?", ["Nos dicen que BC es horizontal.", "Sabemos que todos sus puntos tienen la cota de B."], "C″ está a la altura de B″."],
    ["¿Hace falta saber dónde está la línea de tierra?", ["Usamos el nivel de A′ como referencia."], "No: comparamos con un punto conocido."],
    ["¿Por qué no mido BC en el alzado?", ["En el alzado solo vemos los 30 mm de lado.", "Perdemos los 22 mm que avanza en profundidad."], "La planta sí lo recoge todo, porque BC es horizontal."],
  ]),
  ejercicio(1, "chapa", [
    ["¿Por qué trazamos las diagonales?", ["Tomamos dos rectas del plano que se cortan.", "Su cruce nos da un punto común a las dos."], "O nos permite pasar de una vista a otra."],
    ["¿Por qué O″ está en A″C″ y no en otro sitio?", ["Sabemos que O pertenece a la diagonal AC.", "Conservamos esa pertenencia en el alzado."], "Basta subir la referencia."],
    ["¿Por qué prolongamos B″O″?", ["Sabemos que D está en la diagonal BD, al otro lado de O."], "Alargamos hasta encontrar la referencia de D."],
    ["¿No puedo poner D″ a ojo?", ["Si lo ponemos a ojo, la chapa deja de ser plana."], "Lo fijamos con la recta y la referencia."],
    ["¿Cómo compruebo que está bien?", ["Comprobamos que las diagonales del alzado se cortan en O″, bajo la misma referencia que O′."], "Si coinciden en vertical, la chapa es plana."],
  ]),
  ejercicio(2, "rectas", [
    ["¿Por qué empiezo por el alzado?", ["Una horizontal tiene una sola cota, así que la dibujamos plana sin calcular."], "El alzado es el dato seguro."],
    ["¿En qué lado cae H′?", ["H″ está sobre A″B″, así que lo bajamos a A′B′."], "Al mismo lado, nunca a otro."],
    ["¿Por qué la frontal empieza en la planta?", ["Tiene un solo alejamiento: la vemos plana desde arriba."], "Es la construcción inversa de la horizontal."],
    ["¿Qué vista mide la frontal?", ["Como es paralela al frente, la vemos sin acortar en el alzado."], "A″F″ está en verdadera magnitud."],
  ]),
  ejercicio(3, "tetraedro", [
    ["¿Cómo sé que el contorno se ve?", ["Por fuera del contorno no tenemos nada que lo tape."], "Solo dudamos de lo que queda dentro."],
    ["¿Por qué dos puntos en un cruce?", ["Sabemos que en el espacio las aristas no se tocan.", "Vemos dos puntos, uno detrás de otro."], "Comparamos sus alturas."],
    ["¿Se oculta toda la arista?", ["Sus extremos están en el contorno.", "Como solo cruzamos una arista, la tapa entera."], "Sí, de vértice a vértice."],
    ["¿Qué miro para el alzado?", ["Miramos de frente, así que comparamos alejamientos en la planta."], "Manda el que está más abajo en planta."],
    ["¿No debería ocultarse la misma que antes?", ["Decidimos cada vista por separado."], "Aquí salen aristas distintas, y es correcto."],
  ]),
  ejercicio(4, "cable", [
    ["¿Qué es eso de meter r en un plano?", ["Imaginamos una pared que contiene a r y vemos de perfil desde el frente."], "En alzado la pared es la propia r″."],
    ["¿Por qué bajo 1 y 2?", ["Necesitamos en la planta la recta que la pared corta en la placa."], "Con 1′ y 2′ ya la tenemos."],
    ["¿Por qué ese cruce es la solución?", ["Tenemos 1′2′ en la placa y en la pared, igual que r.", "Donde se cortan, tenemos un punto de r y de la placa."], "Ese punto es I."],
    ["¿Cómo decido qué tramo va a trazos?", ["Comparamos en el borde AB los alejamientos de la recta y del borde."], "La recta tiene menos: va detrás."],
    ["¿Puede cambiar respecto del alzado?", ["Volvemos a comparar, ahora con cotas."], "Sí: cada vista tiene su propia visibilidad."],
  ]),
  ejercicio(5, "chapas", [
    ["¿Por qué empiezo por un lado?", ["Cortamos un lado de una chapa con el plano de la otra: es el problema de recta y plano."], "Ya lo sabemos hacer."],
    ["¿Dónde queda I″?", ["Subimos I′ con su referencia hasta D″E″."], "En las dos vistas alineado."],
    ["¿Por qué hace falta otro punto?", ["Con un punto no fijamos una recta."], "Necesitamos I y J."],
    ["¿Se prolonga IJ?", ["La dibujamos solo donde las dos chapas existen."], "De I a J."],
  ]),
  ejercicio(6, "tolva", [
    ["¿Por qué salen cuatro puntos?", ["Vemos que el plano corta las cuatro aristas que suben a V."], "Uno por arista."],
    ["¿Puedo bajarlos a cualquier línea?", ["Cada punto es de una arista concreta: lo bajamos a la suya."], "1 a AV, 2 a BV."],
    ["¿Y si una arista fuera vertical en la planta?", ["La referencia no cortaría en un solo punto y tendríamos que usar otra construcción."], "Aquí ninguna lo es."],
    ["¿En qué orden uno?", ["Seguimos el orden de las caras: vecinos con vecinos."], "1, 2, 3, 4 y de vuelta a 1."],
  ]),
  ejercicio(7, "tuberia", [
    ["¿Por qué aquí no hay plano auxiliar?", ["Las caras ya se nos ven como líneas en la planta."], "Leemos el corte directamente."],
    ["¿Cómo sé que están dentro de la altura?", ["Comprobamos en el alzado que I″ y J″ quedan entre las dos bases."], "Si no, la recta saldría por una base."],
    ["¿Por qué va a trazos?", ["No vemos lo que está dentro de un cuerpo opaco."], "De I a J."],
    ["¿Y el tramo exterior del alzado?", ["Las caras de entrada y salida las tenemos delante."], "Fuera de IJ, línea continua."],
  ]),
  ...dudasExtra(EJ_EGR, "egr1-ejercicios", 8, "Ingeniería; Expresión Gráfica"),
];
