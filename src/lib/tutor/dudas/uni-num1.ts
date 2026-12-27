import { dudasExtra } from "@/components/lesson/notebook/uni-extra/ejercicios";
import { EJ_NUM } from "@/components/lesson/notebook/uni-extra/ej-num";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

const COURSE = "Ingeniería; Métodos Numéricos";
const r = String.raw;
/** [pregunta, [frase, cuenta?][], conclusión] */
type D = [string, [string, string?][], string];
const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `unum1-${slug}`, setId: "num1-ejercicios", index, course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const steps = pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) }));
    const doubt: Doubt = { id: `unum1-${slug}-${k + 1}`, question, steps, result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_NUM1: ExerciseDoubts[] = [
  ejercicio(0, "redondeados", [
    ["¿Por qué 5,12 tiene menos holgura que 2,1?", [["Miramos cuántos decimales escribe cada uno.", r`10^{-2} < 10^{-1}`]], "Con más cifras, la última vale menos."],
    ["¿Por qué el intervalo empieza en 5,115?", [["Restamos la holgura al dato.", r`5{,}12 - 0{,}005 = 5{,}115`]], "Desde ahí ya redondeamos a 5,12."],
    ["¿Por qué no dividimos entre 5,12?", [["No conocemos el valor exacto y nos ponemos en el caso peor.", r`|x| \ge 5{,}115`]], "Con el denominador menor, la cota es segura."],
    ["¿Qué quiere decir 0,0244?", [["Lo leemos como fracción del propio número.", r`0{,}0244 \approx 2{,}4\,\%`]], "Que podemos fallar hasta en un 2,4 %."],
  ]),
  ejercicio(1, "rueda", [
    ["¿Por qué se divide entre π y no entre 3,1?", [["Tomamos π como valor exacto y 3,1 como aproximación.", r`e_r = \dfrac{|x - a|}{|x|}`]], "El error relativo va sobre el exacto, que aquí sí conocemos."],
    ["¿De dónde sale 0,78?", [["Nos quedamos con el menor diámetro posible.", r`0{,}8 - 0{,}02 = 0{,}78`]], "Así la cota no se queda corta."],
    ["¿Por qué sumamos los dos errores?", [["Escribimos la distancia como un producto.", r`d = N \pi D`], ["En un producto sumamos los relativos; el número de vueltas N no tiene error."]], "Es una aproximación muy buena cuando son pequeños."],
    ["Entonces, ¿merece la pena usar 3,14?", [["Comparamos las dos cotas.", r`0{,}039 \to 0{,}026`]], "Sí ayuda y es gratis, pero para bajar más tenemos que medir mejor la rueda."],
  ]),
  ejercicio(2, "cociente", [
    ["¿Por qué 0,05?", [["Los datos tienen un decimal y tomamos media décima.", r`\dfrac{1}{2} \cdot 10^{-1} = 0{,}05`]], "Es la holgura de un dato redondeado."],
    ["¿Por qué en fracción?", [["Multiplicamos arriba y abajo por 10.", r`\dfrac{1{,}2}{1{,}1} = \dfrac{12}{11}`]], "Así no arrastramos redondeos."],
    ["¿Por qué el máximo usa el B más pequeño?", [["Dividimos entre algo menor y sale algo mayor."]], "Para el máximo queremos numerador grande y denominador pequeño."],
    ["¿Cómo llegamos a 231?", [["Usamos el denominador común.", r`11 \cdot 21 = 231`]], "Con él comparamos las dos distancias de un vistazo."],
    ["¿No podemos coger la distancia corta?", [["Tenemos que admitir que el valor exacto puede estar en el lado largo."]], "Una cota tiene que valer siempre, así que tomamos la mayor."],
    ["¿De dónde sale el 1 de abajo?", [["Es el menor cociente que hemos calculado.", r`A/B > 1`]], "Dividimos entre él para no quedarnos cortos."],
  ]),
  ejercicio(3, "vecinos", [
    ["¿Por qué sale 100 000?", [["Redondeamos 9,9995 a tres decimales.", r`9{,}9995 \to 10{,}000`], ["Lo normalizamos con un exponente más.", r`10{,}000 \cdot 10^4 = 1{,}000 \cdot 10^5`]], "El acarreo cambia el exponente."],
    ["¿Por qué un vecino está a 10 y otro a 100?", [["Miramos cuánto vale la cuarta cifra en cada lado.", r`0{,}001 \cdot 10^4 = 10; \quad 0{,}001 \cdot 10^5 = 100`]], "El paso cambia en la potencia de 10."],
    ["¿Por qué la mitad?", [["Elegimos siempre el número de la máquina más cercano."]], "La frontera entre dos vecinos está a medio camino."],
    ["¿Por qué 100 050 queda fuera?", [["Lo redondeamos: sobra un 5 y subimos.", r`1{,}0005 \cdot 10^5 \to 1{,}001 \cdot 10^5`]], "Ya se guarda como 100 100."],
  ]),
  ejercicio(4, "punto-medio", [
    ["¿Por qué redondeamos los datos?", [["La máquina de 4 cifras no nos deja guardar 1,3524."]], "El error entra antes de hacer ninguna cuenta."],
    ["¿La suma no se redondea?", [["La miramos y ya tiene 4 cifras.", r`2{,}705`]], "No perdemos nada en ese paso."],
    ["¿Por qué 1,3525 sube?", [["La cifra que nos sobra es un 5."]], "Con un 5 redondeamos hacia arriba."],
    ["¿Cómo puede un punto medio salirse?", [["Trabajamos con los extremos redondeados, no con los de verdad.", r`1{,}353 > 1{,}3528`]], "Cuando el intervalo es tan estrecho como el redondeo, puede pasar."],
  ]),
  ejercicio(5, "horner", [
    ["¿Qué son las b?", [["Escribimos el polinomio anidado.", r`P(x) = ((3x + 2)x + 0)x - 1`]], "Cada b es el valor de un paréntesis, de dentro afuera."],
    ["¿Por qué 2,999 pasa a 3,00?", [["Nos quedamos con 3 cifras y la siguiente es un 9."]], "Redondeamos hacia arriba."],
    ["¿Por qué sumamos 0?", [["Vemos que el polinomio no tiene término en x, así que su coeficiente es 0."]], "Si lo saltamos, el grado cambia."],
    ["¿Se redondea también el producto?", [["Redondeamos después de cada operación.", r`0{,}332667 \to 0{,}333`]], "Sí, antes de sumar."],
    ["¿Cómo contamos las cifras buenas?", [["Redondeamos el exacto a 3 cifras y comparamos.", r`-0{,}666666\ldots \to -0{,}667`]], "Coinciden las tres: es lo máximo con 3 dígitos."],
  ]),
  ejercicio(6, "parte-real", [
    ["¿Qué quiere decir que se guardan sin error?", [["Vemos que cada dato cabe en 4 cifras."]], "El error que salga lo ponen las operaciones."],
    ["¿Por qué ac sale 106,1 y no 106,0?", [["Nos sobra un 5 al quedarnos con 4 cifras.", r`106{,}05 \to 106{,}1`]], "Redondeamos hacia arriba."],
    ["¿Por qué esta tabla falla tan poco?", [["Restamos datos exactos y luego solo dividimos."]], "No restamos resultados ya redondeados."],
    ["¿Cómo un error de 0,047 % acaba en 1 %?", [["Restamos y el error absoluto se queda, pero el número es 20 veces menor.", r`\dfrac{0{,}05}{5{,}05} \approx 1\,\%`]], "Eso es la cancelación."],
  ]),
  ejercicio(7, "raices", [
    ["¿Por qué la raíz vale casi 10¹⁶?", [["Vemos que restar 4 a 10³² no cambia nada apreciable."]], "Por eso en una de las raíces restamos dos números casi iguales."],
    ["¿Por qué esta no tiene problema?", [["Sumamos dos cantidades del mismo signo."]], "No perdemos cifras al sumar."],
    ["¿No podríamos usar el conjugado?", [["Multiplicamos arriba y abajo y llegamos a lo mismo.", r`x_2 = \dfrac{-2}{10^{16} + \sqrt{10^{32} - 4}}`]], "Las dos curas evitan la resta."],
    ["¿No es x₂ simplemente 0?", [["Si fuera 0 nos quedaría 1 = 0 en la ecuación."]], "Es diminuta pero no nula."],
  ]),
  ejercicio(8, "cubicas", [
    ["¿Cuántas cifras guarda la máquina?", [["Contamos con unas 16 en doble precisión."]], "Las dos raíces coinciden en casi todas y solo nos quedan restos del redondeo."],
    ["¿Por qué f(1) − f(0)?", [["Sustituimos en la función.", r`f(1) = \sqrt[3]{A + 1}; \quad f(0) = \sqrt[3]{A}`]], "Es justo la B que buscamos."],
    ["¿Cómo derivamos una raíz cúbica?", [["La escribimos como potencia.", r`f(x) = (A + x)^{1/3}`]], "Bajamos el exponente y le restamos 1."],
    ["¿Cómo calculamos A elevado a 2/3?", [["Multiplicamos exponentes.", r`(10^{15})^{2/3} = 10^{10}`]], "Sale exacto sin calculadora."],
    ["¿Por qué c = 0 para la cota?", [["Vemos que la derivada segunda decrece en valor absoluto."]], "Su mayor valor en el intervalo está al principio."],
  ]),
  ejercicio(9, "simbolico", [
    ["¿Y las de segundo grado?", [["Para grados 2, 3 y 4 sí tenemos fórmula."]], "El problema general empieza en el grado 5."],
    ["¿Es que la integral no existe?", [["Existe: es un área. Lo que no podemos es escribir la primitiva con funciones elementales."]], "La aproximamos con un número."],
    ["¿Por qué no conviene, si se puede?", [["Contamos las operaciones de Gauss, que crecen como n al cubo."]], "Con n enorme usamos métodos aproximados."],
  ]),
  ...dudasExtra(EJ_NUM, "num1-ejercicios", 10, "Ingeniería; Métodos Numéricos"),
];
