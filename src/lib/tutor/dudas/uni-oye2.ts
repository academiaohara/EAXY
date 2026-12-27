import { dudasExtra } from "@/components/lesson/notebook/uni-extra/ejercicios";
import { EJ_OYE } from "@/components/lesson/notebook/uni-extra/ej-oye";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

const COURSE = "Ingeniería; Ondas y Electromagnetismo";
const r = String.raw;
/** [pregunta, [frase, cuenta?][], conclusión] */
type D = [string, [string, string?][], string];

const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uoye2-${slug}`, setId: "oye2-ejercicios", index, course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const steps = pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) }));
    const doubt: Doubt = { id: `uoye2-${slug}-${k + 1}`, question, steps, result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_OYE2: ExerciseDoubts[] = [
  ejercicio(0, "hueco", [
    ["¿Por qué sale negativa?", [["Rodeamos el hueco con una superficie dentro del metal, donde E = 0."], ["Encerramos entonces carga total cero.", r`4 + q_{int} = 0`]], "La cara interior compensa la carga puntual."],
    ["¿Por qué no sale −1 nC fuera?", [["El −1 nC es lo que tenemos en toda la corteza, sumando las dos caras.", r`q_{int} + q_{ext} = -1`]], "La cara exterior es lo que falta."],
    ["¿No hay campo aunque haya una carga dentro?", [["A 15 cm estamos en el metal."], ["Sumamos lo encerrado y sale cero.", r`4 - 4 = 0`]], "En el metal en equilibrio nunca hay campo."],
    ["¿Qué carga meto en la fórmula?", [["Sumamos todo lo que queda dentro de 30 cm.", r`4 - 4 + 3 = 3\ \text{nC}`]], "Es la carga total del sistema."],
    ["¿Por qué uso 20 cm y no 10?", [["Venimos desde el infinito y solo encontramos campo hasta la cara exterior."], ["Dentro del metal no cambiamos de potencial."]], "Todo el conductor está a ese potencial."],
  ]),
  ejercicio(1, "carcasa", [
    ["¿Por qué no hay carga en la cara interior?", [["Tomamos una Gauss en el metal: dentro no tenemos nada."]], "Sin carga en el hueco, todo se va fuera."],
    ["¿De dónde sale Q + q?", [["Conservamos la carga Q de la carcasa entre sus dos caras.", r`-q + q_{ext} = Q`]], "Despejando, fuera queda la suma."],
    ["¿Por qué un signo menos en el segundo término?", [["La cara de radio b tiene carga negativa y la sumamos con su signo."]], "Cada cara aporta kq entre su radio."],
    ["¿Puedo dejar las cargas en nC?", [["Multiplicamos k por 10⁻⁹ y nos queda 9.", r`9\cdot10^9\cdot10^{-9} = 9`]], "Sí: los voltios salen directamente."],
    ["¿Cómo sé que la carga de la bola es positiva?", [["Despejamos y nos sale positiva.", r`75\,q = 165 - 90`]], "El potencial subió de 90 a 165 V."],
    ["¿Por qué no cuenta la carcasa a 15 cm?", [["Con la Gauss de 15 cm solo encerramos la bola."]], "Las cargas de fuera no dan campo dentro."],
    ["¿Por qué cambia solo la cara exterior?", [["Fijamos 60 V, y ese potencial depende de la carga total encerrada."], ["La bola la dejamos aislada, con 1 nC."]], "La batería quita carga de la cara exterior."],
    ["¿Por qué la carcasa queda con 1 nC?", [["Sumamos sus dos caras.", r`-1 + 2 = 1`]], "De los 3 nC, el resto se ha ido a la batería."],
  ]),
  ejercicio(2, "corteza-ab", [
    ["¿Por qué −2Q fuera y no −3Q?", [["Repartimos los −3Q entre las dos caras.", r`-Q + q_{ext} = -3Q`]], "La interior ya se lleva −Q."],
    ["¿Qué pasa dentro de A?", [["No encerramos carga: la de A está en su superficie."]], "Es un conductor, así que E = 0."],
    ["¿Por qué todas sobre 3R?", [["Estamos en la superficie exterior o en el metal, y vemos cada cara desde fuera."]], "A esa distancia cuenta la carga total."],
    ["¿Por qué aquí cambian los radios?", [["Al estar dentro de una cara, usamos su radio y no el nuestro."]], "A está dentro de las dos caras de B."],
    ["¿Por qué no queda carga en A?", [["Si tuviéramos carga en A habría campo en el hueco, y no tendrían el mismo potencial."]], "Toda la carga acaba en la cara más exterior."],
    ["¿Por qué q − 2Q fuera?", [["Conservamos B: llamamos −q a su cara interior.", r`-q + q_{ext} = -2Q`]], "Lo que conserva B es la carga de después de unirlos."],
    ["¿A tierra no debería quedar sin carga?", [["Imponemos potencial cero, no carga cero."], ["Las caras de B dan potencial en A y lo compensamos con q."]], "La tierra da la carga que haga falta."],
    ["¿Por qué B cambia de potencial?", [["Ha entrado carga positiva en A y la carga total nos cambia."]], "B está aislada: conserva carga, no potencial."],
  ]),
  ejercicio(3, "tres-capas", [
    ["¿Dónde están las demás cargas en esa fórmula?", [["Sumamos toda la carga encerrada en una sola."]], "Fuera de todo actúa como una carga puntual."],
    ["¿De dónde salen esos signos alternos?", [["Cada cara interior nos anula lo encerrado: es −3."], ["La corteza intermedia está descargada, así que fuera ponemos +3."]], "La exterior tiene −3 dentro y 6 fuera: en total 3."],
    ["¿Por qué 3 sobre 0,2?", [["Sumamos lo que hay hasta 20 cm.", r`3 - 3 + 3 = 3`]], "Esas cargas se ven con radio 20 cm."],
    ["¿Por qué parto de V₂?", [["Ya lo tenemos y solo añadimos las caras de 10 y 15 cm."]], "Del radio 20 al 15 es metal; del 15 al 10 subimos potencial."],
    ["¿Por qué fuera queda 3 + x?", [["Ponemos −x en la cara de 25 cm."], ["Conservamos los 3 nC de la corteza exterior.", r`-x + (3 + x) = 3`]], "Al quitar la pila está aislada."],
    ["¿Por qué sale negativa?", [["Necesitamos anular el potencial positivo de las otras cargas."]], "La tierra entrega carga negativa."],
    ["¿Cuánto tiene ahora la corteza intermedia?", [["Sumamos sus dos caras.", r`-3 - 2{,}31 = -5{,}31`]], "Ha recibido carga desde tierra."],
  ]),
  ejercicio(4, "aislante", [
    ["¿Y la carga del aislante, no se mueve?", [["En un aislante la tenemos fija en el volumen."], ["En el conductor sí se mueve y ponemos −Q."]], "Así el campo en el metal es cero."],
    ["¿Por qué no sale Q en la cara exterior?", [["Lo tenemos conectado a la pila: su carga puede cambiar."], ["Fijamos el potencial y de él sale la carga."]], "La pila pone la carga que haga falta."],
    ["¿Por qué 8/9?", [["Comparamos con la superficie, a radio 4R.", r`\varepsilon\cdot\dfrac{4R}{9R/2}`]], "El potencial cae como 1/r fuera."],
    ["¿Por qué se suma la integral?", [["Vamos hacia dentro contra un campo que apunta hacia fuera, y subimos potencial."]], "Con Q positiva, B está por encima de ε."],
    ["¿Por qué entre 7?", [["Repartimos Q por volumen, y el volumen de la capa va como 8 − 1."]], "Usamos solo el trozo entre R y A."],
    ["¿Influye la pila en A?", [["La carga del conductor la dejamos fuera de la Gauss."]], "No: en A solo cuenta la carga hasta ese radio."],
  ]),
  ejercicio(5, "dos-pilas", [
    ["¿Por qué −100 V?", [["Conectamos el borne negativo y el positivo está a 0 V."]], "La capa queda 100 V por debajo de tierra."],
    ["¿De dónde sale el −100 dentro de V de la esfera?", [["Sumamos lo que aporta la cara exterior, igual en todo su interior."]], "Dentro de una esfera cargada el potencial es constante."],
    ["¿Por qué se conserva la suma?", [["La capa ya no toca nada: no podemos meter ni sacar carga."]], "Se redistribuye entre sus caras, pero no cambia."],
    ["¿Por qué kq₃ es kq₁ − 300?", [["Ponemos −q₁ en la cara interior.", r`q_3 = Q_{capa} + q_1`]], "Así las dos caras suman la carga de la capa."],
    ["¿La esfera cambia de signo?", [["Para tener V = 0 necesitamos compensar el potencial negativo de la capa."]], "Toma carga positiva de tierra."],
    ["¿No debía seguir a −100 V?", [["Ya no tenemos pila en la capa.", r`k\,q_3 = -200`]], "Aislada conserva la carga, no el potencial."],
    ["¿Por qué entre 0,5?", [["Usamos el radio de cada esfera: la segunda mide la mitad."]], "Lejos una de otra, V = kq/R."],
    ["¿Qué pasa con la capa?", [["La dejamos como estaba: ya no la tocamos."]], "El reparto es solo entre las dos esferas."],
  ]),
  ejercicio(6, "lejanas", [
    ["¿Puedo usar esta fórmula del campo?", [["Al estar lejos, tenemos la carga repartida por igual."]], "Justo fuera actúa como carga puntual."],
    ["¿En qué unidades va el radio?", [["Pasamos los 15 cm a metros.", r`15\ \text{cm} = 0{,}15\ \text{m}`]], "Siempre en el SI."],
    ["¿Por qué no tienen la misma carga?", [["Igualamos potenciales, no cargas."]], "La carga es proporcional al radio."],
    ["¿Y el campo de la pequeña?", [["Dividimos el potencial entre un radio menor.", r`E_2 = 560\cdot\dfrac{15}{6} = 1400\ \text{V/m}`]], "Es mayor aunque tenga menos carga."],
  ]),
  ejercicio(7, "serie", [
    ["¿Por qué no sumo directamente?", [["En serie sumamos inversos.", r`\dfrac{1}{C_{eq}} = \dfrac{1}{C_1} + \dfrac{1}{2C_1}`]], "Sumar directo es para el paralelo."],
    ["¿Qué V pongo en la energía?", [["Usamos la de todo el conjunto, 450 V."]], "La energía dada es la total."],
    ["¿No habría que sumar las cargas?", [["Tenemos una sola carga que se repite en cada condensador."]], "La batería entrega Q una sola vez."],
    ["¿Por qué 2Q?", [["Juntamos las armaduras positivas, cada una con Q."]], "La carga de ese trozo aislado se suma."],
    ["¿Dónde va la energía que falta?", [["Comparamos 0,0675 J con 0,06 J."], ["Al mover carga por los cables perdemos la diferencia."]], "Se disipa al reconectar."],
  ]),
  ejercicio(8, "coaxial", [
    ["¿Por qué 2k?", [["Sustituimos ε₀ por k.", r`\dfrac{1}{2\pi\varepsilon_0} = 2k`]], "Es la misma fórmula del hilo."],
    ["¿De dónde sale el logaritmo?", [["Integramos 1/r y nos queda ln r."]], "Se evalúa entre los dos radios."],
    ["¿No debo usar radios?", [["Si dividimos los dos diámetros entre 2, el cociente no cambia."]], "Dentro del logaritmo valen diámetros."],
    ["¿Y sin calculadora?", [["Podemos dejar ln 3 en la respuesta."]], "Vale como resultado exacto."],
  ]),
  ejercicio(9, "media", [
    ["¿Por qué en serie?", [["Atravesamos primero el aire y después el material."]], "Las tensiones de las dos mitades se suman."],
    ["¿Por qué no uso CV²/2?", [["V cambia al meter el material; lo que mantenemos es Q."]], "Con Q fija, U va como 1/C."],
    ["¿Se da la vuelta la fracción?", [["Ponemos C₀ entre C.", r`\dfrac{C_0}{C} = \dfrac{\varepsilon_r+1}{2\varepsilon_r}`]], "Sí, porque U es inversa de C."],
    ["¿Tiene sentido que salga 3?", [["Comprobamos la capacidad.", r`\dfrac{2\cdot 3}{4} = 1{,}5`]], "C crece 1,5 veces y la energía baja a 2/3."],
  ]),
  ejercicio(10, "circular", [
    ["¿De dónde sale 0,01 m²?", [["Elevamos el radio al cuadrado y se va la π.", r`\pi\cdot\dfrac{0{,}1^2}{\pi} = 0{,}01`]], "El radio está elegido para eso."],
    ["¿Qué V uso?", [["Usamos la de la carga inicial, 200 V."]], "Después solo conservamos la carga."],
    ["¿Cuenta el d/3 aquí?", [["El segundo lo tenemos lleno de un solo material."]], "Misma geometría total: S y d."],
    ["¿Por qué se suman las capacidades?", [["En paralelo compartimos tensión y la carga se reparte."]], "La capacidad total es la suma."],
    ["¿Suman lo de antes?", [["Comprobamos.", r`300 + 600 = 900`]], "Sí: no se pierde carga."],
    ["¿Se parte de la situación b?", [["Empezamos de nuevo con el primer condensador solo."]], "Es otra experiencia, a 400 V."],
    ["¿Qué ha pasado con d/3?", [["La chapa no suma tensión; solo nos quedan 2d/3 de material."]], "Sube de 4,5 a 9 veces ε₀."],
    ["¿Por qué baja la tensión?", [["Con la misma Q y el doble de C, dividimos V entre 2."]], "De 400 a 200 V."],
  ]),
  ejercicio(11, "tres-diel", [
    ["¿De dónde sale 11/12?", [["Sumamos las tres fracciones.", r`\dfrac{6 + 3 + 2}{12} = \dfrac{11}{12}`]], "Cada capa pesa 1/εr."],
    ["¿Sustituyo ya ε₀?", [["La dejamos en letra."]], "El resultado queda en función de ε₀."],
    ["¿Por qué no aparece ε₀ en E?", [["Dividimos Q, que lleva ε₀, entre ε₀."]], "Se cancela."],
    ["¿Por qué sube C?", [["Quitamos una capa que sumaba tensión."]], "La chapa acorta el hueco útil."],
    ["¿Se cumple 12 V?", [["Sumamos E por 1 mm en las dos capas.", r`(9000 + 3000)\cdot 0{,}001 = 12`]], "Sí: la pila mantiene la tensión."],
    ["¿Quién pone la energía extra?", [["Con la pila conectada vemos entrar más carga en las placas."]], "La energía la aporta la pila."],
    ["¿Por qué E₁ es el de a?", [["Tenemos la misma carga y el mismo material."]], "Solo desaparece el campo de la capa cambiada."],
    ["¿Por qué menos de 12 V?", [["Perdemos la caída de la capa del medio."]], "Sin pila, V puede cambiar."],
    ["¿Adónde va la energía?", [["Comparamos con los 8640/11 de antes."]], "Baja: el campo mete la chapa y hace trabajo."],
  ]),
  ...dudasExtra(EJ_OYE, "oye2-ejercicios", 12, "Ingeniería; Ondas y Electromagnetismo"),
];
