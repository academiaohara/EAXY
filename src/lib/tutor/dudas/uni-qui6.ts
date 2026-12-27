import { dudasExtra } from "@/components/lesson/notebook/uni-extra/ejercicios";
import { EJ_QUI } from "@/components/lesson/notebook/uni-extra/ej-qui";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

const COURSE = "Ingeniería; Química";
const r = String.raw;
/** [pregunta, [frase, cuenta?][], conclusión] */
type D = [string, [string, string?][], string];
const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uqca6-${slug}`, setId: "qca6-ejercicios", index, course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const steps = pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) }));
    const doubt: Doubt = { id: `uqca6-${slug}-${k + 1}`, question, steps, result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_QUI6: ExerciseDoubts[] = [
  ejercicio(0, "gasto", [
    ["¿Por qué se divide entre 3?", [["Por cada vez que ocurre la reacción gastamos tres moléculas de H₂."], ["Si no dividimos, cada especie nos daría una velocidad distinta."]], "La velocidad de reacción es una sola."],
    ["¿El N₂ no baja igual de rápido que el H₂?", [["Gastamos un N₂ por cada tres H₂.", r`0{,}060 : 3 = 0{,}020`]], "Baja tres veces más despacio."],
    ["¿Por qué aquí no hay signo menos?", [["El NH₃ es un producto: medimos cómo aumenta."]], "Su variación ya es positiva."],
  ]),
  ejercicio(1, "comprimir", [
    ["¿De dónde sale mol³?", [["Multiplicamos tres concentraciones: dos de NO y una de O₂.", r`[NO]^2[O_2]`]], "El orden total es 3."],
    ["¿Por qué 4 y no 2?", [["Elevamos al cuadrado el factor del NO.", r`(2[NO])^2 = 4[NO]^2`]], "El orden 2 convierte el doble en el cuádruple."],
    ["¿Por qué cambian las dos concentraciones?", [["Con los mismos moles en la mitad de volumen, tenemos el doble de concentración de cada gas.", r`c = \dfrac{n}{V}`]], "Comprimir afecta a todos los gases a la vez."],
  ]),
  ejercicio(2, "tres", [
    ["¿Puede un orden ser cero?", [["Triplicamos B y la velocidad no cambia.", r`3^0 = 1`]], "Sí: la velocidad no depende de B."],
    ["¿Por qué cojo los ensayos 1 y 3?", [["En ellos dejamos B igual, así que solo actúa A."]], "Comparamos siempre cambiando una cosa."],
    ["¿Por qué no aparece B en la cuenta de k?", [["Con orden 0 tenemos un factor que vale 1.", r`[B]^0 = 1`]], "Por eso no se escribe."],
  ]),
  ejercicio(3, "parciales", [
    ["¿Por qué 4 = 2 al cuadrado?", [["Duplicamos A y la velocidad sale cuatro veces mayor.", r`2^2 = 4`]], "El exponente que lo consigue es 2."],
    ["El coeficiente de B es 2, ¿no es ese su orden?", [["No miramos los coeficientes: miramos la tabla."], ["Triplicamos B y la velocidad se triplica.", r`3^1 = 3`]], "El orden de B es 1."],
    ["¿Qué es el orden total?", [["Sumamos los exponentes de la ecuación."]], "Aquí, 3."],
    ["¿Cómo sé las unidades de k?", [["Dividimos las unidades de v entre las de las concentraciones.", r`\dfrac{\text{mol}\,\text{L}^{-1}\,\text{s}^{-1}}{\text{mol}^3\,\text{L}^{-3}}`]], "Para orden 3 quedan L²/(mol²·s)."],
  ]),
  ejercicio(4, "reloj", [
    ["¿Por qué hay un 3 en la fórmula?", [["Gastamos tres HSO₃⁻ por cada IO₃⁻."]], "La velocidad de reacción es la del yodato."],
    ["¿Por qué v baja al subir t?", [["Si tardamos más en gastar lo mismo, vamos más despacio."]], "v es inversa al tiempo."],
    ["¿Y si sale 0,9 en vez de 1?", [["Medimos tiempos a mano y tenemos algo de error."], ["Buscamos el orden sencillo más cercano."]], "Tomamos orden 1."],
    ["¿Por qué se calculan cinco k?", [["Si nos salen parecidas, el orden elegido es bueno."]], "Es la comprobación."],
    ["¿Dónde ha ido el bisulfito?", [["Lo ponemos igual en todos los ensayos, así que queda dentro de la constante."]], "Es una k aparente, para esta mezcla."],
  ]),
  ejercicio(5, "diez", [
    ["¿Por qué 52 900?", [["Pasamos la Ea a julios para que case con R.", r`52{,}9\,\text{kJ} = 52\,900\,\text{J}`]], "R va en J/(mol·K)."],
    ["¿Por qué la resta sale positiva?", [["Restamos un número menor, porque T₂ es mayor.", r`\dfrac{1}{300} > \dfrac{1}{310}`]], "Por eso k aumenta."],
    ["¿Cómo se quita el logaritmo?", [["Aplicamos la exponencial a los dos lados."]], "De ln x = 0,684 sale x = e elevado a 0,684."],
  ]),
  ejercicio(6, "platino", [
    ["¿Por qué hay que ajustar?", [["Con un solo HI no nos cuadran los átomos."]], "Además, ΔH depende de cuántos moles se forman."],
    ["¿Dónde está el factor A?", [["Es el mismo en las dos k y lo cancelamos al dividir.", r`\dfrac{A\,e^{-E_{a,cat}/RT}}{A\,e^{-E_a/RT}}`]], "Solo quedan las energías de activación."],
    ["¿Tanto puede aumentar?", [["Tenemos una exponencial: rebajar 125 kJ pesa muchísimo."]], "Es normal que salgan potencias de diez grandes."],
    ["¿Por qué el H₂ no aparece?", [["Tomamos cero para un elemento en su estado habitual.", r`\Delta H_f(H_2) = 0`]], "El I₂ gaseoso no es el estado habitual: por eso sí cuenta."],
    ["¿Desde dónde se dibuja cada cima?", [["Medimos las dos desde los reactivos.", r`62{,}44 + 184; \quad 62{,}44 + 59`]], "La Ea siempre parte de los reactivos."],
    ["¿No debería cambiar ΔH con el Pt?", [["Empezamos y acabamos en las mismas sustancias."]], "El catalizador solo cambia el camino."],
  ]),
  ejercicio(7, "dos", [
    ["¿Aquí sí valen los coeficientes?", [["Los usamos porque el mecanismo dice que es una sola etapa elemental."]], "En una etapa elemental, sí."],
    ["¿Por qué no sale el CO?", [["Lo gastamos después de la etapa lenta."]], "Lo que va detrás no frena: orden 0."],
    ["¿Para qué sumar las etapas?", [["Comprobamos que el mecanismo da la reacción que vemos."]], "Si no la diera, lo descartamos."],
    ["¿Puede cambiar el mecanismo con T?", [["Tenemos dos caminos que compiten, con distinta Ea."], ["Según la temperatura vemos ganar a uno."]], "Sí: manda el camino más rápido."],
  ]),
  ejercicio(8, "nocl", [
    ["¿Por qué no uso la primera etapa?", [["La primera va rápida; nos frena la segunda."]], "La velocidad es la de la lenta."],
    ["¿Qué es K?", [["Llamamos así al cociente de las dos constantes.", r`K = \dfrac{k_1}{k_{-1}}`]], "Es la constante del equilibrio previo."],
    ["¿Por qué NO acaba al cuadrado?", [["Juntamos el NO del equilibrio con el de la etapa lenta.", r`[NO] \cdot [NO]`]], "Intervienen dos NO."],
    ["¿El orden total es siempre la suma?", [["Sumamos los exponentes de la ecuación final."]], "Sí, por definición."],
  ]),
  ejercicio(9, "nitrogeno", [
    ["¿La etapa 1 es bimolecular siendo dos iguales?", [["Contamos partículas, no tipos: chocan dos NO."]], "Es bimolecular."],
    ["¿Por qué son 2 H₂?", [["Usamos uno en la etapa 2 y otro en la 3."]], "La global lleva dos."],
    ["¿Qué tiene que ver la Ea?", [["Comparamos las barreras: la más alta nos da la etapa más lenta.", r`E_a(2) > E_a(3)`]], "Manda la etapa 2."],
    ["¿Por qué no dejo N₂O₂?", [["Es un intermedio y no lo podemos medir."]], "Se cambia por las concentraciones de NO."],
    ["¿Qué pasa con k₂, k₁ y k₋₁?", [["Las agrupamos en una sola constante."]], "Es la k que se mide."],
  ]),
  ejercicio(10, "medio", [
    ["¿Por qué logaritmos?", [["Los factores no son exactos y con logaritmos despejamos el exponente."]], "Sirven siempre."],
    ["¿Un orden puede ser 0,5?", [["Obtenemos 0,49 y lo tomamos como 1/2."]], "Sí, los órdenes pueden ser fraccionarios."],
    ["¿Y el coeficiente del I₂?", [["No lo usamos: nos fiamos de la tabla."]], "El orden es experimental."],
    ["¿De dónde salen esas unidades tan raras?", [["Tenemos orden total 3/2 y despejamos.", r`\dfrac{\text{mol}\,\text{L}^{-1}\,\text{s}^{-1}}{(\text{mol}\,\text{L}^{-1})^{3/2}}`]], "Quedan exponentes de un medio."],
    ["¿La raíz afecta a k también?", [["La aplicamos solo a la concentración de I₂."]], "El exponente 1/2 es de I₂."],
    ["¿Qué etapa miro?", [["Cogemos la marcada como lenta."]], "Sus reactivos son I y H₂."],
    ["¿Por qué [I] al cuadrado?", [["Tenemos dos átomos de I en la etapa.", r`I_2 \rightleftharpoons 2\,I`]], "El coeficiente 2 pasa a exponente."],
    ["¿Basta esto para demostrar el mecanismo?", [["Comprobamos que predice lo medido."]], "Lo hace posible; no lo prueba del todo."],
  ]),
  ...dudasExtra(EJ_QUI, "qca6-ejercicios", 11, "Ingeniería; Química"),
];
