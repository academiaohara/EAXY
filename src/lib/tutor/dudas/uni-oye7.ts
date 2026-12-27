import { dudasExtra } from "@/components/lesson/notebook/uni-extra/ejercicios";
import { EJ_OYE } from "@/components/lesson/notebook/uni-extra/ej-oye";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

const COURSE = "Ingeniería; Ondas y Electromagnetismo";
const r = String.raw;
/** [pregunta, [frase, cuenta?][], conclusión] */
type D = [string, [string, string?][], string];

const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uoye7-${slug}`, setId: "oye7-ejercicios", index, course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const steps = pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) }));
    const doubt: Doubt = { id: `uoye7-${slug}-${k + 1}`, question, steps, result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_OYE7: ExerciseDoubts[] = [
  ejercicio(0, "mas", [
    ["¿Por qué 2π entre T?", [["En un periodo recorremos una vuelta entera de fase.", r`\omega\,T = 2\pi`]], "ω dice cuántos radianes avanza cada segundo."],
    ["¿De dónde sale k entre ω²?", [["Partimos de la relación del muelle.", r`\omega^2 = \dfrac{k}{m}`]], "Solo hay que despejar m."],
    ["¿Por qué la amplitud no es 8?", [["8 es una velocidad; la dividimos entre ω para tener metros.", r`\dfrac{8}{2} = 4`]], "En el centro la velocidad es la máxima, Aω."],
    ["¿Por qué π y no 0?", [["Las dos fases tienen seno cero; miramos el coseno.", r`\cos 0 = 1 ; \quad \cos\pi = -1`]], "La velocidad es negativa, así que φ = π."],
    ["¿Puedo escribirlo con signo menos?", [["Usamos que sumar π cambia el signo del seno.", r`4\,\operatorname{sen}(2t + \pi) = -4\,\operatorname{sen} 2t`]], "Es la misma ecuación."],
  ]),
  ejercicio(1, "periodo", [
    ["¿Este ω₀ se ve en el movimiento?", [["Es el que tendríamos sin fluido.", r`\omega_0 = 50`]], "Con fluido oscila algo más despacio."],
    ["¿Por qué no uso T con ω₀?", [["El periodo que nos dan es el del fluido.", r`\omega = \dfrac{2\pi}{T}`]], "Por eso da ω y no ω₀."],
    ["¿De dónde sale la resta de cuadrados?", [["Partimos de la frecuencia amortiguada y la elevamos al cuadrado.", r`\omega^2 = \omega_0^2 - \gamma^2`]], "Despejamos γ² y sacamos la raíz."],
  ]),
  ejercicio(2, "octavo", [
    ["¿Por qué un logaritmo?", [["Tomamos ln en los dos lados para bajar el exponente.", r`-5\gamma = \ln\dfrac{1}{8} = -\ln 8`]], "Así γ queda despejada."],
    ["¿Por qué b no es igual a γ?", [["Comparamos sus definiciones.", r`\gamma = \dfrac{b}{2m}`]], "b va en kg/s y γ en s⁻¹."],
    ["¿Para qué otra vez k entre m?", [["Necesitamos la frecuencia sin rozamiento para restarle γ².", r`\omega_0 = 2`]], "Es el punto de partida de ω."],
    ["¿Se nota mucho el rozamiento en ω?", [["Comparamos los dos valores.", r`2 \to 1{,}96`]], "Poco: baja un 2 %."],
  ]),
  ejercicio(3, "grafica", [
    ["¿Por qué 0,1 y no 10?", [["Pasamos los centímetros a metros.", r`10\ \text{cm} = 0{,}1\ \text{m}`]], "Todo va en el SI."],
    ["¿No sale λ de la gráfica?", [["Vemos que el eje es el tiempo, así que solo leemos T.", r`\lambda = v\,T`]], "λ se calcula con la velocidad."],
    ["¿Por qué el menos en kx?", [["Seguimos una cresta: mantenemos la fase fija.", r`\omega t - kx = \text{cte}`]], "Al crecer t, x también crece: va hacia +x."],
    ["¿Por qué no vale φ = π?", [["Miramos la pendiente en t = 0: con π bajaríamos.", r`v_y = A\,\omega\,\cos\varphi > 0`]], "La gráfica sube, así que φ = 0."],
    ["¿Por qué no sen(x − 5t)?", [["Probamos en x = 0: saldría con el signo contrario.", r`\operatorname{sen}(-10\pi t) = -\operatorname{sen}(10\pi t)`]], "Esa bajaría al empezar, y la gráfica sube."],
  ]),
  ejercicio(4, "cuerda", [
    ["¿Qué pinta 200 entre 12?", [["Contamos vueltas por segundo.", r`\dfrac{200}{12} = \dfrac{50}{3}`]], "Eso es la frecuencia."],
    ["¿Es la velocidad de la onda?", [["No: derivamos el movimiento de un punto.", r`v_{y,max} = A\,\omega`]], "La onda va a 11,7 m/s; el punto, como mucho a 2,09 m/s."],
    ["¿De dónde sale F entre v²?", [["Elevamos al cuadrado la velocidad en la cuerda.", r`v^2 = \dfrac{F}{\mu}`]], "Despejamos μ."],
    ["¿Por qué no 5π/6?", [["También tiene seno un medio, pero miramos el coseno.", r`\cos\dfrac{5\pi}{6} < 0`]], "Con 5π/6 el punto bajaría."],
    ["¿Por qué + en la x?", [["Seguimos una cresta: la fase fija obliga a que x disminuya.", r`\omega t + kx = \text{cte}`]], "Así va hacia −x."],
    ["¿Qué derivo?", [["Derivamos respecto a t, con x fija.", r`v_y = \dfrac{\partial y}{\partial t}`]], "El seno pasa a coseno y sale ω."],
    ["¿Por qué me sale 2,09 en la calculadora?", [["Revisamos la unidad del ángulo: trabajamos en radianes.", r`0{,}519\,\pi \approx 1{,}63\ \text{rad}`]], "En grados el coseno saldría casi 1."],
  ]),
  ejercicio(5, "tension", [
    ["¿Por qué se divide entre 2?", [["Entre n y n + 2 contamos dos saltos de una fundamental.", r`f_{n+2} - f_n = 2f_1`]], "Cada salto vale f₁."],
    ["¿Y si n no saliera entero?", [["Revisaríamos f₁: los armónicos son múltiplos enteros.", r`f_n = n\,f_1`]], "Sale 5: todo cuadra."],
    ["¿Por qué 2L?", [["En la fundamental cabemos en media longitud de onda.", r`\lambda_1 = 2L`]], "Y v = λ₁ f₁."],
    ["¿Sirve con cualquier armónico?", [["Probamos con el quinto.", r`v = \dfrac{2L}{5} \cdot 375 = 225`]], "Sí, sale la misma velocidad."],
  ]),
  ejercicio(6, "enfrentadas", [
    ["¿Qué hago con 157?", [["Lo dejamos como λ; es casi 50π.", r`k = \dfrac{2\pi}{157} \approx \dfrac{1}{25}`]], "Sale k ≈ 0,040."],
    ["¿Por qué ω = kv?", [["Partimos de la velocidad de la onda.", r`v = \dfrac{\omega}{k}`]], "Despejamos ω."],
    ["¿Cuál va hacia +x?", [["La de signos contrarios; la identificamos con el menos.", r`kx - \omega t`]], "y₁ va hacia +x e y₂ hacia −x."],
    ["¿De dónde sale el producto?", [["Usamos la suma de senos.", r`\operatorname{sen}(a-b) + \operatorname{sen}(a+b) = 2\,\operatorname{sen} a\,\cos b`]], "El espacio y el tiempo quedan separados."],
    ["¿24 son grados?", [["No: trabajamos en radianes.", r`\omega t \approx 2{,}40 \cdot 10 = 24`]], "La calculadora debe estar en radianes."],
  ]),
  ejercicio(7, "sonoridad", [
    ["¿Por qué divido entre 10⁻¹²?", [["Comparamos con la intensidad de referencia.", r`\dfrac{I}{I_0} = 6{,}2 \cdot 10^{7}`]], "El logaritmo necesita un número sin unidades."],
    ["¿De dónde sale el 20?", [["Usamos que I va con 1/r², y el cuadrado sale del logaritmo.", r`10\,\log\left(\dfrac{r_2}{r_1}\right)^2 = 20\,\log\dfrac{r_2}{r_1}`]], "Así no hace falta la potencia."],
    ["¿Es lógico que salga más lejos?", [["Vemos que hemos bajado casi 20 dB.", r`77{,}9 - 58 = 19{,}9`]], "Unas diez veces la distancia: de 4 a unos 40 m."],
  ]),
  ejercicio(8, "altavoces", [
    ["¿Cómo paso de 80 dB a W/m²?", [["Deshacemos el logaritmo.", r`I = I_0\,10^{8}`]], "80 entre 10 es el exponente."],
    ["¿Por qué una esfera de 250 m?", [["Repartimos la potencia a la distancia de los vecinos.", r`4\pi \cdot 250^2`]], "Allí es donde se pone el límite."],
    ["¿Por qué no 5?", [["Con 5 pondríamos demasiada potencia.", r`5 \cdot 17 = 85 > 78{,}5`]], "Se pasaría de 80 dB: nos quedamos con 4."],
    ["¿Puedo multiplicar los dB por 4?", [["No: multiplicamos la potencia, y el nivel sube solo unos 6 dB.", r`10\,\log 4 \approx 6`]], "Se suman intensidades, no decibelios."],
  ]),
  ejercicio(9, "punto-q", [
    ["¿Necesito P y d?", [["No: nos sirven de referencia y luego se cancelan.", r`\beta_P = 42\ \text{dB}`]], "Solo importan las proporciones de distancia."],
    ["¿Por qué 3d/4?", [["Restamos a la distancia total.", r`d - \dfrac{d}{4} = \dfrac{3d}{4}`]], "Es la distancia de Q a la primera fuente."],
    ["¿No habría interferencia?", [["En este tipo de problema sumamos intensidades.", r`I = I_1 + I_2`]], "Se tratan como fuentes independientes."],
    ["¿Por qué sumo 42?", [["Separamos el logaritmo de un producto.", r`10\,\log\dfrac{I_Q}{I_0} = 10\,\log\dfrac{I_P}{I_0} + 10\,\log\dfrac{40}{9}`]], "El primer sumando son los 42 dB."],
  ]),
  ejercicio(10, "ambulancia", [
    ["¿Puedo dejar km/h?", [["Preferimos pasarlo todo a m/s, como el sonido.", r`72 : 3{,}6 = 20`]], "Así no se mezclan unidades."],
    ["¿Por qué dos signos menos?", [["El coche se aleja (bajamos arriba) y la ambulancia se acerca (restamos abajo).", r`\dfrac{v - v_C}{v - v_A}`]], "Cada signo sale de su propio móvil."],
    ["¿Cómo despejo v_C?", [["Multiplicamos por 320 y dividimos entre 640.", r`340 - v_C = \dfrac{630 \cdot 320}{640} = 315`]], "Queda una resta."],
    ["¿Y si saliera negativa?", [["Significaría que habíamos supuesto mal el sentido.", r`v_C < 0`]], "Aquí sale positiva: el sentido supuesto es el bueno."],
  ]),
  ejercicio(11, "perro", [
    ["¿Por qué sumamos arriba y restamos abajo?", [["Vemos que los dos se acercan: la frecuencia debe subir.", r`\dfrac{300 + 30}{300 - v_A}`]], "Los dos signos la hacen mayor."],
    ["¿Cómo se despeja la desigualdad?", [["Multiplicamos por el denominador, que es positivo.", r`330 > 6\,(300 - v_A)`]], "Sale v_A > 245."],
    ["¿Y si va aún más rápido?", [["Pasaríamos de los 30 kHz.", r`300 - v_A < 11`]], "Entonces no la oiría ni el perro."],
    ["¿Cómo sé si es alcanzable?", [["Pasamos a km/h para compararlo con un vehículo.", r`245 \cdot 3{,}6 = 882`]], "Es velocidad de avión: imposible."],
  ]),
  ejercicio(12, "eco", [
    ["¿La pared tiene velocidad?", [["No: ponemos cero para la pared y solo cuenta el corredor.", r`v_R = 0`]], "El corredor actúa como foco móvil."],
    ["¿Qué frecuencia emite la pared?", [["Devolvemos exactamente la que recibe.", r`f_P \approx 446{,}6`]], "La pared pasa a ser un foco quieto."],
    ["¿Por qué no 440 · 340/330?", [["Aplicamos los dos pasos: uno suma arriba y otro resta abajo.", r`\dfrac{v + u}{v - u} = \dfrac{345}{335}`]], "La velocidad del sonido no se cambia sola en el denominador."],
  ]),
  ejercicio(13, "forzada1", [
    ["¿Qué es γ?", [["Dividimos b entre 2m."]], "Mide el amortiguamiento."],
    ["¿De dónde sale 4?", [["Dividimos la fuerza entre la masa.", String.raw`F_0 / m = 4`]], "Es el numerador."],
    ["¿Por qué desaparece un término?", [["Restamos dos cuadrados iguales.", String.raw`\omega_0^2 - \omega^2 = 0`]], "Solo queda el amortiguamiento."],
  ]),
  ejercicio(14, "forzada2", [
    ["¿De dónde sale la fórmula?", [["Derivamos lo de dentro de la raíz respecto de ω al cuadrado."]], "Y lo igualamos a cero."],
    ["¿Por qué 2 al cuadrado?", [["Restamos 98 a 100.", String.raw`100 - 98 = 2`]], "Es el primer término."],
    ["¿Puedo dividir entre cero?", [["Miramos el límite de la tangente."]], "El ángulo es de 90 grados."],
  ]),
  ...dudasExtra(EJ_OYE, "oye7-ejercicios", 15, "Ingeniería; Ondas y Electromagnetismo"),
];
