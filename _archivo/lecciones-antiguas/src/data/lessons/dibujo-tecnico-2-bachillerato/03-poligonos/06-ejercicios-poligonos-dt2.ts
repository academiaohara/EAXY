import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { calc, nums, pick, sort } from "@/data/lessons/tec1-helpers";

/** Ejercicios del tema 3 de Dibujo Técnico 2º Bachillerato (polígonos), a partir de las actividades del libro. */
export const ejerciciosPoligonosDt2Lesson: InteractiveLesson = {
  slug: "ejercicios-poligonos-dt2",
  title: "6. Ejercicios del tema",
  subtitle: DT2_SUBTITLES[3],
  stage: { theme: "board" },
  steps: [
    calc("t3-isosceles", "Triángulo isósceles", "Actividad 1: un triángulo isósceles tiene los lados iguales de 60 mm y el radio de la circunferencia circunscrita es 32 mm. ¿Cuánto mide su base, en mm? (un decimal; lado = 2R · sen del ángulo opuesto)", nums(41.8, 41.85), "sen B = 60/64 → B ≈ 69,6°; A = 180° − 2B ≈ 40,8°; a = 64 · sen A ≈ 41,8 mm.", "Usa a = 2R sen A en los dos lados."),
    calc("t3-rect-altura", "Rectángulo con hipotenusa y altura", "Actividad 3: hipotenusa 60 mm y altura sobre ella 25 mm. ¿Cuánto mide el cateto menor, en mm? (un decimal)", nums(28.4, 28.37), "m · n = 625 y m + n = 60 → n ≈ 13,4; c = √(60 · 13,4) ≈ 28,4 mm.", "Teorema de la altura y teorema del cateto."),
    calc("t3-cuadrado-dif", "Cuadrado con D − L", "Actividad 5: la diagonal menos el lado de un cuadrado mide 25 mm. ¿Cuánto mide el lado, en mm? (un decimal)", nums(60.4, 60.36), "D − L = L(√2 − 1) = 25 → L ≈ 60,4 mm.", "D = L√2."),
    calc("t3-cuadrado-pent", "Cuadrado equivalente a un pentágono", "Actividad 6: ¿qué lado tiene el cuadrado de igual área que un pentágono regular de lado 30 mm, en mm? (área del pentágono ≈ 1,7205 · l²; un decimal)", nums(39.4, 39.35), "Área ≈ 1,7205 · 900 ≈ 1548,4 mm²; L = √1548,4 ≈ 39,4 mm.", "Iguala las áreas."),
    calc("t3-baricentro", "Baricentro", "Una mediana de un triángulo mide 45 mm. ¿A qué distancia del vértice está el baricentro, en mm?", nums(30), "El baricentro está a 1/3 desde el lado, así que a 2/3 · 45 = 30 mm del vértice.", "Divide la mediana en tres partes."),
    calc("t3-estrella-8", "Octógonos estrellados", "¿Cuántos octógonos regulares estrellados distintos hay?", nums(1), "Pasos mayores que 1 y menores que 4, primos con 8: solo el 3.", "El paso tiene que ser primo con n."),
    pick("t3-heptagono", "Heptágonos estrellados", "Actividad 7: ¿cuántos heptágonos regulares estrellados se pueden dibujar?",
      "Dos: uniendo de 2 en 2 y de 3 en 3",
      [["Uno", "Hay dos pasos válidos."], ["Tres", "El paso 4 repite el 3 recorrido al revés."], ["Ninguno", "7 es primo, así que todos los pasos menores que 3,5 sirven."]],
      "Los pasos válidos son los enteros mayores que 1 y menores que 7/2, primos con 7: 2 y 3.",
    ),
    sort("t3-notables", "¿Qué punto notable?", "Asocia cada punto notable con las rectas que lo forman.",
      [["circ", "Circuncentro", "cobalt"], ["bari", "Baricentro", "amber"], ["inc", "Incentro", "emerald"], ["orto", "Ortocentro", "rose"]],
      [["Mediatrices", "circ"], ["Centro de la circunferencia circunscrita", "circ"], ["Medianas", "bari"], ["Centro de gravedad", "bari"], ["Bisectrices", "inc"], ["Centro de la circunferencia inscrita", "inc"], ["Alturas", "orto"], ["Incentro del triángulo órtico", "orto"]],
      "Cada familia de rectas notables concurre en su punto.",
    ),
  ],
};
