import { dudasExtra } from "@/components/lesson/notebook/uni-extra/ejercicios";
import { EJ_NUM } from "@/components/lesson/notebook/uni-extra/ej-num";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

const COURSE = "Ingeniería; Métodos Numéricos";
const r = String.raw;
/** [pregunta, [frase, cuenta?][], conclusión] */
type D = [string, [string, string?][], string];
const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `unum6-${slug}`, setId: "num6-ejercicios", index, course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const steps = pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) }));
    const doubt: Doubt = { id: `unum6-${slug}-${k + 1}`, question, steps, result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_NUM6: ExerciseDoubts[] = [
  ejercicio(0, "elegir", [
    ["¿Y si tomo k = 1/2?", [["Con ese valor sí nos sale la ecuación.", r`y' = 2 \cdot \dfrac{1}{2}\, t\, y = t\, y`]], "Sirve para un k, no para cualquiera, que es lo que se pide."],
    ["¿Cómo derivo un producto con e?", [["Derivamos t y mantenemos la exponencial, y al revés.", r`(t\, e^t)' = e^t + t\, e^t`]], "Aparece (1 + t), que no coincide con t²."],
    ["¿De dónde sale la t?", [["Derivamos el exponente por la regla de la cadena.", r`\left( \dfrac{t^2}{2} \right)' = t`]], "Por eso vuelve a aparecer t multiplicando a la función."],
    ["¿Por qué miro t = 0?", [["Ahí es donde conocemos el valor de la solución."]], "Es el único dato que nos permite fijar k."],
  ]),
  ejercicio(1, "familia", [
    ["¿Qué es f′ aquí?", [["No la conocemos: la dejamos indicada al derivar.", r`\left( e^{f(t)} \right)' = e^{f(t)} f'(t)`]], "La prueba vale para cualquier f derivable."],
    ["¿Por qué vale para todo K?", [["La K aparece igual en los dos lados y no nos estorba."]], "Es una constante que multiplica: no cambia al derivar."],
    ["¿No sale K = 0?", [["Calculamos el seno de cero y la exponencial.", r`e^{\text{sen}\, 0} = e^0 = 1`]], "La exponencial vale 1, así que K queda igual a y(0)."],
    ["¿Puedo comprobar el resultado?", [["Derivamos la solución.", r`y' = e^{\text{sen}\, t} \cos t = y \cos t`]], "Cumple la ecuación y en 0 vale 1."],
  ]),
  ejercicio(2, "ty", [
    ["¿Por qué h no es 1/3?", [["Con 3 nodos tenemos 0; 0,5 y 1: dos tramos."]], "Los pasos son uno menos que los nodos."],
    ["¿Por qué y no cambia en el primer paso?", [["En t = 0 la pendiente que calculamos es cero.", r`f(0, 1) = 0 \cdot 1 = 0`]], "Euler avanza en horizontal ese tramo."],
  ]),
  ejercicio(3, "yt", [
    ["¿Cómo aparece la y?", [["Sumamos y restamos t para reconocer la función.", r`e^t - 1 = (e^t - t - 1) + t`]], "El paréntesis es la propia y."],
    ["¿Hace falta si ya cumple la ecuación?", [["Muchas funciones la cumplen; nos falta ver el valor inicial."]], "Sin el dato inicial no es la solución del problema."],
    ["¿Dónde acaban los dos pasos?", [["Avanzamos de 0 a 0,5 y de 0,5 a 1."]], "El último punto está en t = 1."],
    ["¿Por qué y₁ sigue en 0?", [["La pendiente en el origen que calculamos es nula.", r`f(0, 0) = 0 + 0 = 0`]], "El primer tramo es horizontal."],
    ["¿No es un error muy grande?", [["Usamos un paso enorme para la longitud del intervalo."]], "Sí: con menos paso bajaría casi en la misma proporción."],
  ]),
  ejercicio(4, "cos", [
    ["¿Grados o radianes?", [["Calculamos el coseno en radianes.", r`\cos 0{,}5 \approx 0{,}8776`]], "En grados saldría casi 1 y el resultado estaría mal."],
    ["¿Uso la solución exacta en la tabla?", [["No: medimos la pendiente con la y aproximada de cada fila."]], "La exacta solo sirve para calcular el error."],
  ]),
  ejercicio(5, "xln", [
    ["¿Cómo derivo x ln x?", [["Aplicamos la regla del producto.", r`(x \ln x)' = \ln x + x \cdot \dfrac{1}{x} = \ln x + 1`]], "Coincide con el lado derecho."],
    ["¿Por qué divido por 1,1 y no por 1?", [["En la segunda fila usamos la x y la y de esa fila."]], "La pendiente se calcula donde estamos ahora."],
    ["¿Cuántos decimales guardo?", [["Guardamos cuatro, porque el error sale en la tercera cifra decimal."]], "Con dos decimales nos saldría un error sin sentido."],
    ["¿Qué x lleva k₂?", [["Usamos la del final del paso.", r`x_1 = 1 + 0{,}2 = 1{,}2`]], "Y la y predicha, 0,2."],
    ["¿La comparación es justa?", [["Heun calcula dos pendientes en un paso y Euler una en cada uno: hacemos las mismas cuentas."]], "Con el mismo trabajo, Heun se acerca mucho más."],
  ]),
  ejercicio(6, "deposito", [
    ["¿Dónde entra la t?", [["No aparece en f: solo usamos la altura."]], "La t sirve para saber en qué fila estamos."],
    ["¿Cómo calculo la raíz cúbica?", [["Elevamos a un tercio.", r`\sqrt[3]{8} = 8^{1/3} = 2`]], "La pendiente es negativa: el nivel baja."],
    ["¿Por qué Heun da más que Euler?", [["Al bajar el nivel sale menos líquido; la segunda pendiente que medimos es más suave."]], "Euler vacía de más porque mantiene la pendiente del principio."],
  ]),
  ejercicio(7, "heunerr", [
    ["¿Por qué hay 100 en el subíndice?", [["Con h = 0,01 damos cien pasos para llegar a 1."]], "Es el último valor de la tabla."],
    ["¿Por qué al cuadrado?", [["El error de Heun lo tratamos como proporcional a h².", r`E(h) \approx C\, h^2`]], "Al multiplicar el paso por 10, el error se multiplica por 100."],
    ["¿Es exacto ese valor?", [["No: estimamos el orden de magnitud."]], "Si calculáramos con H = 0,1 saldría un error de unos 8·10⁻⁴: el mismo orden de magnitud."],
  ]),
  ejercicio(8, "raiz", [
    ["¿Por qué pide k no negativo?", [["La raíz de un cuadrado nos da el valor absoluto.", r`\sqrt{(t + k)^2} = |t + k|`]], "Con t + k ≥ 0 se puede quitar sin cambiar el signo."],
    ["¿Y k = −1?", [["También nos da y(0) = 1, pero t − 1 es negativo en el intervalo."]], "Con ese k la función no cumple la ecuación."],
    ["¿Por qué 2,8284?", [["Calculamos la pendiente en y = 2.", r`2 \sqrt{2} \approx 2{,}8284`]], "No se usa la y exacta, sino la de la tabla."],
    ["¿De dónde sale el 4?", [["Sustituimos t = 1 en la solución.", r`(1 + 1)^2 = 4`]], "Es el valor con el que comparamos."],
    ["¿No habría que calcular 20 pasos?", [["Nos piden estimar, así que basta la regla del orden."]], "Con 20 pasos el error sale parecido, algo mayor que 0,059."],
  ]),
  ejercicio(9, "pasos", [
    ["¿Por qué restar los dos métodos?", [["No tenemos la exacta y Heun está mucho más cerca de ella."]], "La diferencia es casi todo error de Euler."],
    ["¿Qué es C?", [["Es el error que nos toca por cada unidad de paso."]], "Depende del problema, no del paso elegido."],
    ["¿Por qué 0,001?", [["Escribimos la tolerancia en decimal.", r`10^{-3} = 0{,}001`]], "El paso tiene que ser menor que ese cociente."],
    ["¿Por qué no 30 pasos?", [["Con 30 el paso que tomamos todavía es mayor que el máximo.", r`\dfrac{1}{30} \approx 0{,}0333 > 0{,}0325`]], "Hay que subir al entero siguiente."],
  ]),
  ejercicio(10, "sistema", [
    ["¿Qué es cada componente?", [["Ponemos en orden x, y, z y sus derivadas."]], "El orden del vector no se puede mezclar."],
    ["¿Dónde está la h?", [["Vale 1, así que al multiplicar no cambiamos nada."]], "Con otro paso habría que multiplicar F por h."],
    ["¿Sumo K₂ a u₀ o al punto medio?", [["Volvemos a u₀ y sumamos K₂ entero."]], "El punto medio solo sirve para medir la pendiente."],
    ["¿Qué t uso ahora?", [["Usamos t = 1, donde hemos llegado."]], "El punto medio de este paso estará en 1,5."],
    ["¿Puedo comprobarlo?", [["Sumamos componente a componente.", r`2 + 10 = 12; \quad 4 + 10 = 14; \quad 1 + 3 = 4`]], "Esos son los valores en t = 2."],
  ]),
  ejercicio(11, "tercero", [
    ["¿De dónde sale x − y?", [["Despejamos la derivada más alta.", r`y''' = x - y`]], "Es la derivada de y″, la última componente de u."],
    ["¿Qué x uso al predecir?", [["Usamos x = 2 para K₂; en K₁, x = 1."]], "Este método mira el final del paso, no la mitad."],
    ["¿Cómo sale la tercera componente?", [["Hacemos la media de 0 y 2.", r`0 + \dfrac{0 + 2}{2} = 1`]], "Cada componente se corrige por separado."],
    ["¿Por qué K₁ cambia?", [["Volvemos a medir la pendiente en el punto nuevo."]], "Cada paso tiene sus propias pendientes."],
    ["¿Qué hago con las otras componentes?", [["Las calculamos porque las necesita el paso siguiente; aquí ya no hacen falta."]], "La respuesta es la primera: y."],
  ]),
  ...dudasExtra(EJ_NUM, "num6-ejercicios", 12, "Ingeniería; Métodos Numéricos"),
];
