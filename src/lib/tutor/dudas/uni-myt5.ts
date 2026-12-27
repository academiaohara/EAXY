import type { Doubt, DoubtAnchor, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Mecánica y Termodinámica: dudas de alumno de cada ejercicio del cuaderno `myt5-ejercicios` (Tema 5,
 * Termometría y calorimetría; `ejercicios/uni-myt/CalorEjercicios.tsx`). Una entrada por ejercicio, con `index` desde
 * 0 y el paso desde 1. Cómo se escriben: `docs/tutor-dudas.md`.
 */

const r = String.raw;
const COURSE = "Ingeniería; Mecánica y Termodinámica";

const paso = (say: string, tex?: string): DoubtStep => ({ say, ...(tex ? { tex } : {}) });

const duda = (id: string, question: string, steps: DoubtStep[], result: string): Doubt => ({
  id: `myt5-${id}`,
  question,
  steps,
  result: { say: result },
});

const ejercicio = (index: number, slug: string, sections: [DoubtAnchor, Doubt][]): ExerciseDoubts => ({
  id: `myt5-${slug}`,
  setId: "myt5-ejercicios",
  index,
  course: COURSE,
  sections: sections.reduce<{ at: DoubtAnchor; doubts: Doubt[] }[]>((acc, [at, doubt]) => {
    const same = acc.find((section) => section.at === at);
    if (same) same.doubts.push(doubt);
    else acc.push({ at, doubts: [doubt] });
    return acc;
  }, []),
});

export const DUDAS_UNI_MYT5: ExerciseDoubts[] = [
  // ── Ejercicios propios ──────────────────────────────────────────────────
  ejercicio(0, "fahrenheit", [
    [1, duda("de-donde", "¿De dónde salen el 5 y el 9?", [paso("Comparamos los grados que hay entre los puntos fijos: 100 y 180.", r`\frac{100}{180} = \frac{5}{9}`)], "Es la fracción simplificada.")],
    [2, duda("resto-primero", "¿Multiplico antes de restar?", [paso("Miramos qué mide t_F − 32: los grados que hay sobre el hielo fundente.")], "No: primero se resta 32 y después se multiplica.")],
    [3, duda("grado-k", "¿Se dice «grados kelvin»?", [paso("Tratamos el kelvin como una unidad, igual que el metro.")], "No: se dice 310 kelvin, sin «grados».")],
    [4, duda("misma-letra", "¿Por qué puedo poner la misma letra?", [paso("Buscamos justo la temperatura en la que los dos números coinciden.", r`t_C = t_F = t`)], "Es la condición del enunciado.")],
    [5, duda("comprobar-40", "¿Cómo lo compruebo?", [paso("Convertimos −40 °F.", r`\frac{5}{9}\,(-40 - 32) = -40`)], "Sale lo mismo.")],
  ]),
  ejercicio(1, "termometro-mal", [
    [1, duda("cual-real", "¿Cuál es x y cuál es t?", [paso("Separamos lo que se lee de lo que hay.")], "x es la lectura y t, la temperatura real.")],
    [2, duda("restar-dos", "¿Basta con restar 2?", [paso("Probamos en el otro punto fijo.", r`97 - 2 = 95 \neq 100`)], "No: el error cambia con la temperatura.")],
    [3, duda("por-que-existe", "¿Tiene que haber un punto así?", [paso("Miramos los errores en los extremos: marca 2 de más abajo y 3 de menos arriba.")], "Sí: el error pasa de positivo a negativo y en medio se anula.")],
    [4, duda("comprueba-40", "¿Es correcto?", [paso("Sustituimos 40 en la fórmula.", r`\frac{100}{95}\cdot 38 = 40`)], "Sí.")],
  ]),
  ejercicio(2, "anillo", [
    [1, duda("se-cierra", "¿El hueco no se hace más pequeño?", [paso("Pensamos en el borde interior como una barra curva: también se alarga.")], "No: al calentar, el hueco crece.")],
    [2, duda("sin-pi", "¿Uso el diámetro o la circunferencia?", [paso("Vemos que las dos crecen en la misma proporción.", r`L = \pi d`)], "El diámetro basta: π se simplifica.")],
    [3, duda("pasar-metros", "¿Paso a metros?", [paso("Miramos las unidades de la fracción.", r`\frac{\mathrm{mm}}{\mathrm{mm}}`)], "No hace falta: se simplifican.")],
    [4, duda("por-que-sube-mas", "¿Por qué se calienta algo más en la práctica?", [paso("Miramos la holgura: a esa temperatura entra justo.")], "Para poder colocarlo antes de que se enfríe.")],
  ]),
  ejercicio(3, "placa-agujero", [
    [1, duda("por-que-doble", "¿Por qué el doble?", [paso("Tenemos en cuenta que crecen los dos lados a la vez.", r`(1 + \alpha\Delta T)^2 \approx 1 + 2\alpha\Delta T`)], "El término con α² es despreciable.")],
    [2, duda("resto-agujero", "¿Resto el agujero?", [paso("Leemos lo que se pide: el rectángulo exterior.")], "No. Se restaría para el área de material.")],
    [3, duda("tanto-por-ciento", "¿Es mucho?", [paso("Comparamos con el área inicial.", r`\frac{9{,}6}{2000} = 0{,}0048`)], "Menos del 0,5 %.")],
    [4, duda("alfa-o-beta", "¿Aquí uso α o β?", [paso("Miramos qué magnitud es: el radio es una longitud.")], "α. Con β saldría el área del agujero.")],
  ]),
  ejercicio(4, "deposito-gasolina", [
    [1, duda("hueco-deposito", "¿El interior vacío también crece?", [paso("Recordamos los agujeros: crecen como si estuvieran llenos.")], "Sí, con la γ del acero.")],
    [2, duda("exponentes", "¿Cómo resto con exponentes distintos?", [paso("Los ponemos iguales.", r`3{,}6\cdot 10^{-5} = 0{,}36\cdot 10^{-4}`)], "Quedan 9,5 − 0,36 = 9,14.")],
    [3, duda("v-cero", "¿V₀ es el del líquido o el del depósito?", [paso("Recordamos que al principio está lleno hasta el borde.")], "Son iguales: 50 L.")],
    [4, duda("sin-deposito", "¿Y si el depósito no se dilatara?", [paso("Usamos solo la γ de la gasolina.", r`9{,}5\cdot 10^{-4}\cdot 50\cdot 25 \approx 1{,}19\ \mathrm{L}`)], "Se derramaría un poco más.")],
  ]),
  ejercicio(5, "sensibilidad", [
    [1, duda("resta-vidrio", "¿Cómo hago la resta?", [paso("Pasamos el vidrio a 10⁻⁴.", r`2{,}7\cdot 10^{-5} = 0{,}27\cdot 10^{-4}`)], "1,82 − 0,27 = 1,55.")],
    [2, duda("tan-poco", "¿Se nota un volumen tan pequeño?", [paso("Lo repartimos en una sección muy pequeña.")], "Sí: por eso el tubo es capilar.")],
    [3, duda("radio-diametro", "¿Es el radio o el diámetro?", [paso("Leemos el dato: 0,05 mm de radio.")], "El radio. Con el diámetro habría que dividir entre 2.")],
    [4, duda("mas-sensible", "¿Cómo lo haría más sensible?", [paso("Miramos la fórmula S = γ_a V / A.")], "Con más mercurio o un tubo más fino.")],
  ]),
  ejercicio(6, "frenos", [
    [1, duda("es-calor", "¿Esto es calor de verdad?", [paso("Miramos quién da la energía: el trabajo del rozamiento.")], "Es trabajo disipado, pero calienta igual que ese mismo calor.")],
    [2, duda("kmh", "¿Y si me dan km/h?", [paso("Dividimos entre 3,6.", r`\frac{90}{3{,}6} = 25\ \mathrm{m/s}`)], "Hay que pasar antes a m/s.")],
    [3, duda("los-cuatro", "¿Por qué los sumo?", [paso("Vemos que los cuatro reciben energía a la vez.")], "La energía se reparte entre los 24 kg.")],
    [4, duda("frenar-doble", "¿Y si va al doble de velocidad?", [paso("Recordamos que la energía depende de v².", r`2^2 = 4`)], "Subiría cuatro veces más.")],
  ]),
  ejercicio(7, "termo-electrico", [
    [1, duda("delta-t", "¿Por qué 40?", [paso("Restamos las dos temperaturas.", r`55 - 15 = 40`)], "Es lo que sube.")],
    [2, duda("kwh", "¿Cuánto es en kWh?", [paso("Dividimos entre 3,6 · 10⁶.", r`\frac{5{,}02}{3{,}6} \approx 1{,}4`)], "1,4 kWh útiles.")],
    [3, duda("divido-rendimiento", "¿Multiplico o divido por el rendimiento?", [paso("Pensamos qué potencia es menor: la que aprovecha el agua.")], "Para hallar la útil se multiplica.")],
    [4, duda("segundos", "¿Por qué sale en segundos?", [paso("Escribimos el vatio como julio por segundo.", r`\frac{\mathrm{J}}{\mathrm{J/s}} = \mathrm{s}`)], "Se divide entre 60 para pasarlo a minutos.")],
  ]),
  ejercicio(8, "tres-cuerpos", [
    [1, duda("signos-tres", "¿Pongo signo menos a los metales?", [paso("Escribimos T final menos T inicial en todos.")], "No: el signo sale solo de la resta.")],
    [2, duda("quien-manda", "¿Cuál influye más?", [paso("Comparamos las tres capacidades.")], "El agua, con mucha diferencia.")],
    [3, duda("media-simple", "¿No es la media de 20, 150 y 80?", [paso("Con esa media daríamos el mismo peso a los tres.")], "No: cada temperatura cuenta según su m c.")],
    [4, duda("vaporiza", "¿Y si el hierro hace hervir algo de agua?", [paso("Pensamos qué le pasa a ese vapor: condensa en el agua fría.")], "El estado final es el mismo si no escapa.")],
  ]),
  ejercicio(9, "calor-especifico", [
    [1, duda("por-que-sumo", "¿Por qué sumo A al agua?", [paso("Vemos que los dos empiezan a 18 °C y acaban a 26 °C.")], "Tienen el mismo salto de temperatura.")],
    [2, duda("calorias", "¿Por qué en calorías?", [paso("Aprovechamos que el agua tiene c = 1 cal/(g °C).")], "Es más cómodo; al final se pasa a julios.")],
    [3, duda("sesenta-nueve", "¿De dónde sale 69?", [paso("Restamos en el orden que da positivo.", r`95 - 26 = 69`)], "Es lo que se enfría.")],
    [4, duda("olvido", "¿Y si olvido el calorímetro?", [paso("Repetimos la cuenta con 200 g.", r`\frac{1600}{20\,700} \approx 0{,}077`)], "Saldría un valor menor que el real.")],
  ]),
  ejercicio(10, "equivalente-agua", [
    [1, duda("donde-a", "¿Por qué A va con los 200 g?", [paso("Miramos con quién compartía temperatura al principio.")], "Estaba a 15 °C, como el agua que contenía.")],
    [2, duda("signo-cede", "¿Y el signo?", [paso("Pasamos ese término al otro lado.")], "Queda positivo: cedido igual a ganado.")],
    [3, duda("sin-perdidas", "¿Y si A fuera cero?", [paso("Calculamos la mezcla solo con el agua.", r`\frac{200\cdot 15 + 150\cdot 60}{350} \approx 34{,}3`)], "Quedaría más caliente: el calorímetro se lleva parte.")],
    [4, duda("para-siempre", "¿Vale para otros experimentos?", [paso("Miramos de qué depende A: del vaso, no del agua que se eche.")], "Sí, mientras sea el mismo calorímetro.")],
  ]),
  ejercicio(11, "hielo-a-vapor", [
    [1, duda("signo-15", "¿Pongo −15 o 15?", [paso("Restamos final menos inicial.", r`0 - (-15) = 15`)], "Positivo: el hielo recibe calor.")],
    [2, duda("sin-delta", "¿Por qué no hay ΔT?", [paso("Recordamos que durante la fusión la temperatura es siempre 0 °C.")], "Solo cuentan la masa y el calor latente.")],
    [3, duda("ca-aqui", "¿Qué calor específico va aquí?", [paso("Miramos la fase: ya es líquido.")], "El del agua.")],
    [4, duda("la-mayor", "¿Por qué es tan grande?", [paso("Comparamos los dos calores latentes.", r`\frac{22{,}5}{3{,}34} \approx 6{,}7`)], "Vaporizar cuesta casi siete veces más que fundir.")],
    [5, duda("cuanto-hierve", "¿Cuánto de ese tiempo está hirviendo?", [paso("Dividimos el último calor entre la potencia.", r`\frac{450\,000}{500} = 900\ \mathrm{s}`)], "15 de los 20 minutos.")],
  ]),
  ejercicio(12, "leer-grafica", [
    [1, duda("minuto-medio", "¿1,5 min son 1 min y 50 s?", [paso("Multiplicamos por 60.", r`1{,}5\cdot 60 = 90\ \mathrm{s}`)], "No: son 90 segundos.")],
    [2, duda("solido-liquido", "¿Es el del sólido o el del líquido?", [paso("Miramos la fase en ese tramo.")], "El del sólido. El del líquido saldría del tramo siguiente.")],
    [3, duda("no-sube", "Si recibe calor, ¿por qué no sube?", [paso("Nos fijamos en la fase: está cambiando.")], "El calor se emplea en fundirlo.")],
    [4, duda("fundido-entero", "¿Tiene que fundirse entero?", [paso("Usamos los 0,5 kg completos.")], "Sí: el tramo horizontal acaba cuando no queda sólido.")],
  ]),
  ejercicio(13, "se-funde-todo", [
    [1, duda("por-que-cero", "¿Por qué hasta 0 °C?", [paso("Elegimos la temperatura a la que se funde el hielo.")], "Sirve para comparar, aunque el final sea otro.")],
    [2, duda("dos-sumandos", "¿Qué es cada sumando?", [paso("Separamos el camino del hielo.", r`1 + 16 = 17`)], "1 kcal para calentarlo y 16 para fundirlo.")],
    [3, duda("si-fuera-menor", "¿Y si saliera menor?", [paso("Vemos que entonces no llegaría para fundirlo.")], "El final sería 0 °C, con hielo y agua.")],
    [4, duda("masa-total", "¿Por qué 0,7 kg?", [paso("Contamos también el hielo, que ya es agua.")], "Se calienta toda la masa junta.")],
  ]),
  ejercicio(14, "vapor-hielo", [
    [1, duda("sin-calentar", "¿No caliento antes el hielo?", [paso("Miramos su temperatura inicial: 0 °C.")], "Ya está en su punto de fusión.")],
    [2, duda("cinco-kcal", "¿De dónde salen las 5 kcal?", [paso("Enfriamos los 50 g condensados, que son agua a 100 °C.", r`0{,}05\cdot 100 = 5`)], "De enfriar esa agua.")],
    [3, duda("queda-vapor", "¿Puede quedar vapor?", [paso("Comprobamos si todo podría llegar a 100 °C.", r`24 + 0{,}3\cdot 100 = 54 > 27`)], "No: el hielo pediría más de lo que da el vapor al condensar.")],
    [4, duda("una-ecuacion", "¿Se puede hacer en una ecuación?", [paso("Escribimos todos los calores con T.", r`24 + 0{,}3\,T = 27 + 0{,}05\,(100 - T)`)], "Sí, y da lo mismo.")],
  ]),
  // ── Cuestiones de examen ────────────────────────────────────────────────
  ejercicio(15, "tres-muestras", [
    [1, duda("inverso", "¿Por qué al revés?", [paso("Vemos que c está en el denominador.")], "Si pide más calor por grado, sube menos grados.")],
    [2, duda("kelvin-grado", "¿Importa que c esté en kelvin?", [paso("Usamos solo la diferencia de temperaturas.", r`1\ \mathrm{K} = 1\ °\mathrm{C}`)], "No: un incremento vale lo mismo.")],
    [3, duda("numeros", "¿Hace falta calcular?", [paso("Podemos comparar solo los tres calores específicos.")], "No; los números solo lo confirman.")],
    [4, duda("directo", "¿Ahora es directo?", [paso("Vemos que c está multiplicando.")], "Sí: más calor específico, más calor.")],
    [5, duda("orden-contrario", "¿Es casualidad que salga al revés?", [paso("En un caso dividimos entre c y en el otro multiplicamos.")], "No: los dos órdenes son siempre opuestos.")],
  ]),
  ejercicio(16, "monedas", [
    [1, duda("falta-a", "El enunciado no da A", [paso("La dejamos como incógnita.")], "De su valor depende la respuesta.")],
    [2, duda("masa-monedas", "¿De dónde sale 0,085?", [paso("Multiplicamos diez monedas por 8,50 g.", r`10\cdot 8{,}5 = 85\ \mathrm{g}`)], "En kilos, 0,085.")],
    [3, duda("despejar-a", "¿Cómo despejo?", [paso("Dividimos primero entre 4180 · 15.", r`0{,}1 + A \approx 0{,}110`)], "Se resta 0,1 y quedan unos 10 g.")],
    [4, duda("que-significa", "¿Qué me dice este número?", [paso("Lo comparamos con 440.")], "Es menor: no sería níquel puro.")],
  ]),
  ejercicio(17, "resistencia-deposito", [
    [1, duda("paredes", "¿Qué aporta «adiabáticas»?", [paso("Miramos si se pierde calor.")], "No se pierde nada: toda la energía va al agua.")],
    [2, duda("densidad", "¿Para qué dan la densidad del agua?", [paso("Pasamos de volumen a masa.", r`m = 1000\cdot 0{,}05 = 50\ \mathrm{kg}`)], "Para eso.")],
    [3, duda("valvula", "¿Por qué hace falta la válvula?", [paso("Pensamos qué pasaría sin ella: el vapor subiría la presión.")], "Con más presión, el agua no herviría a 100 °C.")],
    [4, duda("total", "¿Y desde el principio?", [paso("Sumamos los dos tiempos.", r`5{,}2 + 31{,}25 \approx 36{,}5\ \mathrm{h}`)], "Un día y medio.")],
  ]),
  ejercicio(18, "resistencia-hielo", [
    [1, duda("tres-tramos", "¿Cuántos tramos hay?", [paso("Escribimos el camino.", r`-3 \to 0 \to 20\ °\mathrm{C}`)], "Tres: calentar hielo, fundir y calentar agua.")],
    [2, duda("domina", "¿Cuál de los tres pesa más?", [paso("Comparamos las cantidades.")], "La fusión, casi el 80 % del total.")],
    [3, duda("veintitres", "¿No sube 23 °C?", [paso("Descontamos los 3 primeros grados, que los subió como hielo.")], "Como agua, solo 20.")],
    [4, duda("kilovatio", "¿Pongo 1 o 1000?", [paso("Vemos que el calor está en julios.", r`1\ \mathrm{kW} = 1000\ \mathrm{J/s}`)], "1000.")],
  ]),
  ejercicio(19, "nitrogeno", [
    [1, duda("restar-directo", "¿Puedo restar 77 y 20?", [paso("Miramos las escalas: una está en kelvin y la otra en °C.")], "No: antes hay que igualarlas.")],
    [2, duda("gramos", "¿Por qué en gramos?", [paso("Miramos las unidades de c: cal/(g °C).")], "Para que coincidan.")],
    [3, duda("no-calienta", "¿No se calienta el nitrógeno?", [paso("Recordamos que, mientras quede líquido, hierve a 77 K.")], "No: solo cambia de fase.")],
    [4, duda("litros-cm3", "¿Cuántos cm³ tiene un litro?", [paso("Recordamos que un litro es un dm³.", r`1\ \mathrm{L} = 1000\ \mathrm{cm^3}`)], "Mil.")],
  ]),
  ejercicio(20, "agua-aceite-hielo", [
    [1, duda("ochenta", "¿Por qué no sale 80, la media?", [paso("Vemos que el aceite tiene la mitad de calor específico.")], "El agua tira más de la temperatura hacia la suya.")],
    [2, duda("comparar-primero", "¿Por qué no pongo la ecuación directamente?", [paso("No sabemos si se funde todo el hielo.")], "Primero hay que comparar los calores.")],
    [3, duda("llega-calentar", "¿Llega al menos para ponerlo a 0 °C?", [paso("Miramos solo el primer sumando.", r`41\,800 > 10\,450`)], "Sí, y todavía sobra para fundir una parte.")],
    [4, duda("cuanto-funde", "¿Cuánto se funde?", [paso("Dividimos lo que queda entre el calor latente.", r`\frac{41\,800 - 10\,450}{3{,}33\cdot 10^5} \approx 0{,}094\ \mathrm{kg}`)], "Unos 94 g.")],
  ]),
  ejercicio(21, "calorimetro-aluminio", [
    [1, duda("vaso-cuenta", "¿Por qué cuenta el vaso?", [paso("Vemos que está en contacto con el agua y a su misma temperatura.")], "También se enfría y cede calor.")],
    [2, duda("menos-que-cede", "¿Qué comprueba este número?", [paso("Lo comparamos con lo que cede el agua.", r`7535 < 18\,504`)], "Que el hielo llega a 0 °C y sobra calor.")],
    [3, duda("t-negativa", "¿Y si supongo que se funde todo?", [paso("Planteamos la ecuación con T como incógnita.")], "Sale T negativa: esa hipótesis es falsa.")],
    [4, duda("queda", "¿Cuánto hielo queda?", [paso("Restamos de los 180 g.", r`180 - 33 = 147\ \mathrm{g}`)], "147 g.")],
  ]),
  ejercicio(22, "metal-hielo", [
    [1, duda("sin-agua", "¿Dónde está el agua?", [paso("Vemos que al principio no hay: solo saldrá del hielo.")], "El metal hace aquí el papel del cuerpo caliente.")],
    [2, duda("por-poco", "Son muy parecidos, ¿redondeo?", [paso("Los comparamos sin redondear.", r`360\,000 < 374\,800`)], "No: aunque sea por poco, no llega.")],
    [3, duda("dato-de-mas", "¿Para qué dan el calor específico del agua?", [paso("Solo lo usaríamos si se fundiera todo.")], "Es un dato que sobra; hay que descubrirlo al comparar.")],
    [4, duda("hace-falta", "¿Tengo que calcularlo?", [paso("Releemos el enunciado: solo pide la temperatura.")], "No es obligatorio, pero confirma que queda hielo.")],
  ]),
  ejercicio(23, "hielo-mitad", [
    [1, duda("sin-ch", "¿Y el calor específico del hielo?", [paso("Vemos que el hielo ya está a 0 °C.")], "No hace falta: solo se funde.")],
    [2, duda("tan-poco-hielo", "¿No es muy poco hielo?", [paso("Comparamos el calor latente con el calor específico del agua.", r`\frac{3{,}33\cdot 10^5}{4186} \approx 80`)], "No: fundir pide lo mismo que enfriar esa masa de agua 80 °C.")],
    [3, duda("diez-grados", "¿Entonces quedará a 10 °C?", [paso("Además de fundir el hielo, tenemos que calentar el agua que sale de él.")], "No, un poco menos.")],
    [4, duda("masa-hielo-mitad", "¿De dónde sale 0,0377?", [paso("Dividimos la masa de hielo sin redondear.", r`\frac{0{,}0754}{2} = 0{,}0377`)], "Es la mitad del hielo.")],
  ]),
  ejercicio(24, "hielo-kcal", [
    [1, duda("comun", "¿Sirve para los dos apartados?", [paso("Vemos que el agua inicial es la misma.")], "Sí: solo cambia el hielo.")],
    [2, duda("cual-de-los-dos", "¿Qué parte es la de calentar?", [paso("Separamos los sumandos.", r`6{,}25 + 40`)], "6,25 kcal para calentar y 40 para fundir.")],
    [3, duda("que-piden", "¿Doy la que se funde o la que queda?", [paso("Releemos el enunciado.")], "La que queda.")],
    [4, duda("rehacer", "¿Hay que volver a comparar?", [paso("Hemos cambiado la masa de hielo.", r`25 > 23{,}125`)], "Sí: ahora estamos en el otro caso.")],
    [5, duda("mas-de-uno", "¿Por qué 1,25?", [paso("Sumamos el agua y el hielo ya fundido.", r`1 + 0{,}25 = 1{,}25`)], "Es toda la masa.")],
  ]),
  ejercicio(25, "hielo-equivalente", [
    [1, duda("a-gramos", "¿43 g de qué?", [paso("Recordamos qué es el equivalente en agua.")], "De agua que se enfriaría igual que el calorímetro.")],
    [2, duda("si-no-llegara", "¿Y si Q_h fuera mayor que 5430?", [paso("Vemos que el hielo no llegaría a 0 °C enfriando solo el agua.")], "Empezaría a congelarse parte del agua.")],
    [3, duda("que-comparo", "¿Qué dos cosas comparo?", [paso("Comparamos lo que queda tras calentar el hielo con lo que pide para fundirse.", r`3430 < 16\,000`)], "Falta calor.")],
    [4, duda("cal-g", "¿Las unidades encajan?", [paso("Dividimos cal entre cal/g.", r`\frac{\mathrm{cal}}{\mathrm{cal/g}} = \mathrm{g}`)], "Sí, salen gramos.")],
    [5, duda("agua-final", "¿Cuánta agua hay al final?", [paso("Sumamos la fundida.", r`500 + 42{,}9 \approx 543\ \mathrm{g}`)], "Unos 543 g.")],
  ]),
  ejercicio(26, "hielo-minimo", [
    [1, duda("minima", "¿Por qué hay una masa mínima?", [paso("Vemos que con menos hielo se fundiría todo y sobraría calor.")], "La mezcla quedaría por encima de 0 °C.")],
    [2, duda("por-que-todo", "¿Por qué se funde todo?", [paso("Queremos que cada gramo absorba lo máximo posible, y eso ocurre si se funde.")], "Así hace falta menos hielo.")],
    [3, duda("mas-hielo", "¿Y con un poco más?", [paso("Vemos que el equilibrio sigue a 0 °C.")], "Quedaría algo de hielo sin fundir.")],
    [4, duda("cede-latente", "¿Congelarse no es recibir frío?", [paso("Miramos hacia dónde va la energía.")], "El agua cede calor, y mucho: su calor latente.")],
    [5, duda("no-se-funde", "¿El hielo añadido no se funde?", [paso("Buscamos que todo acabe siendo hielo.")], "No: solo se calienta.")],
    [6, duda("tanto-hielo", "¿Por qué hace falta tanto?", [paso("Comparamos lo que absorbe cada gramo de hielo con lo que cede cada gramo de agua.", r`10\ \text{frente a}\ 99{,}55`)], "Cada gramo de hielo absorbe diez veces menos.")],
  ]),
  ejercicio(27, "intervalo", [
    [1, duda("cero-hielo", "¿Qué significa acabar a 0 °C?", [paso("Recordamos que a esa temperatura puede haber agua, hielo o los dos.")], "El reparto entre agua y hielo queda libre.")],
    [2, duda("si-mas", "¿Y si el agua estuviera más caliente?", [paso("Vemos que sobraría calor después de fundir todo.")], "La mezcla pasaría de 0 °C.")],
    [3, duda("unidades-kj", "¿Cómo pongo L_F?", [paso("La pasamos a kJ/kg, como los demás datos.", r`3{,}34\cdot 10^5\ \mathrm{J} = 334\ \mathrm{kJ}`)], "334 kJ/kg.")],
    [4, duda("se-congela", "¿Quién calienta el hielo si el agua está a 0 °C?", [paso("Recordamos que el agua que se congela cede su calor latente.")], "Bastan 63 g de los 1000.")],
    [5, duda("bajo-cero", "¿Podría estar por debajo de 0 °C?", [paso("Vemos que a presión atmosférica sería hielo.")], "No sería agua líquida.")],
  ]),
  ejercicio(28, "cobre-hierro", [
    [1, duda("dato-oculto", "No me dan la temperatura inicial", [paso("La deducimos: hielo y agua juntos, a presión atmosférica.")], "Es 0 °C.")],
    [2, duda("capacidad-hierro", "¿Cuánto vale m c del hierro?", [paso("Multiplicamos una vez y lo guardamos.", r`0{,}75\cdot 470 = 352{,}5\ \mathrm{J/K}`)], "Se usa otra vez al final.")],
    [3, duda("160-no", "¿Fundo también los 160 g?", [paso("Vemos que esos ya son agua.")], "No: solo los 18 g de hielo.")],
    [4, duda("incluye-hierro", "¿Por qué incluyo el hierro?", [paso("Al comparar lo hemos bajado hasta 0 °C.")], "Ahora vuelve a subir hasta T con los demás.")],
    [5, duda("menos-de-cien", "¿Por qué compruebo que es menor de 100?", [paso("Tenemos en cuenta que, por encima, parte del agua se vaporizaría.")], "Como sale 73,7 °C, el resultado vale.")],
  ]),
  ejercicio(29, "serpentin", [
    [1, duda("dos-terminos", "¿Por qué el vapor tiene dos términos?", [paso("Seguimos su camino: vapor, agua a 100 °C, agua a 25 °C.")], "Cede calor al condensar y también al enfriarse.")],
    [2, duda("no-se-mezcla", "El vapor va por dentro de un tubo, ¿importa?", [paso("Miramos qué se intercambia: solo calor.")], "No cambia el balance: el tubo separa las masas, no el calor.")],
    [3, duda("setenta-cinco", "¿De dónde sale 75?", [paso("Restamos: baja de 100 a 25 °C.", r`100 - 25 = 75`)], "Es su salto de temperatura.")],
    [4, duda("razonable", "¿Es un valor razonable?", [paso("Lo comparamos con el del agua que aparece en las tablas.", r`2{,}26\cdot 10^6\ \mathrm{J/kg}`)], "Coincide.")],
  ]),
  ejercicio(30, "aluminio-vapor", [
    [1, duda("cien-no-cero", "¿Por qué 100 y no 0 °C?", [paso("Miramos qué cambio de fase puede ocurrir.")], "Aquí el agua puede hervir, no congelarse.")],
    [2, duda("alcanza-cien", "¿Llega a hervir?", [paso("Comparamos los dos calores.", r`70\,980 > 50\,280`)], "Sí, y sobra calor.")],
    [3, duda("toda", "¿Podría vaporizarse toda?", [paso("Calculamos lo que haría falta.", r`0{,}15\cdot 2{,}25\cdot 10^6 = 337\,500\ \mathrm{J}`)], "No: queda muy lejos.")],
    [4, duda("tapado", "¿Afecta que esté tapado?", [paso("Vemos que la tapa conserva la masa total de agua.")], "Por eso las dos masas suman 0,15 kg. El posible aumento de presión se desprecia.")],
  ]),
];
