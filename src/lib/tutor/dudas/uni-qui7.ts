import { dudasExtra } from "@/components/lesson/notebook/uni-extra/ejercicios";
import { EJ_QUI } from "@/components/lesson/notebook/uni-extra/ej-qui";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

const COURSE = "Ingeniería; Química";
const r = String.raw;

/** [pregunta, [frase, cuenta?][], conclusión] */
type D = [string, [string, string?][], string];
const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uqca7-${slug}`, setId: "qca7-ejercicios", index, course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const steps = pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) }));
    const doubt: Doubt = { id: `uqca7-${slug}-${k + 1}`, question, steps, result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_QUI7: ExerciseDoubts[] = [
  ejercicio(0, "hi", [
    ["¿Por qué 2x en el HI?", [["Por cada x de H₂ que gastamos salen dos de HI.", r`x \text{ de H}_2 \to 2x \text{ de HI}`]], "Lo manda el coeficiente 2."],
    ["¿Dónde se ha ido el volumen?", [["Dividimos arriba y abajo entre V².", r`\dfrac{(2x/V)^2}{((1-x)/V)^2}`]], "Se cancela solo porque hay los mismos moles de gas."],
    ["¿Por qué no sale ± la raíz?", [["Con la raíz negativa nos saldría x mayor que 1.", r`\dfrac{2x}{1-x} = -7{,}07 \Rightarrow x \approx 1{,}39`]], "No podemos gastar más de 1 mol."],
    ["¿Cómo se despeja?", [["Multiplicamos en cruz.", r`2x = 7{,}07 - 7{,}07 x`], ["Juntamos las x.", r`9{,}07 x = 7{,}07`]], "Queda x = 0,780."],
    ["¿Se puede comprobar?", [["Metemos las concentraciones en Kc.", r`\dfrac{0{,}780^2}{0{,}110^2} \approx 50`]], "Si devuelve Kc, está bien."],
  ]),
  ejercicio(1, "co2", [
    ["¿Por qué empiezo por el agua?", [["Es la única de la que conocemos un dato en el equilibrio."]], "Con ella sacamos x."],
    ["¿Cómo sé que va a la derecha?", [["Comparamos el agua final con la inicial.", r`0{,}171 > 0{,}16`]], "Ha aumentado, así que se ha formado producto."],
    ["¿Y el CO, que no había?", [["Partimos de cero y sumamos x.", r`0 + 0{,}0112`]], "Todo el CO es el que se forma."],
    ["¿De dónde sale 20,5?", [["Calculamos RT entre V una sola vez.", r`\dfrac{0{,}082 \cdot 500}{2} = 20{,}5`]], "Así cada presión es 20,5 por sus moles."],
    ["¿Uso las presiones iniciales?", [["En la constante solo metemos las de equilibrio."]], "Con las iniciales tendríamos Q, no K."],
    ["¿Por qué son iguales Kp y Kc?", [["Contamos 2 moles de gas a cada lado.", r`(RT)^0 = 1`]], "El factor de conversión vale 1."],
    ["¿Por qué el volumen no afecta?", [["Si cambiamos V, las cuatro presiones cambian en el mismo factor y Q no varía."]], "Sin cambio de moles de gas no hay desplazamiento."],
  ]),
  ejercicio(2, "n2o4", [
    ["¿Qué temperatura uso?", [["Pasamos a kelvin.", r`35 + 273 = 308\,\text{K}`]], "Siempre kelvin en RT."],
    ["¿Por qué y y −2y?", [["Para formar un N₂O₄ gastamos dos NO₂.", r`2\,\text{NO}_2 \to \text{N}_2\text{O}_4`]], "Solo hay NO₂: la tabla va al revés que la reacción escrita."],
    ["¿No debería ir NO₂ abajo?", [["Mantenemos la Kc de la reacción escrita, con NO₂ como producto."]], "Cambia el sentido de avance, no la expresión."],
    ["¿Cuál de las dos raíces vale?", [["Probamos la grande.", r`0{,}020 - 2 \cdot 0{,}0174 < 0`]], "La descartamos: daría una concentración negativa."],
    ["¿Importa el redondeo?", [["Restamos con y sin redondear.", r`0{,}020 - 0{,}0115 = 0{,}0085`]], "Conviene redondear al final, no antes de restar."],
    ["¿Y si el volumen subiera?", [["Iríamos hacia el lado con más moles de gas."]], "Se formaría NO₂."],
  ]),
  ejercicio(3, "abc", [
    ["¿Por qué 0,02 en las tres?", [["Dividimos los moles entre el volumen.", r`\dfrac{0{,}10}{5} = 0{,}02`]], "Q se calcula con concentraciones."],
    ["¿Puedo decidir sin Kc exacta?", [["Comparamos con el valor más bajo posible.", r`50 < 100`]], "Sí: Q está por debajo de cualquier valor del intervalo."],
    ["¿Por qué la presión da los moles?", [["Aplicamos gases ideales a toda la mezcla.", r`P_T V = n_T RT`]], "La presión total cuenta todos los gases."],
    ["¿Por qué solo se pierde x en total?", [["Gastamos 3 moles de gas y formamos 2 por cada x.", r`-2x - x + 2x = -x`]], "Por eso baja el número total."],
    ["¿Qué hago si x sale 0,0098?", [["Con 0,290 mol nos queda x = 0,010.", r`0{,}300 - 0{,}290`]], "El dato de presión está redondeado a tres cifras."],
    ["¿Y si Kc saliera fuera?", [["Revisaríamos la tabla: los signos o la división por 5."]], "El intervalo sirve de control."],
    ["¿De dónde sale 41?", [["Multiplicamos R por T.", r`0{,}082 \cdot 500 = 41`]], "Es el paso de mol/L a atm."],
    ["¿Puedo sacar Kp de Kc?", [["Aplicamos el exponente −1.", r`\dfrac{125}{41} \approx 3{,}05`]], "Sí, y sirve para comprobar."],
  ]),
  ejercicio(4, "volumen", [
    ["¿Puedo usar moles en Kc?", [["Aquí tenemos V = 1 L, así que coinciden."]], "Solo porque el volumen es 1."],
    ["¿Por qué aquí RT a la 1?", [["Restamos moles de gas.", r`2 - 1 = 1`]], "Δn = 1."],
    ["¿Y por qué no uso Le Châtelier?", [["Podemos usarlo: al comprimir vamos al lado de 1 mol."]], "Las dos vías dicen lo mismo."],
    ["¿Por qué no parto de cero?", [["Partimos de la mezcla que había justo al comprimir."]], "Los moles no cambian al reducir el volumen."],
    ["¿De dónde sale el 0,5?", [["Dividimos cada mol entre V y simplificamos.", r`\dfrac{(n_1/V)^2}{n_2/V} = \dfrac{n_1^2}{n_2 V}`]], "Queda un V abajo porque Δn = 1."],
    ["¿Cómo sale esa ecuación?", [["Multiplicamos Kc por 0,5 y desarrollamos el cuadrado.", r`(0{,}06 - 2x)^2 = 0{,}00234\,(0{,}77 + x)`]], "Es de segundo grado en x."],
    ["¿La concentración de NO₂ también baja?", [["No: comparamos en mol/L, antes de comprimir y al final.", r`\dfrac{0{,}043}{0{,}5} = 0{,}086 > 0{,}060`]], "Bajan sus moles, pero sube su concentración."],
  ]),
  ejercicio(5, "nitrato", [
    ["¿Qué significa que ΔH sea negativo?", [["Tratamos el calor como un producto más."]], "Al calentar vamos en contra de él: a la izquierda."],
    ["¿Más sólido no empuja a la derecha?", [["Sabemos que un sólido puro no cambia de concentración por que haya más."]], "Mientras quede algo, no lo desplaza."],
    ["¿De dónde sale el 8?", [["Multiplicamos las mitades.", r`\dfrac{1}{2} \cdot \dfrac{1}{4} = \dfrac{1}{8}`]], "El agua va al cuadrado."],
    ["¿Se recuperan las presiones?", [["Mientras quede sólido, volvemos a las mismas presiones de equilibrio."]], "Se descompone más hasta que Q vuelve a ser Kp."],
    ["¿Para qué sirve entonces?", [["Con catalizador llegamos antes al equilibrio."]], "Cambia la velocidad, no la composición."],
  ]),
  ejercicio(6, "cloracion", [
    ["¿Qué reacción es?", [["Sumamos HCl al doble enlace.", r`\text{C}_4\text{H}_8 + \text{HCl} \to \text{C}_4\text{H}_9\text{Cl}`]], "Todos los coeficientes son 1."],
    ["¿Por qué el exponente es positivo?", [["Cambiamos el signo de un ΔG° negativo.", r`-(-30\,300) = 30\,300`]], "Por eso K es grande."],
    ["¿Uso ΔH o ΔG para el calor?", [["Para el calor tomamos siempre ΔH."]], "ΔG sirve para la constante."],
    ["¿El buteno no cuenta?", [["Tenemos buteno de sobra, así que limita el HCl."]], "Se calcula con los moles de HCl."],
    ["¿Por qué valor absoluto?", [["Ya decimos «desprendido», así que damos la cantidad en positivo."]], "El signo se expresa con palabras."],
    ["¿Qué temperatura es la 1?", [["Llamamos 1 a la que ya conocemos, 298 K, y 2 a 373 K."]], "Si las cambiamos, hay que cambiar también las K."],
    ["¿Es lógico que baje tanto?", [["Vemos que libera calor, y calentar favorece el sentido contrario."]], "Sí: K baja al calentar."],
  ]),
  ejercicio(7, "nh4hs", [
    ["¿Por qué divido entre 2?", [["Los dos gases nos salen en igual cantidad.", r`p + p = 0{,}660`]], "Cada uno aporta la mitad."],
    ["¿Dónde está el sólido?", [["No lo escribimos porque su concentración no cambia."]], "Solo entran los gases."],
    ["¿Por qué RT al cuadrado?", [["Contamos 2 moles de gas en productos y 0 en reactivos.", r`\Delta n = 2`]], "El exponente es 2."],
    ["¿No son 2n los moles de sólido?", [["Cada mol de sólido nos da uno de NH₃ y uno de H₂S.", r`n_{\text{sólido}} = n(\text{NH}_3)`]], "Los moles de un solo gas bastan."],
    ["¿Y si hubiera puesto 2 g?", [["Necesitaríamos 3,44 g, así que se gastaría todo."]], "No habría equilibrio y la presión sería menor."],
  ]),
  ejercicio(8, "bicarbonato", [
    ["¿Por qué no uso 6,63·10⁻⁶?", [["Esa constante es de 298 K y aquí estamos a 398 K."]], "K cambia con la temperatura."],
    ["¿Cómo pasa del logaritmo a K?", [["Aplicamos la exponencial.", r`K_2 = K_1 e^{13{,}09}`]], "Deshacemos el ln."],
    ["¿Por qué Kp es p al cuadrado?", [["Multiplicamos las dos presiones, que son iguales.", r`K_p = p \cdot p`]], "Los sólidos no aparecen."],
    ["¿Qué presión uso para los moles?", [["Usamos la de un solo gas para contar ese gas.", r`n(\text{CO}_2) = \dfrac{pV}{RT}`]], "Con la total saldrían los dos gases juntos."],
    ["¿De dónde sale el 2?", [["Leemos el coeficiente.", r`2\,\text{NaHCO}_3 \to 1\,\text{CO}_2`]], "Se gasta el doble de moles."],
    ["¿Por qué no salen 81,5 g?", [["Sumamos también el Na₂CO₃, que es sólido y se queda."]], "Masa total de sólido es la suma de los dos."],
  ]),
  ejercicio(9, "carbono", [
    ["¿El carbono no reacciona?", [["Sí reacciona, pero como sólido puro no lo escribimos."]], "Aparece en la reacción y no en K."],
    ["¿Cuento el carbono en Δn?", [["Contamos solo gases.", r`2\,\text{CO} - 1\,\text{CO}_2`]], "El sólido no cuenta."],
    ["¿Qué unidades tiene Kc?", [["Las constantes las damos sin unidades."]], "Se toman presiones en atm y concentraciones en mol/L."],
    ["¿Por qué 1 partido por K?", [["Intercambiamos numerador y denominador.", r`\dfrac{P_{CO_2}}{P_{CO}^2}`]], "Es la fracción del revés."],
    ["¿Por qué no 1/0,0210?", [["Usamos el valor sin redondear.", r`K_c = \dfrac{1{,}72}{82}`]], "Redondear antes cambia la tercera cifra."],
  ]),
  ...dudasExtra(EJ_QUI, "qca7-ejercicios", 10, "Ingeniería; Química"),
];
