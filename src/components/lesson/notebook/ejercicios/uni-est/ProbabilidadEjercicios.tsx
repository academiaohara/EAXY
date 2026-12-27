"use client";

import { delLibro } from "../../uni-extra/ejercicios";
import { EJ_EST } from "../../uni-extra/ej-est";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { DIBUJOS } from "./ProbabilidadFiguras";

const r = String.raw;
const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });
/** Paso que redibuja la figura desde el estado anterior. */
const v = (from: number, tex: string, say: string, part?: string): ExerciseStep => ({ ...s(tex, say, part), fig: { from } });

export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Bicicleta y autobús", level: "basico", lesson: 1, kind: "Sucesos: unión e intersección",
    statement: "En una facultad, el 60 % del alumnado usa la bicicleta, el 50 % usa el autobús y el 30 % usa los dos. Para una persona elegida al azar, halla la probabilidad de que: a) use al menos uno de los dos; b) no use ninguno; c) use exactamente uno.",
    datos: true,
    steps: [
      v(0, r`P(A \cup B) = P(A) + P(B) - P(A \cap B) = 0{,}6 + 0{,}5 - 0{,}3 = 0{,}8`, "Sumamos y quitamos el trozo que se ha contado dos veces.", "a) Al menos uno"),
      v(1, r`P(\overline{A} \cap \overline{B}) = 1 - P(A \cup B) = 1 - 0{,}8 = 0{,}2`, "Ninguno es el contrario de al menos uno.", "b) Ninguno"),
      v(2, r`P(A \cup B) - P(A \cap B) = 0{,}8 - 0{,}3 = 0{,}5`, "A la unión le quitamos los que usan los dos.", "c) Exactamente uno"),
    ],
    answer: "0,8; 0,2; 0,5",
  },
  {
    title: "Las cámaras de inspección", level: "medio", lesson: 1, kind: "Sucesos: unión e intersección", source: "Examen final",
    statement: "Un sistema declara una pieza sin defectos (suceso F) si a la vez la cámara 1 no ve defecto y la cámara 2 tampoco, o si no lo ve la cámara 3, o si no lo ve la cámara 4. Sea $C_i$ el suceso «la cámara $i$ no ve defecto»; son independientes y ninguno es seguro ni imposible. a) Escribe F con los $C_i$. b) Sin calcular: ¿es $P(F)$ mayor que la probabilidad de cada $C_i$?",
    steps: [
      s(r`F = (C_1 \cap C_2) \cup C_3 \cup C_4`, "La «y» de las dos primeras es una intersección; las «o» son uniones.", "a) El suceso"),
      s(r`C_3 \Rightarrow F; \quad P(F) > P(C_3)`, "Siempre que la cámara 3 no ve defecto, ocurre F, y F puede ocurrir sin ella. Igual con la 4.", "b) Comparar"),
      s(r`C_1 \cap C_2 \Rightarrow F; \quad P(F) > P(C_1 \cap C_2)`, "Con las cámaras 1 y 2 solo se asegura que F incluye su intersección."),
      s(r`P(C_1) > P(F) \; \text{es posible}`, "C₁ no está dentro de F: puede ocurrir C₁ sin que ocurra F. No se puede asegurar para C₁ ni para C₂."),
    ],
    answer: "Seguro para C₃ y C₄; no para C₁ ni C₂",
    answerTex: r`\text{Seguro para } C_3 \text{ y } C_4; \; \text{no para } C_1 \text{ ni } C_2`,
  },
  {
    title: "Una tirada par", level: "basico", lesson: 2, kind: "Probabilidad condicionada", source: "Hoja de problemas",
    statement: "Se lanza un dado equilibrado y se sabe que ha salido un número par. ¿Qué probabilidad hay de que sea mayor que 3?",
    datos: true,
    steps: [
      v(0, r`P(B) = P(\text{par}) = \dfrac{3}{6}`, "Lo que se sabe: ha salido 2, 4 o 6."),
      v(1, r`P(A \cap B) = P(\text{4 o 6}) = \dfrac{2}{6}`, "Mayor que 3 y además par: 4 o 6."),
      s(r`P(A \mid B) = \dfrac{P(A \cap B)}{P(B)} = \dfrac{2/6}{3/6} = \dfrac{2}{3}`, "Dividimos entre lo que se sabe. La probabilidad pedida es dos tercios."),
    ],
    answer: "2/3",
  },
  {
    title: "Televisores y tabletas", level: "medio", lesson: 2, kind: "Probabilidad condicionada", source: "Examen final",
    statement: "En una población, el 56 % de los hogares no tiene televisor LED. El 14 % de los hogares tiene tableta y no tiene televisor LED. El 45 % de los hogares con televisor LED tiene tableta. a) Expresa los datos con sucesos. b) Calcula la probabilidad de que un hogar tenga televisor LED y no tenga tableta. c) Calcula la probabilidad de que un hogar sin televisor LED no tenga tableta.",
    datos: true,
    steps: [
      v(0, r`P(T) = 1 - P(\overline{T}) = 1 - 0{,}56 = 0{,}44`, "T es tener televisor y B tener tableta. Pasamos el primer dato al contrario.", "a) Sucesos"),
      v(1, r`P(\overline{T} \cap B) = 0{,}14; \quad P(B \mid T) = 0{,}45`, "El 14 % es del total; el 45 % es solo de los que tienen televisor."),
      v(2, r`P(T \cap B) = P(T) \cdot P(B \mid T) = 0{,}44 \cdot 0{,}45 = 0{,}198`, "La condicionada se convierte en intersección."),
      v(3, r`P(T \cap \overline{B}) = P(T) - P(T \cap B) = 0{,}44 - 0{,}198 = 0{,}242`, "De los que tienen televisor, quitamos los que tienen tableta. Un 24,2 % de los hogares.", "b) Tele sin tableta"),
      v(4, r`P(\overline{B} \mid \overline{T}) = \dfrac{P(\overline{T}) - P(\overline{T} \cap B)}{P(\overline{T})} = \dfrac{0{,}56 - 0{,}14}{0{,}56} = 0{,}75`, "Ahora el universo son los hogares sin televisor. El 75 % de ellos no tiene tableta.", "c) Sin tele, sin tableta"),
    ],
    answer: "b) 0,242; c) 0,75",
  },
  {
    title: "Control de calidad en dos niveles", level: "reto", lesson: 2, kind: "Probabilidad condicionada", source: "Hoja de problemas",
    statement: "En un año hay como mucho una emergencia en una planta, con probabilidad 0,1. Un control visual detecta el 90 % de las emergencias; cuando falla, un control automático funciona en el 95 % de esos casos. Los controles cuestan 20 000 € al año; una emergencia detectada cuesta además 1000 € y una no detectada, 100 000 €. a) Probabilidad de que haya una emergencia que pase los dos controles. b) Coste anual esperado.",
    datos: true,
    steps: [
      v(0, r`P(E \cap \overline{V} \cap \overline{A}) = P(E) \cdot P(\overline{V} \mid E) \cdot P(\overline{A} \mid E \cap \overline{V}) = 0{,}1 \cdot 0{,}1 \cdot 0{,}05 = 0{,}0005`, "Multiplicamos las ramas: hay emergencia, no la ve el visual y falla el automático.", "a) Pasa los dos"),
      s(r`P(\text{detectada}) = P(E) - 0{,}0005 = 0{,}1 - 0{,}0005 = 0{,}0995`, "Las demás emergencias se detectan.", "b) Coste esperado"),
      v(2, r`c_0 = 20\,000; \quad c_1 = 20\,000 + 1000 = 21\,000; \quad c_2 = 20\,000 + 100\,000 = 120\,000`, "Cada caso paga los controles, más lo que cueste la emergencia."),
      v(3, r`E = 0{,}9 \cdot 20\,000 + 0{,}0995 \cdot 21\,000 + 0{,}0005 \cdot 120\,000 = 20\,149{,}5`, "Cada coste pesa por su probabilidad. Se esperan 20 149,5 € al año."),
    ],
    answer: "a) 0,0005; b) 20 149,5 €",
  },
  {
    title: "¿Son independientes?", level: "basico", lesson: 3, kind: "Independencia",
    statement: "De dos sucesos se sabe que $P(A) = 0{,}3$, $P(B) = 0{,}2$ y $P(A \\cup B) = 0{,}44$. a) ¿Son independientes? b) Halla la probabilidad de que no ocurra ninguno.",
    datos: true,
    steps: [
      v(0, r`P(A \cap B) = P(A) + P(B) - P(A \cup B) = 0{,}3 + 0{,}2 - 0{,}44 = 0{,}06`, "Despejamos la intersección de la fórmula de la unión.", "a) Comprobar"),
      v(1, r`P(A) \cdot P(B) = 0{,}3 \cdot 0{,}2 = 0{,}06 = P(A \cap B)`, "El producto coincide con la intersección: A y B son independientes."),
      v(2, r`P(\overline{A} \cap \overline{B}) = 1 - P(A \cup B) = 1 - 0{,}44 = 0{,}56`, "Ninguno es el contrario de la unión.", "b) Ninguno"),
    ],
    answer: "Son independientes; 0,56",
  },
  {
    title: "Tres alarmas", level: "medio", lesson: 3, kind: "Independencia",
    statement: "Tres alarmas independientes avisan de un incendio con probabilidades 0,9; 0,8 y 0,7. Halla la probabilidad de que, si hay un incendio: a) avise al menos una; b) avise exactamente una.",
    steps: [
      s(r`P(\text{ninguna}) = (1 - p_1)(1 - p_2)(1 - p_3) = 0{,}1 \cdot 0{,}2 \cdot 0{,}3 = 0{,}006`, "Los fallos también son independientes: se multiplican.", "a) Al menos una"),
      s(r`P(\text{al menos una}) = 1 - P(\text{ninguna}) = 1 - 0{,}006 = 0{,}994`, "Es el contrario de que no avise ninguna."),
      s(r`0{,}9 \cdot 0{,}2 \cdot 0{,}3 = 0{,}054; \quad 0{,}1 \cdot 0{,}8 \cdot 0{,}3 = 0{,}024; \quad 0{,}1 \cdot 0{,}2 \cdot 0{,}7 = 0{,}014`, "Tres casos: avisa solo la primera, solo la segunda o solo la tercera.", "b) Exactamente una"),
      s(r`P(\text{una}) = 0{,}054 + 0{,}024 + 0{,}014 = 0{,}092`, "Los tres casos son incompatibles: se suman. Exactamente una avisa con probabilidad 0,092."),
    ],
    answer: "a) 0,994; b) 0,092",
  },
  {
    title: "Ganar la serie", level: "medio", lesson: 3, kind: "Independencia", source: "Hoja de problemas",
    statement: "Una serie se juega al mejor de cinco partidos: gana quien llega a tres victorias. Tu equipo va ganando 2 a 1 y en cada partido tiene una probabilidad 0,5 de ganar, sin que influyan los anteriores. ¿Qué probabilidad tiene de ganar la serie?",
    datos: true,
    steps: [
      v(0, r`P(\text{3 a 1}) = 0{,}5`, "Si gana el siguiente, ya tiene tres victorias."),
      v(1, r`P(\text{3 a 2}) = 0{,}5 \cdot 0{,}5 = 0{,}25`, "La otra forma: pierde el siguiente y gana el último. Son independientes, así que multiplicamos."),
      v(2, r`P(\text{ganar}) = 0{,}5 + 0{,}25 = 0{,}75`, "Sumamos los dos caminos. Gana la serie con probabilidad 0,75."),
    ],
    answer: "0,75",
  },
  {
    title: "Dos componentes a un año", level: "reto", lesson: 3, kind: "Independencia", source: "Hoja de problemas",
    statement: "La vida, en meses, del componente A cumple $P(A > t) = e^{-t/10}$ y la del componente B, $P(B > t) = e^{-(t/8)^4}$. Son independientes. a) Probabilidad de que A funcione al año. b) Probabilidad de que B funcione al año sabiendo que funcionaba a los 4 meses. Se montan un A y un B nuevos. Probabilidad de que al año: c) funcione al menos uno; d) no funcione ninguno.",
    steps: [
      s(r`P(A > 12) = e^{-12/10} = e^{-1{,}2} \approx 0{,}3012`, "Un año son 12 meses: sustituimos.", "a) A al año"),
      s(r`P(B > 12 \mid B > 4) = \dfrac{P(B > 12)}{P(B > 4)} = \dfrac{e^{-(12/8)^4}}{e^{-(4/8)^4}} = e^{-5} \approx 0{,}0067`, "Si funciona a los 12 meses, también funcionaba a los 4: la intersección es B > 12.", "b) B sabiendo que llegó a 4"),
      s(r`P(B > 12) = e^{-(12/8)^4} = e^{-5{,}0625} \approx 0{,}0063`, "Para un componente nuevo no hay condición: usamos la probabilidad sin condicionar.", "c) Al menos uno"),
      s(r`P(\text{ninguno}) = (1 - 0{,}3012) \cdot (1 - 0{,}0063) = 0{,}6988 \cdot 0{,}9937 \approx 0{,}6944`, "Multiplicamos los fallos de los dos, que son independientes.", "d) Ninguno"),
      s(r`P(\text{al menos uno}) = 1 - P(\text{ninguno}) = 1 - 0{,}6944 = 0{,}3056`, "El apartado c sale como contrario del d."),
    ],
    answer: "a) 0,3012; b) 0,0067; c) 0,3056; d) 0,6944",
  },
  {
    title: "Quién termina los estudios", level: "basico", lesson: 4, kind: "Probabilidad total y Bayes", source: "Hoja de problemas",
    statement: "El alumnado de un centro se reparte así: 20 % en Ingeniería, 45 % en Ciencias y 35 % en Artes. Terminan los estudios el 30 %, el 40 % y el 60 %, respectivamente. a) ¿Qué probabilidad hay de que alguien elegido al azar termine? b) Si terminó, ¿qué probabilidad hay de que fuera de Ciencias?",
    datos: true,
    steps: [
      v(0, r`P(F) = \sum P(C_i) \cdot P(F \mid C_i) = 0{,}20 \cdot 0{,}30 + 0{,}45 \cdot 0{,}40 + 0{,}35 \cdot 0{,}60`, "F es terminar. Sumamos los tres caminos que acaban en F.", "a) Termina"),
      s(r`P(F) = 0{,}06 + 0{,}18 + 0{,}21 = 0{,}45`, "Termina el 45 % del alumnado."),
      v(2, r`P(C \mid F) = \dfrac{P(C \cap F)}{P(F)} = \dfrac{0{,}18}{0{,}45} = 0{,}4`, "Se sabe que terminó: dividimos el camino de Ciencias entre el total. Es de Ciencias con probabilidad 0,4.", "b) Era de Ciencias"),
    ],
    answer: "a) 0,45; b) 0,4",
  },
  {
    title: "La alarma de la nave", level: "medio", lesson: 4, kind: "Probabilidad total y Bayes", source: "Hoja de problemas",
    statement: "Un técnico decide con una moneda si revisa la nave 1 o la nave 2. En la nave 1 salta una alarma con probabilidad 0,9 si él está allí y 0,2 si no está. a) Probabilidad de que salte la alarma en la nave 1. b) Si ha saltado, probabilidad de que el técnico estuviera allí.",
    datos: true,
    steps: [
      v(0, r`P(A) = P(T) \cdot P(A \mid T) + P(\overline{T}) \cdot P(A \mid \overline{T}) = 0{,}5 \cdot 0{,}9 + 0{,}5 \cdot 0{,}2`, "T es que el técnico está en la nave 1 y A que salta la alarma.", "a) Salta la alarma"),
      v(1, r`P(A) = 0{,}45 + 0{,}10 = 0{,}55`, "Sumamos los dos caminos."),
      v(2, r`P(T \mid A) = \dfrac{P(T \cap A)}{P(A)} = \dfrac{0{,}45}{0{,}55} \approx 0{,}8182`, "Sabiendo que saltó, el técnico estaba allí con probabilidad 0,8182.", "b) Estaba allí"),
    ],
    answer: "a) 0,55; b) ≈ 0,8182",
    answerTex: r`\text{a) } 0{,}55; \; \text{b) } {\approx}\, 0{,}8182`,
  },
  {
    title: "El detector de defectos", level: "medio", lesson: 4, kind: "Probabilidad total y Bayes",
    statement: "El 2 % de las piezas de una línea son defectuosas. Un detector avisa con el 95 % de las defectuosas y también, por error, con el 4 % de las correctas. a) ¿Con qué probabilidad avisa? b) Si avisa, ¿con qué probabilidad la pieza es defectuosa?",
    datos: true,
    steps: [
      s(r`P(D) = 0{,}02; \quad P(\overline{D}) = 1 - 0{,}02 = 0{,}98`, "Las causas son defectuosa o correcta.", "a) Avisa"),
      v(1, r`P(D \cap A) = 0{,}02 \cdot 0{,}95 = 0{,}019; \quad P(\overline{D} \cap A) = 0{,}98 \cdot 0{,}04 = 0{,}0392`, "Multiplicamos las ramas de los dos caminos con aviso."),
      v(2, r`P(A) = 0{,}019 + 0{,}0392 = 0{,}0582`, "Probabilidad total: avisa en el 5,82 % de las piezas."),
      v(3, r`P(D \mid A) = \dfrac{P(D \cap A)}{P(A)} = \dfrac{0{,}019}{0{,}0582} \approx 0{,}3265`, "Aunque avise, solo es defectuosa una de cada tres veces.", "b) Es defectuosa"),
    ],
    answer: "a) 0,0582; b) ≈ 0,3265",
    answerTex: r`\text{a) } 0{,}0582; \; \text{b) } {\approx}\, 0{,}3265`,
  },
  ...delLibro(EJ_EST, "est2-ejercicios"),
];

export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => DIBUJOS[e.title] ?? null);

export default function ProbabilidadEjercicios() {
  return <ExerciseNotebook id="est2-ejercicios" title="Probabilidad" level="Estadística; Tema 2" exercises={EXERCISES} figures={FIGURES} />;
}
