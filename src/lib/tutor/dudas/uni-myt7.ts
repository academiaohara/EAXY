import type { Doubt, DoubtAnchor, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Mecánica y Termodinámica: dudas de alumno de cada ejercicio del cuaderno `myt7-ejercicios` (Tema 7,
 * Segundo principio y máquinas térmicas; `ejercicios/uni-myt/MaquinaEjercicios.tsx`). Una entrada por ejercicio, con `index` desde
 * 0 y el paso desde 1. Cómo se escriben: `docs/tutor-dudas.md`.
 */

const r = String.raw;
const COURSE = "Ingeniería; Mecánica y Termodinámica";

const paso = (say: string, tex?: string): DoubtStep => ({ say, ...(tex ? { tex } : {}) });

const duda = (id: string, question: string, steps: DoubtStep[], result: string): Doubt => ({
  id: `myt7-${id}`,
  question,
  steps,
  result: { say: result },
});

const ejercicio = (index: number, slug: string, sections: [DoubtAnchor, Doubt][]): ExerciseDoubts => ({
  id: `myt7-${slug}`,
  setId: "myt7-ejercicios",
  index,
  course: COURSE,
  sections: sections.reduce<{ at: DoubtAnchor; doubts: Doubt[] }[]>((acc, [at, doubt]) => {
    const same = acc.find((section) => section.at === at);
    if (same) same.doubts.push(doubt);
    else acc.push({ at, doubts: [doubt] });
    return acc;
  }, []),
});

export const DUDAS_UNI_MYT7: ExerciseDoubts[] = [
  // ── Ejercicios propios ──────────────────────────────────────────────────
  ejercicio(0, "motor-basico", [
    [1, duda("motor-basico-1a", "¿Y la energía interna?", [paso("Recordamos que el gas vuelve a su estado inicial.", r`\Delta U = 0`)], "No cambia en un ciclo completo.")],
    [2, duda("motor-basico-2a", "¿Por qué no divido entre 1400?", [paso("Pensamos en lo que se gasta: el combustible da el calor absorbido.")], "El rendimiento compara con lo que se paga, Q_C.")],
    [3, duda("motor-basico-3a", "¿Puedo hacerlo con una proporción?", [paso("Comparamos con el primer ciclo: el trabajo es 2,5 veces mayor.", r`2{,}5\cdot 2000 = 5000`)], "Sí, sale lo mismo.")],
  ]),
  ejercicio(1, "nevera-basica", [
    [1, duda("nevera-basica-1a", "¿El trabajo se convierte en calor?", [paso("Buscamos por dónde puede salir esa energía.")], "Sí: la única salida es el foco caliente.")],
    [2, duda("nevera-basica-2a", "¿Tiene unidades?", [paso("Dividimos julios entre julios.")], "No. Tampoco se da en porcentaje.")],
    [3, duda("nevera-basica-3a", "¿Hay forma de comprobarlo?", [paso("Sumamos 1 a la eficiencia del frigorífico.", r`2{,}5 + 1 = 3{,}5`)], "Coincide.")],
  ]),
  ejercicio(2, "calefaccion", [
    [1, duda("calefaccion-1a", "¿No incumple el segundo principio?", [paso("Miramos el sentido: de trabajo a calor, no al revés.")], "No. Convertir todo el trabajo en calor sí es posible.")],
    [2, duda("calefaccion-2a", "¿Paso los kWh a julios?", [paso("Vemos que el COP no tiene unidades.")], "No hace falta: el resultado sale en kWh.")],
    [3, duda("calefaccion-3a", "¿Aunque fuera haga frío?", [paso("Comparamos temperaturas: el líquido de la bomba está todavía más frío que la calle.")], "Sí. Lo que ocurre es que el COP baja cuanto más frío hace.")],
  ]),
  ejercicio(3, "tres-inventos", [
    [1, duda("tres-inventos-1a", "¿Depende del tipo de motor?", [paso("Miramos qué aparece en la fórmula: solo temperaturas.")], "No. Vale para cualquiera que trabaje entre esos focos.")],
    [2, duda("tres-inventos-2a", "Pero la energía se conserva, ¿no?", [paso("Hacemos el balance: cedería 550 J.", r`1000 - 450 = 550`)], "Cumple el primer principio, pero no el segundo.")],
    [3, duda("tres-inventos-3a", "¿Se puede construir?", [paso("Pensamos en un motor sin rozamiento e infinitamente lento.")], "No del todo: es un caso ideal.")],
    [4, duda("tres-inventos-4a", "¿Cuánto trabajo pierde?", [paso("Lo comparamos con el reversible.", r`400 - 320 = 80\ \mathrm{J}`)], "Da 80 J menos de los que se podrían conseguir.")],
  ]),
  ejercicio(4, "carnot-estados", [
    [1, duda("carnot-estados-1a", "¿Por qué el cociente de temperaturas está al revés?", [paso("Pensamos en la expansión: el volumen sube y la temperatura baja.", r`T\,V^{\gamma-1} = \text{cte}`)], "Por eso van invertidos.")],
    [2, duda("carnot-estados-2a", "¿Cómo se quita el exponente 0,4?", [paso("Elevamos los dos lados a 1/0,4.", r`\frac{1}{0{,}4} = 2{,}5`)], "Se cancela en el volumen.")],
    [3, duda("carnot-estados-3a", "¿Y si uso la adiabática DA?", [paso("Hacemos la misma cuenta desde A.", r`2\cdot 3{,}586 \approx 7{,}17`)], "Sale lo mismo.")],
    [4, duda("carnot-estados-4a", "¿Los litros no se pasan a m³?", [paso("Vemos que en el logaritmo solo entra un cociente.", r`\frac{4}{2} = 2`)], "No hace falta: las unidades se van.")],
    [5, duda("carnot-estados-5a", "¿Sale igual con el logaritmo?", [paso("Lo calculamos en la isoterma fría.", r`8{,}314\cdot 300\cdot\ln 2 \approx 1729`)], "Sí.")],
    [6, duda("carnot-estados-6a", "¿No lo sabía ya desde el principio?", [paso("Usamos solo las temperaturas.", r`1 - \frac{300}{500} = 0{,}40`)], "Sí. Sirve de comprobación.")],
  ]),
  ejercicio(5, "cuatro-cilindros", [
    [1, duda("cuatro-cilindros-1a", "¿Por qué dos vueltas?", [paso("Contamos las carreras: admisión, compresión, expansión y escape.")], "Son cuatro, y en cada vuelta el pistón hace dos.")],
    [2, duda("cuatro-cilindros-2a", "¿Cuántos caballos son?", [paso("Dividimos entre 735,5 W.", r`\frac{40\,000}{735{,}5} \approx 54\ \mathrm{CV}`)], "Unos 54.")],
    [3, duda("cuatro-cilindros-3a", "¿Por qué es mayor que la potencia?", [paso("Recordamos que solo se aprovecha el 32 %.", r`0{,}32\cdot 125 = 40`)], "El motor necesita bastante más calor que trabajo.")],
    [4, duda("cuatro-cilindros-4a", "¿Es normal perder tanto?", [paso("Calculamos la parte que se cede.", r`\frac{85}{125} = 0{,}68`)], "Sí. Un motor de gasolina cede cerca de dos tercios.")],
  ]),
  ejercicio(6, "otto-relacion", [
    [1, duda("otto-relacion-1a", "¿Un coche rinde el 58 %?", [paso("Pensamos en lo que no cuenta el modelo: rozamiento, calor que se escapa, combustión incompleta.")], "No. En la práctica se queda en torno al 30 %.")],
    [2, duda("otto-relacion-2a", "¿Por qué no arde ya la mezcla?", [paso("Pasamos a grados: unos 450 °C.")], "Está cerca de hacerlo. Por eso r no puede crecer mucho en gasolina.")],
    [3, duda("otto-relacion-3a", "¿Cómo llego a 1/(1 − η)?", [paso("Dejamos sola la fracción.", r`\frac{1}{r^{0{,}4}} = 0{,}40`)], "Y se da la vuelta a los dos lados.")],
    [4, duda("otto-relacion-4a", "¿Tan poco sube?", [paso("Comparamos las dos relaciones y los dos rendimientos: 9 y 9,88; 0,585 y 0,60.")], "Sí: a partir de cierto punto, comprimir más mejora poco.")],
  ]),
  ejercicio(7, "stirling", [
    [1, duda("stirling-1a", "¿Necesito los volúmenes?", [paso("Vemos que solo aparece su cociente.")], "No. Basta saber que se duplica.")],
    [2, duda("stirling-2a", "¿Por qué es justo la mitad?", [paso("Comparamos las temperaturas: 300 y 600 K.")], "El trabajo de una isoterma es proporcional a T.")],
    [3, duda("stirling-3a", "¿Y el calor de las isócoras?", [paso("Comparamos las dos: son iguales y de signo contrario.")], "Cuenta para el rendimiento, no para el trabajo.")],
    [4, duda("stirling-4a", "¿Es el de Carnot?", [paso("Lo calculamos con las temperaturas.", r`1 - \frac{300}{600} = 0{,}50`)], "Sí.")],
    [5, duda("stirling-5a", "¿Por qué 3/2?", [paso("Miramos el gas: helio, que es monoatómico.")], "Su calor molar a volumen constante es 3R/2.")],
    [6, duda("stirling-6a", "¿Tanto se nota?", [paso("Comparamos los dos calores absorbidos: 346 y 720 J.")], "Sí: hace falta algo más del doble.")],
  ]),
  // ── Cuestiones de examen ────────────────────────────────────────────────
  ejercicio(8, "ex-vapor", [
    [1, duda("ex-vapor-1a", "¿Por qué divido y no multiplico?", [paso("Pensamos qué cantidad es mayor: el calor absorbido.")], "Al dividir entre 0,20 crece, como debe ser.")],
    [2, duda("ex-vapor-2a", "¿No es más directo con 1 − η?", [paso("Lo probamos.", r`0{,}80\cdot 281\,250 = 225\,000`)], "También vale.")],
    [3, duda("ex-vapor-3a", "¿Por qué hay que aportar agua?", [paso("Imaginamos que no se repone: el líquido se acaba y el vapor empieza a calentarse.")], "Entra tanta agua como se evapora.")],
  ]),
  ejercicio(9, "ex-hielo-carnot", [
    [1, duda("ex-hielo-carnot-1a", "¿1 L es 1 kg?", [paso("Recordamos la densidad del agua: 1 kg/L.")], "Sí.")],
    [2, duda("ex-hielo-carnot-2a", "¿Cuál es el foco frío?", [paso("Buscamos de dónde se saca el calor.")], "El agua, a 273 K.")],
    [3, duda("ex-hielo-carnot-3a", "¿Sale igual con la eficiencia?", [paso("Calculamos la máxima y dividimos.", r`\frac{273}{20} = 13{,}65;\quad \frac{334\,000}{13{,}65} \approx 24\,500`)], "Sí.")],
  ]),
  ejercicio(10, "ex-360-kj", [
    [1, duda("ex-360-kj-1a", "¿Por qué divido entre 60?", [paso("Pasamos de minutos a segundos.")], "Así queda en kW, como el consumo.")],
    [2, duda("ex-360-kj-2a", "¿No puedo usar los 6 kW?", [paso("Miramos qué es lo útil en un frigorífico.")], "No. Lo útil es el calor del foco frío.")],
    [3, duda("ex-360-kj-3a", "¿Y si divido 6 entre 2?", [paso("Vemos qué se calcula así.", r`COP = 3`)], "Sería la eficiencia como bomba de calor.")],
    [4, duda("ex-360-kj-4a", "¿Qué consumiría el de Carnot?", [paso("Dividimos el calor extraído entre su eficiencia.", r`\frac{4000}{12{,}04} \approx 332\ \mathrm{W}`)], "Seis veces menos.")],
    [5, duda("ex-360-kj-5a", "¿Se incumple algo?", [paso("Comparamos las dos: 2 es menor que 12.")], "No. Es un frigorífico posible e irreversible.")],
  ]),
  ejercicio(11, "ex-450-w", [
    [1, duda("ex-450-w-1a", "¿Puede ser menor que el consumo?", [paso("Buscamos algo que lo prohíba.")], "Sí puede. Solo quiere decir que es un aparato poco eficiente.")],
    [2, duda("ex-450-w-2a", "¿Una eficiencia menor que 1 es posible?", [paso("Recordamos que el límite solo es por arriba.")], "Sí, en un frigorífico. El COP sí es siempre mayor que 1.")],
    [3, duda("ex-450-w-3a", "¿Qué temperatura va arriba?", [paso("Miramos qué calor es el útil: el del foco frío.")], "La del foco frío, 273 K.")],
    [4, duda("ex-450-w-4a", "¿Cedería también 450 W?", [paso("Sumamos lo que entra.", r`180 + 17{,}8 \approx 198\ \mathrm{W}`)], "No: al gastar menos, cede menos.")],
  ]),
  ejercicio(12, "ex-potencia-minima", [
    [1, duda("ex-potencia-minima-1a", "¿Cambia la diferencia?", [paso("Restamos en las dos escalas.", r`27{,}4 - 4{,}7 = 22{,}7`)], "No: son 22,7 en las dos.")],
    [2, duda("ex-potencia-minima-2a", "¿Por qué Carnot, si no lo nombra?", [paso("Leemos «mínima» y «condiciones ideales».")], "Las dos pistas llevan a la máquina reversible.")],
    [3, duda("ex-potencia-minima-3a", "¿Un motor real bastaría con 1,23 kW?", [paso("Recordamos que las máquinas reales tienen menos eficiencia.")], "No. Haría falta bastante más.")],
  ]),
  ejercicio(13, "ex-450-150", [
    [1, duda("ex-450-150-1a", "¿En qué isoterma toma el calor?", [paso("Buscamos dónde se expande a temperatura constante.")], "En DC, la fría, a 150 K. En BA lo cede, a 450 K.")],
    [2, duda("ex-450-150-2a", "¿No es un refrigerador?", [paso("Vemos qué cantidad se pide: el calor del foco caliente.")], "Sí, pero la relación entre ese calor y el trabajo es la misma.")],
    [3, duda("ex-450-150-3a", "¿Cuánto extrae del foco frío?", [paso("Restamos el trabajo.", r`90 - 60 = 30\ \mathrm{kW}`)], "30 kW: su eficiencia es 0,5.")],
  ]),
  ejercicio(14, "ex-tres-litros", [
    [1, duda("ex-tres-litros-1a", "¿Hay que enfriarla antes?", [paso("Miramos la temperatura inicial: 0 °C.")], "No: ya está en el punto de congelación.")],
    [2, duda("ex-tres-litros-2a", "¿Saca más de lo que consume?", [paso("Recordamos qué es la eficiencia: calor trasladado por cada julio.")], "Sí, 5,5 veces más. No crea energía: la traslada.")],
    [3, duda("ex-tres-litros-3a", "¿Cuántos minutos son?", [paso("Dividimos entre 60.", r`\frac{333}{60} \approx 5{,}5\ \mathrm{min}`)], "Unos cinco minutos y medio.")],
  ]),
  ejercicio(15, "ex-coste", [
    [1, duda("ex-coste-1a", "¿Por qué 293 arriba?", [paso("Miramos qué calor es el útil: el que llega a la casa.")], "El del foco caliente, a 293 K.")],
    [2, duda("ex-coste-2a", "¿Necesito las horas de funcionamiento?", [paso("Repasamos los datos: ya dan la energía total.")], "No. Solo harían falta para calcular la potencia.")],
    [3, duda("ex-coste-3a", "¿Y con una estufa?", [paso("Pasamos el calor a kWh y multiplicamos.", r`\frac{10^6}{3600}\cdot 0{,}059 \approx 16{,}4`)], "Costaría 16,4 €.")],
    [4, duda("ex-coste-4a", "¿Por qué sale mejor?", [paso("Comparamos las diferencias: 25 y 19 K.")], "Con menos diferencia, hace falta menos trabajo.")],
    [5, duda("ex-coste-5a", "¿Es menos de la mitad que de noche?", [paso("Comparamos 9,0 y 23,7 kWh.")], "Sí: la mitad de calor y, además, mejor COP.")],
    [6, duda("ex-coste-6a", "¿Sería ese el coste real?", [paso("Recordamos que hemos usado una máquina reversible.")], "No. Es el mínimo; el real sería varias veces mayor.")],
  ]),
  ejercicio(16, "ex-carnot-2kw", [
    [1, duda("ex-carnot-2kw-1a", "¿Y con los grados?", [paso("Probamos a dividir 27 entre 227.")], "Saldría 0,88, que es falso: la fórmula pide temperatura absoluta.")],
    [2, duda("ex-carnot-2kw-2a", "¿Qué pasa con el resto?", [paso("Restamos.", r`2 - 0{,}8 = 1{,}2\ \mathrm{kW}`)], "Se cede al foco frío.")],
    [3, duda("ex-carnot-2kw-3a", "¿Hay un tope?", [paso("Imaginamos T_C enorme: la fracción casi es cero.")], "El rendimiento se acerca a 1, sin llegar.")],
    [4, duda("ex-carnot-2kw-4a", "¿Cuál de los dos mejora más?", [paso("Probamos con 50 K en cada caso.", r`1 - \frac{300}{550} \approx 0{,}455;\quad 1 - \frac{250}{500} = 0{,}50`)], "Bajar el foco frío.")],
  ]),
  ejercicio(17, "ex-300-julios", [
    [1, duda("ex-300-julios-1a", "¿Qué significa «condiciones ideales»?", [paso("Pensamos en la máquina que da el límite.")], "Una máquina reversible, la de Carnot.")],
    [2, duda("ex-300-julios-2a", "¿Por qué es el máximo?", [paso("Vemos que, con menos rendimiento, se cede una parte mayor de lo absorbido.", r`Q_C = \frac{300}{1 - \eta}`)], "Si η baja, el calor absorbido también.")],
    [3, duda("ex-300-julios-3a", "¿Lo compruebo con el rendimiento?", [paso("Multiplicamos.", r`0{,}2857\cdot 420 \approx 120`)], "Coincide.")],
  ]),
  ejercicio(18, "ex-serie", [
    [1, duda("ex-serie-1a", "¿Qué temperatura es fría y cuál caliente?", [paso("Seguimos el calor: 550 K, T y 250 K.")], "T es el foco frío de A y el caliente de B.")],
    [2, duda("ex-serie-2a", "¿No es la media, 400 K?", [paso("Comprobamos los rendimientos con 400 K: 0,27 y 0,375.")], "No serían iguales. Es la media geométrica.")],
    [3, duda("ex-serie-3a", "¿Compruebo con B?", [paso("Usamos sus dos focos.", r`1 - \frac{250}{370{,}8} \approx 0{,}326`)], "Es el mismo.")],
    [4, duda("ex-serie-4a", "¿Se pierde algo en el foco intermedio?", [paso("Leemos el enunciado: iguala los dos calores.")], "No: B toma todo lo que A cede.")],
    [5, duda("ex-serie-5a", "¿Por qué da menos que A, si rinde igual?", [paso("Comparamos el calor que toma cada una.")], "Porque recibe menos calor.")],
    [6, duda("ex-serie-6a", "¿Puedo hallarlo directamente?", [paso("Usamos los focos extremos.", r`418\cdot\frac{250}{550} = 190`)], "Sí.")],
    [7, duda("ex-serie-7a", "¿Y si sumo los rendimientos?", [paso("Vemos que sale 0,652, pero están referidos a calores distintos.")], "No se pueden sumar.")],
    [8, duda("ex-serie-8a", "¿No cambia nada?", [paso("Pensamos en cada máquina por separado.")], "Cambia el reparto del trabajo entre A y B, no la suma.")],
  ]),
  ejercicio(19, "ex-carnot-720", [
    [1, duda("ex-carnot-720-1a", "¿De dónde sale esa relación?", [paso("Escribimos T·V elevado a γ − 1 en las dos adiabáticas y dividimos.", r`\frac{V_B}{V_A} = \frac{V_C}{V_D}`)], "Las temperaturas se simplifican.")],
    [2, duda("ex-carnot-720-2a", "¿Por qué uso DA y no BC?", [paso("Comparamos los cocientes: 10/15 y 16/24.")], "Da igual: son el mismo número.")],
    [3, duda("ex-carnot-720-3a", "¿Cuánto es en bar?", [paso("Dividimos entre 100 000.", r`\frac{1{,}40\cdot 10^6}{10^5} = 14{,}0`)], "14 bar.")],
    [4, duda("ex-carnot-720-4a", "¿Tiene sentido p_D > p_C?", [paso("Seguimos el proceso: de C a D el gas se comprime.")], "Sí, la presión sube.")],
    [5, duda("ex-carnot-720-5a", "¿Qué significa que Q sea positivo?", [paso("Pensamos de dónde viene la energía.")], "El gas toma calor del foco caliente.")],
    [6, duda("ex-carnot-720-6a", "¿Y este signo?", [paso("Miramos el volumen: baja de 24 a 15 L.")], "El gas recibe trabajo y cede calor al foco frío.")],
    [7, duda("ex-carnot-720-7a", "¿De dónde sale ese trabajo?", [paso("Vemos que no entra calor, así que lo pone el gas.")], "De su energía interna: por eso se enfría.")],
    [8, duda("ex-carnot-720-8a", "¿Se anulan siempre?", [paso("Comparamos las dos: unen las mismas temperaturas.")], "Sí, en cualquier ciclo de Carnot.")],
    [9, duda("ex-carnot-720-9a", "¿Lo compruebo con las temperaturas?", [paso("Usamos la fórmula de Carnot.", r`1 - \frac{549{,}5}{720} \approx 0{,}237`)], "Coincide.")],
  ]),
  ejercicio(20, "ex-cinco-kw", [
    [1, duda("ex-cinco-kw-1a", "¿Qué diferencia hay entre Q y Q con punto?", [paso("Miramos las unidades: julios y vatios.")], "La del punto es calor por segundo.")],
    [2, duda("ex-cinco-kw-2a", "¿Para qué la quiero?", [paso("Buscamos un dato por ciclo: el único es el calor cedido.")], "Con ella y los 7,5 kJ salen los ciclos.")],
    [3, duda("ex-cinco-kw-3a", "¿Puedo usar el trabajo?", [paso("Calculamos el trabajo de un ciclo: es un tercio del calor cedido.", r`\frac{7{,}5}{3} = 2{,}5\ \mathrm{kJ};\quad \frac{5}{2{,}5} = 2`)], "Sale lo mismo.")],
    [4, duda("ex-cinco-kw-4a", "¿Son 120 vueltas por minuto?", [paso("Revisamos el enunciado: habla de ciclos.")], "Depende del motor. En uno de cuatro tiempos serían 240.")],
  ]),
  ejercicio(21, "ex-fundir-hielo", [
    [1, duda("ex-fundir-hielo-1a", "¿Y calentar el agua después?", [paso("Leemos qué se pide: que el hielo se funda.")], "No: el proceso acaba con agua a 0 °C.")],
    [2, duda("ex-fundir-hielo-2a", "¿Cuánto es cada parte?", [paso("Calculamos los dos sumandos.", r`209\,000\ \mathrm{J};\quad 3\,340\,000\ \mathrm{J}`)], "Calentarlo es solo el 6 %.")],
    [3, duda("ex-fundir-hielo-3a", "¿Cuál de los dos va al hielo?", [paso("Leemos el enunciado: el calor cedido.")], "El del foco frío, 7200 J.")],
    [4, duda("ex-fundir-hielo-4a", "¿Son 216 kW de potencia del motor?", [paso("Comparamos con el trabajo por segundo.", r`2400\cdot 30 = 72\,000\ \mathrm{W}`)], "No. Es la potencia calorífica cedida; la mecánica son 72 kW.")],
    [5, duda("ex-fundir-hielo-5a", "¿Tan rápido?", [paso("Comparamos: 216 kW son como cien estufas de 2 kW.")], "Sí, es mucha potencia.")],
  ]),
  ejercicio(22, "ex-veinte-ciclos", [
    [1, duda("ex-veinte-ciclos-1a", "¿Y si fueran 20 ciclos por minuto?", [paso("Dividiríamos entre 60.", r`\frac{14\,340}{60} = 239\ \mathrm{W}`)], "Mucho menos: hay que fijarse en la unidad.")],
    [2, duda("ex-veinte-ciclos-2a", "¿En qué procesos lo cede?", [paso("Repasamos: la isoterma AB y la isócora DA.", r`1362 + 371 = 1733`)], "Suman lo mismo.")],
    [3, duda("ex-veinte-ciclos-3a", "¿Cuánto calor consume?", [paso("Sumamos la potencia y lo cedido.", r`14{,}3 + 34{,}7 = 49{,}0\ \mathrm{kW}`)], "49 kW, que son 2450 · 20.")],
    [4, duda("ex-veinte-ciclos-4a", "¿Rinde igual a 20 que a 40 ciclos por segundo?", [paso("Dividimos dos cantidades por segundo: el tiempo se simplifica.")], "Sí, en este modelo ideal.")],
    [5, duda("ex-veinte-ciclos-5a", "¿Qué potencia daría un motor de Carnot?", [paso("Tomamos la mitad del calor consumido.", r`0{,}50\cdot 49 = 24{,}5\ \mathrm{kW}`)], "24,5 kW con el mismo combustible.")],
  ]),
  ejercicio(23, "ex-cincuenta-bar", [
    [1, duda("ex-cincuenta-bar-1a", "¿Por qué un mol?", [paso("Leemos el enunciado: pide el volumen de cada mol.")], "Los 6 mol solo se usan para la potencia.")],
    [2, duda("ex-cincuenta-bar-2a", "¿Por qué empiezo por C y no por B?", [paso("Buscamos un estado del que se sepan dos cosas.")], "De B no se conoce ni p ni V. De C se sabe p, y está en la adiabática de A.")],
    [3, duda("ex-cincuenta-bar-3a", "¿Se puede con pV = RT?", [paso("Usamos la presión y el volumen de C.", r`\frac{5\cdot 10^{6}\cdot 1{,}525\cdot 10^{-3}}{8{,}314} \approx 917`)], "Sí.")],
    [4, duda("ex-cincuenta-bar-4a", "¿Lo compruebo con BC?", [paso("Usamos que, a volumen constante, p/T no cambia.", r`\frac{50}{917}\cdot 300 \approx 16{,}4`)], "Coincide.")],
    [5, duda("ex-cincuenta-bar-5a", "¿Por qué el logaritmo de presiones?", [paso("Vemos que, en una isoterma, el cociente de volúmenes es el de presiones al revés.", r`\frac{V_B}{V_A} = \frac{p_A}{p_B}`)], "El signo menos sale de darle la vuelta.")],
    [6, duda("ex-cincuenta-bar-6a", "¿Es el único calor absorbido?", [paso("Repasamos: AB lo cede y CA no tiene.")], "Sí.")],
    [7, duda("ex-cincuenta-bar-7a", "¿Y sumando los trabajos?", [paso("Sumamos los dos: AB da −6970 J y CA, 12 830 J.")], "Sale lo mismo: en BC no hay trabajo.")],
    [8, duda("ex-cincuenta-bar-8a", "¿Por qué entre 60?", [paso("Recordamos que la potencia es trabajo por segundo.")], "Se pasa de minutos a segundos.")],
    [9, duda("ex-cincuenta-bar-9a", "¿Y el de Carnot?", [paso("Usamos las temperaturas extremas.", r`1 - \frac{300}{917} \approx 0{,}673`)], "Es mayor, como debe ser.")],
  ]),
  ejercicio(24, "ex-doce-bar", [
    [1, duda("ex-doce-bar-1a", "¿Es el mismo ciclo que el de 50 bar?", [paso("Comparamos los procesos: los tres son iguales.")], "Sí. Solo cambian los datos.")],
    [2, duda("ex-doce-bar-2a", "¿Cómo hago ese exponente?", [paso("Calculamos 1/1,4 primero.", r`\frac{1}{1{,}4} \approx 0{,}714`)], "Después se eleva 0,5/12 a ese número.")],
    [3, duda("ex-doce-bar-3a", "¿Cómo sé que C es el más caliente?", [paso("Repasamos los estados: A y B están a 325 K, y de B a C el gas se calienta.")], "No hay más estados: es el máximo.")],
    [4, duda("ex-doce-bar-4a", "¿Qué presión hay en B?", [paso("Usamos p·V constante.", r`0{,}5\cdot\frac{54{,}04}{5{,}583} \approx 4{,}84\ \mathrm{bar}`)], "4,84 bar. No hace falta para el calor.")],
    [5, duda("ex-doce-bar-5a", "¿Por qué 5/2 y no 7/2?", [paso("Miramos el proceso: a volumen constante.")], "El calor molar es c_V, 5R/2 en un gas diatómico.")],
    [6, duda("ex-doce-bar-6a", "¿Son 5 ciclos por minuto?", [paso("Leemos el dato: son moles que hacen el ciclo.")], "Equivale a que un mol haga 5 ciclos por minuto.")],
    [7, duda("ex-doce-bar-7a", "¿Por qué rinde menos que el de 50 bar?", [paso("Comparamos las razones de presión: 24 y 50.")], "Al comprimir menos, se aprovecha menos.")],
  ]),
  ejercicio(25, "ex-dos-isotermas", [
    [1, duda("ex-dos-isotermas-1a", "¿Por qué V_B es la décima parte?", [paso("Usamos que en la isoterma p·V no cambia.")], "La presión se multiplica por 10.")],
    [2, duda("ex-dos-isotermas-2a", "¿De dónde salen los 900 K?", [paso("Vemos que C está en la isoterma de 627 °C.", r`627 + 273 = 900`)], "Toda la línea CD está a esa temperatura.")],
    [3, duda("ex-dos-isotermas-3a", "¿Lo compruebo con CD?", [paso("Multiplicamos p·V en C y en D.", r`10\cdot 7{,}48 = 74{,}8;\quad 3\cdot 24{,}94 = 74{,}8`)], "Coincide.")],
    [4, duda("ex-dos-isotermas-4a", "¿Es también el trabajo?", [paso("Recordamos que ΔU = 0 en una isoterma.")], "Sí: W = Q.")],
    [5, duda("ex-dos-isotermas-5a", "¿Cuánto es trabajo?", [paso("Multiplicamos R por el salto de temperatura.", r`8{,}314\cdot 600 \approx 4988\ \mathrm{J}`)], "Dos de cada siete partes.")],
    [6, duda("ex-dos-isotermas-6a", "¿Puedo usar las presiones?", [paso("Comparamos los cocientes: son iguales.", r`\frac{10}{3} \approx 3{,}33`)], "Sí: p_C entre p_D.")],
    [7, duda("ex-dos-isotermas-7a", "¿No se anula con BC?", [paso("Comparamos: 17 460 y 12 470 J.")], "No. Uno es a presión constante y el otro a volumen constante.")],
    [8, duda("ex-dos-isotermas-8a", "¿Y con los trabajos?", [paso("Sumamos los tres que no son cero.", r`-5743 + 4988 + 9010 \approx 8255`)], "Coincide, salvo el redondeo.")],
    [9, duda("ex-dos-isotermas-9a", "¿Y si solo cuento el calor de CD?", [paso("Lo calculamos.", r`\frac{8260}{9010} \approx 0{,}92`)], "Saldría más que Carnot, 0,667: es imposible. Hay que contar BC.")],
    [10, duda("ex-dos-isotermas-10a", "¿Por qué rinde tanto menos?", [paso("Miramos dónde entra casi todo el calor: en BC, con el gas aún frío.")], "El de Carnot lo toma todo a la temperatura máxima.")],
  ]),
  ejercicio(26, "ex-piston-bloqueado", [
    [1, duda("ex-piston-bloqueado-1a", "¿Cómo paso cm³ a m³?", [paso("Elevamos al cubo: un metro son 100 cm, así que sale un millón.", r`1\ \mathrm{cm^3} = 10^{-6}\ \mathrm{m^3}`)], "Se divide entre un millón.")],
    [2, duda("ex-piston-bloqueado-2a", "¿Y los moles?", [paso("Escribimos n R ΔT = p ΔV.", r`Q = n\cdot\tfrac52 R\,\Delta T = \tfrac52\,p\,\Delta V`)], "No hacen falta.")],
    [3, duda("ex-piston-bloqueado-3a", "¿Por qué es la misma ΔU?", [paso("Comparamos las temperaturas de A y de C: son iguales.", r`\Delta U_{AB} + \Delta U_{BC} = 0`)], "Lo que subió en AB baja en BC.")],
    [4, duda("ex-piston-bloqueado-4a", "¿De dónde sale 45?", [paso("Multiplicamos presión y volumen en A.", r`3\cdot 10^5\cdot 1{,}5\cdot 10^{-4} = 45`)], "Es n R T a 20 °C.")],
    [5, duda("ex-piston-bloqueado-5a", "¿Puedo restar los calores?", [paso("Sumamos los tres.", r`225 - 135 - 49{,}4 = 40{,}6`)], "Sí, sale lo mismo.")],
    [6, duda("ex-piston-bloqueado-6a", "¿Qué parte del máximo consigue?", [paso("Dividimos.", r`\frac{0{,}180}{0{,}667} \approx 0{,}27`)], "Algo más de la cuarta parte.")],
  ]),
  ejercicio(27, "ex-helio", [
    [1, duda("ex-helio-1a", "¿El helio no es He₂?", [paso("Recordamos que es un gas noble.")], "No: va en átomos sueltos y es monoatómico.")],
    [2, duda("ex-helio-2a", "¿Puedo usar R = 0,082?", [paso("Ponemos atmósferas y litros.", r`\frac{1\cdot 1{,}2}{0{,}025\cdot 0{,}082} \approx 585`)], "Sí.")],
    [3, duda("ex-helio-3a", "¿No es demasiado caliente?", [paso("Pensamos en los materiales: el acero funde a unos 1800 K.")], "Sí. Es un ejercicio, no un motor real.")],
    [4, duda("ex-helio-4a", "¿Compruebo con CA?", [paso("Usamos que V/T no cambia en la isobara.", r`\frac{6000}{1200} = \frac{2924}{585} \approx 5`)], "Coincide.")],
    [5, duda("ex-helio-5a", "¿De dónde sale 607,8?", [paso("Pasamos 6 atm·L a julios.", r`6\cdot 101{,}3 = 607{,}8`)], "1 atm·L son 101,3 J.")],
    [6, duda("ex-helio-6a", "¿Y su calor?", [paso("Multiplicamos el trabajo por 5/2, por ser monoatómico.", r`\tfrac52\cdot(-486) = -1215\ \mathrm{J}`)], "Una parte sirve para calentar el gas en AB.")],
    [7, duda("ex-helio-7a", "¿Sale lo mismo con las temperaturas?", [paso("Usamos n c_V ΔT, con c_V = 3R/2.", r`0{,}025\cdot\tfrac32\cdot 8{,}314\cdot(2924 - 585) \approx 729\ \mathrm{J}`)], "Sí.")],
    [8, duda("ex-helio-8a", "¿Y el calor de CA?", [paso("Miramos el signo: el gas se enfría y lo cede.")], "No se suma: solo cuenta el que entra.")],
    [9, duda("ex-helio-9a", "¿Puede el regenerador dar los 729 J?", [paso("Los comparamos con lo que el gas cede en CA, entre las mismas temperaturas.", r`1215 > 729`)], "Sí. Si un enunciado dice que el foco caliente solo actúa en la isoterma, pide este rendimiento.")],
    [10, duda("ex-helio-10a", "¿Se cumple el teorema?", [paso("Comparamos 0,288 y 0,503 con 0,80.")], "Sí: los dos son menores.")],
  ]),
  ejercicio(28, "ex-mitad-volumen", [
    [1, duda("ex-mitad-volumen-1a", "¿Lo necesito para el rendimiento?", [paso("Miramos las fórmulas: el logaritmo solo usa el cociente.")], "No, pero el enunciado pide las variables.")],
    [2, duda("ex-mitad-volumen-2a", "¿Y la temperatura en 2?", [paso("Miramos el proceso: es isotermo.")], "Sigue en 300 K.")],
    [3, duda("ex-mitad-volumen-3a", "¿Lo compruebo con 2-3?", [paso("Usamos que, a volumen constante, p/T no cambia.", r`\frac{3{,}175}{2} = \frac{476{,}2}{300}`)], "Coincide.")],
    [4, duda("ex-mitad-volumen-4a", "¿Entra en el calor absorbido?", [paso("Miramos su signo: negativo.")], "No.")],
    [5, duda("ex-mitad-volumen-5a", "¿De dónde viene este calor?", [paso("Miramos 2-3: el gas se calienta sin moverse.")], "Del foco caliente.")],
    [6, duda("ex-mitad-volumen-6a", "¿Puede ser W la suma de los calores?", [paso("Recordamos que en un ciclo ΔU = 0.", r`Q = W`)], "Sí, siempre.")],
    [7, duda("ex-mitad-volumen-7a", "¿Tiene que ser mayor?", [paso("Aplicamos el teorema de Carnot.")], "Sí: 0,370 frente a 0,213.")],
  ]),
  ejercicio(29, "ex-600-kelvin", [
    [1, duda("ex-600-kelvin-1a", "¿Por qué se duplica la presión?", [paso("Usamos que p/T no cambia: 600 es el doble de 300.")], "Va igual que la temperatura.")],
    [2, duda("ex-600-kelvin-2a", "¿Cómo sé que p₃ es 1 atm?", [paso("Miramos el último proceso, de 3 a 1: es isobárico.")], "Por eso 3 tiene la presión de 1.")],
    [3, duda("ex-600-kelvin-3a", "¿Y con la adiabática?", [paso("Usamos T y p.", r`600\cdot 0{,}5^{0{,}4/1{,}4} \approx 492`)], "Sale igual.")],
    [4, duda("ex-600-kelvin-4a", "¿Trabaja el gas aquí?", [paso("Vemos que el volumen no cambia.")], "No. Todo el calor sube la energía interna.")],
    [5, duda("ex-600-kelvin-5a", "¿Y Q₂₃?", [paso("Miramos el proceso: es adiabático.")], "Cero.")],
    [6, duda("ex-600-kelvin-6a", "¿Lo compruebo con los trabajos?", [paso("Calculamos el adiabático y el isobárico.", r`448 - 320 = 128`)], "Coincide.")],
    [7, duda("ex-600-kelvin-7a", "¿Por qué es tan bajo?", [paso("Miramos cuánto calor se cede: 1119 de 1247 J.")], "El gas vuelve muy caliente al enfriamiento, a 492 K.")],
    [8, duda("ex-600-kelvin-8a", "¿Cuáles son las extremas?", [paso("Leemos la tabla: 300, 600 y 492 K.")], "300 y 600 K.")],
  ]),
  ejercicio(30, "ex-2000-grados", [
    [1, duda("ex-2000-grados-1a", "¿Por qué 293 y no 20?", [paso("Recordamos que la ecuación pide kelvin.", r`20 + 273 = 293`)], "Con grados no vale.")],
    [2, duda("ex-2000-grados-2a", "¿Tan pequeño?", [paso("Comparamos con V_A: se comprime unas 168 veces.")], "Sí. Un motor real no llega a tanto.")],
    [3, duda("ex-2000-grados-3a", "¿Lo compruebo en C con pV = nRT?", [paso("Pasamos a atmósferas y litros, con R = 0,082.", r`\frac{2\cdot 0{,}08205\cdot 2273}{0{,}287} \approx 1300`)], "Coincide.")],
    [4, duda("ex-2000-grados-4a", "¿Qué hay dentro del logaritmo?", [paso("Ponemos el cociente V_A/V_B, con el signo menos delante.")], "Es lo mismo que el logaritmo de V_B/V_A.")],
    [5, duda("ex-2000-grados-5a", "¿1980 o 2253?", [paso("Restamos las dos temperaturas.", r`2273 - 293 = 1980`)], "En kelvin y en grados da lo mismo.")],
    [6, duda("ex-2000-grados-6a", "¿Por qué es igual que Q_BC?", [paso("Comparamos los saltos de temperatura: son iguales.")], "La energía que entró como calor sale como trabajo.")],
    [7, duda("ex-2000-grados-7a", "¿Es realista?", [paso("Pensamos en 1300 atm y 2000 °C.")], "No: ningún motor aguanta eso.")],
    [8, duda("ex-2000-grados-8a", "¿Por qué no llega?", [paso("Vemos que parte del calor entra con el gas a menos de 2273 K.")], "El de Carnot lo toma todo a la temperatura máxima.")],
  ]),
  ejercicio(31, "ex-un-litro", [
    [1, duda("ex-un-litro-1a", "¿Cuántos pascales son 4 atm?", [paso("Multiplicamos por 101 300.", r`4\cdot 101\,300 = 405\,200\ \mathrm{Pa}`)], "Y 2 atm, 202 600 Pa.")],
    [2, duda("ex-un-litro-2a", "¿Por qué comparo con 1 y no con 3?", [paso("Miramos qué une cada proceso: el adiabático va de 4 a 1.")], "Entre 3 y 4 el proceso es isobárico.")],
    [3, duda("ex-un-litro-3a", "¿Lo compruebo con 3-4?", [paso("Usamos que V/T no cambia en la isobara.", r`900\cdot\frac{1{,}516}{6} \approx 227`)], "Coincide.")],
    [4, duda("ex-un-litro-4a", "¿Qué dice el signo de Q?", [paso("Vemos que es positivo.")], "El gas absorbe calor del foco caliente.")],
    [5, duda("ex-un-litro-5a", "¿De dónde sale 1215,6?", [paso("Multiplicamos en el SI.", r`405\,200\cdot 0{,}003 = 1215{,}6`)], "Son julios.")],
    [6, duda("ex-un-litro-6a", "¿Cómo sale Q?", [paso("Multiplicamos el trabajo por 5/2.", r`\tfrac52\cdot(-908{,}5) \approx -2271`)], "Igual que en 1-2.")],
    [7, duda("ex-un-litro-7a", "¿Suman cero las ΔU?", [paso("Las ponemos en orden.", r`1216 + 0 - 1363 + 147 = 0`)], "Sí.")],
    [8, duda("ex-un-litro-8a", "¿Y con los calores?", [paso("Sumamos los que entran y el que sale.", r`2026 + 843 - 2271 = 598`)], "Coincide, salvo el redondeo.")],
    [9, duda("ex-un-litro-9a", "¿La mínima no era 300 K?", [paso("Revisamos la tabla: el estado 4 está más frío.")], "No. Hay que mirar los cuatro estados.")],
  ]),
  ejercicio(32, "ex-otto", [
    [1, duda("ex-otto-1a", "¿Qué ciclo es?", [paso("Contamos los procesos: dos isócoros y dos adiabáticos.")], "El de Otto, empezando por la apertura del escape.")],
    [2, duda("ex-otto-2a", "¿Cuál es la relación de compresión?", [paso("Dividimos los volúmenes.", r`\frac{1600}{200} = 8`)], "8.")],
    [3, duda("ex-otto-3a", "¿Por qué el mismo factor?", [paso("Comparamos los volúmenes: las dos van de 1600 a 200 cm³.", r`8^{0{,}4} \approx 2{,}297`)], "Las dos temperaturas se multiplican por él.")],
    [4, duda("ex-otto-4a", "¿Y desde el estado 1?", [paso("Usamos la adiabática 4-1.", r`267\cdot 8^{1{,}4} \approx 4907`)], "Sale casi igual: la diferencia es del redondeo de V₃.")],
    [5, duda("ex-otto-5a", "¿Son pocos moles?", [paso("Comparamos con los 24 L que ocupa un mol en condiciones normales.")], "Es lo normal en un cilindro de 1,6 L.")],
    [6, duda("ex-otto-6a", "¿Adónde va ese calor?", [paso("Pensamos en el motor: es el que se cede en el escape.")], "Al foco frío.")],
    [7, duda("ex-otto-7a", "¿Quién da este trabajo?", [paso("Pensamos en un motor real: el volante o los otros cilindros.")], "El propio motor, de lo que ganó en la expansión.")],
    [8, duda("ex-otto-8a", "¿Es el único calor absorbido?", [paso("Repasamos los otros tres procesos.")], "Sí.")],
    [9, duda("ex-otto-9a", "¿Cuánto trabajo da el ciclo?", [paso("Sumamos los dos trabajos.", r`1385 - 518 = 867\ \mathrm{J}`)], "867 J.")],
    [10, duda("ex-otto-10a", "¿Lo compruebo con r?", [paso("Usamos la fórmula de Otto.", r`1 - \frac{1}{8^{0{,}4}} \approx 0{,}565`)], "Coincide.")],
  ]),
  ejercicio(33, "ex-brayton", [
    [1, duda("ex-brayton-1a", "¿Por qué T₃ − T₄ y no al revés?", [paso("Buscamos una cantidad positiva: el gas se enfría de 3 a 4.")], "Así queda el valor absoluto del calor cedido.")],
    [2, duda("ex-brayton-2a", "¿Vale para cualquier gas ideal?", [paso("Miramos qué ha desaparecido: n y c_p.")], "Sí, siempre que c_p no cambie con la temperatura.")],
    [3, duda("ex-brayton-3a", "¿De dónde sale ese exponente?", [paso("Partimos de p·V elevado a γ y cambiamos V por T/p.", r`T\,p^{(1-\gamma)/\gamma} = \text{cte}`)], "Es la ley adiabática con T y p.")],
    [4, duda("ex-brayton-4a", "¿Por qué sale lo mismo?", [paso("Comparamos las presiones: p₄ = p₃ y p₁ = p₂.")], "La razón es la misma en las dos.")],
    [5, duda("ex-brayton-5a", "¿Puedo dividir las diferencias sin más?", [paso("Llamamos k a ese número.", r`T_3 - T_4 = k\,(T_2 - T_1)`)], "Sí, porque k es igual en las dos.")],
    [6, duda("ex-brayton-6a", "¿Cuánto da en un caso real?", [paso("Probamos con r = 10 y aire.", r`1 - \frac{1}{10^{0{,}4/1{,}4}} \approx 0{,}48`)], "Un 48 % en el caso ideal.")],
  ]),
  ejercicio(34, "ex-gamma-1-2", [
    [1, duda("ex-gamma-1-2-1a", "¿Cómo sé cuál va por debajo?", [paso("Comparamos las dos desde B: la adiabática cae más deprisa.")], "Al expandirse sin calor, el gas se enfría y su presión es menor.")],
    [2, duda("ex-gamma-1-2-2a", "¿No basta con 22,4 L por mol?", [paso("Recordamos que ese dato es para 0 °C y 1 atm.")], "Aquí hay 270 K: sale un poco menos.")],
    [3, duda("ex-gamma-1-2-3a", "¿Puede ser γ = 1,2?", [paso("Pensamos en un gas con moléculas de varios átomos.", r`c_V = \frac{R}{0{,}2} = 5R`)], "Su calor molar es mayor.")],
    [4, duda("ex-gamma-1-2-4a", "¿Y con la adiabática?", [paso("Usamos T y p.", r`\frac{270}{4^{0{,}2/1{,}2}} \approx 214`)], "Coincide.")],
    [5, duda("ex-gamma-1-2-5a", "¿Por qué negativo?", [paso("Vemos que el gas se comprime.")], "Recibe trabajo y cede calor.")],
    [6, duda("ex-gamma-1-2-6a", "¿De dónde sale 5R?", [paso("Usamos la relación entre γ y c_V.", r`c_V = \frac{R}{\gamma - 1} = \frac{R}{0{,}2}`)], "Es R entre 0,2.")],
    [7, duda("ex-gamma-1-2-7a", "¿Puedo usar p·ΔV?", [paso("Lo comprobamos.", r`101{,}3\cdot(221{,}6 - 175{,}9) \approx 4630`)], "Sí.")],
    [8, duda("ex-gamma-1-2-8a", "¿Por qué 6R?", [paso("Aplicamos la relación de Mayer: 5R + R.")], "Es R más que a volumen constante.")],
    [9, duda("ex-gamma-1-2-9a", "¿Coincide con los calores?", [paso("Sumamos los dos.", r`-31\,120 + 27\,790 = -3330`)], "Sí, salvo el redondeo.")],
  ]),
  ejercicio(35, "ex-motor-y-bomba", [
    [1, duda("ex-motor-y-bomba-1a", "¿Y la adiabática?", [paso("Recordamos que no intercambia calor.")], "No aparece en este balance.")],
    [2, duda("ex-motor-y-bomba-2a", "¿Por qué no llega al de Carnot?", [paso("Miramos la isócora: el gas cede calor entre 601 y 289 K.")], "Solo al final está a la temperatura del foco frío.")],
    [3, duda("ex-motor-y-bomba-3a", "¿Siempre se puede invertir?", [paso("Pensamos en procesos reversibles.")], "Sí, si el ciclo es reversible. En un aparato real cambian.")],
    [4, duda("ex-motor-y-bomba-4a", "¿No supera a Carnot, 1,93?", [paso("Miramos a qué temperatura toma el calor: en la isócora, de 289 a 601 K.", r`\frac{601}{601 - 289} \approx 1{,}93`)], "No es una contradicción: 1,93 es el límite si todo el calor se toma a 289 K, y aquí casi todo se toma más caliente.")],
  ]),
  ejercicio(36, "ex-frigorifico-500", [
    [1, duda("ex-frigorifico-500-1a", "En el Tema 6 salían 183 J", [paso("Restamos sin redondear los calores.", r`2078{,}5 - 1895{,}3 = 183{,}2`)], "Es el redondeo: aquí se restan los calores del enunciado, ya redondeados.")],
    [2, duda("ex-frigorifico-500-2a", "¿Se llevan siempre 1?", [paso("Restamos las dos.", r`11{,}3 - 10{,}3 = 1`)], "Sí: el trabajo acaba en el foco caliente.")],
    [3, duda("ex-frigorifico-500-3a", "¿Cuál es el foco frío?", [paso("Buscamos la isoterma en la que toma calor.")], "500 K.")],
    [4, duda("ex-frigorifico-500-4a", "Entonces, ¿no sirve comparar?", [paso("Pensamos en el foco: para recibir ese calor hasta el final tiene que estar a 500 K como mucho.")], "La comparación solo da un límite si todo el calor se cede a 600 K. En los motores, con las temperaturas extremas, siempre vale.")],
  ]),
];
