import type { NotebookDoubt } from "../tutor";

type Pages = readonly (readonly NotebookDoubt[])[];
/** Una lista por hoja: tres de teoría, «Cómo se calcula» y reto. [id, pregunta, respuesta, detalle] */
const hojas = (pre: string, filas: [string, string, string, string][]): Pages =>
  filas.map(([id, label, message, detail]) => [{ id: `${pre}-${id}`, label, message, detail: [detail] }]);

export const G01_DOUBTS = hojas("oye701", [
  ["seno", "¿Seno o coseno?", "Las dos valen: solo cambia la fase inicial.", "Aquí usamos seno: x = A sen(ωt + φ). Si el enunciado da coseno, no lo cambies."],
  ["masa", "¿ω depende de la amplitud?", "No. Solo de k y de la masa.", "Estirar más el muelle alarga el recorrido y aumenta la velocidad en la misma proporción."],
  ["signo", "¿Por qué no basta el seno para hallar φ?", "Porque dos ángulos tienen el mismo seno.", "El signo de la velocidad inicial, que sale del coseno, decide cuál de los dos es."],
  ["grados", "¿φ en grados o en radianes?", "En radianes, como ωt.", "Se suman dentro del mismo paréntesis: deben ir en la misma unidad."],
  ["pista", "¿Por dónde empiezo?", "Mira cuánto tarda desde el centro hasta el extremo.", "Un periodo tiene cuatro tramos iguales: centro, máximo, centro, mínimo."],
]);

export const G02_DOUBTS = hojas("oye702", [
  ["fuerza", "¿Por qué la fuerza lleva signo menos?", "Porque siempre va contra la velocidad.", "Si la masa sube, el fluido tira hacia abajo, y al revés."],
  ["dos", "¿Cuál es ω y cuál ω₀?", "ω₀ es sin rozamiento; ω es la que se mide, algo menor.", "Si te dan el periodo del movimiento amortiguado, de él sale ω."],
  ["critico", "¿Qué pasa si γ es mayor que ω₀?", "Ya no oscila: vuelve despacio al equilibrio.", "Con γ = ω₀ es el amortiguamiento crítico: el regreso más rápido sin oscilar."],
  ["log", "¿De dónde sale el logaritmo?", "De despejar un exponente.", "Si la amplitud se multiplica por un factor, se toma ln en los dos lados."],
  ["pista", "¿Cuánto baja cada periodo?", "No baja lo mismo en centímetros.", "Baja en la misma proporción: mira qué le pasó en el primer periodo."],
]);

export const G03_DOUBTS = hojas("oye703", [
  ["materia", "¿El punto avanza con la onda?", "No. Solo sube y baja alrededor de su sitio.", "Lo que avanza es la forma, y con ella la energía."],
  ["cual", "¿Cómo sé cuál es λ y cuál T?", "Mira el eje horizontal de la gráfica.", "Si es x, la distancia entre crestas es λ. Si es t, es T."],
  ["sentido", "¿Por qué el signo + va hacia −x?", "Sigue una cresta: su fase no cambia.", "Si ωt + kx es constante y t crece, x tiene que disminuir."],
  ["vel", "¿v y la velocidad del punto son lo mismo?", "No. v = ω/k es la de la onda.", "La del punto es la derivada de y respecto a t y cambia a cada instante."],
  ["pista", "¿Hacia dónde se mueve?", "Mira el signo entre ωt y kx.", "Después piensa qué fracción de λ recorre en ese tiempo."],
]);

export const G04_DOUBTS = hojas("oye704", [
  ["mu", "¿Qué es μ?", "La masa de cada metro de cuerda.", "Se calcula como masa total entre longitud y va en kg/m."],
  ["f", "Si tenso más, ¿cambia f?", "No: la marca quien agita el extremo.", "Cambia v, y por eso cambia λ = v/f."],
  ["grafica", "¿Son la misma gráfica?", "Tienen la misma forma y significados distintos.", "Una es la foto de toda la cuerda; la otra, la historia de un solo punto."],
  ["raiz", "¿Por qué sale una raíz?", "Porque la tensión va con el cuadrado de v.", "Para duplicar v hay que multiplicar F por cuatro."],
  ["pista", "¿Qué cambia al tensar?", "La velocidad de la onda.", "Con la frecuencia fija, λ cambia en la misma proporción que v."],
]);

export const G05_DOUBTS = hojas("oye705", [
  ["suma", "¿De dónde salen las dos ondas?", "La que va y la que vuelve reflejada en el extremo.", "Se suman en cada punto y queda una forma que no avanza."],
  ["nodo", "¿Un nodo se mueve alguna vez?", "Nunca: su amplitud es cero.", "Los extremos fijos son siempre nodos."],
  ["n", "¿n cuenta nodos o vientres?", "Vientres. Los nodos son n + 1 contando los extremos.", "Con 3 nodos hay 2 vientres: segundo armónico."],
  ["seguidos", "¿Y si dan dos frecuencias seguidas?", "Su diferencia es la fundamental.", "Si entre ellas hay dos armónicos de salto, la diferencia es el doble."],
  ["pista", "¿Cuántos nodos quiero?", "Primero decide qué armónico es.", "Frecuencia tres veces la fundamental: piensa cuántos vientres tiene."],
]);

export const G06_DOUBTS = hojas("oye706", [
  ["esfera", "¿Por qué 4πr²?", "Es el área de la esfera por la que se reparte la potencia.", "Cuanto más lejos, la misma potencia cruza una superficie mayor."],
  ["cero", "¿Qué es I₀?", "La intensidad que corresponde a 0 dB.", "Vale 10⁻¹² W/m² y suele darse en el enunciado."],
  ["suma", "¿Se pueden sumar decibelios?", "No. Se suman las intensidades.", "Dos focos iguales dan 3 dB más, no el doble de decibelios."],
  ["despejar", "¿Cómo despejo I de β?", "Se divide entre 10 y se hace potencia de 10.", "I = I₀ · 10 elevado a β/10."],
  ["pista", "¿Qué significan 20 dB menos?", "Una intensidad 100 veces menor.", "La intensidad va con 1/r²."],
]);

export const G07_DOUBTS = hojas("oye707", [
  ["delante", "¿Por qué delante suena más agudo?", "Porque los frentes llegan más juntos.", "El foco persigue a la onda que acaba de emitir."],
  ["signos", "¿Cómo elijo los signos?", "Acercarse sube la frecuencia; alejarse la baja.", "Primero decide si debe salir mayor o menor y pon el signo que lo consiga."],
  ["mismo", "¿Y si van juntos a la misma velocidad?", "No hay cambio: la distancia no varía.", "Numerador y denominador salen iguales."],
  ["km", "¿Puedo dejar km/h?", "Solo si las tres velocidades van en km/h.", "Lo más seguro es pasarlo todo a m/s dividiendo entre 3,6."],
  ["pista", "¿Se acerca o se aleja?", "Se oye más agudo: eso ya lo dice.", "Escribe la fórmula del foco móvil y despeja."],
]);

export const G08_DOUBTS = hojas("oye708", [
  ["pared", "¿Por qué la pared cuenta como oyente?", "Primero recibe el sonido y luego lo devuelve.", "Lo que le llega es lo que vuelve a emitir, sin cambiarlo."],
  ["dos", "¿Por qué se aplica Doppler dos veces?", "Hay dos viajes: de ti a la pared y de la pared a ti.", "En cada uno tú estás en movimiento: primero emites y después escuchas."],
  ["directo", "¿Y el silbido directo?", "Oyes tu propio silbido sin cambio.", "Foco y oyente se mueven juntos."],
  ["v", "¿Se cancela la velocidad del sonido de la pared?", "Sí: aparece arriba en un paso y abajo en el otro.", "Queda una sola fracción con v ± tu velocidad."],
  ["pista", "¿Qué signos tocan?", "Te alejas como foco y como oyente.", "El eco tiene que salir más grave que el silbido."],
]);

export const G09_DOUBTS = hojas("oye709", [
  ["transitorio", "¿Qué pasa con la frecuencia propia?", "Su parte se apaga por el rozamiento.", "Queda solo la respuesta forzada."],
  ["grande", "¿Puede ser infinita la amplitud?", "Solo sin amortiguamiento y con ω = ω₀.", "Con b distinto de cero el pico es finito."],
  ["cual", "¿ω_r, ω₀ o la amortiguada?", "ω₀ es la propia; ω_r, la del pico de amplitud.", "La amortiguada es la raíz de ω₀² − γ²."],
  ["datos", "¿Importa cómo arranca?", "No en el régimen estacionario.", "A y δ salen solo de los datos del sistema."],
  ["pista", "Dame una pista", "El pico está junto a ω₀.", "Prueba frecuencias y compara la altura."],
]);
