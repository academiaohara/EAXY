import type { Doubt, DoubtAnchor, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Mecánica y Termodinámica: dudas de alumno de cada ejercicio del cuaderno `myt3-ejercicios` (Tema 3,
 * Trabajo y energía; `ejercicios/uni-myt/EnergiaEjercicios.tsx`). Una entrada por ejercicio, con `index` desde
 * 0 y el paso desde 1. Cómo se escriben: `docs/tutor-dudas.md`.
 */

const r = String.raw;
const COURSE = "Ingeniería; Mecánica y Termodinámica";

const paso = (say: string, tex?: string): DoubtStep => ({ say, ...(tex ? { tex } : {}) });

const duda = (id: string, question: string, steps: DoubtStep[], result: string): Doubt => ({
  id: `myt3-${id}`,
  question,
  steps,
  result: { say: result },
});

const ejercicio = (index: number, slug: string, sections: [DoubtAnchor, Doubt][]): ExerciseDoubts => ({
  id: `myt3-${slug}`,
  setId: "myt3-ejercicios",
  index,
  course: COURSE,
  sections: sections.reduce<{ at: DoubtAnchor; doubts: Doubt[] }[]>((acc, [at, doubt]) => {
    const same = acc.find((section) => section.at === at);
    if (same) same.doubts.push(doubt);
    else acc.push({ at, doubts: [doubt] });
    return acc;
  }, []),
});

export const DUDAS_UNI_MYT3: ExerciseDoubts[] = [
  // ── Ejercicios propios ──────────────────────────────────────────────────
  ejercicio(0, "caja", [
    [1, duda("caja-1", "¿Por qué el coseno?", [paso("Buscamos la componente de la fuerza en la dirección en que se mueve la caja.", r`F_x = F\cos 30°`)], "Es la única que trabaja.")],
    [2, duda("caja-2", "¿Cuándo trabajaría el peso?", [paso("Necesitamos un cambio de altura.", r`W_P = mg\,(h_A - h_B)`)], "Aquí no lo hay.")],
    [3, duda("caja-3", "¿La normal no es el peso?", [paso("Sumamos las fuerzas verticales.", r`N + F\operatorname{sen} 30° = mg`)], "Es 30 N menor.")],
    [4, duda("caja-4", "¿De dónde sale el signo menos?", [paso("Miramos el ángulo entre el rozamiento y el desplazamiento.", r`\cos 180° = -1`)], "Van en sentidos contrarios.")],
    [5, duda("caja-5", "¿Por qué no aparece la velocidad inicial?", [paso("Leemos el enunciado: parte del reposo.", r`E_{cA} = 0`)], "Su energía cinética inicial es nula.")],
  ]),
  ejercicio(1, "grua", [
    [1, duda("grua-1", "¿No hace falta algo más para subir?", [paso("Pensamos en la aceleración: es nula.", r`F - mg = 0`)], "Solo al arrancar tira un poco más.")],
    [2, duda("grua-2", "¿El trabajo total no es cero?", [paso("Sumamos el del cable y el del peso.", r`58\,800 - 58\,800 = 0`)], "El total sí; se pide solo el del cable.")],
    [3, duda("grua-3", "¿Vale también F · v?", [paso("Calculamos la velocidad y multiplicamos.", r`4900 \cdot \frac{12}{20} = 2940\ \mathrm{W}`)], "Sale lo mismo.")],
    [4, duda("grua-4", "¿Por qué se divide?", [paso("Usamos la definición de rendimiento.", r`0{,}8 = \frac{P_{\text{útil}}}{P}`)], "La potencia consumida tiene que ser la mayor.")],
  ]),
  ejercicio(2, "cuesta", [
    [1, duda("cuesta-1", "¿Es necesario?", [paso("Miramos las unidades: 1 W es 1 N · 1 m/s.")], "Sí, para que la potencia salga en vatios.")],
    [2, duda("cuesta-2", "¿Por qué no acelera?", [paso("Comparamos las fuerzas: son iguales y contrarias.", r`F - 600 = 0`)], "La velocidad se mantiene.")],
    [3, duda("cuesta-3", "¿De dónde sale 588?", [paso("Calculamos la componente del peso a lo largo de la cuesta.", r`1200 \cdot 9{,}8 \cdot 0{,}05 = 588`)], "Es la que tira del coche hacia abajo.")],
    [4, duda("cuesta-4", "¿Y si el motor no llega?", [paso("Despejamos la velocidad con la potencia que tenga.", r`v = \frac{P}{F}`)], "Subiría más despacio.")],
  ]),
  ejercicio(3, "caminos", [
    [1, duda("caminos-1", "¿Por qué la primera integral es nula?", [paso("Sustituimos y = 0 en la componente x.", r`F_x = 2x \cdot 0 = 0`)], "En ese tramo la fuerza no trabaja.")],
    [2, duda("caminos-2", "¿Cómo se halla la recta?", [paso("Usamos los dos puntos.", r`\frac{3 - 0}{2 - 0} = \frac32`)], "Pasa por el origen con esa pendiente.")],
    [3, duda("caminos-3", "¿De dónde sale 3x²?", [paso("Sustituimos y en la componente x.", r`2x \cdot \tfrac32 x = 3x^2`)], "El otro sumando es x² por dy.")],
    [4, duda("caminos-4", "¿Qué se deriva?", [paso("Derivamos cada componente respecto a la otra variable.")], "Fₓ respecto a y, y F_y respecto a x.")],
    [5, duda("caminos-5", "¿Cómo se halla g?", [paso("Derivamos respecto a y y comparamos con la otra componente.", r`x^2 - g'(y) = x^2`)], "g es una constante; elegimos cero.")],
    [6, duda("caminos-6", "¿Por qué inicial menos final?", [paso("Recordamos que el trabajo a favor hace bajar la energía potencial.", r`W = -\Delta E_p`)], "Es la definición.")],
  ]),
  ejercicio(4, "curva", [
    [1, duda("curva-1", "¿Por qué el signo menos?", [paso("Pensamos hacia dónde va la partícula: hacia donde la energía baja.")], "Si la pendiente es positiva, la fuerza apunta hacia atrás.")],
    [2, duda("curva-2", "¿Son los dos iguales?", [paso("Miramos si son un mínimo o un máximo de la energía.")], "No: hay que ver el signo de la segunda derivada.")],
    [3, duda("curva-3", "¿Qué significa estable?", [paso("Imaginamos que apartamos un poco la partícula.")], "La fuerza la devuelve al punto.")],
    [4, duda("curva-4", "¿Puede ser negativa?", [paso("Recordamos que el cero se elige.")], "Sí: solo cuenta la diferencia.")],
    [5, duda("curva-5", "¿Se para en x = 2?", [paso("Miramos la velocidad: es la máxima.")], "No: pasa por el equilibrio y sigue.")],
  ]),
  ejercicio(5, "pendulo", [
    [1, duda("pendulo-1", "¿De dónde sale L cos 60°?", [paso("Medimos cuánto queda la bola por debajo del punto de sujeción.")], "Es la parte vertical de la cuerda.")],
    [2, duda("pendulo-2", "¿Por qué no trabaja?", [paso("Comparamos su dirección con la de la velocidad.", r`\cos 90° = 0`)], "Siempre son perpendiculares.")],
    [3, duda("pendulo-3", "¿Por qué no es T = mg?", [paso("Pensamos en la trayectoria: es una curva.")], "Hace falta una fuerza neta hacia el centro.")],
    [4, duda("pendulo-4", "¿Cuánto es comparado con el peso?", [paso("Dividimos entre el peso, 4,9 N.", r`\frac{9{,}8}{4{,}9} = 2`)], "El doble. No depende de L.")],
  ]),
  ejercicio(6, "frenada", [
    [1, duda("frenada-1", "¿Y la masa?", [paso("Comparamos los dos miembros: está en ambos.")], "Se simplifica; no hace falta conocerla.")],
    [2, duda("frenada-2", "¿Se puede hacer con el MRUA?", [paso("Calculamos la aceleración y usamos la fórmula sin tiempo.", r`a = -\mu_d g`)], "Sí, sale lo mismo.")],
    [3, duda("frenada-3", "¿Por qué la cuarta parte?", [paso("Miramos la fórmula: la velocidad está al cuadrado.", r`\left(\tfrac12\right)^2 = \tfrac14`)], "No basta con dividir entre dos.")],
  ]),
  ejercicio(7, "idayvuelta", [
    [1, duda("idayvuelta-1", "¿Es la misma al subir y al bajar?", [paso("Miramos las fuerzas perpendiculares al plano: no cambian.")], "El módulo sí; el sentido, no.")],
    [2, duda("idayvuelta-2", "¿De dónde sale d sen 30°?", [paso("Calculamos la altura a partir de la distancia en el plano.", r`h = d\operatorname{sen} 30°`)], "Es el cateto vertical.")],
    [3, duda("idayvuelta-3", "¿Qué es 4,9?", [paso("Multiplicamos g por el seno.", r`9{,}8\operatorname{sen} 30° = 4{,}9`)], "Es la parte del peso.")],
    [4, duda("idayvuelta-4", "¿Por qué no vuelve a 6 m/s?", [paso("Sumamos lo que pierde en los dos trayectos.", r`W_r = -F_r \cdot 2d`)], "El rozamiento quita energía al ir y al volver.")],
  ]),
  ejercicio(8, "choque", [
    [1, duda("choque-1", "¿Por qué no aparece mgh?", [paso("Miramos la altura: el suelo es horizontal.")], "No cambia y se quita de los dos lados.")],
    [2, duda("choque-2", "¿Queda parado ahí?", [paso("Pensamos en la fuerza del muelle en ese punto.", r`F = 800 \cdot 0{,}15 = 120\ \mathrm{N}`)], "No: el muelle lo devuelve hacia atrás.")],
    [3, duda("choque-3", "¿De dónde salen los 9 J?", [paso("Calculamos la energía cinética inicial.", r`\tfrac12 \cdot 2 \cdot 3^2 = 9\ \mathrm{J}`)], "Es la que tenía al llegar.")],
    [4, duda("choque-4", "¿Por qué no lleva la mitad de velocidad?", [paso("Comparamos: la energía elástica va con x².", r`\left(\tfrac12\right)^2 = \tfrac14`)], "Aún conserva tres cuartos de su energía.")],
  ]),
  ejercicio(9, "rizo", [
    [1, duda("rizo-1", "¿Por qué 2R?", [paso("Medimos desde el suelo hasta lo alto del círculo.", r`2 \cdot 0{,}5 = 1\ \mathrm{m}`)], "Es el diámetro.")],
    [2, duda("rizo-2", "¿Hago la raíz?", [paso("Miramos dónde se usa: en v²/R.")], "No hace falta.")],
    [3, duda("rizo-3", "¿Hacia dónde empuja la pista?", [paso("Recordamos que la bola va por dentro.")], "Hacia abajo, hacia el centro.")],
    [4, duda("rizo-4", "¿Y si saliera negativa?", [paso("Pensamos en lo que puede hacer la pista: solo empujar.")], "Se habría despegado antes de llegar.")],
  ]),
  // ── Cuestiones de examen ────────────────────────────────────────────────
  ejercicio(10, "grafica", [
    [1, duda("grafica-1", "¿Por qué el área?", [paso("Sumamos fuerza por trocitos de camino.", r`W = \int F\,dx`)], "Esa suma es el área bajo la gráfica.")],
    [2, duda("grafica-2", "¿Es positivo aunque la fuerza baje?", [paso("Miramos el signo de la fuerza: sigue siendo positivo.")], "Sí: empuja cada vez menos, pero a favor.")],
    [3, duda("grafica-3", "¿Vale porque es la resultante?", [paso("Recordamos qué trabajo entra en el teorema: el total.")], "Sí: la resultante ya incluye todas las fuerzas.")],
    [4, duda("grafica-4", "¿Puedo ir de B a C?", [paso("Usamos la energía que ya tenía en B.", r`5 = v_C^2 - 20`)], "Sí, sale lo mismo.")],
  ]),
  ejercicio(11, "cuartoelipse", [
    [1, duda("cuartoelipse-1", "¿Por qué la velocidad y no la fuerza?", [paso("Usamos el teorema de la energía cinética.", r`W = \Delta E_c`)], "Basta con las velocidades del principio y del final.")],
    [2, duda("cuartoelipse-2", "¿Dónde está la partícula?", [paso("Sustituimos t = 0 en la posición.", r`\vec{r} = a\,\vec{i}`)], "En un extremo del eje x.")],
    [3, duda("cuartoelipse-3", "¿Cuánto vale ωt?", [paso("Multiplicamos.", r`\omega \cdot \frac{\pi}{2\omega} = \frac{\pi}{2}`)], "Ha recorrido un cuarto de elipse.")],
    [4, duda("cuartoelipse-4", "¿Y si a = b?", [paso("Sustituimos: la elipse es una circunferencia.", r`W = 0`)], "La fuerza es perpendicular a la velocidad y no trabaja.")],
  ]),
  ejercicio(12, "oblicuo", [
    [1, duda("oblicuo-1", "¿Por qué no es cero?", [paso("Miramos las fuerzas: ninguna es horizontal.", r`v_x = \text{cte}`)], "Esa componente no cambia.")],
    [2, duda("oblicuo-2", "¿De dónde sale 128?", [paso("Elevamos al cuadrado.", r`16^2\operatorname{sen}^2 45° = 256 \cdot \tfrac12`)], "Con 45°, justo la mitad de v².")],
    [3, duda("oblicuo-3", "¿Es el mismo vector que al salir?", [paso("Comparamos las componentes.", r`\vec{p} = 1{,}13\,\vec{i} - 1{,}13\,\vec{j}`)], "No: la componente vertical ha cambiado de signo.")],
    [4, duda("oblicuo-4", "¿Depende del ángulo?", [paso("Miramos la ecuación: solo tiene v² y la altura.")], "No: con otro ángulo llegaría con la misma energía.")],
  ]),
  ejercicio(13, "cubeta", [
    [1, duda("cubeta-1", "¿Y el trabajo de la tensión?", [paso("Sumamos el que hace en cada cuerpo.", r`-T \cdot 2 + T \cdot 2 = 0`)], "En el conjunto se anula.")],
    [2, duda("cubeta-2", "¿Por qué llevan la misma velocidad?", [paso("Pensamos en la cuerda: no se estira.")], "Lo que baja una es lo que sube el otro.")],
    [3, duda("cubeta-3", "¿Quién se la da?", [paso("Calculamos el trabajo de la tensión sobre él.", r`T = 4\,(g + a) = 58{,}8\ \mathrm{N};\ 58{,}8 \cdot 2 = 117{,}6\ \mathrm{J}`)], "La tensión de la cuerda, que no es conservativa.")],
  ]),
  ejercicio(14, "nieve", [
    [1, duda("nieve-1", "¿El peso también cuenta?", [paso("Miramos si baja mientras se hunde: baja 2,5 m.", r`80 \cdot 9{,}8 \cdot 2{,}5 = 1960\ \mathrm{J}`)], "Sí, aunque es poco comparado con el resto.")],
    [2, duda("nieve-2", "¿De dónde sale 100 000?", [paso("Calculamos la energía cinética al llegar.", r`\tfrac12 \cdot 80 \cdot 50^2`)], "Es la que hay que quitarle.")],
    [3, duda("nieve-3", "¿Es mucho?", [paso("Dividimos entre g.", r`\frac{500}{9{,}8} \approx 51`)], "Unas 51 veces la gravedad.")],
    [4, duda("nieve-4", "¿Qué velocidad tendría sin aire?", [paso("Igualamos las dos energías.", r`v = \sqrt{2 \cdot 9{,}8 \cdot 500} \approx 99\ \mathrm{m/s}`)], "Casi el doble.")],
    [5, duda("nieve-5", "¿Es la fuerza real?", [paso("Recordamos que la resistencia crece con la velocidad.")], "Es un valor medio: el enunciado la supone constante.")],
  ]),
  ejercicio(15, "coeficiente", [
    [1, duda("coeficiente-1", "¿Dónde está el trabajo del peso?", [paso("Buscamos el término de la altura.", r`W_P = mgh`)], "Va dentro de la energía potencial.")],
    [2, duda("coeficiente-2", "¿Y si saliera positivo?", [paso("Pensamos en lo que hace el rozamiento: quitar energía.")], "Habría un error: aquí no puede darla.")],
    [3, duda("coeficiente-3", "¿Los 5 m son la hipotenusa?", [paso("Leemos el dato: es la longitud del plano.")], "Sí: es lo que recorre el cuerpo.")],
    [4, duda("coeficiente-4", "¿De qué ecuación?", [paso("Escribimos el trabajo con la normal del plano.", r`W_r = -\mu mg\cos\alpha\,d`)], "Solo falta μ.")],
  ]),
  ejercicio(16, "persona", [
    [1, duda("persona-1", "¿Y si empujara en horizontal?", [paso("Sumamos las componentes perpendiculares al plano.", r`N = mg\cos\alpha + F\operatorname{sen}\alpha`)], "La normal sería mayor.")],
    [2, duda("persona-2", "¿Cuánto vale h?", [paso("Calculamos la altura que sube.", r`2\operatorname{sen} 30° = 1\ \mathrm{m}`)], "Un metro.")],
    [3, duda("persona-3", "¿De dónde sale 49?", [paso("Calculamos la energía potencial.", r`5 \cdot 9{,}8 \cdot 1 = 49\ \mathrm{J}`)], "Es lo que cuesta subirlo un metro.")],
    [4, duda("persona-4", "¿Sale igual con la segunda ley?", [paso("Sumamos las fuerzas a lo largo del plano.", r`\frac{30 - 24{,}5 - 3{,}39}{5} \approx 0{,}42`)], "Sí.")],
  ]),
  ejercicio(17, "tren", [
    [1, duda("tren-1", "¿Y la locomotora?", [paso("Miramos qué ruedas deslizan: las suyas no.")], "No pierde energía por rozamiento.")],
    [2, duda("tren-2", "¿Por qué aquí entra toda la masa?", [paso("Pensamos en lo que hay que parar: el tren entero.", r`4 + 5 + 5 = 14`)], "14 · 10⁴ kg.")],
    [3, duda("tren-3", "¿No la da la energía?", [paso("Podemos sacarla también de la distancia.", r`a = \frac{15^2}{2 \cdot 45{,}9}`)], "Sí, sale 2,45.")],
    [4, duda("tren-4", "¿Está tirante?", [paso("Vemos que la locomotora tiende a seguir y los vagones la retienen.")], "Sí: es una tracción.")],
    [5, duda("tren-5", "¿De dónde sale 171 500?", [paso("Repartimos el rozamiento entre los dos vagones.", r`\frac{343\,000}{2}`)], "Los dos pesan lo mismo.")],
    [6, duda("tren-6", "¿Cómo se hallan 137 200 y 0,98?", [paso("Repetimos las cuentas con la masa de la locomotora.", r`0{,}35 \cdot 4 \cdot 10^4 \cdot 9{,}8;\ \frac{137\,200}{1{,}4 \cdot 10^5}`)], "Frena menos peso.")],
    [7, duda("tren-7", "¿Por qué salen los mismos valores?", [paso("Comparamos las expresiones de los dos casos.")], "Coinciden los módulos, pero cambia el sentido.")],
  ]),
  ejercicio(18, "treintaysiete", [
    [1, duda("treintaysiete-1", "¿Y la velocidad al dejar el muelle?", [paso("Comparamos solo el principio y el final.")], "No hace falta: es un punto intermedio.")],
    [2, duda("treintaysiete-2", "¿Dónde entra el ángulo?", [paso("Buscamos el ángulo en la ecuación: no está.")], "Sin rozamiento no influye en la altura.")],
    [3, duda("treintaysiete-3", "¿Por qué hay que comprobarlo?", [paso("Pensamos en qué pasaría con menos recorrido.", r`0{,}82 > 0{,}22`)], "Si no llegara, el muelle aún tendría energía.")],
  ]),
  ejercicio(19, "treinta", [
    [1, duda("treinta-1", "¿Hacia dónde va F?", [paso("Comparamos lo que empuja el muelle, 50 N, con lo que aporta el peso, 9,8 N.")], "Hacia abajo del plano.")],
    [2, duda("treinta-2", "¿Por qué se separa ahí?", [paso("Pensamos en lo que haría el muelle después: tirar.")], "No está enganchado y no puede tirar del bloque.")],
    [3, duda("treinta-3", "¿Qué es 1,96?", [paso("Calculamos la energía potencial ganada.", r`2 \cdot 9{,}8 \cdot 0{,}1 = 1{,}96\ \mathrm{J}`)], "Sube 10 cm en vertical.")],
    [4, duda("treinta-4", "¿Desde dónde se mide d?", [paso("Elegimos como origen la posición de salida.")], "Desde el muelle comprimido.")],
    [5, duda("treinta-5", "¿Cuánto vale el rozamiento?", [paso("Calculamos μ por la normal.", r`0{,}2 \cdot 19{,}6 \cdot 0{,}866 \approx 3{,}39\ \mathrm{N}`)], "Actúa en todo el recorrido.")],
  ]),
  ejercicio(20, "presionado", [
    [1, duda("presionado-1", "¿Por qué se suma el peso?", [paso("Miramos hacia dónde empuja su componente paralela.", r`mg\operatorname{sen} 30° = 9{,}8\ \mathrm{N}`)], "También aprieta el resorte.")],
    [2, duda("presionado-2", "¿Y si los 0,1 m fueran solo por la fuerza?", [paso("Tendríamos que añadir lo que ya lo comprimía el peso.")], "Cambiaría el resultado: aquí 0,1 m es la compresión total.")],
    [3, duda("presionado-3", "¿Los 60 N siguen trabajando?", [paso("Pensamos en el momento de soltar: esa fuerza desaparece.")], "No.")],
    [4, duda("presionado-4", "¿Se ha separado del resorte?", [paso("Comparamos la distancia con la compresión.", r`0{,}356 > 0{,}1`)], "Sí, y toda la energía elástica ha pasado a potencial.")],
  ]),
  ejercicio(21, "ascensor", [
    [1, duda("ascensor-1", "¿Por qué quedan 3 m de altura?", [paso("Medimos lo que baja mientras comprime el resorte.")], "Es la misma distancia que la compresión.")],
    [2, duda("ascensor-2", "¿Se puede olvidar el término del peso?", [paso("Comparamos los dos sumandos.", r`\frac{58\,800}{683\,800} \approx 0{,}09`)], "Supone un 9 %: hay que incluirlo.")],
    [3, duda("ascensor-3", "¿El freno sigue actuando?", [paso("Leemos el enunciado: su fuerza es constante.")], "Sí, también mientras el resorte se comprime.")],
    [4, duda("ascensor-4", "¿Y después?", [paso("Calculamos la fuerza del resorte.", r`140\,600 \cdot 3 \approx 422\,000\ \mathrm{N}`)], "Es mucho mayor que el peso: el ascensor rebota.")],
  ]),
  ejercicio(22, "caida", [
    [1, duda("caida-1", "¿Qué es 0,5 − h?", [paso("Restamos a la longitud natural la que tiene ahora.")], "Es la compresión del muelle.")],
    [2, duda("caida-2", "¿De dónde sale 1 + x?", [paso("Calculamos la altura que pierde.", r`1{,}5 - h = 1{,}5 - (0{,}5 - x)`)], "Queda 1 + x.")],
    [3, duda("caida-3", "¿Qué pasa con la otra solución?", [paso("Miramos su signo: es negativa.", r`x \approx -0{,}268`)], "No es una compresión: se descarta.")],
    [4, duda("caida-4", "¿Se queda ahí?", [paso("Comparamos la fuerza del muelle con el peso.", r`100 \cdot 0{,}366 = 36{,}6 > 4{,}9`)], "No: la lanza hacia arriba.")],
  ]),
  ejercicio(23, "tension37", [
    [1, duda("tension37-1", "¿Y la tensión?", [paso("Miramos el conjunto: trabaja en los dos bloques con signo contrario.", r`-Tx + Tx = 0`)], "Se anula.")],
    [2, duda("tension37-2", "¿Qué solución se ha perdido?", [paso("Recordamos que hemos dividido entre x.", r`x = 0`)], "La salida, donde también están parados.")],
    [3, duda("tension37-3", "¿Por qué no es nula si está parado?", [paso("Comparamos las fuerzas en ese punto: no se compensan.")], "El signo menos dice que m₂ empieza a subir.")],
    [4, duda("tension37-4", "¿Puedo multiplicar la tensión por x?", [paso("Vemos si la tensión es constante: cambia con el resorte.")], "No directamente; habría que integrar.")],
    [5, duda("tension37-5", "¿En qué se emplea?", [paso("Sumamos lo que gana en altura y en el resorte.", r`29{,}49 \cdot 9{,}79 + \tfrac12 \cdot 14 \cdot 9{,}79^2 \approx 959`)], "En subir el bloque y estirar el resorte.")],
  ]),
  ejercicio(24, "plastilina", [
    [1, duda("plastilina-1", "¿Por qué no cuenta la bola?", [paso("Miramos el instante: aún no ha llegado.")], "Al principio solo hay un plato de 2 kg.")],
    [2, duda("plastilina-2", "¿A qué velocidad llega?", [paso("Igualamos con la energía cinética.", r`200 = \tfrac12 \cdot 4v^2 \Rightarrow v = 10\ \mathrm{m/s}`)], "A 10 m/s.")],
    [3, duda("plastilina-3", "¿No se conserva la energía?", [paso("Comparamos antes y después: la plastilina no recupera su forma.")], "En el choque, la mecánica no.")],
    [4, duda("plastilina-4", "¿Depende de la velocidad?", [paso("Buscamos la velocidad en la fórmula: no aparece.")], "Solo de la masa y del muelle.")],
    [5, duda("plastilina-5", "¿Por qué cambia el equilibrio?", [paso("Sumamos la masa de la bola a la del plato.")], "El muelle tiene que sostener más peso.")],
    [6, duda("plastilina-6", "¿Dónde está el peso?", [paso("Medimos la posición desde el equilibrio.")], "Al hacerlo así, ya está incluido.")],
  ]),
  ejercicio(25, "tirapiedras", [
    [1, duda("tirapiedras-1", "¿De dónde sale el 0,5 de arriba?", [paso("Miramos el triángulo: el lado horizontal es la mitad de la separación.")], "Cada muelle cubre medio metro en horizontal.")],
    [2, duda("tirapiedras-2", "¿Qué es 1 − 0,5?", [paso("Restamos la longitud natural.")], "Es lo que se ha alargado cada muelle.")],
    [3, duda("tirapiedras-3", "¿Qué es 1,566?", [paso("Sumamos la profundidad inicial y lo que se baja.", r`0{,}866 + 0{,}7`)], "Es la nueva profundidad.")],
    [4, duda("tirapiedras-4", "¿Por qué hay un 2 delante?", [paso("Contamos los muelles.")], "Hay dos y cada uno guarda la misma energía.")],
    [5, duda("tirapiedras-5", "¿De dónde sale 0,686?", [paso("Calculamos la energía potencial que gana.", r`0{,}1 \cdot 9{,}8 \cdot 0{,}7`)], "Es lo que cuesta subir 0,7 m.")],
  ]),
  ejercicio(26, "minima", [
    [1, duda("minima-1", "¿Por qué se mira ese punto?", [paso("Buscamos dónde es más fácil que se despegue.")], "Arriba va más despacio y el peso apunta de lleno al centro.")],
    [2, duda("minima-2", "¿Por qué no v = 0?", [paso("Pensamos en un bloque parado boca abajo.")], "Se caería: necesita velocidad.")],
    [3, duda("minima-3", "¿De dónde sale el último término?", [paso("Sustituimos v² = gR en la energía cinética.", r`\tfrac12 mv^2 = \tfrac12 mgR`)], "Así desaparece la velocidad.")],
    [4, duda("minima-4", "¿Qué parte sobra respecto a 2R?", [paso("Restamos.", r`\tfrac52 R - 2R = \tfrac12 R`)], "Medio radio más que la altura del lazo.")],
  ]),
  ejercicio(27, "desnivel", [
    [1, duda("desnivel-1", "¿Puedo poner el cero ahí?", [paso("Recordamos que solo cuentan las diferencias de altura.")], "Sí, y así sale más corto.")],
    [2, duda("desnivel-2", "¿De dónde sale esta normal?", [paso("Escribimos la segunda ley hacia el centro.", r`N + mg = m\frac{v^2}{R}`)], "Y despejamos N.")],
    [3, duda("desnivel-3", "¿Depende de la bola?", [paso("Buscamos la masa en el resultado: no está.")], "No, ni tampoco de g.")],
  ]),
  ejercicio(28, "subepista", [
    [1, duda("subepista-1", "¿De dónde sale?", [paso("Restamos al radio lo que P queda por debajo del centro.", r`R - R\cos\varphi`)], "En φ = 0 da cero, como tiene que ser.")],
    [2, duda("subepista-2", "¿Aunque la normal cambie?", [paso("Miramos su dirección en cada punto: es perpendicular a la velocidad.")], "Sí: su trabajo es nulo siempre.")],
    [3, duda("subepista-3", "¿Hay también tangencial?", [paso("Proyectamos el peso en la tangente.", r`a_t = -g\operatorname{sen}\varphi`)], "Sí, pero no se pide.")],
    [4, duda("subepista-4", "¿Por qué el coseno?", [paso("Medimos el ángulo entre el radio y la vertical.")], "Es φ: la componente del peso en el radio lleva el coseno.")],
    [5, duda("subepista-5", "¿Está bien en φ = 0?", [paso("Comprobamos el punto más bajo.", r`N = m\frac{v_0^2}{R} + mg`)], "Sí: es la normal al empezar la curva.")],
  ]),
  ejercicio(29, "cupula", [
    [1, duda("cupula-1", "¿Por qué R cos θ?", [paso("Proyectamos el radio en la vertical.")], "Es la altura de B sobre el centro.")],
    [2, duda("cupula-2", "¿No depende de R?", [paso("Miramos el resultado: el radio se ha simplificado.")], "No: solo del ángulo.")],
    [3, duda("cupula-3", "¿Por qué resta?", [paso("Tomamos positivo hacia el centro.")], "La pista empuja hacia fuera.")],
    [4, duda("cupula-4", "¿Qué ángulo es?", [paso("Calculamos el arco coseno.", r`\theta \approx 48{,}2°`)], "Unos 48°, a dos tercios de la altura.")],
  ]),
  ejercicio(30, "trestramos", [
    [1, duda("trestramos-1", "¿Influye la longitud de AB?", [paso("Miramos las fuerzas en ese tramo: ninguna trabaja.")], "No: es liso y horizontal.")],
    [2, duda("trestramos-2", "¿Por qué no uso 2 m?", [paso("Pensamos en lo que recorre la masa sobre el plano.")], "El rozamiento actúa a lo largo de los 4 m.")],
    [3, duda("trestramos-3", "¿Y la que gana de altura?", [paso("Recordamos que la energía mecánica incluye la potencial.")], "No se pierde: sigue dentro de Eₘ.")],
    [4, duda("trestramos-4", "¿Por qué no depende de la masa?", [paso("Dividimos la segunda ley entre m.")], "Está en los dos términos y se simplifica.")],
    [5, duda("trestramos-5", "¿De dónde salen esos 30°?", [paso("Comparamos el radio con la perpendicular al plano: coinciden.")], "El arco es tangente al plano.")],
    [6, duda("trestramos-6", "¿A qué velocidad llega en realidad?", [paso("Usamos la energía que queda en C.", r`25 - 3{,}39 - 9{,}8 = \tfrac12 \cdot 0{,}5v^2`)], "A unos 6,9 m/s: se despega.")],
  ]),
  ejercicio(31, "cima", [
    [1, duda("cima-1", "¿Por qué el punto crítico es B?", [paso("Comparamos B con los puntos más altos del arco.")], "Al subir pierde velocidad y el peso apunta más al centro: aprieta más. En C está igual que en B.")],
    [2, duda("cima-2", "¿Depende de la masa?", [paso("Dividimos la ecuación entre m.", r`v_B^2 = gR\cos 30°`)], "No.")],
    [3, duda("cima-3", "¿Cuánto sube?", [paso("Calculamos la altura de B sobre A.", r`10\operatorname{sen} 30° = 5\ \mathrm{m}`)], "Cinco metros.")],
    [4, duda("cima-4", "¿De dónde sale 424,4?", [paso("Usamos v² sin redondear.", r`\tfrac12 \cdot 2 \cdot 424{,}4`)], "Con 2 kg, la energía cinética es igual a v².")],
    [5, duda("cima-5", "¿Hacia dónde apunta?", [paso("Trazamos la tangente al arco en C.")], "30° por debajo de la horizontal.")],
    [6, duda("cima-6", "¿Sobra el dato de la altura?", [paso("Miramos las fuerzas en el aire: solo está el peso.")], "Para esta componente, sí.")],
  ]),
  ejercicio(32, "cieng", [
    [1, duda("cieng-1", "¿Llega a C sin despegarse?", [paso("Comparamos con la velocidad mínima.", r`\sqrt{9{,}8 \cdot 0{,}5} \approx 2{,}2 < 3`)], "Sí.")],
    [2, duda("cieng-2", "¿De dónde sale 0,98?", [paso("Calculamos la energía potencial en C.", r`0{,}1 \cdot 9{,}8 \cdot 1`)], "C está a 1 m de altura.")],
    [3, duda("cieng-3", "¿No pierde nada en el rizo?", [paso("Leemos el enunciado: la pista es lisa.")], "No.")],
    [4, duda("cieng-4", "¿Qué es 0,196?", [paso("Calculamos la fuerza de rozamiento.", r`0{,}2 \cdot 0{,}1 \cdot 9{,}8 = 0{,}196\ \mathrm{N}`)], "Es constante en el suelo horizontal.")],
  ]),
  ejercicio(33, "bucle", [
    [1, duda("bucle-1", "¿Por qué no hay energía cinética?", [paso("Miramos los dos extremos: sale y llega en reposo.")], "En los dos es nula.")],
    [2, duda("bucle-2", "¿En centímetros?", [paso("Multiplicamos por 100.")], "Unos 7,7 cm.")],
    [3, duda("bucle-3", "¿Por qué ahora se suma?", [paso("Comparamos con un punto por debajo del centro, donde se restaba.", r`R + R\cos 60°`)], "B está más alto que el centro.")],
    [4, duda("bucle-4", "¿De dónde sale 34,56?", [paso("Calculamos la energía elástica con 24 cm.", r`\tfrac12 \cdot 1200 \cdot 0{,}24^2`)], "Diez veces la que se pierde en el suelo.")],
    [5, duda("bucle-5", "¿Por qué la normal no afecta a la tangencial?", [paso("Miramos su dirección: es la del radio.")], "No tiene componente tangente.")],
    [6, duda("bucle-6", "¿Llega de sobra con 24 cm?", [paso("Calculamos la energía que queda en C.", r`34{,}56 - 3{,}53 - 3{,}53 = 27{,}5\ \mathrm{J}`)], "Sí: va a más de 13 m/s.")],
  ]),
  ejercicio(34, "arcoyplano", [
    [1, duda("arcoyplano-1", "¿Desde dónde se cuenta el metro?", [paso("Leemos el enunciado: desde la posición del resorte comprimido.")], "Es toda la distancia con rozamiento.")],
    [2, duda("arcoyplano-2", "¿Se puede despreciar?", [paso("Calculamos su energía potencial.", r`0{,}5 \cdot 9{,}8 \cdot 0{,}121 \approx 0{,}59\ \mathrm{J}`)], "No: es una décima parte de la energía.")],
    [3, duda("arcoyplano-3", "¿Por qué me quedo con v²?", [paso("Miramos lo que viene después: v²/R.")], "Es lo que hace falta.")],
    [4, duda("arcoyplano-4", "¿Por qué el seno?", [paso("Proyectamos el peso en la tangente, que está a 20° de la horizontal.")], "Es como un plano inclinado de 20°.")],
    [5, duda("arcoyplano-5", "¿Y en un plano de 20°?", [paso("Quitamos la aceleración normal.", r`mg\cos 20° \approx 4{,}6\ \mathrm{N}`)], "Menos de la mitad.")],
    [6, duda("arcoyplano-6", "¿Está ya en el plano?", [paso("Calculamos la altura a la que acaba el arco.", r`2\,(1 - \cos 40°) \approx 0{,}47\ \mathrm{m}`)], "Sí: 1,23 m es más.")],
  ]),
  ejercicio(35, "bajada57", [
    [1, duda("bajada57-1", "¿Por qué 3,3 m?", [paso("Sumamos los 3 m y lo que se comprime el resorte.")], "Mientras lo comprime también roza.")],
    [2, duda("bajada57-2", "¿De dónde sale 29,4?", [paso("Calculamos el peso.", r`3 \cdot 9{,}8`)], "Es mg.")],
    [3, duda("bajada57-3", "¿Influye la altura?", [paso("Miramos las fuerzas en el plano: son constantes.")], "No.")],
    [4, duda("bajada57-4", "¿Se puede hacer desde arriba?", [paso("Restamos a mgh lo que roza en los 3 m.", r`35{,}41 - 26{,}46 = 8{,}95\ \mathrm{J}`)], "Sí, sale lo mismo.")],
    [5, duda("bajada57-5", "¿Y justo después?", [paso("Cambiamos el sentido del rozamiento: ahora se mueve hacia atrás.", r`\frac{42 - 8{,}82}{3} \approx 11{,}1\ \mathrm{m/s^2}`)], "La aceleración baja de golpe.")],
  ]),
  ejercicio(36, "elevador", [
    [1, duda("elevador-1", "¿Por qué arriba está parada?", [paso("Miramos cómo sale de la pista: en vertical.")], "No tiene velocidad horizontal.")],
    [2, duda("elevador-2", "¿Y si sale negativo?", [paso("Pensamos en lo que significa: faltaría energía.")], "La partícula no llegaría a la altura h.")],
    [3, duda("elevador-3", "¿De qué ecuación sale?", [paso("Igualamos las dos energías.", r`\tfrac12 k\,\Delta L^2 = \tfrac12 mv_1^2`)], "Y despejamos.")],
    [4, duda("elevador-4", "¿Por qué desde arriba?", [paso("Buscamos el punto con menos incógnitas.")], "Allí la velocidad es nula y la altura, h.")],
    [5, duda("elevador-5", "¿Está bien en φ = 0?", [paso("Comprobamos con el punto 2.", r`\tfrac23 gh \cdot 3 = 2gh`)], "Sí: es v₂².")],
    [6, duda("elevador-6", "¿Dónde es mayor?", [paso("Damos al coseno su valor más alto.", r`\varphi = 0 \Rightarrow N = 7mg`)], "Al empezar el arco.")],
  ]),
  ejercicio(37, "canasta", [
    [1, duda("canasta-1", "¿Qué parte se pierde?", [paso("Dividimos lo que roza entre lo que da el muelle.", r`\frac{0{,}0919}{0{,}375} \approx 0{,}25`)], "Una cuarta parte.")],
    [2, duda("canasta-2", "¿Tan poco?", [paso("Comprobamos: el radio es de 15 cm y el ángulo, pequeño.")], "Sí, unos 9 mm.")],
    [3, duda("canasta-3", "¿De dónde sale 0,0044?", [paso("Calculamos la energía potencial en 4.", r`0{,}05 \cdot 9{,}8 \cdot 0{,}009`)], "Son milésimas de julio.")],
    [4, duda("canasta-4", "¿Por qué 20°?", [paso("Trazamos la perpendicular al radio.")], "Si el radio gira 20° desde la vertical, la tangente gira 20° desde la horizontal.")],
    [5, duda("canasta-5", "¿Vale con la energía?", [paso("Escribimos la energía sin quitar la horizontal.", r`\tfrac12 mv_4^2 = mg\,\Delta h + \tfrac12 mv_x^2`)], "Sí, sale igual.")],
    [6, duda("canasta-6", "¿Por qué vale la fórmula del alcance?", [paso("Comparamos las alturas de salida y de llegada: son iguales.")], "La canasta está a la altura del punto 4.")],
  ]),
  ejercicio(38, "proyectil", [
    [1, duda("proyectil-1", "¿A qué altura queda P?", [paso("Restamos a 7 m la longitud del muelle.", r`7 - 5{,}98 = 1{,}02\ \mathrm{m}`)], "A 1,02 m del suelo.")],
    [2, duda("proyectil-2", "¿Por qué un cuarto?", [paso("Contamos: el recorrido completo pasa cuatro veces por una amplitud.")], "Va de un extremo al centro.")],
    [3, duda("proyectil-3", "¿De dónde sale la segunda?", [paso("Despejamos de la altura del tiro.", r`1{,}02 = v_{0y}t - 4{,}9t^2`)], "Con t = 0,497 s.")],
    [4, duda("proyectil-4", "¿Cómo se halla el ángulo?", [paso("Dividimos las componentes.", r`\operatorname{tg}\alpha = \frac{4{,}49}{20{,}1}`)], "Y calculamos el arco tangente.")],
    [5, duda("proyectil-5", "¿Hace falta la velocidad final?", [paso("Usamos que la energía mecánica se conserva.", r`\Delta E_c = -\Delta E_p`)], "No.")],
    [6, duda("proyectil-6", "¿Qué hay en esa energía potencial?", [paso("Sumamos la del peso y la del muelle.", r`5g \cdot 1{,}02 + \tfrac12 \cdot 50\,(0{,}98^2 - 2^2) \approx -26\ \mathrm{J}`)], "Sube, pero el muelle cede más.")],
  ]),
  ejercicio(39, "vallecresta", [
    [1, duda("vallecresta-1", "¿Por qué sube lo mismo en los dos arcos?", [paso("Comparamos: tienen el mismo radio y el mismo ángulo.")], "Uno es el otro dado la vuelta.")],
    [2, duda("vallecresta-2", "¿Llega con velocidad cero?", [paso("Igualamos las alturas de A y de C.", r`v_C = 0`)], "Con la altura mínima, sí. Con algo más, pasa.")],
    [3, duda("vallecresta-3", "¿Por qué B, si en C está más alto?", [paso("Comparamos los dos puntos: en B va más deprisa y el peso apunta menos hacia el centro.")], "B es el peor punto de la cresta: si aguanta ahí, aguanta hasta C.")],
    [4, duda("vallecresta-4", "¿Y si los arcos fueran de 60°?", [paso("Repetimos la cuenta de B.", r`h_A \le \frac{R}{2} + \frac{R}{4} = 0{,}75R`), paso("Calculamos la altura de C con esos arcos.", r`h_C = R`)], "No podría llegar a C sin despegarse antes.")],
    [5, duda("vallecresta-5", "¿Por qué sale con 30°?", [paso("Trazamos la tangente a la pista en B: es perpendicular al radio.")], "El radio forma 30° con la vertical, y la tangente, 30° con la horizontal.")],
    [6, duda("vallecresta-6", "¿Pasa por encima de C?", [paso("Comparamos las dos alturas.", r`0{,}350R > 0{,}268R`)], "Sí, su punto más alto queda por encima.")],
    [7, duda("vallecresta-7", "¿Lo compruebo con la energía?", [paso("Restamos la altura máxima a la de salida.", r`v^2 = 2g\,(R - 0{,}350R) = 1{,}3\,gR`), paso("Hacemos la raíz.", r`v \approx 1{,}14\sqrt{gR}`)], "Coincide.")],
  ]),
];
