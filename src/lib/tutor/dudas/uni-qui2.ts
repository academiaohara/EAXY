import { dudasExtra } from "@/components/lesson/notebook/uni-extra/ejercicios";
import { EJ_QUI } from "@/components/lesson/notebook/uni-extra/ej-qui";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

const COURSE = "Ingeniería; Química";
const r = String.raw;
/** [pregunta, [frase, cuenta?][], conclusión] */
type D = [string, [string, string?][], string];
const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uqca2-${slug}`, setId: "qca2-ejercicios", index, course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const steps = pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) }));
    const doubt: Doubt = { id: `uqca2-${slug}-${k + 1}`, question, steps, result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_QUI2: ExerciseDoubts[] = [
  ejercicio(0, "ion", [
    ["¿Cómo sé cuál es Z?", [["Miramos el número de abajo a la izquierda.", r`Z = 24`]], "El de arriba es A, que siempre es el mayor."],
    ["¿Por qué restamos?", [["A cuenta protones y neutrones juntos; quitamos los protones.", r`50 - 24 = 26`]], "Lo que queda son neutrones."],
    ["¿Por qué no sumo 2?", [["Una carga positiva aparece cuando perdemos electrones.", r`24 - 2 = 22`]], "Con 2+ hay más protones que electrones."],
    ["¿Por qué no son 5 orbitales?", [["El 5 es la capa; los orbitales los contamos con l.", r`m = -1, 0, 1`]], "Son 3: el número de orbitales no depende de n."],
    ["¿Y con n = 2 qué subcapas hay?", [["Probamos los valores de l hasta n − 1.", r`l = 0, 1`]], "Solo 2s y 2p."],
  ]),
  ejercicio(1, "iso", [
    ["¿Se pierden protones?", [["Al ionizar solo quitamos electrones; el núcleo queda igual.", r`Z = 12`]], "Sigue siendo magnesio."],
    ["¿Qué electrón pierde el sodio?", [["Quitamos el de la capa más externa.", r`3s^{1}`]], "El 3s, que está solo."],
    ["¿El neón no cambia?", [["No tiene carga, así que contamos Z.", r`N_{e} = 10`]], "Es la referencia: capa completa."],
    ["¿Tienen entonces el mismo tamaño?", [["No: comparamos los protones que tiran de esos 10 electrones.", r`12 > 11 > 10`]], "Isoelectrónicos, pero el Mg²⁺ es el menor."],
  ]),
  ejercicio(2, "sn", [
    ["¿Por qué partimos del Kr?", [["Usamos el gas noble anterior para abreviar.", r`50 - 36 = 14`]], "Faltan 14: diez en 4d, dos en 5s y dos en 5p."],
    ["¿Por qué no contamos la 4d?", [["Está llena y es de una capa interior; miramos la n mayor.", r`n = 5`]], "Valencia: 5s y 5p, 4 electrones."],
    ["¿Por qué salen antes los 5p?", [["De la capa externa quitamos primero los de más energía.", r`5p^{2} \rightarrow 5p^{0}`]], "Queda el par 5s."],
  ]),
  ejercicio(3, "orden", [
    ["¿Cómo encuentro el grupo?", [["Contamos los electrones de la última capa.", r`Ca: [Ar]\,4s^{2}`]], "Ca y Sr son del grupo 2; C y Si, del 14."],
    ["¿Por qué el Sr es el primero?", [["Su electrón exterior está en la capa 5, el más lejos que tenemos.", r`n = 5`]], "Cuanto más lejos, menos cuesta arrancarlo."],
    ["¿Se cumple siempre con la afinidad?", [["Con valores medidos encontramos excepciones: el Si supera algo al C, y Ca y Sr son casi nulas."]], "Se pide la tendencia general; las excepciones no se preguntan."],
    ["¿Es el orden contrario al de ionización?", [["Comparamos: un átomo grande suelta antes su electrón.", r`r \uparrow \Rightarrow E_{i} \downarrow`]], "Aquí sí sale justo al revés."],
  ]),
  ejercicio(4, "iones", [
    ["¿De dónde salen los 18?", [["Restamos o sumamos la carga a Z.", r`19 - 1 = 17 + 1 = 16 + 2 = 18`]], "Los tres tienen la configuración del argón."],
    ["¿Cómo sé las capas?", [["Miramos la configuración que les queda."]], "10 electrones llenan 2 capas; 18, 3; 36, 4."],
    ["¿Más protones no da más tamaño?", [["Con los mismos electrones, más protones los atraen más y los juntamos."]], "El K⁺ es el menor de los tres."],
    ["¿Por qué el K⁺ es mayor que el Na⁺?", [["Comparamos capas: el K⁺ tiene una más."]], "Las capas pesan más que la carga nuclear."],
  ]),
  ejercicio(5, "ph3", [
    ["¿Dónde va el par que sobra?", [["Gastamos 6 electrones en enlaces y ponemos el resto en el P.", r`8 - 6 = 2`]], "El H no admite más de 2."],
    ["¿Puede el S tener 12 electrones?", [["Contamos seis enlaces; el S es del tercer periodo y tiene orbitales d.", r`6 \cdot 2 = 12`]], "Es un octeto ampliado."],
    ["¿Por qué no dibujo una raya K−Br?", [["No compartimos el par: el electrón pasa al bromo."]], "Se escriben los dos iones con sus cargas."],
    ["¿Qué hace que algo sea molécula?", [["Buscamos un grupo cerrado de átomos con enlaces covalentes."]], "En el KBr solo hay una red de iones."],
    ["¿Qué significa AB₃E?", [["Llamamos B a cada átomo unido y E a cada par libre del central."]], "Tres átomos y un par: cuatro zonas."],
    ["¿No es casi apolar el enlace P−H?", [["Sí, pero sumamos también el efecto del par libre."]], "El PH₃ es ligeramente polar."],
  ]),
  ejercicio(6, "sf4", [
    ["¿Por qué el N va en el centro?", [["Colocamos el H siempre fuera, porque solo admite un enlace."]], "El N queda rodeado de tres H."],
    ["¿Dónde pongo los 2 que sobran?", [["Restamos enlaces y pares de los F.", r`34 - 8 - 24 = 2`]], "En el S, que puede pasar de 8."],
    ["¿El cloro qué carga lleva?", [["Ganamos un electrón en el cloro para completar su octeto."]], "Cl⁻, y el potasio K⁺."],
    ["¿Por qué importa si es molécula?", [["Solo hablamos de fuerzas intermoleculares entre moléculas."]], "En el KCl no las hay."],
    ["¿Por qué no es plana?", [["Contamos el par libre del N, que empuja los enlaces hacia abajo."]], "Con tres zonas sería plana; hay cuatro."],
    ["¿Por qué el par va en el medio?", [["Ahí tenemos solo dos vecinos a 90°, en vez de tres."]], "Es donde menos se repele."],
    ["¿Las fuerzas son los enlaces?", [["No: separamos lo que une átomos de lo que une moléculas."]], "London está en todas."],
    ["¿No es fuerte el puente de hidrógeno?", [["Lo es entre moléculas, pero comparamos con una red iónica."]], "El enlace iónico es mucho más fuerte."],
  ]),
  ejercicio(7, "cuatro", [
    ["¿Por qué 14?", [["Sumamos 7 de cada bromo.", r`7 + 7 = 14`]], "Un par une y seis quedan libres."],
    ["¿Y la forma plana triangular?", [["No la usamos: hay un par libre en el P."]], "Sale una pirámide."],
    ["¿Con dos átomos hay geometría?", [["Unimos dos puntos con una recta."]], "Toda molécula de dos átomos es lineal."],
    ["¿Por qué el CF₄ no es cuadrado?", [["Alejamos los pares en el espacio, no en el plano.", r`109{,}5^{\circ} > 90^{\circ}`]], "El tetraedro los separa más."],
  ]),
  ejercicio(8, "nocl", [
    ["¿El cloro cuenta 7?", [["Miramos su grupo, el 17.", r`ns^{2}\,np^{5}`]], "Aporta 7."],
    ["¿Por qué el doble enlace va al O?", [["Probamos también N=Cl y aparecen cargas en O y Cl."]], "Elegimos la que deja todo a cero."],
    ["¿Y con dos enlaces simples?", [["Contamos el N con solo 6 electrones y cargas +1 y −1."]], "Se descarta: al N le falta el octeto."],
    ["¿Por qué no es lineal?", [["Contamos el par libre del N como otra zona."]], "Tres zonas: el par dobla la molécula."],
    ["¿Hace falta calcular el dipolo?", [["No: razonamos con la forma y la electronegatividad."]], "Basta decir que no se anulan."],
    ["¿El O no da puentes de hidrógeno?", [["Necesitamos un H unido a F, O o N."]], "Aquí no hay ningún H."],
  ]),
  ejercicio(9, "sulfato", [
    ["¿Por qué sumo 2?", [["La carga negativa significa que tenemos dos electrones de más."]], "32 en total."],
    ["¿Vale con cuatro enlaces simples?", [["Cumple el octeto, pero dejamos cargas formales grandes.", r`CF(S) = +2`]], "La de dos dobles las reduce; la geometría no cambia."],
    ["¿Un doble enlace cuenta como dos zonas?", [["No: lo contamos como una."]], "Cuatro zonas: tetraedro."],
    ["¿Por qué los dos dobles?", [["Buscamos cargas formales nulas.", r`6 - 2 - 4 = 0`]], "El S queda con 10 electrones."],
    ["¿Por qué no es lineal como el CO₂?", [["El S conserva un par libre; lo contamos como zona."]], "El C del CO₂ no tiene ninguno."],
    ["¿Cuántos pares tiene el O?", [["Restamos los dos enlaces.", r`8 - 4 = 4`]], "Dos pares libres."],
    ["¿Qué ángulo tiene el agua?", [["Partimos del tetraedro y cerramos por los dos pares."]], "Unos 104,5°."],
    ["¿Por qué el SO₂ no forma puentes?", [["No tenemos ningún H."]], "Se queda en dipolo-dipolo y London."],
  ]),
  ejercicio(10, "comp", [
    ["¿Por qué cuatro veces 19?", [["Contamos cuatro átomos de flúor.", r`4 \cdot 19 = 76`]], "El subíndice multiplica."],
    ["¿Cómo lo compruebo?", [["Sumamos los dos porcentajes.", r`29{,}6 + 70{,}4 = 100`]], "Deben dar 100."],
    ["¿Puede el S tener 10?", [["Sí, porque está en el tercer periodo y admitimos octeto ampliado."]], "No está en el segundo."],
    ["¿Qué es la posición ecuatorial?", [["Llamamos así a los tres sitios del plano central."]], "Ahí va el par libre."],
  ]),
  ejercicio(11, "nhcl", [
    ["¿Por qué no me dan el cloro?", [["Lo sacamos por diferencia."]], "Solo hay tres elementos."],
    ["¿Por qué en 100 g?", [["Tomamos 100 g y cada porcentaje ya son gramos."]], "Después dividimos entre la masa atómica."],
    ["¿Y el 1,94?", [["Dividimos todos entre el menor.", r`\dfrac{3{,}92}{1{,}94} \approx 2`]], "Sale 1, 2 y 1."],
    ["¿Quién va en el centro?", [["Ponemos el N: el H no puede y el Cl tiende a un solo enlace."]], "N central."],
    ["¿La geometría no es tetraédrica?", [["Tetraédrica es la distribución de zonas; nos falta mirar los átomos."]], "Un vértice lo ocupa el par."],
    ["¿Por qué no plana?", [["El par libre empuja y obtenemos una pirámide."]], "Como el amoniaco."],
    ["¿Puede anularse el dipolo?", [["Solo si tuviéramos átomos iguales repartidos con simetría."]], "No es el caso."],
    ["¿Y el enlace N−Cl da puentes?", [["No: el puente lo forma el H que tenemos unido al N."]], "Hay puentes por los N−H."],
  ]),
  ...dudasExtra(EJ_QUI, "qca2-ejercicios", 12, "Ingeniería; Química"),
];
