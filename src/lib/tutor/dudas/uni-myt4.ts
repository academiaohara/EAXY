import type { Doubt, DoubtAnchor, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Mecánica y Termodinámica: dudas de alumno de cada ejercicio del cuaderno `myt4-ejercicios` (Tema 4,
 * Sólido rígido; `ejercicios/uni-myt/SolidoEjercicios.tsx`). Una entrada por ejercicio, con `index` desde
 * 0 y el paso desde 1. Cómo se escriben: `docs/tutor-dudas.md`.
 */

const r = String.raw;
const COURSE = "Ingeniería; Mecánica y Termodinámica";

const paso = (say: string, tex?: string): DoubtStep => ({ say, ...(tex ? { tex } : {}) });

const duda = (id: string, question: string, steps: DoubtStep[], result: string): Doubt => ({
  id: `myt4-${id}`,
  question,
  steps,
  result: { say: result },
});

const ejercicio = (index: number, slug: string, sections: [DoubtAnchor, Doubt][]): ExerciseDoubts => ({
  id: `myt4-${slug}`,
  setId: "myt4-ejercicios",
  index,
  course: COURSE,
  sections: sections.reduce<{ at: DoubtAnchor; doubts: Doubt[] }[]>((acc, [at, doubt]) => {
    const same = acc.find((section) => section.at === at);
    if (same) same.doubts.push(doubt);
    else acc.push({ at, doubts: [doubt] });
    return acc;
  }, []),
});

export const DUDAS_UNI_MYT4: ExerciseDoubts[] = [
  // ── Ejercicios propios ──────────────────────────────────────────────────
  ejercicio(0, "placa-ele", [
    [1, duda("placa-ele-1", "¿Por qué valen las áreas?", [paso("Escribimos la masa con la densidad superficial.", r`m = \sigma A`)], "σ es común y se simplifica.")],
    [2, duda("placa-ele-2", "¿Por qué la altura del segundo es 4?", [paso("Sumamos los 2 cm del rectángulo de abajo y la mitad de los 4 del segundo.", r`2 + 2 = 4`)], "Se mide desde el mismo origen.")],
    [3, duda("placa-ele-3", "¿Puedo dividir la placa de otra forma?", [paso("Probamos con cortes verticales: uno de 2 × 6 y otro de 4 × 2.", r`\frac{12 \cdot 1 + 8 \cdot 4}{20} = 2{,}2`)], "Sí, sale lo mismo.")],
    [4, duda("placa-ele-4", "¿Está C dentro de la placa?", [paso("Comparamos con la esquina interior, que está en (2; 2).")], "No: queda justo fuera, en el hueco.")],
  ]),
  ejercicio(1, "disco-hueco", [
    [1, duda("disco-hueco-1", "¿Por qué un cuarto?", [paso("Elevamos al cuadrado el radio del agujero.", r`\left(\frac{R}{2}\right)^2 = \frac{R^2}{4}`)], "La mitad de radio es un cuarto de área.")],
    [2, duda("disco-hueco-2", "¿Y la coordenada y?", [paso("Miramos la simetría de la figura.", r`y_C = 0`)], "El eje x es de simetría.")],
    [3, duda("disco-hueco-3", "¿Por qué se resta?", [paso("Pensamos en el disco entero como la suma de lo que queda y lo que se quitó.", r`A_1 x_1 = (A_1 - A_2)\,x_C + A_2 x_2`)], "Al despejar aparece el signo menos.")],
    [4, duda("disco-hueco-4", "¿Qué significa el signo?", [paso("Recordamos que el agujero está en el lado positivo.")], "C se aleja del agujero.")],
  ]),
  ejercicio(2, "barra-densidad", [
    [1, duda("barra-densidad-1", "¿No es densidad por longitud?", [paso("Miramos la densidad: cambia de un punto a otro.")], "Solo si fuera constante.")],
    [2, duda("barra-densidad-2", "¿Cuál es la primitiva?", [paso("Integramos término a término.", r`2x + 3x^2`)], "En 0 vale cero.")],
    [3, duda("barra-densidad-3", "¿Cómo sale el 1 + 2?", [paso("Integramos 2x + 6x².", r`x^2 + 2x^3`)], "En x = 1 da 3.")],
    [4, duda("barra-densidad-4", "¿Es razonable?", [paso("Comparamos con el centro geométrico, 0,5 m.")], "Sí: C está hacia el extremo más denso.")],
  ]),
  ejercicio(3, "guldin-semicirculo", [
    [1, duda("guldin-semicirculo-1", "¿Por qué se elige el diámetro?", [paso("Buscamos un eje que dé un cuerpo de volumen conocido.")], "Con él sale una esfera.")],
    [2, duda("guldin-semicirculo-2", "¿Uso el área o la longitud?", [paso("Miramos qué genera un volumen: una superficie.")], "El área.")],
    [3, duda("guldin-semicirculo-3", "¿Qué es 2π por y?", [paso("Calculamos lo que recorre C en una vuelta.", r`2\pi\,y_C`)], "La longitud de su circunferencia.")],
    [4, duda("guldin-semicirculo-4", "¿Tiene sentido que sea menos de R/2?", [paso("Comparamos con 0,15 m.")], "Sí: hay más placa cerca del diámetro.")],
  ]),
  ejercicio(4, "barca", [
    [1, duda("barca-1", "¿Y la fuerza de los pies?", [paso("Miramos qué cuerpos forman el sistema: la persona y la barca.")], "Es interior y no mueve el centro de masas.")],
    [2, duda("barca-2", "¿De dónde sale esta ecuación?", [paso("Escribimos el centro de masas antes y después y restamos.", r`\Delta x_C = \frac{60\,\Delta x_p + 120\,\Delta x_b}{180}`)], "Tiene que valer cero.")],
    [3, duda("barca-3", "¿Por qué no avanza 3 m respecto del agua?", [paso("Sumamos los dos desplazamientos con su signo.")], "Porque la barca retrocede mientras anda.")],
    [4, duda("barca-4", "¿Cuánto avanza la persona?", [paso("Sumamos lo que retrocede la barca.", r`3 - 1 = 2\ \mathrm{m}`)], "2 m respecto del agua.")],
  ]),
  ejercicio(5, "cruce", [
    [1, duda("cruce-1", "¿Se conserva si hay rozamiento con el suelo?", [paso("Comparamos esa fuerza con las del choque, mucho mayores y muy breves.")], "Durante el choque, prácticamente sí.")],
    [2, duda("cruce-2", "¿Puedo sumar 15 y 20?", [paso("Recordamos que las velocidades son vectores perpendiculares.")], "No: cada eje va por separado.")],
    [3, duda("cruce-3", "¿Cómo sale el ángulo?", [paso("Dividimos las componentes.", r`\operatorname{tg}\alpha = \frac{8}{9}`)], "Hacia el norte desde el este.")],
    [4, duda("cruce-4", "¿Es un vector también?", [paso("Usamos los módulos de las velocidades: es un escalar.")], "No: se suman sin componentes.")],
    [5, duda("cruce-5", "¿Cuánta se pierde?", [paso("Restamos las dos.", r`295 - 145 = 150\ \mathrm{kJ}`)], "Algo más de la mitad.")],
  ]),
  ejercicio(6, "viga-apoyos", [
    [1, duda("viga-apoyos-1", "¿Dónde pongo el peso de la viga?", [paso("Usamos que es homogénea.")], "En la mitad, a 2 m de A.")],
    [2, duda("viga-apoyos-2", "¿Y si los tomo en B?", [paso("Escribimos los brazos desde B.", r`4N_A = 196 \cdot 2 + 588 \cdot 3`)], "Sale directamente la de A.")],
    [3, duda("viga-apoyos-3", "¿Por qué es la menor?", [paso("Comparamos las distancias a la persona.")], "B está más lejos de ella.")],
    [4, duda("viga-apoyos-4", "¿Cómo lo compruebo?", [paso("Calculamos los momentos en B.", r`\frac{392 + 1764}{4} = 539`)], "Coincide.")],
  ]),
  ejercicio(7, "armario", [
    [1, duda("armario-1", "¿Depende de la altura?", [paso("Escribimos solo la suma de fuerzas horizontales.")], "No, solo del peso y de μ.")],
    [2, duda("armario-2", "¿Dónde está la normal?", [paso("Pensamos en el momento en que empieza a levantarse por detrás.")], "En la arista: no da momento.")],
    [3, duda("armario-3", "¿Cuánto vale el rozamiento al volcar?", [paso("Igualamos las fuerzas horizontales: aún está en equilibrio.", r`F_r = 156{,}8\ \mathrm{N}`)], "Lo mismo que el empuje, menos que el máximo.")],
    [4, duda("armario-4", "¿Influye la masa?", [paso("Dividimos los dos lados entre mg.")], "No, se simplifica.")],
  ]),
  ejercicio(8, "pendulo-reloj", [
    [1, duda("pendulo-reloj-1", "¿Y si solo sé la fórmula del centro?", [paso("Aplicamos Steiner con d = L/2.", r`\tfrac{1}{12}mL^2 + m\,\frac{L^2}{4} = \tfrac13 mL^2`)], "Sale la misma.")],
    [2, duda("pendulo-reloj-2", "¿Puedo sumarlo ya?", [paso("Miramos el eje: este pasa por el centro del disco, no por el del péndulo.")], "No, antes hay que cambiar de eje.")],
    [3, duda("pendulo-reloj-3", "¿Por qué se suma el radio?", [paso("Recordamos que está unido por el borde.")], "El centro queda un radio más allá.")],
    [4, duda("pendulo-reloj-4", "¿Pesa mucho el 0,01?", [paso("Comparamos con el término de la distancia, 2,42.")], "No: casi todo viene de lo lejos que está.")],
    [5, duda("pendulo-reloj-5", "¿Quién aporta más?", [paso("Comparamos: el disco tiene menos masa, pero está más lejos.")], "El disco.")],
  ]),
  ejercicio(9, "volante", [
    [1, duda("volante-1", "¿Puedo dejarla en rpm?", [paso("Recordamos que las fórmulas de rotación piden radianes.")], "No.")],
    [2, duda("volante-2", "¿Y si fuera un aro?", [paso("Pondríamos toda la masa a distancia R.", r`mR^2 = 1{,}25\ \mathrm{kg\,m^2}`)], "Valdría el doble.")],
    [3, duda("volante-3", "¿Qué indica el signo?", [paso("Comparamos con el sentido del giro.")], "Que frena.")],
    [4, duda("volante-4", "¿Con qué fuerza hay que frotar en el borde?", [paso("Dividimos el momento entre el radio.", r`\frac{1{,}96}{0{,}25} \approx 7{,}9\ \mathrm{N}`)], "Unos 8 N de rozamiento.")],
    [5, duda("volante-5", "¿Cómo paso a vueltas?", [paso("Dividimos entre 2π.", r`\frac{628}{2\pi} = 100`)], "Una vuelta son 2π radianes.")],
    [6, duda("volante-6", "¿Coincide con el trabajo del freno?", [paso("Multiplicamos el momento por el ángulo.", r`1{,}96 \cdot 628 \approx 1230\ \mathrm{J}`)], "Sí, salvo el redondeo.")],
  ]),
  ejercicio(10, "patinadora", [
    [1, duda("patinadora-1", "¿Y el peso y la normal?", [paso("Miramos dónde actúan: en el propio eje de giro.")], "No dan momento respecto de él.")],
    [2, duda("patinadora-2", "¿No hay que pasar a rad/s?", [paso("Usamos las mismas unidades a los dos lados.")], "Aquí no: el factor 2π se simplifica.")],
    [3, duda("patinadora-3", "¿De dónde sale esa energía?", [paso("Pensamos en el trabajo que hace al acercar los brazos.")], "De sus músculos.")],
  ]),
  ejercicio(11, "carrera", [
    [1, duda("carrera-1", "¿El rozamiento no quita energía?", [paso("Miramos el punto de contacto: no desliza.")], "No: no hace trabajo.")],
    [2, duda("carrera-2", "¿Por qué lo escribo con c?", [paso("Preparamos una sola cuenta para los dos cuerpos.")], "Solo cambia ese número.")],
    [3, duda("carrera-3", "¿Y si no girase?", [paso("Ponemos c = 0.", r`\sqrt{2gh} \approx 4{,}43\ \mathrm{m/s}`)], "Llegaría más deprisa que los dos.")],
    [4, duda("carrera-4", "¿Qué parte va a girar?", [paso("Dividimos la de rotación entre el total.", r`\frac{c}{1 + c} = \frac13`)], "Un tercio.")],
    [5, duda("carrera-5", "¿Y un aro?", [paso("Ponemos c = 1.", r`\sqrt{9{,}8} \approx 3{,}13\ \mathrm{m/s}`)], "Sería el último.")],
  ]),
  // ── Cuestiones de examen ────────────────────────────────────────────────
  ejercicio(12, "barra-hilo", [
    [1, duda("barra-hilo-1", "¿Qué fuerzas quedan?", [paso("Repasamos el dibujo.")], "El peso, en el centro, y la tensión, en B.")],
    [2, duda("barra-hilo-2", "¿Por qué el coseno?", [paso("Proyectamos media barra en el suelo.", r`\frac{L}{2}\cos 30°`)], "El ángulo es con la horizontal.")],
    [3, duda("barra-hilo-3", "¿Cómo sé que son 60°?", [paso("Restamos a 90° el ángulo con la vertical.", r`90° - 30° = 60°`)], "Y 60 menos 30 son 30.")],
    [4, duda("barra-hilo-4", "¿Depende de la longitud?", [paso("Miramos los dos momentos: los dos llevan L.")], "No.")],
    [5, duda("barra-hilo-5", "¿Hacia dónde resbalaría A?", [paso("Seguimos la componente horizontal del hilo.")], "Hacia el lado del hilo; el rozamiento lo impide.")],
    [6, duda("barra-hilo-6", "¿Qué rozamiento hace falta?", [paso("Dividimos el rozamiento entre la normal.", r`\frac{0{,}433}{0{,}25} \approx 1{,}73`)], "Un suelo muy rugoso.")],
  ]),
  ejercicio(13, "barra-articulada", [
    [1, duda("barra-articulada-1", "¿No tiene O fuerza horizontal?", [paso("Sumamos las fuerzas horizontales: no hay ninguna más.")], "No, sería cero.")],
    [2, duda("barra-articulada-2", "¿Cuánto vale la otra?", [paso("Doblamos la tensión.", r`R_O = \frac{2P}{3}`)], "Dos tercios del peso.")],
    [3, duda("barra-articulada-3", "¿De dónde salen los brazos?", [paso("Medimos desde O hasta B y hasta el centro.")], "L − x y L/2 − x.")],
    [4, duda("barra-articulada-4", "¿Cómo se despeja?", [paso("Multiplicamos todo por 6.", r`2L - 2x = 3L - 6x`)], "Queda 4x = L.")],
  ]),
  ejercicio(14, "viga-movil", [
    [1, duda("viga-movil-1", "¿Por qué se levanta ese?", [paso("Miramos qué pasa al acercar el apoyo móvil: la carga queda más en voladizo.")], "La viga gira alrededor del apoyo móvil.")],
    [2, duda("viga-movil-2", "¿Qué hay a cada lado?", [paso("Situamos el centro de la viga a su izquierda y el objeto a su derecha.")], "Uno compensa al otro.")],
    [3, duda("viga-movil-3", "¿Es lo mismo que el centro de masas?", [paso("Calculamos el del conjunto.", r`x_C = \frac{2m \cdot L/2 + mL}{3m} = \frac{2L}{3}`)], "Sí: el apoyo tiene que llegar hasta él.")],
  ]),
  ejercicio(15, "barra-esquina", [
    [1, duda("barra-esquina-1", "¿Por qué la segunda es perpendicular a la barra?", [paso("Miramos el contacto: es un canto contra una superficie lisa, la de la barra.")], "Manda la superficie de la barra.")],
    [2, duda("barra-esquina-2", "¿La pared no ayuda?", [paso("Recordamos que su fuerza es horizontal.")], "No, en vertical no.")],
    [3, duda("barra-esquina-3", "¿Por qué se divide entre el coseno?", [paso("Proyectamos ese tramo de barra: su horizontal es d.", r`s\cos 45° = d`)], "s es la distancia en la barra.")],
    [4, duda("barra-esquina-4", "¿De dónde sale el cubo?", [paso("Contamos los cosenos: uno de la fuerza y dos de los brazos.")], "Tres en total.")],
    [5, duda("barra-esquina-5", "¿Cómo puede ser mayor que el peso?", [paso("Comparamos con su componente vertical, que es la que vale 4,9 N.")], "Porque está inclinada.")],
    [6, duda("barra-esquina-6", "¿Siempre es igual al peso?", [paso("Dividimos las dos ecuaciones.", r`N_1 = mg\operatorname{tg} 45°`)], "Solo a 45°.")],
  ]),
  ejercicio(16, "escalera-minima", [
    [1, duda("escalera-minima-1", "¿Por qué la pared no tiene rozamiento?", [paso("Leemos el enunciado: es lisa.")], "Solo empuja en horizontal.")],
    [2, duda("escalera-minima-2", "¿Cuáles son los brazos?", [paso("Medimos la altura del extremo de arriba y la distancia horizontal al centro.", r`L\operatorname{sen}\theta,\quad \frac{L}{2}\cos\theta`)], "Uno para cada fuerza.")],
    [3, duda("escalera-minima-3", "¿Qué pasa al bajar el ángulo?", [paso("Miramos la tangente: disminuye.")], "Hace falta más rozamiento.")],
    [4, duda("escalera-minima-4", "¿Y con μ = 0,5?", [paso("Sustituimos.", r`\operatorname{tg}\theta = 1`)], "45°.")],
  ]),
  ejercicio(17, "tablon-cable", [
    [1, duda("tablon-cable-1", "¿Puedo sumarlos?", [paso("Comparamos sus puntos de aplicación y direcciones: son los mismos.")], "Sí.")],
    [2, duda("tablon-cable-2", "¿De dónde sale el de 30°?", [paso("Restamos a la vertical AC el ángulo del triángulo.", r`90° - 60° = 30°`)], "AC es la pared.")],
    [3, duda("tablon-cable-3", "¿Por qué 1?", [paso("Medimos de A al centro del tablón.")], "Es la mitad de 2 m.")],
    [4, duda("tablon-cable-4", "¿Y si la carga estuviera en B?", [paso("Pondríamos la carga a 2 m, sin contar el peso.")], "La tensión sería mayor.")],
    [5, duda("tablon-cable-5", "¿Qué ángulo forma el cable con la horizontal?", [paso("Usamos que con la pared forma 60°.", r`90° - 60° = 30°`)], "30°.")],
    [6, duda("tablon-cable-6", "¿Qué μ hace falta?", [paso("Dividimos.", r`\frac{93{,}5}{162} \approx 0{,}58`)], "Al menos 0,58.")],
  ]),
  ejercicio(18, "lampara-barra", [
    [1, duda("lampara-barra-1", "¿Necesito la fuerza de la articulación?", [paso("Miramos qué se pide: solo la tensión.")], "No.")],
    [2, duda("lampara-barra-2", "¿Por qué el seno?", [paso("Descomponemos la tensión: solo la parte vertical hace girar.", r`T_y = T\operatorname{sen}\theta`)], "La horizontal pasa por la articulación.")],
    [3, duda("lampara-barra-3", "¿Conviene un cable muy tumbado?", [paso("Miramos el seno con ángulos pequeños.")], "No: la tensión crece mucho.")],
  ]),
  ejercicio(19, "esfera-cuerda", [
    [1, duda("esfera-cuerda-1", "¿Por qué la normal pasa por el centro?", [paso("Recordamos que es perpendicular a la superficie de la esfera.")], "Va en la dirección del radio.")],
    [2, duda("esfera-cuerda-2", "¿Qué pasaría sin rozamiento?", [paso("Pondríamos cero en el lado derecho.")], "La cuerda la haría girar: no habría equilibrio.")],
    [3, duda("esfera-cuerda-3", "¿De dónde sale el seno?", [paso("Descomponemos la normal, perpendicular al plano.", r`N_x = N\operatorname{sen}\alpha`)], "Apunta hacia fuera del plano.")],
    [4, duda("esfera-cuerda-4", "¿La cuerda no aparece?", [paso("Recordamos que es horizontal.")], "No.")],
    [5, duda("esfera-cuerda-5", "¿Cómo se despeja?", [paso("Sacamos factor común el rozamiento.", r`F_r\,(1 + \cos\alpha) = N\operatorname{sen}\alpha`)], "Y dividimos.")],
    [6, duda("esfera-cuerda-6", "¿Por qué vale 1?", [paso("Cambiamos el seno al cuadrado.", r`\operatorname{sen}^2\alpha = (1 + \cos\alpha)(1 - \cos\alpha)`)], "Queda cos α + 1 − cos α.")],
  ]),
  ejercicio(20, "prismatico", [
    [1, duda("prismatico-1", "¿Puedo usar 1000 como masa?", [paso("Miramos la unidad: son newtons.")], "No.")],
    [2, duda("prismatico-2", "¿El bloque gira?", [paso("Suponemos que no y comprobamos al final que las dos normales salen positivas.")], "No, solo se traslada.")],
    [3, duda("prismatico-3", "¿Son iguales?", [paso("Pensamos en el empuje, que está por encima del centro.")], "No: carga más el apoyo delantero.")],
    [4, duda("prismatico-4", "¿Puedo tomarlos en A?", [paso("Recordamos que el bloque acelera.")], "No sin más: con aceleración se toman en C.")],
    [5, duda("prismatico-5", "¿Con qué fuerza volcaría?", [paso("Ponemos a cero la fuerza de A y 1000 en B.", r`F \cdot 0{,}5 = 1000 \cdot 0{,}5`)], "Con 1000 N.")],
  ]),
  ejercicio(21, "prisma-plano", [
    [1, duda("prisma-plano-1", "¿La normal cambia por no estar centrada?", [paso("Sumamos las fuerzas perpendiculares al plano.")], "No: su valor es el mismo, solo cambia el punto.")],
    [2, duda("prisma-plano-2", "¿Influye la masa?", [paso("Dividimos toda la ecuación entre m.")], "No.")],
    [3, duda("prisma-plano-3", "¿Sale igual con energía?", [paso("Restamos a mgh el trabajo del rozamiento.", r`\tfrac12 v^2 = g \cdot 1 - \mu g\cos 30° \cdot 2`)], "Sí.")],
    [4, duda("prisma-plano-4", "¿Y el peso?", [paso("Miramos dónde se aplica: en C.")], "No da momento.")],
    [5, duda("prisma-plano-5", "¿Por qué hacia abajo?", [paso("Miramos el giro que da el rozamiento: tiende a tumbarlo hacia delante.")], "La normal lo compensa por ese lado.")],
  ]),
  ejercicio(22, "prisma-suelo", [
    [1, duda("prisma-suelo-1", "¿Hace falta conocer F?", [paso("Miramos su línea de acción: pasa por el centro de masas.")], "No, no da momento en C.")],
    [2, duda("prisma-suelo-2", "¿Por qué en C?", [paso("Tenemos en cuenta que puede tener aceleración.")], "En C la ecuación vale siempre.")],
    [3, duda("prisma-suelo-3", "¿Cuándo volcaría?", [paso("Comparamos x con la mitad de la base, b/2.", r`\mu h > b`)], "Si es demasiado alto y rugoso.")],
  ]),
  ejercicio(23, "cubo-rampa", [
    [1, duda("cubo-rampa-1", "¿Seguro que desliza?", [paso("Comparamos μ con la tangente del ángulo.", r`\operatorname{tg} 30° \approx 0{,}58 > 0{,}2`)], "Sí.")],
    [2, duda("cubo-rampa-2", "¿Por qué suman cero si acelera?", [paso("Recordamos que no gira y que los tomamos en C.")], "La aceleración es solo de traslación.")],
    [3, duda("cubo-rampa-3", "¿Está cerca de volcar?", [paso("Comparamos con medio lado, 10 cm.")], "No, queda mucho margen.")],
  ]),
  ejercicio(24, "semiesfera", [
    [1, duda("semiesfera-1", "¿Dónde actúan la normal y el rozamiento?", [paso("Buscamos el punto de contacto con el suelo.")], "Justo debajo del centro de la esfera.")],
    [2, duda("semiesfera-2", "¿Por qué el seno?", [paso("Proyectamos en horizontal el segmento de 3R/8, que forma 20° con la vertical.")], "Es el lado opuesto al ángulo.")],
    [3, duda("semiesfera-3", "¿De dónde sale la resta?", [paso("Bajamos desde el centro, que está a una altura R.", r`R\operatorname{sen} 20°`)], "Es lo que baja el borde.")],
    [4, duda("semiesfera-4", "¿Por qué en ese punto?", [paso("Quitamos así dos fuerzas: la normal y el rozamiento.")], "Pasan por él.")],
    [5, duda("semiesfera-5", "¿Qué pasa si μ es mayor?", [paso("Miramos la fuerza, que crece con μ.")], "La cara se inclina más.")],
    [6, duda("semiesfera-6", "¿Depende del radio?", [paso("Repasamos la expresión.")], "No.")],
  ]),
  ejercicio(25, "cubico-tirado", [
    [1, duda("cubico-tirado-1", "¿Por qué se suman?", [paso("Miramos los sentidos: al subir, las dos van hacia abajo.")], "Las dos se oponen.")],
    [2, duda("cubico-tirado-2", "¿Por qué esa arista?", [paso("Pensamos hacia dónde lo tumba la fuerza: hacia lo alto del plano.")], "Gira alrededor de la más alta de la base.")],
    [3, duda("cubico-tirado-3", "¿Los dos brazos son iguales?", [paso("Medimos desde el centro del cubo: medio lado en cada dirección.")], "Sí, por ser un cubo.")],
    [4, duda("cubico-tirado-4", "¿Con qué μ deslizaría primero?", [paso("Igualamos las dos fuerzas.", r`\mu_e = \frac{\cos 30° - \operatorname{sen} 30°}{2\cos 30°} \approx 0{,}21`)], "Con menos de 0,21.")],
  ]),
  ejercicio(26, "patitas", [
    [1, duda("patitas-1", "¿Qué rozamiento hay entonces?", [paso("Igualamos las fuerzas en la dirección del plano.", r`F_r = mg\operatorname{sen} 30°`)], "Menos que el máximo.")],
    [2, duda("patitas-2", "¿Por qué la de arriba?", [paso("Pensamos hacia dónde cae: hacia abajo del plano.")], "Se levanta la contraria.")],
    [3, duda("patitas-3", "¿Qué brazo tiene cada una?", [paso("Medimos desde la pata hasta el centro de masas.")], "La perpendicular al plano, a; la paralela, b.")],
    [4, duda("patitas-4", "¿Y si a/b es mayor?", [paso("Comparamos los dos momentos: gana el que lo sujeta.")], "No vuelca.")],
  ]),
  ejercicio(27, "barra-soltada", [
    [1, duda("barra-soltada-1", "¿Y si uso la del centro?", [paso("Tenemos que llevarla a O con Steiner.", r`\tfrac{1}{12}mL^2 + \tfrac14 mL^2`)], "Da un tercio.")],
    [2, duda("barra-soltada-2", "¿Y la fuerza del pasador?", [paso("Miramos dónde actúa: en O.")], "Su brazo es cero.")],
    [3, duda("barra-soltada-3", "¿Es constante al caer?", [paso("Miramos el brazo del peso: disminuye.")], "No, solo vale al principio.")],
    [4, duda("barra-soltada-4", "¿Por qué energía y no α?", [paso("Recordamos que la aceleración va cambiando.")], "Las fórmulas con α constante no sirven.")],
    [5, duda("barra-soltada-5", "¿A qué velocidad va el extremo A?", [paso("Multiplicamos por L.", r`4{,}29 \cdot 1{,}6 \approx 6{,}86\ \mathrm{m/s}`)], "6,86 m/s.")],
  ]),
  ejercicio(28, "dos-hilos", [
    [1, duda("dos-hilos-1", "¿Ese extremo está quieto?", [paso("Miramos el hilo: está tenso y todavía vertical.")], "Sí, al principio su aceleración es nula.")],
    [2, duda("dos-hilos-2", "¿Qué unidades salen?", [paso("Dividimos m/s² entre m.")], "rad/s².")],
    [3, duda("dos-hilos-3", "¿Puede superar a g?", [paso("Pensamos en la varilla entera: el centro baja con 3g/4.")], "Sí: la varilla lo arrastra.")],
  ]),
  ejercicio(29, "disco-oblicua", [
    [1, duda("disco-oblicua-1", "¿Qué hace la otra componente?", [paso("Miramos su dirección: pasa por el eje.")], "No da momento; la compensa el eje.")],
    [2, duda("disco-oblicua-2", "¿Es constante?", [paso("Repasamos el enunciado: la fuerza mantiene el ángulo con el radio.")], "Sí.")],
    [3, duda("disco-oblicua-3", "¿Cuánto ha girado?", [paso("Usamos la ecuación del ángulo.", r`\tfrac12 \cdot 2{,}0 \cdot 9 \approx 9\ \mathrm{rad}`)], "Casi una vuelta y media.")],
    [4, duda("disco-oblicua-4", "¿Coincide con el trabajo?", [paso("Multiplicamos el momento por el ángulo.", r`16{,}2 \cdot 9{,}03 \approx 147\ \mathrm{J}`)], "Sí.")],
  ]),
  ejercicio(30, "atwood-disco", [
    [1, duda("atwood-disco-1", "¿Por qué dos tensiones?", [paso("Recordamos que la polea tiene masa y acelera.")], "Sin diferencia de tensión no giraría cada vez más deprisa.")],
    [2, duda("atwood-disco-2", "¿Hace falta el radio?", [paso("Simplificamos R en los dos lados.", r`T_2 - T_1 = \tfrac12 Ma`)], "No.")],
    [3, duda("atwood-disco-3", "¿Qué es ese 2,5?", [paso("Calculamos la mitad de la masa de la polea.")], "Lo que cuenta la polea al moverse.")],
    [4, duda("atwood-disco-4", "¿Tiene que ser mayor que su peso?", [paso("Comparamos con 73,5 N.")], "Sí, porque acelera hacia arriba.")],
    [5, duda("atwood-disco-5", "¿Cómo lo compruebo?", [paso("Restamos las dos tensiones.", r`\tfrac12 \cdot 5 \cdot 2{,}18 \approx 5{,}4\ \mathrm{N}`)], "Coincide con la diferencia.")],
    [6, duda("atwood-disco-6", "¿Por qué no es el peso total, 245 N?", [paso("Pensamos en el centro de masas: está bajando con aceleración.")], "Por eso sostiene algo menos.")],
  ]),
  ejercicio(31, "rueda-plano", [
    [1, duda("rueda-plano-1", "¿Y la normal?", [paso("Miramos su dirección: perpendicular al movimiento.")], "No interviene, porque el plano es liso.")],
    [2, duda("rueda-plano-2", "¿De dónde sale 3,35?", [paso("Calculamos g por el seno.", r`9{,}8\operatorname{sen} 20° \approx 3{,}35`)], "La aceleración que tendría sin cuerda.")],
    [3, duda("rueda-plano-3", "¿Todos los puntos de la rueda tienen esa α?", [paso("Recordamos que es un sólido rígido.")], "Sí.")],
    [4, duda("rueda-plano-4", "¿Qué masa tendría si fuera un disco?", [paso("Despejamos de ½MR².", r`\frac{2 \cdot 0{,}054}{0{,}04} \approx 2{,}7\ \mathrm{kg}`)], "Unos 2,7 kg.")],
  ]),
  ejercicio(32, "mesa-ideal-real", [
    [1, duda("mesa-ideal-real-1", "¿Llega a moverse?", [paso("Comparamos con el peso que cuelga, 9,8 N.")], "Sí, es mayor.")],
    [2, duda("mesa-ideal-real-2", "¿Cuánto vale la tensión?", [paso("Usamos el bloque que cuelga.", r`1 \cdot (9{,}8 - 0{,}392) \approx 9{,}41\ \mathrm{N}`)], "9,41 N.")],
    [3, duda("mesa-ideal-real-3", "¿Dónde está el radio?", [paso("Simplificamos: aparece en el momento, en I y en α.")], "Desaparece.")],
    [4, duda("mesa-ideal-real-4", "¿Por qué no cambia el numerador?", [paso("Miramos las fuerzas que mueven y frenan: son las mismas.")], "La polea solo añade inercia.")],
  ]),
  ejercicio(33, "torno", [
    [1, duda("torno-1", "¿De qué ecuación sale?", [paso("Despejamos de la del espacio.", r`50 = \tfrac12 a \cdot 7^2`)], "Con velocidad inicial nula.")],
    [2, duda("torno-2", "¿Y si subiera a velocidad constante?", [paso("Ponemos a = 0.", r`T = 98\ \mathrm{N}`)], "Solo su peso.")],
    [3, duda("torno-3", "¿Qué pasa si uso 0,4?", [paso("Elevamos al cuadrado el doble del radio.")], "Saldría cuatro veces mayor.")],
    [4, duda("torno-4", "¿Cuántas vueltas da?", [paso("Dividimos los 50 m entre la circunferencia.", r`\frac{50}{2\pi \cdot 0{,}2} \approx 39{,}8`)], "Casi 40.")],
    [5, duda("torno-5", "¿Por qué se suman?", [paso("Escribimos la segunda ley del torno.", r`M - TR = I\,\alpha`)], "Al despejar, el término de la tensión suma.")],
  ]),
  ejercicio(34, "poleas-soldadas", [
    [1, duda("poleas-soldadas-1", "¿Por qué el triple?", [paso("Comparamos los radios.", r`\frac{1{,}2}{0{,}4} = 3`)], "Tres veces menos brazo, tres veces más masa.")],
    [2, duda("poleas-soldadas-2", "¿Los dos tienen la misma aceleración?", [paso("Miramos los radios: la velocidad angular es común, la del borde no.")], "No: 1,2α y 0,4α.")],
    [3, duda("poleas-soldadas-3", "¿Por qué cambia el signo?", [paso("Tomamos como positivo el sentido en que se mueve cada uno.")], "Este va hacia arriba.")],
    [4, duda("poleas-soldadas-4", "¿Qué I se usa?", [paso("Leemos el dato: es el del conjunto soldado.")], "40 kg m².")],
    [5, duda("poleas-soldadas-5", "¿Qué son esos sumandos?", [paso("Reconocemos m r² de cada bloque.", r`39 \cdot 1{,}2^2,\quad 72 \cdot 0{,}4^2`)], "Lo que añaden a la inercia.")],
    [6, duda("poleas-soldadas-6", "¿Son razonables?", [paso("Comparamos con los pesos, 382 y 706 N.")], "Sí: menor en el que baja y mayor en el que sube.")],
  ]),
  ejercicio(35, "tambor", [
    [1, duda("tambor-1", "¿Por qué no es g?", [paso("Miramos las fuerzas: la cuerda tira hacia arriba.")], "Porque no cae libre.")],
    [2, duda("tambor-2", "¿Cuánto vale?", [paso("Sustituimos.", r`T = 3{,}8m`)], "En newtons, con m en kg.")],
    [3, duda("tambor-3", "¿Vale α = a/R si no hay eje fijo?", [paso("Pensamos en la cuerda: no se mueve y el tambor rueda sobre ella.")], "Sí, es rodar sin deslizar.")],
    [4, duda("tambor-4", "¿Qué daría un cilindro homogéneo?", [paso("Comparamos con ½mR².")], "Menos: este tiene más masa hacia fuera.")],
  ]),
  ejercicio(36, "resorte-polea-real", [
    [1, duda("resorte-polea-real-1", "¿Por qué se estira lo mismo?", [paso("Usamos que la cuerda no se alarga.")], "Lo que baja B lo avanza A.")],
    [2, duda("resorte-polea-real-2", "¿Cuál es T₂?", [paso("Seguimos la cuerda: es el tramo del que cuelga B.")], "La de la derecha.")],
    [3, duda("resorte-polea-real-3", "¿De dónde sale 50?", [paso("Dividimos la inercia entre el radio al cuadrado.", r`\frac{8}{0{,}16} = 50\ \mathrm{kg}`)], "La polea cuenta como 50 kg.")],
    [4, duda("resorte-polea-real-4", "¿Y con una polea ideal?", [paso("Quitamos los 50 kg.", r`\frac{48{,}2}{15} \approx 3{,}21\ \mathrm{m/s^2}`)], "Más de cuatro veces mayor.")],
    [5, duda("resorte-polea-real-5", "¿Por qué son tan distintas?", [paso("Restamos: es la fuerza que acelera la polea.", r`50 \cdot 0{,}742 \approx 37{,}1\ \mathrm{N}`)], "La polea tiene mucha inercia.")],
  ]),
  ejercicio(37, "cilindro-serie", [
    [1, duda("cilindro-serie-1", "¿Hace falta la cuerda que los une?", [paso("Tomamos los dos como un solo cuerpo.")], "No, es una fuerza interior.")],
    [2, duda("cilindro-serie-2", "¿Y la normal del suelo?", [paso("Pensamos en cuando ya ha despegado.")], "Es cero.")],
    [3, duda("cilindro-serie-3", "¿Cómo sale?", [paso("Dividimos la segunda ley de la rotación entre R.", r`\frac{I}{R^2} = \frac{MR^2/2}{R^2}`)], "El radio se va.")],
    [4, duda("cilindro-serie-4", "¿Por qué solo queda mg?", [paso("Restamos los pesos de los dos lados.")], "Las dos M se compensan.")],
  ]),
  ejercicio(38, "contrapeso-inercia", [
    [1, duda("contrapeso-inercia-1", "¿Interviene la polea?", [paso("Miramos si gira: está en reposo.")], "No: las dos tensiones son iguales.")],
    [2, duda("contrapeso-inercia-2", "¿Por qué acelera si estaba en equilibrio?", [paso("Comparamos los coeficientes: el dinámico es menor.")], "Al moverse, el rozamiento disminuye.")],
    [3, duda("contrapeso-inercia-3", "¿Con la misma aceleración?", [paso("Usamos que la cuerda no se alarga.")], "Sí.")],
    [4, duda("contrapeso-inercia-4", "¿Qué significa ese 2?", [paso("Dividimos I entre el radio al cuadrado.")], "Cuenta como 2 kg.")],
    [5, duda("contrapeso-inercia-5", "¿De dónde sale ese numerador?", [paso("Restamos la ecuación del equilibrio límite.", r`19{,}6\ \mathrm{N}`)], "Todo lo demás se compensa.")],
  ]),
  ejercicio(39, "mesa-tres", [
    [1, duda("mesa-tres-1", "¿La polea no cuenta?", [paso("Recordamos que está quieta.")], "No: solo importa si acelera.")],
    [2, duda("mesa-tres-2", "¿Por qué 0,25?", [paso("Calculamos la mitad de la masa del disco.", r`\tfrac12 \cdot 0{,}5`)], "I/R².")],
    [3, duda("mesa-tres-3", "¿Cuánto valen las tensiones?", [paso("Sustituimos en cada bloque.", r`T_1 \approx 12{,}5,\quad T_2 \approx 13{,}3\ \mathrm{N}`)], "Casi iguales: la polea es ligera.")],
    [4, duda("mesa-tres-4", "¿Es mucha diferencia?", [paso("Comparamos las dos.")], "Un 4 %.")],
  ]),
  ejercicio(40, "resorte-techo", [
    [1, duda("resorte-techo-1", "¿Y la energía del peso?", [paso("Escribimos el muelle con su alargamiento de equilibrio, donde k x = mg.", r`\tfrac12 k(x_e + A)^2 - \tfrac12 kx_e^2 - mgA = \tfrac12 kA^2`)], "Ya está incluida.")],
    [2, duda("resorte-techo-2", "¿Es la velocidad máxima?", [paso("Miramos la energía: en el equilibrio la potencial es mínima.")], "Sí.")],
    [3, duda("resorte-techo-3", "¿No falta el radio?", [paso("Sustituimos la inercia y la velocidad angular.", r`\tfrac12 \cdot \tfrac12 MR^2 \cdot \frac{v^2}{R^2}`)], "Se simplifica.")],
    [4, duda("resorte-techo-4", "¿Por qué es menor?", [paso("Repartimos la misma energía entre los dos cuerpos.")], "Una parte se va en girar la polea.")],
  ]),
  ejercicio(41, "cubeta-inercia", [
    [1, duda("cubeta-inercia-1", "¿Por qué se resta?", [paso("Miramos los dos: mientras uno baja 2 m, el otro los sube.")], "El contrapeso gana energía potencial.")],
    [2, duda("cubeta-inercia-2", "¿Tienen la misma velocidad?", [paso("Usamos que la cuerda no se alarga.")], "Sí.")],
    [3, duda("cubeta-inercia-3", "¿Y si deslizara?", [paso("Pensamos en el rozamiento: disiparía energía.")], "No valdría esta relación.")],
    [4, duda("cubeta-inercia-4", "¿Es una polea ligera?", [paso("Calculamos lo que cuenta como masa.", r`\frac{15{,}6}{0{,}5^2} = 62{,}4\ \mathrm{kg}`)], "No: es la que más energía se lleva.")],
  ]),
  ejercicio(42, "mesa-inercia", [
    [1, duda("mesa-inercia-1", "¿Y el de la mesa?", [paso("Miramos su altura: es siempre la misma.")], "Solo gana energía cinética.")],
    [2, duda("mesa-inercia-2", "¿Por qué se suman las masas?", [paso("Usamos que van a la misma velocidad.")], "Los une la cuerda.")],
    [3, duda("mesa-inercia-3", "¿Se puede hacer con dinámica?", [paso("Hallamos antes la aceleración.", r`a = \frac{0{,}7^2}{2 \cdot 0{,}1} = 2{,}45\ \mathrm{m/s^2}`)], "Sí, con las tres ecuaciones.")],
    [4, duda("mesa-inercia-4", "¿De dónde sale el 2?", [paso("Despejamos de ½Iω².")], "El ½ pasa multiplicando.")],
  ]),
  ejercicio(43, "polea-energia", [
    [1, duda("polea-energia-1", "¿Cambia la de la polea?", [paso("Miramos su centro: no se mueve.")], "No.")],
    [2, duda("polea-energia-2", "¿Qué queda del disco?", [paso("Simplificamos el radio.", r`\tfrac14 m_P v^2`)], "Un cuarto de su masa por v².")],
    [3, duda("polea-energia-3", "¿No trabajan las tensiones?", [paso("Sumamos lo que hacen en todo el conjunto.")], "En total, cero.")],
    [4, duda("polea-energia-4", "¿Cómo lo compruebo?", [paso("Ponemos la masa de la polea a cero.")], "Sale la expresión de la polea ideal.")],
  ]),
];
