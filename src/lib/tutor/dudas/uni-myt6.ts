import type { Doubt, DoubtAnchor, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Mecánica y Termodinámica: dudas de alumno de cada ejercicio del cuaderno `myt6-ejercicios` (Tema 6,
 * Gases ideales y primer principio; `ejercicios/uni-myt/GasEjercicios.tsx`). Una entrada por ejercicio, con `index` desde
 * 0 y el paso desde 1. Cómo se escriben: `docs/tutor-dudas.md`.
 */

const r = String.raw;
const COURSE = "Ingeniería; Mecánica y Termodinámica";

const paso = (say: string, tex?: string): DoubtStep => ({ say, ...(tex ? { tex } : {}) });

const duda = (id: string, question: string, steps: DoubtStep[], result: string): Doubt => ({
  id: `myt6-${id}`,
  question,
  steps,
  result: { say: result },
});

const ejercicio = (index: number, slug: string, sections: [DoubtAnchor, Doubt][]): ExerciseDoubts => ({
  id: `myt6-${slug}`,
  setId: "myt6-ejercicios",
  index,
  course: COURSE,
  sections: sections.reduce<{ at: DoubtAnchor; doubts: Doubt[] }[]>((acc, [at, doubt]) => {
    const same = acc.find((section) => section.at === at);
    if (same) same.doubts.push(doubt);
    else acc.push({ at, doubts: [doubt] });
    return acc;
  }, []),
});

export const DUDAS_UNI_MYT6: ExerciseDoubts[] = [
  // ── Ejercicios propios ──────────────────────────────────────────────────
  ejercicio(0, "botella", [
    [1, duda("botella-1a", "¿Qué unidades pongo?", [paso("Usamos las de R = 8,314: pascales, metros cúbicos y kelvin.", r`150\ \mathrm{bar} = 1{,}5\cdot 10^{7}\ \mathrm{Pa}`)], "Y 10 L son 0,01 m³.")],
    [2, duda("botella-2a", "¿Y si pongo 20 en vez de 293?", [paso("Vemos qué pasaría a 0 °C: habría que dividir entre cero.")], "No tiene sentido: aquí T es la temperatura absoluta.")],
    [3, duda("botella-3a", "¿Por qué 28 y no 14?", [paso("Contamos los átomos de la molécula N₂: son dos.", r`2\cdot 14 = 28`)], "El gas está formado por moléculas, no por átomos sueltos.")],
    [4, duda("botella-4a", "¿Necesito los moles?", [paso("Dividimos las dos ecuaciones de estado: n, R y V se simplifican.")], "No hacen falta.")],
    [5, duda("botella-5a", "La temperatura se ha triplicado, ¿por qué la presión no?", [paso("Comparamos en kelvin, no en grados.", r`\frac{333}{293} \approx 1{,}14`)], "Solo sube un 14 %.")],
  ]),
  ejercicio(1, "burbuja", [
    [1, duda("burbuja-1a", "¿Cómo sé que no cambia n?", [paso("Suponemos que el aire no se disuelve ni entra más.")], "El sistema es cerrado.")],
    [2, duda("burbuja-2a", "¿Por qué un cociente está al revés del otro?", [paso("Pensamos en cada causa: menos presión dilata y más temperatura también.")], "Los dos factores tienen que salir mayores que 1.")],
    [3, duda("burbuja-3a", "¿Y el radio, se duplica?", [paso("Recordamos que el volumen va con el cubo del radio.", r`\sqrt[3]{2{,}11} \approx 1{,}28`)], "No: solo crece un 28 %.")],
  ]),
  ejercicio(2, "triangulo", [
    [1, duda("triangulo-1a", "¿Por qué 1 bar·L son 100 J?", [paso("Pasamos cada unidad al SI.", r`10^5\cdot 10^{-3} = 100`)], "Es Pa por m³, que son julios.")],
    [2, duda("triangulo-2a", "La presión baja mucho, ¿no cuenta?", [paso("Miramos el pistón: no se mueve.")], "Sin desplazamiento no hay trabajo.")],
    [3, duda("triangulo-3a", "¿Por qué es negativo?", [paso("Restamos en orden, final menos inicial.", r`1 - 3 = -2`)], "El gas se comprime: recibe trabajo.")],
    [4, duda("triangulo-4a", "¿Hay otra forma de comprobarlo?", [paso("Calculamos el área del triángulo.", r`\frac{2\cdot 3}{2} = 3\ \mathrm{bar\cdot L}`)], "Son 300 J. Y el sentido es horario, así que es positivo.")],
  ]),
  ejercicio(3, "signos", [
    [1, duda("signos-1a", "¿Y si uso ΔU = Q + W?", [paso("Leemos cómo se define W en ese caso: el trabajo que recibe el gas.")], "Vale igual, si cambias el signo de W. No mezcles los dos convenios.")],
    [2, duda("signos-2a", "Si le dan trabajo, ¿no es positivo?", [paso("Miramos quién lo realiza: el exterior, no el gas.")], "Con este convenio, W es negativo.")],
    [3, duda("signos-3a", "¿Tiene sentido que sumen?", [paso("Contamos lo que entra: 800 de calor y 300 de trabajo.")], "Sí: no sale nada, todo se queda dentro.")],
    [4, duda("signos-4a", "¿Qué le pasa a la temperatura?", [paso("Recordamos que en un gas ideal U solo depende de T.")], "Baja, porque ΔU es negativa.")],
  ]),
  ejercicio(4, "dos-caminos", [
    [1, duda("dos-caminos-1a", "¿Para qué la calculo si no la piden?", [paso("Buscamos algo que sea común a todos los caminos.")], "ΔU lo es: une los tres procesos.")],
    [2, duda("dos-caminos-2a", "¿Por qué no es 90 otra vez?", [paso("Comparamos el trabajo de los dos caminos: 40 y 15 J.", r`90 - 65 = 40 - 15`)], "El calor baja lo mismo que el trabajo.")],
    [3, duda("dos-caminos-3a", "¿Vale para cualquier vuelta?", [paso("Sumamos la ida y la vuelta.", r`50 - 50 = 0`)], "Sí: al volver a A, la energía interna es la del principio.")],
    [4, duda("dos-caminos-4a", "¿Por qué cede más de 50?", [paso("Contamos todo lo que le sobra: 50 de energía interna y 25 que recibe.")], "Tiene que soltar las dos cosas.")],
  ]),
  ejercicio(5, "identificar-gas", [
    [1, duda("identificar-gas-1a", "¿Por qué es c_p y no c_V?", [paso("Leemos cómo se calienta: a presión constante.")], "El calor que se da corresponde a c_p.")],
    [2, duda("identificar-gas-2a", "¿Qué valores puede dar?", [paso("Escribimos los dos que conocemos.", r`\frac52 = 2{,}5;\quad \frac72 = 3{,}5`)], "Con 7/2, el gas es diatómico.")],
    [3, duda("identificar-gas-3a", "¿Puedo usar 5R/2 directamente?", [paso("Calculamos su valor.", r`\tfrac52\cdot 8{,}314 = 20{,}8`)], "Sí, es lo mismo.")],
    [4, duda("identificar-gas-4a", "¿Dónde están los 415 J que faltan?", [paso("Calculamos el trabajo a presión constante.", r`n\,R\,\Delta T = 2\cdot 8{,}314\cdot 25 \approx 416`)], "Son el trabajo que ya no hace el gas.")],
  ]),
  ejercicio(6, "mismo-calor", [
    [1, duda("mismo-calor-1a", "¿Cuál se calentará más?", [paso("Pensamos en qué se gasta el calor en cada caso.")], "A volumen constante: todo queda dentro.")],
    [2, duda("mismo-calor-2a", "¿También sube la presión?", [paso("Usamos p/T constante.", r`\frac{420}{300} = 1{,}4`)], "Sí, un 40 %.")],
    [3, duda("mismo-calor-3a", "¿Qué relación hay entre los dos saltos?", [paso("Dividimos uno entre otro.", r`\frac{120}{72} \approx \frac{5}{3}`)], "Es γ: el cociente entre c_p y c_V.")],
    [4, duda("mismo-calor-4a", "¿Cómo compruebo los 1200 J?", [paso("Restamos la energía interna al calor.", r`3000 - 2\cdot 12{,}47\cdot 72{,}2 \approx 1200`)], "Coincide: son 2/5 del calor.")],
  ]),
  ejercicio(7, "compresion-isoterma", [
    [1, duda("compresion-isoterma-1a", "¿Necesito calcular los volúmenes?", [paso("Vemos que solo aparece su cociente.", r`\frac{V_1}{V_2} = 5`)], "No.")],
    [2, duda("compresion-isoterma-2a", "¿Vale W = p ΔV?", [paso("Miramos la presión: va de 1 a 5 bar.")], "No: esa fórmula exige presión constante.")],
    [3, duda("compresion-isoterma-3a", "¿Puedo escribir ln 5 con un menos delante?", [paso("Aplicamos las propiedades del logaritmo.", r`\ln\frac15 = -\ln 5`)], "Sí, es lo mismo.")],
    [4, duda("compresion-isoterma-4a", "¿Qué pasaría si no pudiera cederlo?", [paso("Imaginamos el cilindro aislado: la energía se quedaría dentro.")], "El gas se calentaría: sería una compresión adiabática.")],
  ]),
  ejercicio(8, "bomba", [
    [1, duda("bomba-1a", "¿Por qué uso esta ley y no la de p?", [paso("Miramos los datos: conocemos los volúmenes y pedimos T.")], "Es la que solo tiene T y V.")],
    [2, duda("bomba-2a", "¿Tan caliente?", [paso("Pensamos en un motor diésel: enciende el combustible así, solo comprimiendo.")], "Sí. En una bomba real se escapa parte del calor y sube menos.")],
    [3, duda("bomba-3a", "¿Por qué no son 5 bar?", [paso("Comparamos con la isoterma: allí T no cambia.", r`5\cdot\frac{558}{293} \approx 9{,}5`)], "Aquí el gas además está más caliente.")],
  ]),
  ejercicio(9, "comparar-expansiones", [
    [1, duda("comparar-expansiones-1a", "¿Me hace falta saber que es diatómico?", [paso("Revisamos la fórmula: no aparece c_V.")], "En la isoterma, no. En la adiabática, sí.")],
    [2, duda("comparar-expansiones-2a", "¿Por qué divide?", [paso("Escribimos el cociente de volúmenes, inicial entre final.", r`\left(\frac12\right)^{0{,}4}`)], "Es menor que 1: el gas se enfría.")],
    [3, duda("comparar-expansiones-3a", "¿Por qué es menor que en la isoterma?", [paso("Comparamos las curvas: la adiabática va por debajo.")], "Tiene menos área.")],
    [4, duda("comparar-expansiones-4a", "¿Entonces la isoterma no gasta energía interna?", [paso("Recordamos que U solo depende de T.", r`\Delta U = 0`)], "Exacto: al final tiene la misma que al principio.")],
  ]),
  ejercicio(10, "ciclo-rectangular", [
    [1, duda("ciclo-rectangular-1a", "¿De dónde sale 3/2 Δ(pV)?", [paso("Sustituimos c_V en Q = n c_V ΔT.", r`\tfrac32\,n\,R\,\Delta T = \tfrac32\,\Delta(p\,V)`)], "Con la ecuación de estado no hace falta T.")],
    [2, duda("ciclo-rectangular-2a", "¿Y el trabajo de este tramo?", [paso("Calculamos el área del rectángulo.", r`3\cdot 3 = 9\ \mathrm{bar\cdot L}`)], "Son 900 J, ya incluidos en los 2250.")],
    [3, duda("ciclo-rectangular-3a", "¿Cómo sé que se enfría?", [paso("Comparamos p·V en C y en D: 15 y 5.")], "Baja, así que T también.")],
    [4, duda("ciclo-rectangular-4a", "¿Cede calor aunque se comprima?", [paso("Miramos la temperatura: p·V baja de 5 a 2.")], "Sí: a presión constante, comprimir es enfriar.")],
    [5, duda("ciclo-rectangular-5a", "¿Lo compruebo con el área?", [paso("Calculamos el rectángulo: 3 L por 2 bar.", r`3\cdot 2 = 6\ \mathrm{bar\cdot L}`)], "Son 600 J.")],
    [6, duda("ciclo-rectangular-6a", "¿Por qué no resto los que salen?", [paso("Pensamos en lo que se paga: el calor que hay que dar.")], "El que sale no se recupera.")],
  ]),
  // ── Cuestiones de examen ────────────────────────────────────────────────
  ejercicio(11, "ex-calor-trabajo", [
    [1, duda("ex-calor-trabajo-1a", "Si absorbe calor, ¿cómo pierde energía?", [paso("Comparamos lo que entra con lo que sale: 1200 y 2100.")], "Da más de lo que recibe.")],
    [2, duda("ex-calor-trabajo-2a", "No dicen si el volumen es constante, ¿vale c_V?", [paso("Recordamos que U solo depende de la temperatura.", r`\Delta U = n\,c_V\,\Delta T`)], "Sí, en cualquier proceso de un gas ideal.")],
    [3, duda("ex-calor-trabajo-3a", "¿Puedo restar directamente a 127?", [paso("Vemos que un salto vale lo mismo en kelvin que en grados Celsius.", r`127 - 14{,}4 = 112{,}6`)], "Sí.")],
  ]),
  ejercicio(12, "ex-tres-caminos", [
    [1, duda("ex-tres-caminos-1a", "¿Las tres áreas son positivas?", [paso("Miramos el sentido: en las tres el volumen aumenta.")], "Sí, las tres son expansiones.")],
    [2, duda("ex-tres-caminos-2a", "¿No importa que la curva sea más larga?", [paso("Medimos el área que queda debajo, no la longitud.")], "No: solo cuenta la altura de la línea.")],
    [3, duda("ex-tres-caminos-3a", "¿Tengo que saber si T sube o baja?", [paso("Buscamos solo comparar los tres procesos.")], "No: valga lo que valga ΔU, es igual en los tres.")],
    [4, duda("ex-tres-caminos-4a", "¿Puede Q ser negativo en alguno?", [paso("Pensamos en un B mucho más frío que A: ΔU muy negativa.")], "Podría, pero el orden sería el mismo.")],
  ]),
  ejercicio(13, "ex-presion-constante", [
    [1, duda("ex-presion-constante-1a", "¿Puedo usar R = 0,082?", [paso("Ponemos entonces atmósferas y litros.", r`\frac{3\cdot 1}{0{,}082\cdot 273} \approx 0{,}134`)], "Sí, sale lo mismo.")],
    [2, duda("ex-presion-constante-2a", "¿Por qué 2·10⁻³?", [paso("Restamos los volúmenes: 3 − 1 = 2 L.")], "Son 0,002 m³.")],
    [3, duda("ex-presion-constante-3a", "¿Cuánto es en grados?", [paso("Restamos 273.", r`819 - 273 = 546\ °\mathrm{C}`)], "No es el triple de 0 °C: por eso se usan kelvin.")],
    [4, duda("ex-presion-constante-4a", "¿Hay un camino más corto?", [paso("Escribimos n R ΔT como el trabajo, que ya conocemos.", r`Q = \tfrac72\,W = \tfrac72\cdot 608 \approx 2130`)], "Sí, a presión constante.")],
  ]),
  ejercicio(14, "ex-dos-espacios", [
    [1, duda("ex-dos-espacios-1a", "¿Por qué hay tantos más en A?", [paso("Separamos las dos causas: A es el doble de grande y está tres veces más frío.", r`2\cdot 3 = 6`)], "Un gas frío a la misma presión está más junto.")],
    [2, duda("ex-dos-espacios-2a", "¿Por qué c_V y no c_p?", [paso("Miramos la lámina y las paredes: no se mueven.", r`W = 0`)], "Cada gas está a volumen constante.")],
    [3, duda("ex-dos-espacios-3a", "¿Por qué queda más cerca de 300?", [paso("Contamos los moles: hay seis veces más en A.")], "El gas con más moles tira más de la temperatura.")],
    [4, duda("ex-dos-espacios-4a", "¿No tendrían que igualarse las presiones?", [paso("Pensamos en qué las igualaría: que la lámina se moviera.")], "Está fija, así que solo se iguala la temperatura.")],
    [5, duda("ex-dos-espacios-5a", "¿Por mol de A o del total?", [paso("Leemos la pregunta: por mol de cada gas.")], "Aquí no se multiplica por ningún n.")],
    [6, duda("ex-dos-espacios-6a", "No son iguales, ¿está mal?", [paso("Multiplicamos cada uno por sus moles: 6 de A por cada uno de B.", r`6\cdot 1780 \approx 10\,700`)], "El calor total sí coincide.")],
    [7, duda("ex-dos-espacios-7a", "¿Por qué acaban los dos a 0 °C?", [paso("Tomamos el ambiente como una fuente: no cambia de temperatura.")], "El calor pasa hasta que todo está a 273 K.")],
    [8, duda("ex-dos-espacios-8a", "¿Ya no se compensan?", [paso("Comprobamos la condición de antes: que estuvieran aislados.")], "No lo están: el calor sale al ambiente.")],
  ]),
  ejercicio(15, "ex-signo-adiabatico", [
    [1, duda("ex-signo-adiabatico-1a", "¿Adiabático no significa temperatura constante?", [paso("Separamos las dos ideas: aquí no pasa calor.")], "No. Justamente por eso la temperatura cambia.")],
    [2, duda("ex-signo-adiabatico-2a", "No conozco n ni c_V", [paso("Miramos solo el signo: los dos son positivos.")], "El signo lo da ΔT.")],
    [3, duda("ex-signo-adiabatico-3a", "¿Cómo lo veo en el diagrama?", [paso("Seguimos la adiabática hacia temperaturas menores: se aleja a la derecha.")], "El volumen crece, y eso es trabajo positivo.")],
  ]),
  ejercicio(16, "ex-funcion-estado", [
    [1, duda("ex-funcion-estado-1a", "Entonces, ¿la primera parte es verdad?", [paso("Separamos la frase en dos: la razón y la conclusión.")], "Sí. Lo que falla es la conclusión.")],
    [2, duda("ex-funcion-estado-2a", "¿Aunque reciba calor?", [paso("Vemos dónde va ese calor: sale como trabajo.", r`Q = W`)], "Sí: la energía interna no cambia.")],
    [3, duda("ex-funcion-estado-3a", "¿Necesito el valor de γ?", [paso("Usamos solo que γ es mayor que 1.", r`2^{\gamma - 1} > 1`)], "No: basta con eso para saber que T baja.")],
    [4, duda("ex-funcion-estado-4a", "¿Cuándo sería cierto?", [paso("Pedimos que el estado final sea el mismo: igual volumen e igual presión.")], "Entonces sí, por cualquier camino.")],
  ]),
  ejercicio(17, "ex-doble-volumen", [
    [1, duda("ex-doble-volumen-1a", "¿Y la temperatura?", [paso("Leemos el nombre del proceso.")], "Sigue siendo T₀.")],
    [2, duda("ex-doble-volumen-2a", "¿Tengo que saberlo de memoria?", [paso("Partimos de c_V = 5R/2 y sumamos R.", r`c_p = \tfrac72 R`)], "Con eso sale siempre.")],
    [3, duda("ex-doble-volumen-3a", "¿Tiene que salir menos de la mitad?", [paso("Comparamos con la isoterma: aquí además se enfría.")], "Sí, siempre por debajo de p₀/2.")],
    [4, duda("ex-doble-volumen-4a", "¿Cómo lo compruebo?", [paso("Aplicamos la ecuación de estado al final.", r`0{,}379\cdot 2 = 0{,}758`)], "p·V y T bajan en la misma proporción.")],
  ]),
  ejercicio(18, "ex-compresion-gasolina", [
    [1, duda("ex-compresion-gasolina-1a", "¿Cómo quito el exponente γ?", [paso("Elevamos los dos lados a 1/γ.", r`\left(V^{\gamma}\right)^{1/\gamma} = V`)], "Queda el volumen solo.")],
    [2, duda("ex-compresion-gasolina-2a", "¿Puedo usar la ley de T y p?", [paso("Escribimos el exponente que le toca.", r`20^{0{,}4/1{,}4} \approx 2{,}35`)], "Sí, da lo mismo.")],
    [3, duda("ex-compresion-gasolina-3a", "¿No arde la gasolina a 433 °C?", [paso("Pensamos en lo que hacen los motores reales: comprimen menos.")], "Podría encenderse sola: por eso se limita la compresión.")],
    [4, duda("ex-compresion-gasolina-4a", "El volumen cambia, ¿sigue siendo c_V?", [paso("Recordamos que ΔU solo mira la temperatura.")], "Sí, siempre c_V.")],
    [5, duda("ex-compresion-gasolina-5a", "¿Quién da ese trabajo?", [paso("Seguimos la energía: el pistón empuja el gas.")], "El propio motor, con lo que ganó en la vuelta anterior.")],
  ]),
  ejercicio(19, "ex-isoterma-isobara", [
    [1, duda("ex-isoterma-isobara-1a", "¿Cómo compruebo que AB es isoterma?", [paso("Multiplicamos p·V en los dos estados.", r`200\cdot 25 = 100\cdot 50`)], "Es el mismo producto.")],
    [2, duda("ex-isoterma-isobara-2a", "¿Podía verlo sin calcular?", [paso("Comparamos A y C: solo cambia la presión.", r`\frac{T_C}{T_A} = \frac{100}{200}`)], "Sí: la temperatura es la mitad.")],
    [3, duda("ex-isoterma-isobara-3a", "¿Por qué 5000?", [paso("Sustituimos n R T por p·V en A.", r`2\cdot 10^{5}\cdot 0{,}025 = 5000`)], "Así no se arrastra el redondeo de T.")],
    [4, duda("ex-isoterma-isobara-4a", "¿Qué significa el signo?", [paso("Vemos que el gas pasa de 601 a 301 K.")], "Se enfría y cede calor.")],
    [5, duda("ex-isoterma-isobara-5a", "¿Y su trabajo?", [paso("Miramos el volumen: no cambia.", r`W_{CA} = 0`)], "Todo el calor sube la energía interna.")],
    [6, duda("ex-isoterma-isobara-6a", "¿Y con las áreas?", [paso("Restamos el trabajo de BC al de AB.", r`3466 - 2500 = 966`)], "Coincide.")],
    [7, duda("ex-isoterma-isobara-7a", "¿No es muy bajo?", [paso("Vemos cuánto se cede en BC: 6250 de 7216 J.")], "Sí: la mayor parte del calor se pierde ahí.")],
  ]),
  ejercicio(20, "ex-tmax-627", [
    [1, duda("ex-tmax-627-1a", "¿Por qué en C?", [paso("Seguimos la temperatura: de B a C sube y de C a A baja.")], "C es el punto más caliente del ciclo.")],
    [2, duda("ex-tmax-627-2a", "¿Por qué empiezo por C si piden B?", [paso("Buscamos datos: de B solo sabemos la temperatura.", r`p_B = p_C`)], "Con la presión de C se completa B.")],
    [3, duda("ex-tmax-627-3a", "¿Cuánto ocupaba en A?", [paso("Usamos la ecuación de estado con 1 atm.", r`V_A \approx 24{,}6\ \mathrm{L}`)], "Se ha comprimido unas 47 veces.")],
    [4, duda("ex-tmax-627-4a", "¿Por qué el triple?", [paso("Dividimos las temperaturas en kelvin.", r`\frac{900}{300} = 3`)], "El volumen crece igual.")],
    [5, duda("ex-tmax-627-5a", "¿Por qué están las presiones y no los volúmenes?", [paso("Usamos que en una isoterma los dos cocientes son iguales.", r`\frac{V_B}{V_A} = \frac{p_A}{p_B}`)], "Se toma el que ya se conoce.")],
    [6, duda("ex-tmax-627-6a", "¿Qué signo tiene cada uno?", [paso("Miramos si el gas gana o pierde calor.")], "Negativo en AB, positivo en BC y cero en CA.")],
    [7, duda("ex-tmax-627-7a", "¿Puedo escribir 1 − Q_cedido/Q_absorbido?", [paso("Dividimos cada término entre el calor absorbido.", r`1 - \frac{9590}{17\,460} \approx 0{,}451`)], "Sí, es la misma cuenta.")],
  ]),
  ejercicio(21, "ex-volumen-intermedio", [
    [1, duda("ex-volumen-intermedio-1a", "¿Cuánto es en atmósferas?", [paso("Dividimos entre 1,013·10⁵.", r`\frac{8{,}31}{1{,}013} \approx 8{,}2\ \mathrm{atm}`)], "Puedes trabajar en cualquiera de las dos.")],
    [2, duda("ex-volumen-intermedio-2a", "¿De 3 conozco algo ya?", [paso("Miramos el proceso de 2 a 3: es isobárico.", r`p_3 = p_2`)], "Sí, su presión.")],
    [3, duda("ex-volumen-intermedio-3a", "¿Cómo compruebo que es un volumen intermedio?", [paso("Lo situamos entre los otros dos.", r`3 < 4{,}92 < 6`)], "Está entre V₁ y V₂.")],
    [4, duda("ex-volumen-intermedio-4a", "¿Es la temperatura mínima?", [paso("Comparamos los tres estados: 300, 300 y 246 K.")], "Sí, el gas está más frío en 3.")],
    [5, duda("ex-volumen-intermedio-5a", "¿Cuánto vale ΔU aquí?", [paso("Vemos que la temperatura no cambia.", r`\Delta U_{12} = 0`)], "Por eso Q y W coinciden.")],
    [6, duda("ex-volumen-intermedio-6a", "¿De dónde sale 7/2?", [paso("Dividimos Q = n c_p ΔT entre W = n R ΔT.", r`\frac{c_p}{R} = \frac72`)], "Vale en todo isobárico de un gas diatómico.")],
    [7, duda("ex-volumen-intermedio-7a", "¿Por qué el trabajo es negativo?", [paso("Seguimos el volumen: pasa de 4,92 a 3 L.")], "El gas se comprime y recibe trabajo.")],
    [8, duda("ex-volumen-intermedio-8a", "¿Coincide con la suma de trabajos?", [paso("Sumamos los tres.", r`1729 - 448 - 1120 \approx 161`)], "Sí: es la diferencia de calores.")],
  ]),
  ejercicio(22, "ex-500-600", [
    [1, duda("ex-500-600-1a", "¿Qué temperatura tiene B?", [paso("Miramos el proceso AB: es isotermo.", r`T_B = 500\ \mathrm{K}`)], "La misma que A.")],
    [2, duda("ex-500-600-2a", "¿De dónde sale 2,5?", [paso("Sustituimos γ = 5/3.", r`\frac{5/3}{2/3} = \frac52`)], "En un monoatómico siempre es 2,5.")],
    [3, duda("ex-500-600-3a", "¿Puedo sacar V_C con la ecuación de estado?", [paso("Ponemos 600 K y la presión de C.", r`\frac{8{,}314\cdot 600}{3{,}28\cdot 10^{5}} \approx 0{,}0152\ \mathrm{m^3}`)], "Sí, da lo mismo.")],
    [4, duda("ex-500-600-4a", "¿Por qué uso tantas cifras?", [paso("Evitamos que el redondeo pase al rendimiento, que aquí es pequeño.")], "Con 12,7 y 20 saldría algo distinto.")],
    [5, duda("ex-500-600-5a", "¿Y Q?", [paso("Sumamos los dos.", r`1247 + 831 = 2078\ \mathrm{J}`)], "Es n c_p ΔT, con c_p = 5R/2.")],
    [6, duda("ex-500-600-6a", "Es el mismo número de antes, ¿casualidad?", [paso("Comparamos los saltos: +100 K en BC y −100 K en CA.")], "No: ΔU solo depende de la temperatura.")],
    [7, duda("ex-500-600-7a", "¿Compruebo con los trabajos?", [paso("Sumamos los tres.", r`-1895 + 831 + 1247 = 183`)], "Coincide con la diferencia de calores.")],
  ]),
  ejercicio(23, "ex-adiabatica-isocora", [
    [1, duda("ex-adiabatica-isocora-1a", "¿Y los otros volúmenes?", [paso("Leemos el enunciado: B tiene el doble y C, el mismo que B.", r`V_B = V_C \approx 41{,}0\ \mathrm{L}`)], "Ya están los tres.")],
    [2, duda("ex-adiabatica-isocora-2a", "¿Y si calculo T_B con la ecuación de estado?", [paso("Ponemos 0,379 atm y 41,0 L.", r`250\cdot 0{,}379\cdot 2 \approx 189`)], "Sale lo mismo.")],
    [3, duda("ex-adiabatica-isocora-3a", "¿Puedo sacarla desde B?", [paso("Usamos p/T constante en BC.", r`189{,}5\cdot\frac{1}{0{,}379} = 500`)], "Sí, y sirve para comprobar.")],
    [4, duda("ex-adiabatica-isocora-4a", "¿Cuánto vale ΔU?", [paso("Cambiamos el signo al trabajo.", r`\Delta U_{AB} \approx -1258\ \mathrm{J}`)], "El gas se enfría.")],
    [5, duda("ex-adiabatica-isocora-5a", "¿Por qué es tan grande?", [paso("Miramos el salto: más de 300 K.")], "Es el mayor cambio de temperatura del ciclo.")],
    [6, duda("ex-adiabatica-isocora-6a", "¿Y ΔU?", [paso("Restamos el trabajo al calor.", r`-7275 + 2079 = -5196\ \mathrm{J}`)], "También es 5/2 de R ΔT.")],
    [7, duda("ex-adiabatica-isocora-7a", "¿Un ciclo puede dar trabajo negativo?", [paso("Seguimos el sentido en el diagrama: es antihorario.")], "Sí: hay que darle 820 J en cada vuelta. No es un motor.")],
  ]),
  ejercicio(24, "ex-50-moles", [
    [1, duda("ex-50-moles-1a", "¿Qué presión tiene B?", [paso("Usamos p·V constante con el triple de volumen.", r`\frac{250}{3} \approx 83{,}3\ \mathrm{kPa}`)], "Un tercio de la inicial.")],
    [2, duda("ex-50-moles-2a", "¿Por qué relaciono C con A y no con B?", [paso("Buscamos un proceso del que tengamos todo menos una cosa.")], "De B a C faltan la presión y la temperatura; de C a A, solo la presión.")],
    [3, duda("ex-50-moles-3a", "¿Lo compruebo con BC?", [paso("Aplicamos p/T constante entre B y C.", r`601\cdot\frac{40{,}1}{83{,}3} \approx 289`)], "Coincide.")],
    [4, duda("ex-50-moles-4a", "¿Cuánto vale ΔU?", [paso("Vemos que T no cambia.", r`\Delta U_{AB} = 0`)], "Por eso W y Q son iguales.")],
    [5, duda("ex-50-moles-5a", "¿De dónde sale c_V si solo dan γ?", [paso("Combinamos γ = c_p/c_V con la relación de Mayer.", r`c_V = \frac{R}{5/3 - 1} = \tfrac32 R`)], "Es un gas monoatómico.")],
    [6, duda("ex-50-moles-6a", "¿Por qué el mismo valor que en BC?", [paso("Comparamos las temperaturas: baja de 601 a 289 y vuelve a subir.")], "ΔU es la misma con el signo cambiado.")],
    [7, duda("ex-50-moles-7a", "¿Cuánto trabajo da en cada vuelta?", [paso("Restamos los dos calores.", r`274{,}7 - 194{,}7 = 80\ \mathrm{kJ}`)], "Unos 80 kJ.")],
  ]),
  ejercicio(25, "ex-cuatro-procesos", [
    [1, duda("ex-cuatro-procesos-1a", "¿Los necesito para el rendimiento?", [paso("Vemos que n R T se puede sustituir por p·V.")], "No, pero los piden.")],
    [2, duda("ex-cuatro-procesos-2a", "¿Por qué el triple?", [paso("Aplicamos que p·V no cambia.", r`100\cdot 3 = 300\cdot 1`)], "Es la ley de la isoterma.")],
    [3, duda("ex-cuatro-procesos-3a", "¿De D conozco ya algo?", [paso("Miramos el proceso CD: es isobárico.", r`p_D = 400\ \mathrm{kPa}`)], "Falta el volumen.")],
    [4, duda("ex-cuatro-procesos-4a", "¿Es lógico que D esté tan cerca de C?", [paso("Comparamos 1,31 con 1 m³.")], "Sí: el tramo isobárico es corto.")],
    [5, duda("ex-cuatro-procesos-5a", "¿Lo compruebo con la adiabática?", [paso("Usamos T y p entre A y D.", r`300\cdot 4^{0{,}4} \approx 522`)], "Coincide.")],
    [6, duda("ex-cuatro-procesos-6a", "¿En qué unidades sale?", [paso("Multiplicamos kPa por m³.", r`10^3\ \mathrm{Pa}\cdot\mathrm{m^3} = 1\ \mathrm{kJ}`)], "Directamente en kJ.")],
    [7, duda("ex-cuatro-procesos-7a", "¿No cede calor en DA?", [paso("Recordamos que DA es adiabático.", r`Q_{DA} = 0`)], "Solo en AB.")],
    [8, duda("ex-cuatro-procesos-8a", "¿Cuánto trabajo es?", [paso("Restamos los calores.", r`455{,}8 - 329{,}6 = 126{,}2\ \mathrm{kJ}`)], "Unos 126 kJ por ciclo.")],
  ]),
  ejercicio(26, "ex-recta", [
    [1, duda("ex-recta-1a", "¿Cómo sé que T_C es 300 K si BC es una recta?", [paso("Miramos el otro proceso que une C con B: es isotermo.")], "Los estados son los mismos, se llegue como se llegue.")],
    [2, duda("ex-recta-2a", "¿Tiene que estar A por debajo de C?", [paso("Comparamos: una es adiabática y la otra isoterma.", r`0{,}644 < 1`)], "Sí, la adiabática cae más.")],
    [3, duda("ex-recta-3a", "¿Por qué no calculo los moles?", [paso("Sustituimos n R T por p·V en cada estado.")], "No hacen falta. Si los quieres, son 0,975 mol.")],
    [4, duda("ex-recta-4a", "¿De dónde sale 15,47?", [paso("Multiplicamos p·V en A con las cifras sin redondear.", r`0{,}6444\cdot 24 \approx 15{,}47`)], "En B son 3 · 8 = 24.")],
    [5, duda("ex-recta-5a", "¿No se puede usar una fórmula de proceso?", [paso("Miramos qué se mantiene constante: nada.")], "Se calcula el área directamente.")],
    [6, duda("ex-recta-6a", "¿Por qué 24 delante?", [paso("Sustituimos n R T por p·V.", r`3\cdot 8 = 24\ \mathrm{atm\cdot L}`)], "Es el valor de toda la isoterma.")],
    [7, duda("ex-recta-7a", "¿Q_BC = W_BC aunque no sea isoterma?", [paso("Aplicamos el primer principio entre los extremos.", r`\Delta U_{BC} = 0 \Rightarrow Q = W`)], "Sí: basta con que empiece y acabe a la misma temperatura.")],
    [8, duda("ex-recta-8a", "¿De dónde sale dQ/dV?", [paso("Escribimos el primer principio en un paso pequeño.", r`dQ = \tfrac52\,d(p\,V) + p\,dV`), paso("Derivamos el producto y juntamos los términos con p.", r`dQ = \tfrac72\,p\,dV + \tfrac52\,V\,dp`)], "En la recta, dp/dV vale −1/8.")],
    [9, duda("ex-recta-9a", "¿Por qué cede calor si se sigue expandiendo?", [paso("Seguimos la temperatura: al final de la recta baja deprisa.")], "La energía interna que pierde el gas es mayor que el trabajo que hace.")],
    [10, duda("ex-recta-10a", "¿No era Q_BC = 3240 J?", [paso("Restamos lo que cede en el último tramo.", r`4320 - 1080 = 3240\ \mathrm{J}`)], "Ese es el calor neto. El rendimiento se calcula con el que entra.")],
    [11, duda("ex-recta-11a", "¿Y si divido entre 3240?", [paso("Lo calculamos.", r`\frac{570}{3240} \approx 0{,}176`)], "Es un atajo que da un rendimiento demasiado alto: descuenta del calor absorbido una parte que se cede.")],
  ]),
  ejercicio(27, "ex-diez-moles", [
    [1, duda("ex-diez-moles-1a", "¿Tan caliente?", [paso("Repasamos la cuenta: 124 500 entre 83,14.")], "Sí: es la temperatura máxima del ciclo.")],
    [2, duda("ex-diez-moles-2a", "¿Y T_B?", [paso("Aplicamos la ecuación de estado en B.", r`\frac{2\cdot 10^{5}\cdot 0{,}479}{83{,}14} \approx 1153\ \mathrm{K}`)], "Es también la de C.")],
    [3, duda("ex-diez-moles-3a", "¿Está bien que C sea el volumen máximo?", [paso("Recorremos el ciclo: dos expansiones y una compresión.")], "Sí: C está al final de las dos expansiones.")],
    [4, duda("ex-diez-moles-4a", "¿Puedo sacarla desde C?", [paso("Usamos V/T constante en CD.", r`1153\cdot\frac{249}{958} \approx 299`)], "Sí.")],
    [5, duda("ex-diez-moles-5a", "¿Cuánto vale n R?", [paso("Multiplicamos una vez y lo guardamos.", r`10\cdot 8{,}314 = 83{,}14\ \mathrm{J/K}`)], "Sale en todos los procesos.")],
    [6, duda("ex-diez-moles-6a", "¿Puedo usar las presiones en el logaritmo?", [paso("Ponemos p_B entre p_C.", r`\ln\frac{2{,}00}{1} \approx 0{,}69`)], "Sí, es el mismo cociente.")],
    [7, duda("ex-diez-moles-7a", "¿Y ΔU?", [paso("Restamos: ΔU = Q − W.", r`-248{,}3 + 70{,}9 \approx -177{,}4\ \mathrm{kJ}`)], "Es 5/2 de W.")],
    [8, duda("ex-diez-moles-8a", "¿Cómo compruebo todo el ciclo?", [paso("Sumamos las variaciones de energía interna.", r`-71{,}7 + 0 - 177{,}3 + 249 = 0`)], "Tiene que dar cero.")],
    [9, duda("ex-diez-moles-9a", "¿Por qué no entra Q_CD?", [paso("Miramos su signo: es negativo.")], "Es calor cedido, no absorbido.")],
  ]),
  ejercicio(28, "ex-treinta-atm", [
    [1, duda("ex-treinta-atm-1a", "¿Para qué quiero γ?", [paso("Buscamos lo que pide la adiabática AB.")], "Para pasar de A a B.")],
    [2, duda("ex-treinta-atm-2a", "¿Qué otros estados tienen este volumen?", [paso("Leemos el final: D está en el volumen inicial.", r`V_D = V_A`)], "Solo D.")],
    [3, duda("ex-treinta-atm-3a", "¿Lo compruebo con p·V/T?", [paso("Comparamos A y B.", r`\frac{30\cdot 7{,}97}{971} \approx \frac{1{,}5\cdot 48{,}1}{293}`)], "Los dos dan 0,246.")],
    [4, duda("ex-treinta-atm-4a", "¿Por qué T_D es igual?", [paso("Miramos el proceso CD: es isotermo.")], "No cambia entre C y D.")],
    [5, duda("ex-treinta-atm-5a", "¿Lo compruebo con DA?", [paso("Usamos p/T constante.", r`1{,}5\cdot\frac{1942}{293} \approx 9{,}94`)], "Coincide.")],
    [6, duda("ex-treinta-atm-6a", "¿Y ΔU?", [paso("Cambiamos el signo del trabajo.", r`\Delta U_{AB} \approx 25{,}4\ \mathrm{kJ}`)], "El gas se calienta.")],
    [7, duda("ex-treinta-atm-7a", "¿Cuánto sube la energía interna?", [paso("Restamos el trabajo al calor.", r`60{,}6 - 24{,}2 = 36{,}4\ \mathrm{kJ}`)], "Son 3/2 de W.")],
    [8, duda("ex-treinta-atm-8a", "¿Por qué trabaja más que en BC?", [paso("Comparamos cuánto se expande: 32 L frente a 8.")], "Aunque la presión baja, recorre mucho más volumen.")],
    [9, duda("ex-treinta-atm-9a", "¿Suman cero las ΔU?", [paso("Las ponemos en orden.", r`25{,}4 + 36{,}3 + 0 - 61{,}7 = 0`)], "Sí: el ciclo cierra.")],
    [10, duda("ex-treinta-atm-10a", "¿Puedo hacerlo solo con calores?", [paso("Restamos el cedido al absorbido.", r`60{,}6 + 53{,}5 - 61{,}7 = 52{,}4`)], "Sí, salvo el redondeo.")],
  ]),
  ejercicio(29, "ex-cuarenta-bar", [
    [1, duda("ex-cuarenta-bar-1a", "¿Qué dato de C tengo ya?", [paso("Miramos BC: es a presión constante.", r`p_C = 16\ \mathrm{bar}`)], "Falta su volumen.")],
    [2, duda("ex-cuarenta-bar-2a", "¿Los bar valen aquí?", [paso("Vemos que solo aparece un cociente de presiones.")], "Sí: la unidad se simplifica.")],
    [3, duda("ex-cuarenta-bar-3a", "¿Lo compruebo con la adiabática?", [paso("Usamos T y p entre A y C.", r`900\cdot\left(\frac{16}{40}\right)^{0{,}4/1{,}4} \approx 693`)], "Coincide.")],
    [4, duda("ex-cuarenta-bar-4a", "¿Y los moles?", [paso("Vemos que no hacen falta: n R T es p·V.", r`n \approx 2{,}14\ \mathrm{mol}`)], "Si los calculas, salen estos.")],
    [5, duda("ex-cuarenta-bar-5a", "¿Por qué uso 7,697 y no 7,70?", [paso("Guardamos una cifra más porque va a restarse.")], "Así el resultado no arrastra el redondeo.")],
    [6, duda("ex-cuarenta-bar-6a", "¿De dónde salen 7/2 y 5/2?", [paso("Dividimos entre W = n R ΔT.", r`\frac{c_p}{R} = \frac72;\quad \frac{c_V}{R} = \frac52`)], "Evitan calcular n y ΔT.")],
    [7, duda("ex-cuarenta-bar-7a", "¿Por qué el mismo valor que ΔU en BC?", [paso("Comparamos: BC baja de 900 a 693 K y CA lo sube otra vez.")], "En el ciclo, ΔU tiene que sumar cero.")],
    [8, duda("ex-cuarenta-bar-8a", "¿Cuánto trabajo da el ciclo?", [paso("Sumamos los tres trabajos.", r`14\,660 - 3685 - 9213 \approx 1762\ \mathrm{J}`)], "Es la diferencia de calores.")],
  ]),
  ejercicio(30, "ex-ciclo-inverso", [
    [1, duda("ex-ciclo-inverso-1a", "¿Qué sé de C?", [paso("Leemos los dos procesos que lo tocan.", r`T_C = 500\ \mathrm{K};\quad p_C = p_B`)], "Con eso basta para hallar su volumen.")],
    [2, duda("ex-ciclo-inverso-2a", "¿La presión sube más que la temperatura?", [paso("Comparamos: T crece un 20 % y p, un 58 %.")], "Sí: el exponente es mayor que 1.")],
    [3, duda("ex-ciclo-inverso-3a", "¿Compruebo C con la isoterma?", [paso("Multiplicamos p·V en A y en C.", r`2\cdot 20{,}5 \approx 3{,}155\cdot 13{,}0`)], "Los dos dan 41 atm·L.")],
    [4, duda("ex-ciclo-inverso-4a", "¿Quién da esa energía?", [paso("Miramos el signo de W: el gas lo recibe.")], "El exterior, al comprimirlo.")],
    [5, duda("ex-ciclo-inverso-5a", "¿Y ΔU?", [paso("Calculamos Q − W.", r`-2079 + 831 \approx -1247\ \mathrm{J}`)], "Anula la de AB.")],
    [6, duda("ex-ciclo-inverso-6a", "¿Es el único calor que entra?", [paso("Repasamos los otros dos: cero y negativo.")], "Sí, solo absorbe calor en CA.")],
    [7, duda("ex-ciclo-inverso-7a", "¿Qué hace este ciclo?", [paso("Seguimos el calor: lo toma a 500 K y lo cede a más temperatura.")], "Es lo que hace un frigorífico, y por eso necesita trabajo.")],
  ]),
  ejercicio(31, "ex-veinte-bar", [
    [1, duda("ex-veinte-bar-1a", "¿Cómo sale ese exponente?", [paso("Despejamos V de T·V elevado a γ − 1.", r`\frac{V_B}{V_A} = \left(\frac{T_A}{T_B}\right)^{1/(\gamma - 1)}`)], "Con γ = 1,4, 1/0,4 = 2,5.")],
    [2, duda("ex-veinte-bar-2a", "¿Vale también p·V elevado a γ?", [paso("La aplicamos con los mismos volúmenes.", r`20\cdot\left(\frac{300}{616}\right)^{1{,}4} \approx 7{,}31`)], "Sí.")],
    [3, duda("ex-veinte-bar-3a", "¿No era más fácil desde B?", [paso("Comparamos: con la isoterma hacen falta p_B y V_B.", r`7{,}31\cdot\frac{616}{300} \approx 15`)], "También sale, pero arrastra redondeos.")],
    [4, duda("ex-veinte-bar-4a", "¿De dónde salen 600 y 450?", [paso("Multiplicamos en el SI: 20·10⁵ Pa por 3·10⁻⁴ m³.", r`600\cdot\frac{300}{400} = 450`)], "En B baja como la temperatura.")],
    [5, duda("ex-veinte-bar-5a", "¿Por qué 450 delante?", [paso("Sustituimos n R T por p·V en B.")], "Es el mismo en toda la isoterma.")],
    [6, duda("ex-veinte-bar-6a", "¿Por qué coincide con W_AB?", [paso("Comparamos los saltos: 100 K en los dos.")], "Las dos cantidades son n c_V por 100 K.")],
    [7, duda("ex-veinte-bar-7a", "¿Es un motor?", [paso("Miramos el signo del trabajo: positivo.")], "Sí: da 51 J en cada vuelta.")],
    [8, duda("ex-veinte-bar-8a", "¿Puedo usar 51?", [paso("Probamos con las dos cifras.", r`\frac{51}{375} = 0{,}136`)], "Casi igual, pero guarda un decimal más.")],
  ]),
  ejercicio(32, "ex-maximos", [
    [1, duda("ex-maximos-1a", "¿Cómo sé dónde va cada máximo?", [paso("Dibujamos el ciclo: arriba está BC, a la derecha DA.")], "Y el punto más alejado del origen es C, el más caliente.")],
    [2, duda("ex-maximos-2a", "¿Los 7 bar y los 7 L tienen que coincidir?", [paso("Separamos los dos datos: uno es de B y otro de A.")], "No, es casualidad. Hace que V_B salga 1 L.")],
    [3, duda("ex-maximos-3a", "¿Y con la ecuación de estado?", [paso("Comparamos p·V en B y en C: 7 y 14.", r`\frac{14}{7} = \frac{800}{400}`)], "También: van con T.")],
    [4, duda("ex-maximos-4a", "¿Compruebo D con A?", [paso("Usamos p/T constante en DA.", r`\frac{1{,}21}{1} \approx \frac{485}{400}`)], "Coincide.")],
    [5, duda("ex-maximos-5a", "¿Los moles?", [paso("Los calculamos si los piden, con 700 J entre R T.", r`\frac{700}{8{,}314\cdot 400} \approx 0{,}21\ \mathrm{mol}`)], "No hacen falta.")],
    [6, duda("ex-maximos-6a", "¿Aquí está todo el calor absorbido?", [paso("Revisamos los demás: AB y DA lo ceden y CD no tiene.")], "Sí, solo entra calor en BC.")],
    [7, duda("ex-maximos-7a", "¿De dónde sale 848?", [paso("Multiplicamos en D: 1,212 bar por 7 L.", r`1{,}2117\cdot 7\cdot 100 \approx 848`)], "En C son 7 · 2 · 100 = 1400.")],
    [8, duda("ex-maximos-8a", "¿Suman cero las ΔU?", [paso("Las ponemos en orden.", r`0 + 1750 - 1379 - 371 = 0`)], "Sí.")],
    [9, duda("ex-maximos-9a", "¿Lo compruebo con los calores?", [paso("Sumamos los tres.", r`-1362 + 2450 - 371 = 717`)], "Coincide.")],
  ]),
];
