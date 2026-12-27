import type { Doubt, DoubtAnchor, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Mecánica y Termodinámica: dudas de alumno de cada ejercicio del cuaderno `myt2-ejercicios` (Tema 2,
 * Dinámica de la partícula; `ejercicios/uni-myt/DinamicaEjercicios.tsx`). Una entrada por ejercicio, con `index` desde
 * 0 y el paso desde 1. Cómo se escriben: `docs/tutor-dudas.md`.
 */

const r = String.raw;
const COURSE = "Ingeniería; Mecánica y Termodinámica";

const paso = (say: string, tex?: string): DoubtStep => ({ say, ...(tex ? { tex } : {}) });

const duda = (id: string, question: string, steps: DoubtStep[], result: string): Doubt => ({
  id: `myt2-${id}`,
  question,
  steps,
  result: { say: result },
});

const ejercicio = (index: number, slug: string, sections: [DoubtAnchor, Doubt][]): ExerciseDoubts => ({
  id: `myt2-${slug}`,
  setId: "myt2-ejercicios",
  index,
  course: COURSE,
  sections: sections.reduce<{ at: DoubtAnchor; doubts: Doubt[] }[]>((acc, [at, doubt]) => {
    const same = acc.find((section) => section.at === at);
    if (same) same.doubts.push(doubt);
    else acc.push({ at, doubts: [doubt] });
    return acc;
  }, []),
});

export const DUDAS_UNI_MYT2: ExerciseDoubts[] = [
  // ── Ejercicios propios ──────────────────────────────────────────────────
  ejercicio(0, "bascula", [
    [1, duda("bascula-1", "¿Por qué la báscula marca la normal?", [paso("Pensamos en qué fuerza recibe la báscula: la que hace la persona sobre ella.", r`F_{\text{báscula}} = N`)], "Por la tercera ley, es igual a la normal.")],
    [2, duda("bascula-2", "¿Cuánto marcaría parado?", [paso("Ponemos aceleración nula.", r`70 \cdot 9{,}8 = 686\ \mathrm{N}`)], "Marca más al acelerar hacia arriba.")],
    [3, duda("bascula-3", "¿El ascensor está bajando?", [paso("Leemos el signo: solo dice hacia dónde va la aceleración.")], "No se sabe: puede bajar cada vez más deprisa o subir frenando.")],
  ]),
  ejercicio(1, "lampara", [
    [1, duda("lampara-1", "¿Por qué el coseno?", [paso("Miramos desde dónde está medido el ángulo: desde la horizontal.", r`T_x = T\cos\alpha`)], "La parte horizontal lleva el coseno.")],
    [2, duda("lampara-2", "¿De dónde sale 98?", [paso("Calculamos el peso.", r`10 \cdot 9{,}8 = 98\ \mathrm{N}`)], "Es mg.")],
    [3, duda("lampara-3", "¿Por qué se puede sustituir así?", [paso("Miramos la primera ecuación.", r`T_2\operatorname{sen} 45° = T_2\cos 45° = T_1\cos 30°`)], "Con 45°, seno y coseno son iguales.")],
    [4, duda("lampara-4", "¿Por qué tira más el segundo cable?", [paso("Comparamos los ángulos: el segundo cable está más cerca de la vertical.")], "Se lleva una parte mayor del peso.")],
  ]),
  ejercicio(2, "cajon", [
    [1, duda("cajon-1", "¿Por qué la normal no es el peso?", [paso("Sumamos las fuerzas verticales.", r`N + F\operatorname{sen}\alpha = mg`)], "La cuerda levanta una parte.")],
    [2, duda("cajon-2", "¿El rozamiento vale ya 58,4 N?", [paso("Recordamos que ese es el tope mientras está en reposo.", r`F_r \le \mu_e N`)], "Solo dice hasta dónde puede llegar.")],
    [3, duda("cajon-3", "¿Por qué no comparo con 100 N?", [paso("Nos quedamos con la parte que intenta mover la caja: la horizontal.", r`F_x = F\cos 30°`)], "La otra parte tira hacia arriba.")],
    [4, duda("cajon-4", "¿Por qué cambia el coeficiente?", [paso("Vemos que la caja ya desliza, y entonces el rozamiento es algo menor.", r`\mu_d < \mu_e`)], "Hay que usar 0,3.")],
  ]),
  ejercicio(3, "lanzado", [
    [1, duda("lanzado-1", "¿No falta la fuerza con la que se lanzó?", [paso("Pensamos en el bloque ya suelto: nadie lo toca.")], "No: solo tiene la velocidad que le dieron.")],
    [2, duda("lanzado-2", "¿De dónde sale la fórmula?", [paso("Usamos la ecuación del MRUA sin tiempo.", r`v^2 = v_0^2 + 2a\,d`)], "Con velocidad final nula.")],
    [3, duda("lanzado-3", "¿Vale la misma aceleración al bajar?", [paso("Comparamos las fuerzas al subir y al bajar: son las mismas.", r`a = -g\operatorname{sen} 30°`)], "Sin rozamiento, sí.")],
  ]),
  ejercicio(4, "atwood", [
    [1, duda("atwood-1", "¿Por qué la tensión cambia de signo?", [paso("Tomamos positivo el sentido en que se mueve cada masa.")], "A la que sube la ayuda y a la que baja la frena.")],
    [2, duda("atwood-2", "¿Qué representa el 5?", [paso("Sumamos las dos masas.", r`2 + 3 = 5\ \mathrm{kg}`)], "Es toda la masa que hay que acelerar.")],
    [3, duda("atwood-3", "¿Cómo sé si es razonable?", [paso("Comparamos con los dos pesos.", r`19{,}6 < 23{,}52 < 29{,}4`)], "Tiene que quedar entre ellos.")],
  ]),
  ejercicio(5, "tirararriba", [
    [1, duda("tirararriba-1", "¿Por qué miro el de abajo?", [paso("Buscamos el bloque con menos fuerzas horizontales.")], "Sobre él no actúa F, solo el rozamiento.")],
    [2, duda("tirararriba-2", "¿Por qué no uso los 8 kg?", [paso("Pensamos en lo que aprieta esa superficie.", r`N_1 = mg`)], "Solo el bloque de arriba.")],
    [3, duda("tirararriba-3", "¿Y si se tira más fuerte?", [paso("Pensamos en el rozamiento: ya no puede crecer.")], "El de arriba resbalaría y se adelantaría.")],
    [4, duda("tirararriba-4", "¿Por qué no aparece el rozamiento?", [paso("Miramos el conjunto: las dos fuerzas de rozamiento son contrarias.", r`F_r - F_r = 0`)], "Es una fuerza interna.")],
  ]),
  ejercicio(6, "peralte", [
    [1, duda("peralte-1", "¿Por qué 3,6?", [paso("Escribimos 1 km/h en m/s.", r`\frac{1000}{3600} = \frac{1}{3{,}6}`)], "Por eso se divide.")],
    [2, duda("peralte-2", "¿Por qué no uso ejes paralelos al plano?", [paso("Buscamos el centro de la curva: está en horizontal.")], "La aceleración es horizontal, y así queda en un solo eje.")],
    [3, duda("peralte-3", "¿Qué se simplifica?", [paso("Dividimos una entre otra.", r`\frac{N\operatorname{sen}\alpha}{N\cos\alpha} = \operatorname{tg}\alpha`)], "Se van la normal y la masa.")],
    [4, duda("peralte-4", "¿Por qué es rozamiento estático?", [paso("Nos fijamos en la rueda: gira sin resbalar hacia los lados.")], "En la dirección del centro no hay deslizamiento.")],
  ]),
  ejercicio(7, "mueve", [
    [1, duda("mueve-1", "¿Por qué 0,049?", [paso("Pasamos los centímetros a metros.", r`4{,}9\ \mathrm{cm} = 0{,}049\ \mathrm{m}`)], "k se mide en N/m.")],
    [2, duda("mueve-2", "¿No influye el peso?", [paso("Medimos la posición desde el equilibrio.")], "El peso solo cambia ese punto, no la pulsación.")],
    [3, duda("mueve-3", "¿Depende de los 3 cm?", [paso("Buscamos la amplitud en la fórmula.", r`T = 2\pi\sqrt{\frac{m}{k}}`)], "No aparece.")],
    [4, duda("mueve-4", "¿Dónde lleva esa velocidad?", [paso("Buscamos dónde la aceleración es nula.", r`a = -\omega^2x = 0`)], "Al pasar por el equilibrio.")],
  ]),
  ejercicio(8, "satelite", [
    [1, duda("satelite-1", "¿Por qué es nulo?", [paso("Dibujamos la posición y la fuerza: van en la misma recta.", r`\operatorname{sen} 180° = 0`)], "El producto vectorial de dos vectores paralelos es cero.")],
    [2, duda("satelite-2", "¿Vale en cualquier punto?", [paso("Miramos los demás puntos: la velocidad no es perpendicular al radio.", r`L = m\,r\,v\operatorname{sen}\theta`)], "Habría que incluir el seno del ángulo.")],
    [3, duda("satelite-3", "¿No hay que pasar a metros?", [paso("Miramos el cociente de distancias.")], "No: las unidades se simplifican.")],
  ]),
  // ── Cuestiones de examen ────────────────────────────────────────────────
  ejercicio(9, "arrastre", [
    [1, duda("arrastre-1", "¿De dónde sale 17,64?", [paso("Repetimos la cuenta con 18 kg.", r`0{,}1 \cdot 18 \cdot 9{,}8 = 17{,}64`)], "Es el rozamiento del segundo bloque.")],
    [2, duda("arrastre-2", "¿Y la tensión?", [paso("Miramos el conjunto: la cuerda tira de los dos bloques en sentidos contrarios.", r`T - T = 0`)], "Es interna y no aparece.")],
    [3, duda("arrastre-3", "¿Se puede hacer con el segundo?", [paso("Escribimos su ecuación.", r`68 - T - 17{,}64 = 18a`)], "Sale la misma tensión.")],
    [4, duda("arrastre-4", "¿Suman 68 N?", [paso("Sumamos las dos.", r`15{,}4 + 23{,}2 = 38{,}6`)], "No: falta lo que se lleva el rozamiento.")],
  ]),
  ejercicio(10, "pared", [
    [1, duda("pared-1", "¿Por qué la normal no es el peso?", [paso("Nos fijamos en la pared: es vertical y empuja en horizontal.", r`N = F`)], "El peso es paralelo a la pared.")],
    [2, duda("pared-2", "¿Cómo sé que cae?", [paso("Comparamos el peso con el máximo estático.", r`0{,}3 \cdot 30 = 9 < 19{,}6`)], "El rozamiento no puede sujetarlo.")],
    [3, duda("pared-3", "¿Qué fórmula es?", [paso("Usamos la ecuación del MRUA sin velocidad inicial.", r`v^2 = 2a\,d`)], "Con 3 m de recorrido.")],
    [4, duda("pared-4", "¿Por qué es la mínima?", [paso("Probamos con más fuerza: aumenta el tope del rozamiento.")], "Con menos, el rozamiento no llega a sujetar el peso.")],
  ]),
  ejercicio(11, "viento", [
    [1, duda("viento-1", "¿Por qué M se simplifica?", [paso("Volvemos al enunciado: la fuerza ya lleva la masa.", r`F = m \cdot k \cdot v`)], "k no depende de ella.")],
    [2, duda("viento-2", "¿Por qué el aire lleva signo menos?", [paso("Miramos el movimiento: el objeto baja y el aire se opone.")], "Va hacia arriba, contra el sentido positivo.")],
    [3, duda("viento-3", "¿Por qué no vale v = gt?", [paso("Miramos las fuerzas: la del aire cambia con la velocidad.", r`a = g - kv`)], "La aceleración no es constante.")],
    [4, duda("viento-4", "¿De dónde sale −1/k?", [paso("Derivamos el logaritmo.", r`\frac{d}{dv}\ln(g - kv) = \frac{-k}{g - kv}`)], "Ese factor hay que compensarlo.")],
    [5, duda("viento-5", "¿Qué velocidad alcanza al final?", [paso("Dejamos pasar mucho tiempo: la exponencial se anula.", r`v \to \frac{g}{k}`)], "Es la velocidad límite: el aire compensa el peso.")],
  ]),
  ejercicio(12, "subida", [
    [1, duda("subida-1", "¿Por qué se divide entre el seno?", [paso("Dibujamos el triángulo: la altura es el cateto opuesto y d, la hipotenusa.", r`\operatorname{sen}\alpha = \frac{h}{d}`)], "Se despeja d.")],
    [2, duda("subida-2", "¿El rozamiento va hacia abajo?", [paso("Miramos hacia dónde desliza el bloque: hacia arriba.")], "Sí: se opone a ese deslizamiento.")],
    [3, duda("subida-3", "¿De dónde sale?", [paso("Usamos el MRUA sin tiempo.", r`0 = v_0^2 + 2a\,d`)], "Con la aceleración negativa.")],
    [4, duda("subida-4", "¿Qué es 112,7?", [paso("Multiplicamos 2, g y h.", r`2 \cdot 9{,}8 \cdot 5{,}75 = 112{,}7`)], "Es 2gh.")],
    [5, duda("subida-5", "¿Cómo se despeja?", [paso("Dividimos, restamos 1 y volvemos a dividir.", r`\frac{0{,}16}{144/112{,}7 - 1} \approx 0{,}576`)], "Queda la tangente.")],
  ]),
  ejercicio(13, "barra", [
    [1, duda("barra-1", "¿Dónde está la fuerza de la barra?", [paso("Tomamos los dos bloques juntos: la fuerza de la barra es interna.")], "No aparece hasta que se separan los bloques.")],
    [2, duda("barra-2", "¿Por qué sale 2F/3 tan rápido?", [paso("Multiplicamos la primera ecuación por 2/3: queda igual que esta.", r`\tfrac23 \cdot 3m = 2m`)], "La fuerza se reparte según la masa que arrastra.")],
    [3, duda("barra-3", "¿Cómo sé si tira o empuja?", [paso("Miramos qué necesita el de arriba para subir: que lo empujen desde abajo.")], "Es compresión; en el caso anterior era tracción.")],
    [4, duda("barra-4", "¿Por qué no depende de la masa?", [paso("Escribimos la ecuación de un bloque: la masa está en todos los términos.", r`mg\operatorname{sen}\alpha - \mu mg\cos\alpha = ma`)], "Bajan igual y la barra no hace nada.")],
  ]),
  ejercicio(14, "cunaacelerada", [
    [1, duda("cunaacelerada-1", "¿Por qué el rozamiento resta?", [paso("Imaginamos la rampa sin rozamiento: el objeto bajaría, así que el rozamiento sube por ella.")], "Su parte horizontal va contra la aceleración.")],
    [2, duda("cunaacelerada-2", "¿Por qué uso ejes horizontal y vertical?", [paso("Miramos la aceleración: es horizontal.")], "Así queda en una sola ecuación.")],
    [3, duda("cunaacelerada-3", "¿Qué pasa con el rozamiento?", [paso("Sumamos sus dos términos: son iguales y de signo contrario.", r`-F_r\cos\theta\operatorname{sen}\theta + F_r\operatorname{sen}\theta\cos\theta = 0`)], "Se anulan.")],
    [4, duda("cunaacelerada-4", "¿Se puede escribir sin μ?", [paso("Podemos despejarlo de las mismas dos ecuaciones.", r`F_r = m\,(g\operatorname{sen}\theta - a\cos\theta)`)], "Las dos expresiones valen lo mismo en ese ángulo.")],
    [5, duda("cunaacelerada-5", "¿Es la aceleración mínima?", [paso("Probamos con más aceleración: crece la normal y el rozamiento puede más.", r`a \ge \frac{g}{\mu}`)], "Sí: a partir de ese valor no cae.")],
  ]),
  ejercicio(15, "cubo", [
    [1, duda("cubo-1", "¿Influye la fuerza F?", [paso("Miramos su dirección: es paralela al plano.", r`F_{\perp} = 0`)], "No cambia la normal.")],
    [2, duda("cubo-2", "¿Y si bajara?", [paso("Cambiamos el sentido del deslizamiento.")], "El rozamiento iría hacia arriba, con el mismo valor.")],
    [3, duda("cubo-3", "¿De dónde sale 24,5?", [paso("Calculamos la parte del peso paralela al plano.", r`5 \cdot 9{,}8\operatorname{sen} 30° = 24{,}5`)], "Tira hacia abajo.")],
    [4, duda("cubo-4", "¿Cuánto tarda?", [paso("Dividimos la velocidad entre la aceleración.", r`\frac{1{,}30}{0{,}421} \approx 3{,}1\ \mathrm{s}`)], "Unos 3 segundos.")],
  ]),
  ejercicio(16, "polipastos", [
    [1, duda("polipastos-1", "¿No ayuda la polea?", [paso("Comparamos los dos lados de la polea: la tensión es la misma.", r`T = P`)], "Ayuda a tirar hacia abajo, pero con la misma fuerza.")],
    [2, duda("polipastos-2", "¿Quién hace la otra mitad?", [paso("Seguimos la cuerda: un extremo está atado al techo.")], "La hace el techo.")],
    [3, duda("polipastos-3", "¿Para qué sirve la polea fija?", [paso("Comparamos hacia dónde se tira.")], "Para tirar hacia abajo, que es más cómodo.")],
    [4, duda("polipastos-4", "¿Y con tres poleas móviles así?", [paso("Dividimos otra vez entre 2.", r`\frac{P}{2^3} = \frac{P}{8}`)], "Cada una reduce la fuerza a la mitad.")],
  ]),
  ejercicio(17, "suelo", [
    [1, duda("suelo-1", "¿Por qué sale 0,49 dos veces?", [paso("Calculamos el rozamiento de m₁ y el peso de m₂.", r`0{,}5 \cdot 0{,}1 \cdot 9{,}8 = 0{,}05 \cdot 9{,}8 = 0{,}49`)], "Es casualidad: coinciden.")],
    [2, duda("suelo-2", "¿Qué es 0,98?", [paso("Sumamos el rozamiento y el peso que cuelga.", r`0{,}49 + 0{,}49 = 0{,}98`)], "Es todo lo que se opone.")],
    [3, duda("suelo-3", "¿Por qué es mayor que el peso de m₂?", [paso("Miramos m₂: acelera hacia arriba.", r`T > m_2g`)], "La cuerda tiene que vencer su peso y acelerarlo.")],
    [4, duda("suelo-4", "¿La cuerda sigue tensa?", [paso("Calculamos su tensión con esta aceleración.", r`T = 0{,}49 - 0{,}05 \cdot 6{,}53 \approx 0{,}16\ \mathrm{N}`)], "Sí: la tensión sale positiva.")],
    [5, duda("suelo-5", "¿Se queda ahí parado?", [paso("Comparamos el peso de m₂ con el rozamiento.", r`m_2g = \mu m_1g = 0{,}49\ \mathrm{N}`)], "Está justo en el límite de deslizar.")],
  ]),
  ejercicio(18, "movilab", [
    [1, duda("movilab-1", "¿Por qué el doble?", [paso("Al bajar A se alargan los dos tramos de la polea móvil.")], "Los dos piden cuerda, que sale del lado de B.")],
    [2, duda("movilab-2", "¿Por qué 1000/g?", [paso("Nos dan el peso y necesitamos la masa.", r`m = \frac{P}{g}`)], "Se divide entre g.")],
    [3, duda("movilab-3", "¿Cómo sé que B sube?", [paso("Comparamos lo que hace falta para sostener A.", r`\frac{1000}{2} = 500 > 400`)], "B no pesa bastante: A baja.")],
    [4, duda("movilab-4", "¿De dónde sale 2600?", [paso("Sumamos los coeficientes.", r`1000 + 2 \cdot 2 \cdot 400 = 2600`)], "El 400 cuenta cuatro veces.")],
    [5, duda("movilab-5", "¿Es razonable la tensión?", [paso("Comparamos con el peso de B y con la mitad del de A.", r`400 < 462 < 500`)], "Sí.")],
  ]),
  ejercicio(19, "sesenta", [
    [1, duda("sesenta-1", "¿Importa el valor de la velocidad?", [paso("Buscamos la velocidad en la segunda ley.", r`\sum F = ma`)], "No aparece: solo cuenta que es constante.")],
    [2, duda("sesenta-2", "¿Por qué B pesa más que A?", [paso("Repasamos lo que hace B: sostiene parte del peso de A y vence además el rozamiento.", r`0{,}866 + 0{,}15 > 1`)], "Entre las dos cosas supera el peso de A.")],
    [3, duda("sesenta-3", "¿Qué signo cambia?", [paso("Recordamos que el rozamiento se opone siempre al deslizamiento.", r`+0{,}15 \to -0{,}15`)], "Solo el suyo; el peso tira igual.")],
    [4, duda("sesenta-4", "¿De dónde sale 13,4?", [paso("Pasamos los dos términos de la masa de B al mismo lado.", r`9{,}8 + 3{,}6 = 13{,}4`)], "Se saca factor común.")],
  ]),
  ejercicio(20, "inminente30", [
    [1, duda("inminente30-1", "¿Por qué los pesos se restan?", [paso("Seguimos la cuerda: pone los dos pesos a tirar uno contra otro.")], "Los dos tienden a bajar, pero uno obliga a subir al otro.")],
    [2, duda("inminente30-2", "¿Por qué es mayor que 0,12?", [paso("Comparamos los dos coeficientes.", r`\mu_e > \mu_d`)], "El estático es mayor que el dinámico.")],
    [3, duda("inminente30-3", "¿Es la misma para los dos?", [paso("Nos fijamos en la cuerda: no se estira.")], "Sí.")],
    [4, duda("inminente30-4", "¿Qué es 8,49?", [paso("Multiplicamos g por el coseno de 30°.", r`9{,}8\cos 30° \approx 8{,}49`)], "Sale de la normal.")],
    [5, duda("inminente30-5", "¿Por qué es tan pequeña?", [paso("Comparamos los dos pesos: M ya tiraba más que m.")], "F solo completa lo que falta.")],
  ]),
  ejercicio(21, "tresbloques", [
    [1, duda("tresbloques-1", "¿Por qué A cuenta entera?", [paso("Miramos A: cuelga en vertical.", r`T_A = m_Ag`)], "Todo su peso tira de la cuerda.")],
    [2, duda("tresbloques-2", "¿De dónde sale 0,217?", [paso("Multiplicamos el coeficiente por el coseno.", r`0{,}25\cos 30° \approx 0{,}217`)], "Es la parte del rozamiento.")],
    [3, duda("tresbloques-3", "¿Tiene que ser constante?", [paso("Miramos las fuerzas: no cambian durante el movimiento.")], "Sí, y por eso vale la fórmula del MRUA.")],
    [4, duda("tresbloques-4", "¿Por qué 0,173?", [paso("Ya desliza: usamos 0,20.", r`0{,}20\cos 30° \approx 0{,}173`)], "Es el rozamiento dinámico.")],
    [5, duda("tresbloques-5", "¿Qué es 8,8?", [paso("Restamos los coeficientes de esa masa.", r`9{,}8 - 1 = 8{,}8`)], "Uno viene del peso y el otro, de la inercia.")],
  ]),
  ejercicio(22, "rango", [
    [1, duda("rango-1", "¿Por qué el rozamiento resta?", [paso("Pensamos en su efecto: ayuda al contrapeso a sujetar el bloque.")], "Hace falta menos contrapeso.")],
    [2, duda("rango-2", "¿Y en medio?", [paso("Tomamos una masa intermedia: el rozamiento vale lo que haga falta.", r`-\mu_eN \le F_r \le \mu_eN`)], "Hay equilibrio con cualquiera de esas masas.")],
    [3, duda("rango-3", "¿Por qué acelera si estaba en el límite?", [paso("Cambiamos el coeficiente: pasa de 0,25 a 0,20.")], "El rozamiento es menor y ya no compensa.")],
    [4, duda("rango-4", "¿Olvidar la velocidad inicial cambia mucho?", [paso("Repetimos sin ella.", r`\sqrt{0{,}217} \approx 0{,}466`)], "Poco, pero hay que ponerla.")],
  ]),
  ejercicio(23, "mesa42", [
    [1, duda("mesa42-1", "¿La tensión es siempre el peso?", [paso("Escribimos la segunda ley.", r`m_2g - T = m_2a`)], "Solo si la aceleración es nula.")],
    [2, duda("mesa42-2", "¿Por qué no depende de g?", [paso("Buscamos g en la desigualdad: aparece en los dos lados.")], "Se simplifica.")],
    [3, duda("mesa42-3", "¿Por qué no acelera a g?", [paso("Comparamos lo que tira con lo que se mueve: el peso de 2 kg y una masa de 6 kg.", r`\frac{2}{6}\,g`)], "Se queda en un tercio de g.")],
  ]),
  ejercicio(24, "mesa73", [
    [1, duda("mesa73-1", "¿El de 7 kg tiene rozamiento?", [paso("Miramos dónde se apoya: en ninguna superficie.")], "No: cuelga.")],
    [2, duda("mesa73-2", "¿De dónde sale 68,6?", [paso("Calculamos el peso que cuelga.", r`7 \cdot 9{,}8 = 68{,}6`)], "Es lo que mueve el sistema.")],
    [3, duda("mesa73-3", "¿Los dos llevan esa velocidad?", [paso("Nos fijamos en la cuerda: no se estira.")], "Sí.")],
    [4, duda("mesa73-4", "¿Cambia mientras baja?", [paso("Miramos las fuerzas: son constantes.")], "No: es la misma durante todo el recorrido.")],
  ]),
  ejercicio(25, "dosm", [
    [1, duda("dosm-1", "¿Por qué baja el de 2m?", [paso("Comparamos las partes del peso paralelas al plano.", r`2mg\operatorname{sen} 30° > mg\operatorname{sen} 30°`)], "Tira más.")],
    [2, duda("dosm-2", "¿El rozamiento frena a los dos?", [paso("Miramos hacia dónde desliza cada bloque: uno baja y el otro sube.")], "Sí: siempre va contra el deslizamiento de ese bloque.")],
    [3, duda("dosm-3", "¿Qué pasa con el rozamiento?", [paso("Restamos los dos términos.", r`-2\mu mg\cos 30° + 2\mu mg\cos 30° = 0`)], "Se anula, igual que la aceleración.")],
    [4, duda("dosm-4", "¿Entonces μ no influye en nada?", [paso("Miramos la aceleración.", r`a = \frac{g}{3}\,(\operatorname{sen} 30° - 3\mu\cos 30°)`)], "Cambia la aceleración, pero no la tensión.")],
  ]),
  ejercicio(26, "dobleplano", [
    [1, duda("dobleplano-1", "¿Hacia dónde se movería?", [paso("Comparamos las dos.", r`42{,}4 > 19{,}6`)], "Baja m₂ y sube m₁.")],
    [2, duda("dobleplano-2", "¿Hacia dónde va el rozamiento?", [paso("Miramos hacia dónde tiende a ir m₁: hacia arriba.")], "Hacia abajo de su plano.")],
    [3, duda("dobleplano-3", "¿De dónde sale 33,9?", [paso("Calculamos la normal de m₁.", r`4 \cdot 9{,}8\cos 30° \approx 33{,}9`)], "Va con el coseno.")],
    [4, duda("dobleplano-4", "¿Hay otra solución?", [paso("Probamos con una fuerza mucho mayor: m₁ estaría a punto de bajar.", r`F = 22{,}8 + 17{,}0 = 39{,}8\ \mathrm{N}`)], "Es el otro límite. La fuerza mínima es 5,86 N.")],
  ]),
  ejercicio(27, "tresmasas", [
    [1, duda("tresmasas-1", "¿Cuenta la normal del suelo?", [paso("Pensamos en el momento en que empieza a moverse: el bloque de la derecha se levanta.", r`N = 0`)], "Ya no toca el suelo.")],
    [2, duda("tresmasas-2", "¿Y si m = 0?", [paso("Quitamos la masa m: quedan dos masas iguales.", r`a = 0`)], "No se movería.")],
    [3, duda("tresmasas-3", "¿Por qué uso el de la derecha?", [paso("Buscamos el cuerpo con menos fuerzas.")], "Solo tiene su peso y esta tensión.")],
    [4, duda("tresmasas-4", "¿Por qué es menor que la otra?", [paso("Vemos qué sostiene cada cuerda: esta, solo M; la de la polea, M y m.", r`T_1 - T_2 = 2Ma`)], "La diferencia es lo que recibe m.")],
    [5, duda("tresmasas-5", "¿Qué unidades tiene?", [paso("Miramos dentro de la raíz: las masas se simplifican.", r`[gh] = L^2T^{-2}`)], "Al hacer la raíz queda una velocidad.")],
  ]),
  ejercicio(28, "resorte", [
    [1, duda("resorte-1", "¿Por qué coinciden?", [paso("Seguimos la cuerda: A avanza lo mismo que baja B.")], "La cuerda no se estira.")],
    [2, duda("resorte-2", "¿Y si ya estuviera volviendo?", [paso("Cambiamos el sentido del deslizamiento: el rozamiento también cambia.")], "Por eso el enunciado dice «por primera vez».")],
    [3, duda("resorte-3", "¿La aceleración es constante?", [paso("Miramos las fuerzas: la del resorte cambia con la posición.", r`a = \frac{88{,}2 - 200x}{15}`)], "No: este valor solo vale para x = 0,2 m.")],
    [4, duda("resorte-4", "¿Cómo se comprueba?", [paso("Usamos la ecuación de A.", r`65{,}9 - 40 - 9{,}8 = 16{,}1 \approx 5 \cdot 3{,}21`)], "Se cumple.")],
  ]),
  ejercicio(29, "juntos", [
    [1, duda("juntos-1", "¿Por qué 5 kg?", [paso("Miramos qué sostiene el suelo: los dos bloques.", r`N = (M + m)\,g`)], "Se cuentan los dos.")],
    [2, duda("juntos-2", "¿Y el rozamiento entre ellos?", [paso("Tomamos los dos bloques juntos: esa fuerza es interna.")], "No aparece en esta ecuación.")],
    [3, duda("juntos-3", "¿No es μmg?", [paso("Comprobamos si deslizan entre sí: no, así que es estático.")], "Vale lo justo para que vayan juntos.")],
    [4, duda("juntos-4", "¿Por qué contrarios?", [paso("Recordamos la tercera ley: son la acción y la reacción.")], "Una en cada bloque.")],
  ]),
  ejercicio(30, "cero", [
    [1, duda("cero-1", "¿Cómo puede ser cero con μ = 0,2?", [paso("Recordamos qué da el coeficiente: solo el máximo.", r`f_1 \le \mu N_1`)], "Si no hace falta, no aparece.")],
    [2, duda("cero-2", "¿Qué fuerzas verticales tiene el de abajo?", [paso("Sumamos su peso y lo que lo aprieta el de arriba.", r`29{,}4 + 19{,}6 = 49`)], "Suman los dos pesos.")],
    [3, duda("cero-3", "¿Por qué es igual a F?", [paso("Miramos la aceleración: todavía es nula.", r`F - f_2 = 0`)], "Las fuerzas se compensan.")],
  ]),
  ejercicio(31, "paredpolea", [
    [1, duda("paredpolea-1", "¿Por qué el rozamiento va hacia fuera?", [paso("Pensamos en M: intenta irse y arrastra al de arriba.")], "Evita que deslicen uno sobre otro.")],
    [2, duda("paredpolea-2", "¿Por qué la cuerda también tira de M?", [paso("Seguimos la cuerda: da la vuelta en la polea.")], "Sus dos extremos tiran hacia la pared.")],
    [3, duda("paredpolea-3", "¿Qué normal uso?", [paso("Usamos la del contacto entre los bloques.", r`N = mg = 19{,}6\ \mathrm{N}`)], "Es el peso del de arriba.")],
    [4, duda("paredpolea-4", "¿No influye M?", [paso("Buscamos la masa en las ecuaciones: el suelo es liso y no hay aceleración.")], "No: la masa de abajo no aparece.")],
    [5, duda("paredpolea-5", "¿Por qué ya no es μN?", [paso("Comparamos con el máximo: no está a punto de deslizar.", r`1{,}96 < 3{,}92`)], "Vale lo que pide el equilibrio.")],
  ]),
  ejercicio(32, "fuerzaarriba", [
    [1, duda("fuerzaarriba-1", "¿Hacia dónde va?", [paso("Miramos hacia dónde desliza el conjunto: en el sentido de F.")], "Al contrario que F.")],
    [2, duda("fuerzaarriba-2", "¿Importa en qué bloque se aplique F?", [paso("Miramos el conjunto: F es exterior en los dos casos.")], "Para la aceleración, no; para el rozamiento entre ellos, sí.")],
    [3, duda("fuerzaarriba-3", "¿Cómo se comprueba?", [paso("Usamos el bloque de abajo.", r`18{,}38 - 15{,}68 = 2{,}7 = 5 \cdot 0{,}54`)], "Se cumple.")],
  ]),
  ejercicio(33, "setentaycinco", [
    [1, duda("setentaycinco-1", "¿Por qué es el máximo?", [paso("Volvemos al enunciado: está a punto de deslizar.", r`f_s = \mu N`)], "Es el deslizamiento inminente.")],
    [2, duda("setentaycinco-2", "¿Qué fuerzas horizontales tiene?", [paso("Contamos sus rozamientos: uno arriba y otro abajo.", r`f - f_s = 0`)], "F no actúa sobre él.")],
    [3, duda("setentaycinco-3", "¿Es respecto al suelo o al de abajo?", [paso("Miramos el de abajo: está en reposo.", r`a_{\text{rel}} = a - 0`)], "Es la misma.")],
  ]),
  ejercicio(34, "quince", [
    [1, duda("quince-1", "¿Por qué la normal es mg cos 15°?", [paso("Tomamos la normal del contacto entre los bloques.", r`N_1 = mg\cos 15°`)], "Solo aprieta el de arriba.")],
    [2, duda("quince-2", "¿De dónde sale 0,0966?", [paso("Multiplicamos 0,1 por el coseno.", r`0{,}1\cos 15° \approx 0{,}0966`)], "El 0,2 queda a la mitad.")],
    [3, duda("quince-3", "¿Hacia dónde lo arrastra?", [paso("Miramos hacia dónde desliza el de abajo: hacia abajo del plano.")], "Hacia abajo del plano, igual que su peso.")],
    [4, duda("quince-4", "¿Por qué hay un mínimo y un máximo?", [paso("Consideramos los dos casos límite: a punto de bajar y a punto de subir.")], "En cada uno el rozamiento va en un sentido.")],
    [5, duda("quince-5", "¿La cuerda sigue tensa en el límite de arriba?", [paso("Comparamos el peso del de arriba con el rozamiento, que ahora lo empuja hacia arriba.", r`0{,}259 > 0{,}241`)], "Sí, por poco.")],
    [6, duda("quince-6", "¿Por qué no hay rozamiento?", [paso("Pensamos en cada uno por su cuenta: bajarían con la misma aceleración.", r`f = 0`)], "No intentan deslizar uno sobre otro.")],
  ]),
  ejercicio(35, "apiladosplano", [
    [1, duda("apiladosplano-1", "¿Por qué A sube?", [paso("Comparamos las masas: B pesa más y los une la cuerda.", r`M > m`)], "Si B baja, A sube.")],
    [2, duda("apiladosplano-2", "¿Por qué M + m?", [paso("Miramos qué sostiene el plano: los dos bloques.", r`N_2 = (M + m)\,g\cos\alpha`)], "Es la normal con el plano.")],
    [3, duda("apiladosplano-3", "¿De dónde sale 3m?", [paso("Sumamos los tres términos de rozamiento.", r`m + m + (M + m) = M + 3m`)], "A cuenta tres veces.")],
    [4, duda("apiladosplano-4", "¿Y sin el bloque A?", [paso("Ponemos m = 0.", r`\operatorname{tg}\alpha = \mu`)], "Queda el ángulo de siempre.")],
    [5, duda("apiladosplano-5", "¿Cómo se despeja?", [paso("Quitamos el denominador.", r`x - 1 = 0{,}2x + 0{,}6`)], "De ahí, 0,8x = 1,6.")],
  ]),
  ejercicio(36, "cunacilindro", [
    [1, duda("cunacilindro-1", "¿La pared no ayuda?", [paso("Miramos la fuerza de la pared: sin rozamiento, solo empuja en horizontal.")], "No sostiene peso.")],
    [2, duda("cunacilindro-2", "¿Por qué el seno?", [paso("Probamos con un ángulo nulo: la normal sería vertical.", r`\alpha = 0 \Rightarrow F = 0`)], "Con la cuña plana no haría falta fuerza.")],
    [3, duda("cunacilindro-3", "¿Importa el peso de la cuña?", [paso("Miramos ese peso: es vertical y lo sostiene el suelo.")], "No influye en la fuerza horizontal.")],
  ]),
  ejercicio(37, "cunabloque", [
    [1, duda("cunabloque-1", "¿Y la fuerza entre la cuña y el bloque?", [paso("Tomamos los dos cuerpos juntos: esa fuerza es interna.")], "No aparece, y por eso el ángulo no hace falta.")],
    [2, duda("cunabloque-2", "¿Por qué hacia abajo?", [paso("Miramos hacia dónde va a deslizar el bloque: hacia arriba por la pared.")], "El rozamiento va al contrario.")],
    [3, duda("cunabloque-3", "¿Cómo se agrupa?", [paso("Pasamos el término con la normal de la pared a la izquierda.", r`N_p\,(1 + \mu^2) = F - \mu P`)], "Se despeja dividiendo.")],
    [4, duda("cunabloque-4", "¿Y sin rozamiento?", [paso("Ponemos μ = 0.", r`N_p = F,\quad N_s = P`)], "Salen los valores esperados.")],
  ]),
  ejercicio(38, "semicircular", [
    [1, duda("semicircular-1", "¿Y el peso?", [paso("Miramos su dirección: es vertical, y el plano es horizontal.")], "Lo compensa el plano; no influye en el giro.")],
    [2, duda("semicircular-2", "¿Por qué no es un MRUA?", [paso("Seguimos la cadena: el rozamiento depende de la normal, y esta, de la velocidad.", r`\frac{dv}{dt} = -\mu\frac{v^2}{R}`)], "La aceleración va cambiando.")],
    [3, duda("semicircular-3", "¿Por qué ese cambio?", [paso("Nos piden la velocidad según el ángulo.", r`\frac{d\theta}{dt} = \frac{v}{R}`)], "Es la regla de la cadena.")],
    [4, duda("semicircular-4", "¿Cómo queda la integral?", [paso("Ponemos cada variable a un lado.", r`\ln\frac{v}{v_0} = -\mu\theta`)], "Se despeja con la exponencial.")],
    [5, duda("semicircular-5", "¿De dónde sale el 2?", [paso("Elevamos la velocidad al cuadrado.", r`\left(e^{-\mu\theta}\right)^2 = e^{-2\mu\theta}`)], "Se multiplica el exponente.")],
    [6, duda("semicircular-6", "¿Cuánto tarda en salir?", [paso("Dividimos la media vuelta entre la velocidad.", r`t = \frac{\pi R}{v_0}`)], "Es la semicircunferencia entre la velocidad.")],
  ]),
  ejercicio(39, "cuerdacorta", [
    [1, duda("cuerdacorta-1", "¿Por qué 0,02?", [paso("Pasamos los gramos a kilos.", r`20\ \mathrm{g} = 0{,}02\ \mathrm{kg}`)], "La tensión está en newtons.")],
    [2, duda("cuerdacorta-2", "¿Cuántas vueltas por segundo son?", [paso("Dividimos entre 2π.", r`\frac{35{,}4}{2\pi} \approx 5{,}6`)], "Unas 5,6 vueltas por segundo.")],
    [3, duda("cuerdacorta-3", "¿Por qué no se conserva la velocidad?", [paso("Pensamos en lo que pasa al tirar: la partícula se acerca y la fuerza la acelera.")], "Solo se conserva el producto r · v.")],
    [4, duda("cuerdacorta-4", "¿Por qué se multiplica por 8?", [paso("Miramos cada factor: la velocidad al cuadrado se multiplica por 4 y el radio se divide entre 2.", r`4 \cdot 2 = 8`)], "De 5 N pasa a 40 N.")],
  ]),
  ejercicio(40, "conico", [
    [1, duda("conico-1", "¿Dónde está el centro?", [paso("Buscamos el centro del círculo, que es horizontal.")], "A la altura de la bola, no en el punto del que cuelga.")],
    [2, duda("conico-2", "¿Por qué no es L?", [paso("Dibujamos el triángulo: la cuerda está inclinada.")], "L es la hipotenusa y R, el cateto horizontal.")],
    [3, duda("conico-3", "¿Depende de la masa?", [paso("Dividimos las dos ecuaciones: la masa se simplifica.")], "No.")],
    [4, duda("conico-4", "¿Por qué crece la tensión con el ángulo?", [paso("Despejamos la tensión: la parte vertical tiene que seguir valiendo mg.", r`T = \frac{mg}{\cos\theta}`)], "Al abrirse, el coseno disminuye.")],
  ]),
  ejercicio(41, "vertical60", [
    [1, duda("vertical60-1", "¿Cómo se pasa de rpm a rad/s?", [paso("Cambiamos una vuelta por 2π radianes y un minuto por 60 segundos.", r`1\ \mathrm{rpm} = \frac{2\pi}{60}\ \mathrm{rad/s}`)], "A 60 rpm da una vuelta por segundo.")],
    [2, duda("vertical60-2", "¿Y si saliera negativa?", [paso("Recordamos que una cuerda no puede empujar.")], "La cuerda se aflojaría y no completaría el círculo.")],
    [3, duda("vertical60-3", "¿Cuánto cambia de arriba a abajo?", [paso("Restamos las dos.", r`33{,}5 - 13{,}9 = 2mg`)], "Con rapidez constante, siempre 2mg.")],
    [4, duda("vertical60-4", "¿Para qué sirve esa velocidad?", [paso("Probamos con menos velocidad: el peso curva demasiado la trayectoria.")], "Es la mínima para pasar por arriba con la cuerda tensa.")],
  ]),
  ejercicio(42, "guia", [
    [1, duda("guia-1", "¿Por qué el signo menos?", [paso("Ponemos la bola a la derecha: la fuerza tira hacia la izquierda.")], "Siempre la devuelve al punto más bajo.")],
    [2, duda("guia-2", "¿Es buena la aproximación?", [paso("Probamos con 0,1 rad, unos 6°.", r`\operatorname{sen} 0{,}1 \approx 0{,}0998`)], "El error es muy pequeño.")],
    [3, duda("guia-3", "¿Para qué el arco?", [paso("Comparamos con el movimiento armónico.", r`a = -\omega^2s`)], "Tiene la misma forma.")],
    [4, duda("guia-4", "¿Se parece a algo conocido?", [paso("Comparamos con el péndulo.", r`T = 2\pi\sqrt{\frac{L}{g}}`)], "Es un péndulo de longitud R.")],
  ]),
  ejercicio(43, "cuatrokilos", [
    [1, duda("cuatrokilos-1", "¿Y si se lanzara con velocidad?", [paso("Pensamos en el lanzamiento: llegaría más lejos.", r`A = \sqrt{x_0^2 + \frac{v_0^2}{\omega^2}}`)], "La amplitud sería mayor que 0,2 m.")],
    [2, duda("cuatrokilos-2", "¿Cuánto dura una oscilación?", [paso("Hacemos la inversa de la frecuencia.", r`T = \frac{1}{0{,}113} \approx 8{,}9\ \mathrm{s}`)], "Es lenta: el muelle es blando.")],
    [3, duda("cuatrokilos-3", "¿Hace falta una fase?", [paso("Sustituimos t = 0.", r`0{,}2\cos 0 = 0{,}2`)], "No: ya cumple la condición inicial.")],
    [4, duda("cuatrokilos-4", "¿Por qué es negativa al principio?", [paso("Miramos cómo empieza: se suelta estirado.")], "Empieza moviéndose hacia el equilibrio, en sentido negativo.")],
  ]),
  ejercicio(44, "comprimido", [
    [1, duda("comprimido-1", "¿Cuánto dura una oscilación?", [paso("Dividimos 2π entre ω.", r`T = \frac{2\pi}{1{,}58} \approx 3{,}97\ \mathrm{s}`)], "Casi 4 segundos.")],
    [2, duda("comprimido-2", "¿Por qué el signo menos?", [paso("Sustituimos t = 0: está comprimido.", r`x(0) = -0{,}2`)], "Cumple la condición inicial.")],
    [3, duda("comprimido-3", "¿Está más allá del equilibrio?", [paso("Miramos el signo.", r`x = +0{,}1`)], "Sí: ha pasado por x = 0.")],
    [4, duda("comprimido-4", "¿Hay más soluciones?", [paso("Buscamos la siguiente solución: también pasa por ahí al volver.", r`\omega t = \frac{4\pi}{3}`)], "Piden la primera vez.")],
    [5, duda("comprimido-5", "¿Cómo se comprueba?", [paso("Usamos la relación entre velocidad y posición.", r`v = \omega\sqrt{A^2 - x^2} = 1{,}58\sqrt{0{,}03}`)], "Sale lo mismo.")],
  ]),
  ejercicio(45, "tirachinas", [
    [1, duda("tirachinas-1", "¿Por qué el seno?", [paso("Miramos desde dónde se mide el ángulo: desde la vertical.", r`\operatorname{sen} 30° = \frac{0{,}5}{L}`)], "La horizontal es el cateto opuesto.")],
    [2, duda("tirachinas-2", "¿Por qué no uso L = 1 m?", [paso("Recordamos que la ley de Hooke usa el alargamiento.", r`x = L - L_0`)], "Se resta la longitud natural.")],
    [3, duda("tirachinas-3", "¿Por qué el coseno?", [paso("Miramos desde dónde se mide el ángulo: desde la vertical.")], "La parte vertical lleva el coseno.")],
    [4, duda("tirachinas-4", "¿Adónde va el 2?", [paso("Multiplicamos por el 0,5 de la fuerza.", r`2 \cdot 0{,}5k = k`)], "Se compensan.")],
  ]),
  ejercicio(46, "aguja", [
    [1, duda("aguja-1", "¿Influyen las 33 rpm?", [paso("Recordamos que el rozamiento dinámico no depende de la velocidad.")], "No: es un dato que sobra.")],
    [2, duda("aguja-2", "¿Qué efecto tiene?", [paso("Miramos hacia dónde tira: se opone al giro del disco.")], "Lo frena; el motor lo compensa.")],
    [3, duda("aguja-3", "¿No tiene brazo de 10 cm?", [paso("Separamos los dos momentos: el del centro existe, pero es horizontal.", r`\vec{r} \times \vec{F} \perp \text{eje}`)], "Su componente a lo largo del eje es nula.")],
  ]),
  ejercicio(47, "elipse", [
    [1, duda("elipse-1", "¿Qué trayectoria es?", [paso("Usamos sen² + cos² = 1.", r`\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1`)], "Es una elipse.")],
    [2, duda("elipse-2", "¿Hacia dónde apunta?", [paso("Comparamos la fuerza con el vector de posición: es contraria.")], "Siempre hacia el origen: es una fuerza central.")],
    [3, duda("elipse-3", "¿Y si se elige otro punto?", [paso("Cambiamos de punto: la fuerza ya no apunta hacia él.")], "El momento no sería nulo, en general.")],
    [4, duda("elipse-4", "¿De dónde sale?", [paso("Desarrollamos el producto vectorial con z = 0.", r`\vec{r} \times \vec{v} = (0;\ 0;\ xv_y - yv_x)`)], "Las otras dos componentes se anulan.")],
    [5, duda("elipse-5", "¿Por qué es constante?", [paso("Derivamos el momento angular: el momento de la fuerza es nulo.", r`\frac{d\vec{L}_O}{dt} = \vec{M}_O = \vec{0}`)], "No hay nada que lo cambie.")],
  ]),
];
