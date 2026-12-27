import { dudasExtra } from "@/components/lesson/notebook/uni-extra/ejercicios";
import { EJ_OYE } from "@/components/lesson/notebook/uni-extra/ej-oye";
/** Ondas y Electromagnetismo; Tema 6: dudas de los ejercicios (una por paso). */

import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

const COURSE = "Ingeniería; Ondas y Electromagnetismo";
const r = String.raw;
/** [pregunta, [frase, cuenta?][], conclusión] */
type D = [string, [string, string?][], string];
const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uoye6-${slug}`,
  setId: "oye6-ejercicios",
  index,
  course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const steps = pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) }));
    const doubt: Doubt = { id: `uoye6-${slug}-${k + 1}`, question, steps, result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_OYE6: ExerciseDoubts[] = [
  ejercicio(0, "bobina", [
    ["¿Por qué se usan 1200 y no 10 espiras?", [["En el campo ponemos las espiras por metro del solenoide, que es quien lo crea.", r`n = 1200\ \text{m}^{-1}`]], "Las 10 espiras son de la bobina y entran después, en el flujo."],
    ["¿Y los 20 cm por 10 cm?", [["Vemos que fuera del solenoide no hay campo, así que ese área sobrante no suma."], ["Tomamos el radio, la mitad del diámetro.", r`a = 2{,}5\ \text{cm}`]], "El tamaño del rectángulo no influye."],
    ["¿Por qué se multiplica por 10?", [["Cada espira de la bobina encierra el mismo campo, y sumamos las diez.", r`\Phi = 10\,\Phi_1`]], "Es el flujo total de la bobina."],
    ["¿Cuánto vale μ₀?", [["Usamos la constante del vacío.", r`\mu_0 = 4\pi \cdot 10^{-7}\ \text{T}\,\text{m/A}`]], "Si no hay calculadora, se deja en función de μ₀."],
  ]),
  ejercicio(1, "iman", [
    ["¿Hacia dónde apunta el campo del imán?", [["En el eje, por encima y por debajo, vemos que el campo apunta como una flecha que va del polo S al N."], ["Si el N mira abajo, tenemos campo hacia abajo en los dos lados."]], "El sentido del campo lo fija la orientación del imán."],
    ["Se aleja: ¿el inducido va al revés?", [["No: cuando el flujo baja, queremos reponerlo, así que va a favor."]], "Horaria vista desde arriba crea campo hacia abajo."],
    ["¿Cómo sé que antihoraria da campo hacia arriba?", [["Curvamos los dedos de la mano derecha como la corriente y miramos el pulgar."]], "Antihoraria vista desde arriba: campo hacia arriba."],
    ["¿Qué falla en el dibujo 3?", [["Tenemos flujo hacia arriba que crece, así que la espira debe crear campo hacia abajo."]], "Eso es corriente horaria, no antihoraria."],
    ["¿Aquí por qué va a favor?", [["El imán se va y perdemos flujo hacia arriba."]], "La corriente intenta mantenerlo."],
    ["¿Es igual que el 1?", [["Sí: en los dos tenemos el imán debajo, alejándose y con el S hacia la espira."]], "Solo uno de los dos sentidos puede ser correcto."],
  ]),
  ejercicio(2, "grafica", [
    ["¿No importa lo grande que sea B?", [["Derivamos B: su valor no aparece, solo cómo cambia.", r`\varepsilon = S\,\dfrac{dB}{dt}`]], "Un campo grande pero constante no induce nada."],
    ["¿Cómo leo una pendiente?", [["Dividimos lo que sube B entre el tiempo que tarda.", r`\dfrac{4 - 0}{1} = 4`]], "El tramo plano tiene pendiente cero."],
    ["La pendiente es negativa, ¿la fem es menor que cero?", [["Para ordenar comparamos módulos; el signo solo indica el sentido."]], "Bajar rápido induce mucha fem."],
    ["¿Por qué el 4 va antes que el 3?", [["Los dos bajan lo mismo, pero en el 4 tardamos el doble."]], "A más tiempo, menos pendiente."],
  ]),
  ejercicio(3, "seis", [
    ["¿De dónde sale B ℓ v?", [["Veamos: cuando la espira cruza el borde, el área con campo cambia a razón de ℓ v.", r`\dfrac{dS}{dt} = \ell\,v`]], "Multiplicamos por B y tenemos la fem."],
    ["C está a medias, ¿por qué no tiene fem?", [["C se mueve a lo largo del borde superior: su parte dentro del campo nos queda siempre igual."]], "Sin cambio de flujo no hay fem."],
    ["¿Cómo sé qué campo es mayor?", [["Contamos marcas: cuanto más juntas, más intenso."]], "F tiene el campo más denso de las que cortan un borde."],
    ["¿E y D no tienen el mismo campo?", [["Veamos: sí, pero E corta con el lado largo y D con el corto."]], "Por eso E tiene más fem que D."],
    ["¿Por qué D gira igual que A si el campo es contrario?", [["En A perdemos flujo saliente y en D ganamos flujo entrante."], ["En los dos casos necesitamos campo inducido saliente."]], "Mismo campo inducido, misma corriente."],
  ]),
  ejercicio(4, "uve", [
    ["¿Por qué AB vale 2y?", [["A 45°, al subir y nos separamos también y hacia cada lado.", r`AB = y + y`]], "La longitud de varilla útil crece con el tiempo."],
    ["¿Por qué no sirve B L v?", [["La longitud entre contactos cambia, así que calculamos el área y derivamos."]], "Con L(t) = 2vt, B L v da lo mismo: 2Bv²t."],
    ["¿Dónde está el ángulo en el flujo?", [["B es perpendicular al papel: tenemos cos 0 = 1."]], "El flujo es B por el área."],
    ["¿Por qué la fem crece con t?", [["Cada vez nos corta más varilla el campo."]], "La fem es proporcional al tiempo."],
    ["¿Cómo sigo la corriente en el triángulo?", [["Antihoraria: en la varilla la vemos ir de B hacia A."]], "Comprobación: v × B apunta hacia A."],
  ]),
  ejercicio(5, "riel", [
    ["¿Cómo se simplifica B(t)?", [["Ponemos denominador común.", r`1 - \dfrac{1}{1+t} = \dfrac{t}{1+t}`]], "Así B empieza en cero y tiende a B₀."],
    ["¿Por qué t al cuadrado?", [["Multiplicamos la t del campo por la t del área.", r`\dfrac{t}{1+t} \cdot t = \dfrac{t^2}{1+t}`]], "Campo y área crecen a la vez."],
    ["¿Cómo se deriva ese cociente?", [["Aplicamos la regla del cociente.", r`\dfrac{2t(1+t) - t^2}{(1+t)^2} = \dfrac{t^2 + 2t}{(1+t)^2}`]], "Sacamos t como factor común."],
    ["¿Por qué no basta B L v?", [["Con B L v olvidamos que el campo también cambia."]], "Faltaría el término del área por dB/dt."],
    ["¿Qué campo se usa en la fuerza?", [["La fuerza la sentimos en ese instante, con el campo B(t)."]], "Por eso aparece otro factor t / (1 + t)."],
    ["¿La potencia no es F por v?", [["Veamos: aquí F v no coincide con ella, porque el campo variable también induce fem."]], "Lo disipado en la resistencia es i² R."],
  ]),
  ejercicio(6, "bucle", [
    ["¿Por qué 30 − 18?", [["En 9 s perdemos 2 cm cada segundo.", r`2 \cdot 9 = 18\ \text{cm}`]], "Quedan 12 cm de radio."],
    ["¿De dónde sale 2πr?", [["Derivamos el área del círculo con r dependiendo de t.", r`\dfrac{d(\pi r^2)}{dt} = 2\pi r\,\dfrac{dr}{dt}`]], "Es el perímetro por lo que se acerca el borde."],
    ["¿Puedo dejarlo con π?", [["Sí: sin calculadora lo dejamos indicado."]], "Vale unos 7,5 mV."],
    ["¿Qué diámetro uso?", [["En la resistencia usamos el del hilo, 0,10 mm, no el del bucle.", r`d/2 = 5 \cdot 10^{-5}\ \text{m}`]], "El área es la sección por la que pasa la corriente."],
    ["¿Depende del instante?", [["La fem y la resistencia bajan las dos con r, y al dividir nos queda constante."]], "La corriente es la misma en todo momento."],
    ["¿Por qué horaria?", [["Perdemos flujo entrante y la corriente crea campo entrante."]], "Con la mano derecha, pulgar hacia el papel: horaria."],
  ]),
  ejercicio(7, "barra", [
    ["¿Por qué se integra?", [["A lo largo de la barra tenemos distintas distancias al hilo y distinto B.", r`dV = v\,B(r)\,dr`]], "No vale B L v con un solo valor de B."],
    ["¿Qué extremo es positivo?", [["Con B entrante y v a la derecha, v × B nos apunta hacia arriba."]], "Hacia a, el extremo cercano al hilo."],
    ["¿No hay fem en los lados cortos?", [["Veamos: la hay, pero en los dos lados cortos es igual y se oponen al recorrer la espira."]], "El flujo no cambia y la corriente es nula."],
    ["¿Por qué sale 3 cm?", [["Sumamos a la distancia inicial lo recorrido.", r`\pi\ \text{cm/s} \cdot \dfrac{1}{\pi}\ \text{s} = 1\ \text{cm}`]], "El lado cercano está a 3 cm y el lejano a 5 cm."],
    ["¿Por qué no queda un logaritmo?", [["Al derivar ln, nos queda el inverso de la distancia."]], "El logaritmo desaparece en la fem."],
    ["¿Hacia dónde va la fuerza?", [["El lado cercano manda, y su corriente nos queda paralela a la del hilo."]], "Corrientes paralelas se atraen."],
    ["¿De dónde sale 8 · 10⁻⁵?", [["Sustituimos en metros.", r`\dfrac{2\cdot 10^{-7} \cdot 30 \cdot 0{,}02}{0{,}03 \cdot 0{,}05} = 8 \cdot 10^{-5}\ \text{T}`]], "Es la diferencia de campo entre los dos lados."],
  ]),
  ejercicio(8, "acerca", [
    ["¿Por qué l menos v t?", [["Se acerca, así que restamos a l lo recorrido."]], "La fórmula vale mientras d sea positiva."],
    ["¿Qué lado va en el logaritmo?", [["En el logaritmo ponemos a, el perpendicular al hilo; b queda fuera."]], "El cociente compara las dos distancias."],
    ["¿Dónde se ha ido el signo menos?", [["Calculamos el módulo; la derivada de d es −v y el paréntesis también cambia de signo."]], "El sentido se decide con Lenz."],
    ["¿Por qué no hay término de autoinducción?", [["El enunciado nos permite despreciar el flujo de la propia corriente."]], "La corriente es solo fem entre R."],
    ["¿Repele o atrae?", [["Se opone a lo que hacemos: acercarla."]], "Repele, hacia fuera del hilo."],
  ]),
  ejercicio(9, "dos", [
    ["¿Cómo sé que B es entrante?", [["A la derecha de un hilo que sube, con la mano derecha vemos que entra."]], "Las franjas son paralelas al hilo vertical."],
    ["¿Se suman o se restan?", [["Debajo de un hilo que va a la derecha, el campo también nos entra."]], "Mismo sentido: se suman."],
    ["¿Por qué desaparece el hilo 1?", [["Su corriente es constante y al derivar nos da cero."]], "Solo induce la corriente que cambia."],
    ["¿Qué pasa si I₂ creciera?", [["Tendríamos flujo creciente y corriente antihoraria."]], "El signo del coseno cambia el sentido."],
    ["¿Y el campo del hilo 1 en los lados horizontales?", [["Arriba y abajo nos da fuerzas iguales y contrarias."]], "Se anulan."],
    ["¿Y el campo del hilo 2 en los lados verticales?", [["A izquierda y derecha tenemos fuerzas iguales y contrarias."]], "Solo quedan Fx y Fy."],
  ]),
  ejercicio(10, "campoy", [
    ["¿Por qué no B por a b?", [["B cambia con la altura, así que sumamos franja a franja."]], "La integral de y da a² / 2."],
    ["¿Y el 2 de abajo?", [["Al derivar t² nos sale 2t, que se cancela con él.", r`\dfrac{d}{dt}\left(\dfrac{t^2}{2}\right) = t`]], "La fem crece linealmente."],
    ["¿Hacia dónde gira?", [["El flujo saliente crece y necesitamos campo entrante."]], "Entrante significa horaria."],
    ["¿Cómo sé que arriba va hacia −y?", [["Arriba la corriente va hacia +x y hacemos x × z."]], "El producto vectorial da −y: la espira intenta encogerse."],
    ["¿Se pueden no calcular?", [["Sí, pero conviene que digamos por qué: son iguales y con corriente opuesta."]], "Se anulan."],
  ]),
  ejercicio(11, "solenoide", [
    ["¿Por qué no depende de b?", [["Fuera del solenoide tenemos B = 0."]], "Solo cuenta el área con campo."],
    ["¿Por qué π a²?", [["Usamos la sección del solenoide, de radio a."]], "N multiplica porque son N espiras."],
    ["¿Qué significa M?", [["Nos dice cuánto flujo llega a la bobina por cada amperio del solenoide."]], "Depende solo de la geometría."],
    ["¿Cómo se deriva esa exponencial?", [["Derivamos y sale dividido por la constante de tiempo.", r`\dfrac{d}{dt}\left(1 - e^{-t/\tau}\right) = \dfrac{1}{\tau}e^{-t/\tau}`]], "La fem se apaga con el tiempo."],
    ["¿Y el sentido?", [["Veamos: el flujo crece y la bobina crea campo contrario."]], "Corriente opuesta a la del solenoide."],
  ]),
  ejercicio(12, "toroide", [
    ["¿Atraviesa el campo las vueltas?", [["Las líneas del hilo son círculos y las vemos cruzar cada sección de frente."]], "Por eso no hay coseno."],
    ["¿Por qué sale un logaritmo?", [["Integramos 1 / r entre el radio interior y el exterior."]], "El exterior es a + b."],
    ["¿Por qué se multiplica por N?", [["Sumamos el flujo de las N vueltas."]], "Todas están en la misma situación."],
    ["¿Qué es «en circuito abierto»?", [["No hay corriente en el toroide: medimos directamente la fem."]], "La tensión es la derivada del flujo."],
    ["¿Se puede calcular al revés?", [["En teoría sí, pero nos costaría mucho el flujo del toroide sobre un hilo."]], "M es la misma, así que tomamos el camino fácil."],
  ]),
  ejercicio(13, "rl1", [
    ["¿Qué divido?", [["Ponemos la inductancia entre la resistencia."]], "L entre R."],
    ["¿Por qué no cuenta L?", [["Miramos el final, cuando la corriente no cambia.", String.raw`L \dfrac{dI}{dt} = 0`]], "No hay caída en la bobina."],
    ["¿Qué fórmula uso?", [["Partimos de corriente cero.", String.raw`I = I_f (1 - e^{-t/\tau})`]], "Es la de conexión."],
    ["¿Qué corriente pongo?", [["Tomamos la final."]], "Son 2 A."],
  ]),
  ejercicio(14, "rl2", [
    ["¿De dónde sale la tensión sin pila?", [["La encontramos en la bobina, que mantiene la corriente."]], "Vale R por I."],
    ["¿Qué R uso?", [["Tomamos la del circuito que queda cerrado."]], "Son 20 ohmios."],
    ["¿Cuánto es e elevado a −2?", [["Lo calculamos.", String.raw`e^{-2} \approx 0{,}135`]], "Queda un 13,5 %."],
  ]),
  ejercicio(15, "rlc", [
    ["¿Cómo paso los microfaradios?", [["Multiplicamos por 10 elevado a −6."]], "333 µF son 0,000333 F."],
    ["¿Por qué resto las reactancias?", [["Sumamos tensiones opuestas."]], "Bobina y condensador se compensan."],
    ["¿Es el valor eficaz?", [["Usamos amplitudes."]], "El eficaz sería 2 entre raíz de 2."],
    ["¿Quién domina?", [["Comparamos las reactancias.", String.raw`70 > 30`]], "Manda la bobina."],
    ["¿De dónde sale 0,6?", [["Calculamos el coseno como R entre Z.", String.raw`\cos \varphi = \dfrac{30}{50}`]], "Vale 0,6."],
  ]),
  ejercicio(16, "resonancia", [
    ["¿Cómo paso a hercios?", [["Dividimos entre 2π.", String.raw`f = \omega / 2 \pi`]], "Salen 159 Hz."],
    ["¿Dónde quedan L y C?", [["Anulamos sus reactancias entre sí."]], "Solo queda R."],
    ["¿Puede superar a la fuente?", [["Comparamos: el condensador tiene la misma tensión y opuesta."]], "Se cancelan entre sí."],
  ]),
  ...dudasExtra(EJ_OYE, "oye6-ejercicios", 17, "Ingeniería; Ondas y Electromagnetismo"),
];
