import { dudasExtra } from "@/components/lesson/notebook/uni-extra/ejercicios";
import { EJ_EGR } from "@/components/lesson/notebook/uni-extra/ej-egr";
import type { Doubt, ExerciseDoubts } from "../doubts";

const COURSE = "Ingeniería; Expresión Gráfica";
/** [pregunta, frases, conclusión] */
type D = [string, string[], string];
const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uegr7-${slug}`, setId: "egr7-ejercicios", index, course: COURSE,
  sections: dudas.map(([question, frases, result], k) => {
    const doubt: Doubt = { id: `uegr7-${slug}-${k + 1}`, question, steps: frases.map((say) => ({ say })), result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_EGR7: ExerciseDoubts[] = [
  ejercicio(0, "tensor", [
    ["¿Cómo sé que las dos zonas son una pieza?", ["Comparamos la inclinación y la separación del rayado.", "Vemos además que están a la misma distancia del eje, una arriba y otra abajo."], "Es una sola pieza de revolución."],
    ["¿No debería rayarse el eje?", ["Lo dejamos entero porque el plano lo recorre a lo largo."], "Los ejes no se cortan longitudinalmente."],
    ["¿Para qué sirve el casquillo?", ["Ponemos un material de poco rozamiento entre la polea y el eje."], "Cuando se desgasta, cambiamos el casquillo y no la polea."],
    ["¿Qué pieza gira?", ["Nos fijamos en que la polea no toca el soporte ni la arandela."], "Gira la polea; el eje queda apretado."],
    ["¿La tuerca no aprieta la polea?", ["Vemos que la arandela apoya en el casquillo, que es algo más largo que la polea."], "Aprieta el casquillo y la polea queda libre."],
  ]),
  ejercicio(1, "ciego", [
    ["¿De dónde sale el 6,75?", ["Restamos el paso al diámetro de la rosca."], "Es la broca que deja material para tallar los filetes."],
    ["¿Por qué no rosco hasta el fondo?", ["Necesitamos sitio para la punta del macho y para la viruta."], "La rosca útil es siempre menor que el taladro."],
    ["¿Por qué el rayado cruza la línea fina?", ["Pensamos que entre el taladro y la línea fina todavía hay material."], "Solo el hueco del taladro queda en blanco."],
    ["¿Y la profundidad de la punta?", ["La dejamos sin cota porque la fija la propia broca."], "Se acota la parte cilíndrica."],
  ]),
  ejercicio(2, "largo", [
    ["¿Cuenta la cabeza?", ["Medimos desde la cara que apoya."], "No: el largo de un tornillo de cabeza hexagonal es bajo la cabeza."],
    ["¿Y si no hubiera arandela?", ["Quitamos sus 2 mm de la suma o dejamos que el tornillo entre 2 mm más."], "El largo se elige sumando lo que atraviesa."],
    ["¿Qué pasa si entra más que la rosca?", ["Nos quedaríamos sin rosca antes de apretar."], "La cabeza no llegaría a sujetar la chapa."],
    ["¿Puedo poner 32?", ["Elegimos un largo de catálogo, y 30 lo es."], "Usamos 30, que cumple la condición."],
  ]),
  ejercicio(3, "elementos", [
    ["¿Qué son los tres números?", ["Leemos diámetro interior, exterior y ancho."], "Con ellos elegimos el rodamiento en catálogo."],
    ["¿Por qué hace falta el anillo?", ["Sin él no sujetamos el aro interior por la izquierda."], "Impide que el eje o el rodamiento se desplacen."],
    ["¿De dónde salen 6 y 3,5?", ["Los da el enunciado: los tomamos de la tabla de lengüetas según el diámetro del eje."], "Para ejes de más de 17 y hasta 22 mm es 6 por 6."],
    ["¿Por qué se acota 22,8?", ["Podemos medirlo con un calibre, desde el fondo del chavetero hasta el lado contrario."], "La profundidad suelta no se puede medir bien."],
  ]),
  ejercicio(4, "tapa", [
    ["¿Dónde acaba la tapa?", ["Miramos dónde cambia el rayado."], "En la cara donde apoya la camisa y en el centrador que entra en ella."],
    ["¿Qué hago con lo que tapaba el vástago?", ["Completamos las aristas del agujero, que ahora se ven."], "La pieza se dibuja como si estuviera sola."],
    ["¿Por qué se ven dos taladros y no cuatro?", ["Cortamos con un plano que pasa por dos de ellos."], "Los otros dos se definen en la vista de lado."],
    ["¿Hace falta la vista de lado?", ["Sin ella no sabemos cuántos taladros hay ni cómo se reparten."], "Sí, por los taladros."],
    ["¿Por qué h6 es minúscula si es la tapa?", ["Miramos la superficie: el centrador entra en la camisa y hace de eje."], "Lo que entra va en minúscula; lo que recibe, en mayúscula."],
  ]),
  ejercicio(5, "rueda", [
    ["¿El primitivo se ve en la pieza?", ["No lo vemos: es una circunferencia teórica."], "Por eso va a trazo y punto."],
    ["¿Por qué sumo 2 al número de dientes?", ["Sumamos un módulo por cada lado del diámetro."], "El exterior supera al primitivo en dos módulos."],
    ["¿Y el 2,5?", ["Bajamos 1,25 módulos por cada lado."], "El hueco es algo más hondo que el diente para que no choque."],
    ["El plano corta los dientes, ¿por qué no rayo?", ["Seguimos la norma, que los deja enteros como a un nervio."], "Así distinguimos diente y cuerpo."],
    ["¿Acoto el diámetro de fondo?", ["Lo dejamos fuera porque lo fija la herramienta al tallar."], "Damos el exterior, el módulo y el número de dientes."],
  ]),
  ejercicio(6, "eje", [
    ["¿Por qué tumbado?", ["Lo colocamos como se tornea."], "Así leemos las longitudes de izquierda a derecha."],
    ["¿Por qué no acoto el 16?", ["Si ponemos todos los parciales y el total, repetimos una medida."], "La cadena de cotas se deja abierta."],
    ["¿Qué es un entrecaras?", ["Vemos dos planos paralelos fresados para meter una llave."], "Se acota la distancia entre ellos."],
    ["¿Por qué solo dos tramos llevan h6?", ["Ponemos ajuste donde va montada otra pieza."], "El resto queda con la tolerancia general."],
  ]),
  ejercicio(7, "mordaza", [
    ["¿Por qué no el perfil?", ["Con alzado y planta ya situamos todo."], "Añadimos una vista solo si aporta algo."],
    ["¿Y la otra rosca, que no se corta?", ["La anotamos junto a la primera con 2 ×."], "Son iguales y la planta da su posición."],
    ["¿De dónde sale el 22?", ["Restamos las posiciones de los dos ejes."], "Se acota de eje a eje."],
    ["¿Cómo sé la profundidad de la rosca?", ["La medimos en el corte, desde la boca hasta la raya gruesa."], "Son 10 de rosca, y el taladro sigue hasta 13."],
  ]),
  ejercicio(8, "piston", [
    ["¿Qué significa el 8 de F8?", ["Leemos la calidad: cuanto menor, más estrecha es la zona."], "F fija la posición de la zona y 8 su anchura."],
    ["¿Por qué el máximo es 20,000?", ["Vemos que la zona h acaba justo en la medida nominal."], "Su desviación superior es cero."],
    ["¿Por qué cruzo los límites?", ["Buscamos el caso más suelto: hueco grande y eje fino."], "Así obtenemos la holgura mayor."],
    ["¿Podría salir negativa?", ["Con estas zonas no la obtenemos, porque no se solapan."], "Si saliera negativa sería un apriete."],
  ]),
  ...dudasExtra(EJ_EGR, "egr7-ejercicios", 9, "Ingeniería; Expresión Gráfica"),
];
