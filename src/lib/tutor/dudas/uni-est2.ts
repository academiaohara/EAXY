import { dudasExtra } from "@/components/lesson/notebook/uni-extra/ejercicios";
import { EJ_EST } from "@/components/lesson/notebook/uni-extra/ej-est";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

const r = String.raw;
type D = [string, [string, string?][], string];
const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uest2-${slug}`, setId: "est2-ejercicios", index, course: "Ingeniería; Estadística",
  sections: dudas.map(([question, pasos, result], k) => {
    const steps = pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) }));
    const doubt: Doubt = { id: `uest2-${slug}-${k + 1}`, question, steps, result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_EST2: ExerciseDoubts[] = [
  ejercicio(0, "transporte", [
    ["¿Por qué se resta 0,3?", [["Al sumar 0,6 y 0,5 contamos dos veces a quienes usan los dos.", r`0{,}6 + 0{,}5 = 1{,}1`]], "Restando una vez el trozo común, cada persona cuenta una sola vez."],
    ["¿Por qué no es 1 − 0,6 − 0,5?", [["Así quitamos dos veces a quienes usan los dos.", r`1 - 0{,}6 - 0{,}5 = -0{,}1`]], "Primero se calcula la unión y después su contrario."],
    ["¿Se puede hacer por trozos?", [["Sumamos solo bici y solo bus.", r`(0{,}6 - 0{,}3) + (0{,}5 - 0{,}3) = 0{,}5`]], "Sí, sale lo mismo."],
  ]),
  ejercicio(1, "camaras", [
    ["¿Cuándo pongo intersección y cuándo unión?", [["Leemos las palabras: «a la vez» obliga a que ocurran las dos."], ["Cada «o» nos da otra manera de que ocurra F."]], "«Y» es intersección; «o» es unión."],
    ["¿Por qué F es más probable que C₃?", [["Imaginamos que la cámara 3 ve defecto y la 4 no: F ocurre igual."]], "Un suceso que contiene a otro y algo más tiene más probabilidad."],
    ["¿Qué dice esto de cada cámara sola?", [["La intersección de las dos la tenemos dentro de F, pero cada una por separado no."], ["Vemos que juntas son menos probables que sueltas.", r`P(C_1 \cap C_2) \le P(C_1)`]], "Que F supere a la intersección no permite comparar con C₁."],
    ["¿Puedes darme un ejemplo?", [["Ponemos la cámara 1 en 0,9 y las otras tres en 0,1.", r`P(C_1) = 0{,}9`], ["Calculamos F por su contrario.", r`P(F) = 1 - 0{,}91 \cdot 0{,}9 \cdot 0{,}9 \approx 0{,}263`]], "Aquí F es mucho menos probable que C₁."],
  ]),
  ejercicio(2, "dado", [
    ["¿Por qué no sobre 6 al final?", [["Ya sabemos que es par: los impares no pueden haber salido."]], "El universo se queda en tres caras."],
    ["¿Por qué el 5 no cuenta?", [["El 5 es mayor que 3, pero sabemos que ha salido par."]], "Solo cuentan las que cumplen las dos cosas."],
    ["¿Puedo contar directamente?", [["Miramos las pares y contamos las mayores que 3: son 4 y 6."]], "Sí: 2 de 3, el mismo resultado."],
  ]),
  ejercicio(3, "hogares", [
    ["¿Por qué empiezo por 0,44?", [["El 45 % habla de los hogares con televisor, así que lo necesitamos."]], "Se pasa el 56 % sin televisor a su contrario."],
    ["¿Por qué 0,14 es intersección y 0,45 no?", [["El 14 % lo medimos sobre todos los hogares."], ["El 45 % lo medimos solo sobre los que tienen televisor."]], "Sobre el total, intersección; sobre un grupo, condicionada."],
    ["¿Por qué se multiplica si no son independientes?", [["Usamos la condicionada, que ya recoge la dependencia.", r`P(T \cap B) = P(T) \cdot P(B \mid T)`]], "La regla del producto con condicionada vale siempre."],
    ["¿No sería 1 − 0,45?", [["Con 0,55 tenemos la proporción dentro de los que tienen televisor.", r`P(\overline{B} \mid T) = 0{,}55`], ["Para pasar a todos los hogares multiplicamos.", r`0{,}44 \cdot 0{,}55 = 0{,}242`]], "0,55 es condicionada; 0,242 es intersección."],
    ["¿Por qué se divide entre 0,56?", [["Ya sabemos que el hogar no tiene televisor.", r`P(\overline{T}) = 0{,}56`]], "Se divide entre lo que se sabe."],
  ]),
  ejercicio(4, "control", [
    ["¿Por qué 0,05 y no 0,95?", [["Buscamos que la emergencia pase: el automático tiene que fallar.", r`1 - 0{,}95 = 0{,}05`]], "Se usan las ramas de fallo."],
    ["¿De dónde sale 0,0995?", [["De las emergencias quitamos las que pasan los dos controles.", r`0{,}1 - 0{,}0005 = 0{,}0995`]], "Detectada o no: entre las dos suman 0,1."],
    ["¿Por qué sumo 20 000 en todos?", [["Los controles los pagamos haya o no emergencia."]], "Es un coste fijo de cada año."],
    ["¿Qué significa el coste esperado?", [["Es la media que tendríamos repitiendo muchos años.", r`E = \sum c_i \cdot p_i`]], "Es un promedio; ningún año se paga exactamente esa cifra."],
  ]),
  ejercicio(5, "independencia", [
    ["¿Puedo multiplicar desde el principio?", [["No: eso es lo que queremos comprobar, así que sacamos la intersección de los datos."]], "Multiplicar antes daría por hecho la respuesta."],
    ["¿Y si no coincidieran?", [["Entonces diríamos que son dependientes."]], "Solo son independientes si las dos cifras son iguales."],
    ["¿Sale igual multiplicando contrarios?", [["Como son independientes, sus contrarios también; multiplicamos.", r`0{,}7 \cdot 0{,}8 = 0{,}56`]], "Sí, sirve para comprobar."],
  ]),
  ejercicio(6, "alarmas", [
    ["¿Por qué se calcula «ninguna»?", [["Es un solo caso, y «al menos una» nos pediría sumar siete."]], "El contrario es mucho más corto."],
    ["¿Por qué no sumo las tres probabilidades?", [["La suma nos da más de 1, que no puede ser una probabilidad.", r`0{,}9 + 0{,}8 + 0{,}7 = 2{,}4`]], "Pueden avisar a la vez: no son incompatibles."],
    ["¿Por qué hay tres productos?", [["Tomamos cada una como la que avisa, y las otras dos fallan."]], "Un producto por cada alarma que puede ser la única."],
    ["¿Aquí sí se puede sumar?", [["No podemos tener a la vez «solo la primera» y «solo la segunda»."]], "Son casos incompatibles."],
  ]),
  ejercicio(7, "serie", [
    ["¿Por qué no se juegan más partidos?", [["Con tres victorias la serie se acaba, así que paramos."]], "El árbol se corta cuando alguien llega a tres."],
    ["¿Por qué no es 0,5 como cada partido?", [["Para ganar así tenemos que encadenar dos resultados.", r`0{,}5 \cdot 0{,}5 = 0{,}25`]], "Es un camino de dos ramas."],
    ["¿Cómo lo compruebo?", [["Calculamos la probabilidad de perder y la restamos.", r`1 - 0{,}5 \cdot 0{,}5 = 0{,}75`]], "Coincide."],
  ]),
  ejercicio(8, "componentes", [
    ["¿Por qué t = 12?", [["El tiempo de la fórmula está en meses y nos piden un año."]], "Un año son 12 meses."],
    ["¿Por qué no se multiplica P(B > 4) por P(B > 12)?", [["No son independientes: para llegar a 12 tenemos que pasar por 4."]], "La intersección es simplemente B > 12."],
    ["¿Por qué aquí no uso 0,0067?", [["Con un componente nuevo no sabemos que haya llegado a 4 meses."]], "0,0067 solo vale con esa información."],
    ["¿Por qué multiplico los fallos?", [["El enunciado nos dice que son independientes, así que sus fallos también."]], "Fallan los dos: un producto."],
    ["¿Puedo sumar 0,3012 y 0,0063?", [["Si solo sumamos, contamos dos veces el caso en que funcionan los dos.", r`0{,}3012 + 0{,}0063 - 0{,}0019 = 0{,}3056`]], "Hay que restar la intersección."],
  ]),
  ejercicio(9, "estudios", [
    ["¿Por qué no hago la media de 30, 40 y 60?", [["Las ramas no tienen el mismo tamaño, así que ponderamos cada porcentaje."]], "Cada uno pesa según su alumnado."],
    ["¿Qué representa 0,18?", [["Miramos la parte del total que es de Ciencias y además termina.", r`0{,}45 \cdot 0{,}40 = 0{,}18`]], "Una intersección, sobre todo el alumnado."],
    ["¿Por qué sale 0,4, como el dato?", [["Con el dato 0,40 sabemos que es de Ciencias y miramos si termina."], ["Aquí sabemos que termina y miramos de dónde es."]], "Son preguntas al revés; la cifra coincide por casualidad."],
  ]),
  ejercicio(10, "nave", [
    ["¿De dónde sale el 0,5?", [["La moneda nos da la misma probabilidad para cada nave."]], "Es la primera rama del árbol."],
    ["¿Qué es 0,10?", [["Seguimos el camino en que no está y aun así salta.", r`0{,}5 \cdot 0{,}2 = 0{,}10`]], "También hace saltar la alarma, así que cuenta."],
    ["¿Por qué sube de 0,5 a 0,82?", [["La alarma es más probable si está allí, así que al verla nos inclinamos por eso."]], "Lo observado cambia la probabilidad de la causa."],
  ]),
  ejercicio(11, "detector", [
    ["¿Qué son las causas aquí?", [["Antes de mirar el detector, la pieza ya es de un tipo u otro: lo ponemos primero."]], "La causa va en la primera rama."],
    ["¿Por qué 0,04 cuenta como aviso?", [["Es un aviso falso, pero el detector avisa y lo contamos."]], "Probabilidad total: todos los caminos con aviso."],
    ["¿Cómo puede avisar más del 2 %?", [["Sumamos los avisos falsos a los buenos.", r`0{,}0392 > 0{,}019`]], "Hay más avisos falsos que reales porque casi todas las piezas están bien."],
    ["¿Por qué no es 0,95?", [["0,95 lo usamos cuando ya sabemos que la pieza es defectuosa."], ["Aquí sabemos que ha avisado."]], "P(aviso | defectuosa) no es P(defectuosa | aviso)."],
  ]),
  ...dudasExtra(EJ_EST, "est2-ejercicios", 12, "Ingeniería; Estadística"),
];
