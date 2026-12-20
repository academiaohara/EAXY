import type { ExerciseDoubts } from "../doubts";

/**
 * 1.º Bachillerato CCSS: dudas de alumno de cada ejercicio del cuaderno `e1c-financiera`
 * (`src/components/lesson/notebook/ejercicios/ccss1/FinancieraEjercicios.tsx`). Una entrada por ejercicio, con
 * `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E1C_FINANCIERA: ExerciseDoubts[] = [
  {
    id: "e1c-financiera-indice",
    setId: "e1c-financiera",
    index: 0,
    course: "1.º de Bachillerato CCSS",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "fin1c-iv-restar",
            question: "¿No basta con restar 92 − 80?",
            steps: [
              { say: "Restamos y vemos que ha subido 12 €." },
              { say: "Notamos que 12 € no es un porcentaje: subir 12 € sobre 80 no es lo mismo que sobre 1 000." },
            ],
            result: { say: "La resta da la subida en euros; el porcentaje necesita compararla con el precio inicial." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "fin1c-iv-que-es",
            question: "¿Qué significa el índice de variación?",
            steps: [{ say: "Dividimos final entre inicial: nos dice por cuánto se ha multiplicado el precio." }],
            result: { say: "Si es mayor que 1, ha subido; si es menor, ha bajado.", tex: String.raw`80 \cdot 1{,}15 = 92` },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fin1c-iv-leer",
            question: "¿Por qué 0,15 es un 15 %?",
            steps: [{ say: "Multiplicamos el tanto por uno por 100.", tex: String.raw`0{,}15 \cdot 100 = 15\,\%` }],
            result: { say: "Lo que pasa de 1 es la subida en tanto por uno." },
          },
          {
            id: "fin1c-iv-bajada",
            question: "¿Y si el índice fuera 0,85?",
            steps: [{ say: "Restamos de 1 para ver cuánto falta.", tex: String.raw`1 - 0{,}85 = 0{,}15` }],
            result: { say: "Sería una bajada del 15 %." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "fin1c-iv-vuelta",
            question: "Si después baja un 15 %, ¿vuelve a 80 €?",
            steps: [{ say: "Multiplicamos 92 por 0,85.", tex: String.raw`92 \cdot 0{,}85 = 78{,}20` }],
            result: { say: "No: se queda en 78,20 €, porque el 15 % se calcula ahora sobre 92." },
          },
        ],
      },
    ],
  },
  {
    id: "e1c-financiera-simple",
    setId: "e1c-financiera",
    index: 1,
    course: "1.º de Bachillerato CCSS",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "fin1c-sim-que-es",
            question: "¿Qué es el interés simple?",
            steps: [{ say: "Cobramos los intereses cada año siempre sobre el capital inicial: los intereses no se suman al capital." }],
            result: { say: "Los intereses son los mismos todos los años." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "fin1c-sim-004",
            question: "¿Por qué 0,04 y no 4?",
            steps: [{ say: "Pasamos el porcentaje a tanto por uno dividiendo entre 100.", tex: String.raw`4\,\% = 0{,}04` }],
            result: { say: "Los porcentajes entran en la fórmula en tanto por uno." },
          },
          {
            id: "fin1c-sim-120",
            question: "¿De dónde salen los 120 € al año?",
            steps: [{ say: "Calculamos el 4 % de 3 000.", tex: String.raw`3\,000 \cdot 0{,}04 = 120` }],
            result: { say: "120 € al año, tres años: 360 €." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fin1c-sim-final",
            question: "¿Por qué sumamos el capital?",
            steps: [{ say: "Recuperamos al final el dinero que depositamos, más los intereses." }],
            result: { say: "Capital final = capital inicial + intereses." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "fin1c-sim-formula",
            question: "¿Hay una fórmula directa para el capital final?",
            steps: [{ say: "Sacamos factor común C.", tex: String.raw`C_f = C\,(1 + r t) = 3\,000 \cdot 1{,}12 = 3\,360` }],
            result: { say: "C · (1 + r · t)." },
          },
        ],
      },
    ],
  },
  {
    id: "e1c-financiera-compuesto",
    setId: "e1c-financiera",
    index: 3,
    course: "1.º de Bachillerato CCSS",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "fin1c-comp-diferencia",
            question: "¿En qué se diferencia del simple?",
            steps: [{ say: "Sumamos los intereses al capital cada año: el año siguiente también ganan intereses." }],
            result: { say: "En el compuesto, los intereses generan intereses." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "fin1c-comp-potencia",
            question: "¿Por qué se eleva a t?",
            steps: [
              { say: "Multiplicamos por 1,04 cada año: el capital crece un 4 %." },
              { say: "Repetimos 3 años: multiplicamos tres veces.", tex: String.raw`3\,000 \cdot 1{,}04 \cdot 1{,}04 \cdot 1{,}04` },
            ],
            result: { say: "Un factor 1 + r por cada año." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fin1c-comp-ano-a-ano",
            question: "¿Cómo queda año a año?",
            steps: [
              { say: "Calculamos el primer y el segundo año.", tex: String.raw`3\,000 \to 3\,120 \to 3\,244{,}80` },
              { say: "Calculamos el tercero.", tex: String.raw`3\,244{,}80 \cdot 1{,}04 \approx 3\,374{,}59` },
            ],
            result: { say: "Cada año los intereses son algo mayores: 120, 124,80 y 129,79 €." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fin1c-comp-diferencia-14",
            question: "¿De dónde salen los 14,59 €?",
            steps: [{ say: "Restamos los dos capitales finales.", tex: String.raw`3\,374{,}59 - 3\,360 = 14{,}59` }],
            result: { say: "Son los intereses que han generado los intereses." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "fin1c-comp-largo",
            question: "¿La diferencia crece con los años?",
            steps: [{ say: "Comparamos a 20 años.", tex: String.raw`3\,000 \cdot 1{,}04^{20} \approx 6\,573{,}37 \qquad 3\,000 \cdot 1{,}8 = 5\,400` }],
            result: { say: "Sí: a largo plazo el compuesto se separa mucho del simple." },
          },
        ],
      },
    ],
  },
  {
    id: "e1c-financiera-tae",
    setId: "e1c-financiera",
    index: 4,
    course: "1.º de Bachillerato CCSS",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "fin1c-tae-que-es",
            question: "¿Qué es la TAE?",
            steps: [{ say: "Calculamos lo que crece el dinero en un año completo, con todos los intereses incluidos." }],
            result: { say: "La TAE permite comparar ofertas con distintas formas de pagar los intereses." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "fin1c-tae-mensual",
            question: "¿Por qué se divide entre 12?",
            steps: [{ say: "Repartimos el 6 % nominal entre los 12 meses: cada mes se paga un 0,5 %." }],
            result: { say: "Con capitalización mensual, el interés de cada mes es el anual entre 12." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fin1c-tae-12",
            question: "¿Por qué se eleva a 12 y se resta 1?",
            steps: [
              { say: "Multiplicamos por 1,005 cada mes, 12 veces.", tex: String.raw`1{,}005^{12} \approx 1{,}0617` },
              { say: "Restamos 1 para quedarnos solo con lo ganado." },
            ],
            result: { say: "El capital crece un 6,17 % en un año." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fin1c-tae-ejemplo",
            question: "¿Qué significa con 1 000 €?",
            steps: [{ say: "Multiplicamos 1 000 por el factor anual.", tex: String.raw`1\,000 \cdot 1{,}0617 \approx 1\,061{,}68` }],
            result: { say: "Se ganan unos 61,68 €, no 60 €." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "fin1c-tae-trimestral",
            question: "¿Y si fuera trimestral?",
            steps: [{ say: "Dividimos entre 4 y elevamos a 4.", tex: String.raw`1{,}015^4 - 1 \approx 0{,}0614` }],
            result: { say: "TAE de unos 6,14 %: cuantas más veces se capitaliza, más sube." },
          },
        ],
      },
    ],
  },
  {
    id: "e1c-financiera-ahorro",
    setId: "e1c-financiera",
    index: 8,
    course: "1.º de Bachillerato CCSS",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "fin1c-aho-principio",
            question: "¿Importa que se ingrese al principio del año?",
            steps: [{ say: "Vemos que el ingreso del principio ya gana intereses ese mismo año; si fuera al final, no." }],
            result: { say: "Sí: al principio, cada ingreso crece un año más." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "fin1c-aho-anos",
            question: "¿Por qué el primero crece 5 años y el último 1?",
            steps: [{ say: "Contamos los años desde cada ingreso hasta el final: el del año 1 pasa los 5; el del año 5, solo ese último." }],
            result: { say: "Cada ingreso está un año menos en el banco que el anterior." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fin1c-aho-cada-uno",
            question: "¿Cuánto vale cada ingreso al final?",
            steps: [
              { say: "Calculamos los primeros.", tex: String.raw`1\,000 \cdot 1{,}03^5 \approx 1\,159{,}27 \qquad 1\,000 \cdot 1{,}03^4 \approx 1\,125{,}51` },
              { say: "Calculamos los últimos.", tex: String.raw`1\,092{,}73 \qquad 1\,060{,}90 \qquad 1\,030` },
            ],
            result: { say: "Sumados dan unos 5 468,41 €." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fin1c-aho-geometrica",
            question: "¿Por qué es una progresión geométrica?",
            steps: [
              { say: "Vemos que cada término es el anterior multiplicado por 1,03: 1,03, 1,03², …, 1,03⁵." },
              { say: "Aplicamos la suma de 5 términos con primer término 1,03 y razón 1,03.", tex: String.raw`1{,}03 \cdot \frac{1{,}03^5 - 1}{1{,}03 - 1}` },
            ],
            result: { say: "La suma geométrica evita calcular los 5 términos uno a uno." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "fin1c-aho-ganado",
            question: "¿Cuánto he ganado en intereses?",
            steps: [{ say: "Restamos lo ingresado.", tex: String.raw`5\,468{,}41 - 5\,000 = 468{,}41` }],
            result: { say: "Unos 468,41 €." },
          },
        ],
      },
    ],
  },
  {
    id: "e1c-financiera-prestamo",
    setId: "e1c-financiera",
    index: 9,
    course: "1.º de Bachillerato CCSS",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "fin1c-pre-no-2000",
            question: "¿No serían 10 000 entre 5, 2 000 € al año?",
            steps: [{ say: "Vemos que eso devuelve el capital, pero no paga los intereses de lo que aún se debe." }],
            result: { say: "La cuota es mayor que 2 000 € porque incluye intereses." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "fin1c-pre-letras",
            question: "¿Qué es cada letra?",
            steps: [{ say: "Llamamos C a lo prestado, i al interés anual en tanto por uno, n al número de cuotas y a a la cuota." }],
            result: { say: "C = 10 000, i = 0,06, n = 5." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fin1c-pre-negativo",
            question: "¿Qué significa elevar a −5?",
            steps: [{ say: "Tomamos el inverso de 1,06 elevado a 5.", tex: String.raw`1{,}06^{-5} = \frac{1}{1{,}06^5} \approx \frac{1}{1{,}3382} \approx 0{,}7473` }],
            result: { say: "Un exponente negativo es la inversa." },
          },
          {
            id: "fin1c-pre-600",
            question: "¿De dónde salen 600 y 0,2527?",
            steps: [
              { say: "Multiplicamos arriba.", tex: String.raw`10\,000 \cdot 0{,}06 = 600` },
              { say: "Restamos abajo.", tex: String.raw`1 - 0{,}7473 = 0{,}2527` },
            ],
            result: { say: "Son el numerador y el denominador de la fórmula." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fin1c-pre-total",
            question: "¿Cuánto se paga de intereses?",
            steps: [{ say: "Multiplicamos la cuota por 5 y restamos lo prestado.", tex: String.raw`5 \cdot 2\,373{,}96 = 11\,869{,}80 \qquad 11\,869{,}80 - 10\,000 = 1\,869{,}80` }],
            result: { say: "Unos 1 870 € de intereses." },
          },
          {
            id: "fin1c-pre-primer-ano",
            question: "¿Qué parte de la primera cuota es interés?",
            steps: [
              { say: "Calculamos el interés del primer año sobre todo lo prestado.", tex: String.raw`10\,000 \cdot 0{,}06 = 600` },
              { say: "Restamos: el resto amortiza deuda.", tex: String.raw`2\,373{,}96 - 600 = 1\,773{,}96` },
            ],
            result: { say: "600 € de interés y 1 773,96 € de capital; cada año, menos interés y más capital." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "fin1c-pre-mas-anos",
            question: "¿Y si se devuelve en 10 años?",
            steps: [{ say: "Repetimos con n = 10.", tex: String.raw`\frac{600}{1 - 1{,}06^{-10}} \approx \frac{600}{0{,}4416} \approx 1\,358{,}68` }],
            result: { say: "La cuota baja, pero se pagan más intereses en total." },
          },
        ],
      },
    ],
  },
  {
    id: "e1c-financiera-sube-baja",
    setId: "e1c-financiera",
    index: 2,
    course: "1.º de Bachillerato (CCSS)",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fic1-sube-baja-1a",
            question: "¿Por qué multiplicar?",
            steps: [
              { say: "Aplicamos el segundo cambio sobre el precio ya subido, no sobre el inicial." },
            ],
            result: { say: "Índices encadenados." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fic1-sube-baja-2a",
            question: "¿Por qué no se compensa?",
            steps: [
              { say: "Comparamos: el 10 % que baja se calcula sobre un precio mayor." },
            ],
            result: { say: "Pierde un 1 %." },
          },
        ],
      },
    ],
  },
  {
    id: "e1c-financiera-abuela",
    setId: "e1c-financiera",
    index: 5,
    course: "1.º de Bachillerato (CCSS)",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fic1-abuela-1a",
            question: "¿Por qué 1,03 elevado a 18?",
            steps: [
              { say: "Multiplicamos cada año el capital por 1,03." },
            ],
            result: { say: "10 214,60 €." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fic1-abuela-2a",
            question: "¿Por qué 1,5 % y 36?",
            steps: [
              { say: "Repartimos el 3 % entre los dos semestres de cada año: 1,5 % cada uno, y 18 · 2 = 36 periodos." },
            ],
            result: { say: "Algo más: 10 254,84 €." },
          },
        ],
      },
    ],
  },
  {
    id: "e1c-financiera-ahorro-mensual",
    setId: "e1c-financiera",
    index: 6,
    course: "1.º de Bachillerato (CCSS)",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fic1-ahorro-mensual-1a",
            question: "¿Por qué 0,005?",
            steps: [
              { say: "Dividimos el 6 % anual entre los 12 meses." },
            ],
            result: { say: "0,5 % al mes." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fic1-ahorro-mensual-2a",
            question: "¿Por qué otro 1,005 delante?",
            steps: [
              { say: "Comprobamos que ingresamos al principio de cada mes: el último ingreso ya gana un mes de intereses." },
            ],
            result: { say: "Suma geométrica." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fic1-ahorro-mensual-3a",
            question: "¿Cuánto es interés?",
            steps: [
              { say: "Restamos lo ingresado: 5 436,83 − 4 800." },
            ],
            result: { say: "636,83 € de intereses." },
          },
        ],
      },
    ],
  },
  {
    id: "e1c-financiera-dos-ofertas",
    setId: "e1c-financiera",
    index: 7,
    course: "1.º de Bachillerato (CCSS)",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fic1-dos-ofertas-1a",
            question: "¿Qué es la TAE?",
            steps: [
              { say: "Calculamos cuánto crece de verdad el dinero en un año, con todos los abonos." },
            ],
            result: { say: "Sirve para comparar." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fic1-dos-ofertas-2a",
            question: "¿Por qué tan parecidas?",
            steps: [
              { say: "Comprobamos que abonar cada mes suma intereses sobre intereses, pero solo un poco." },
            ],
            result: { say: "3,97 % frente a 4 %." },
          },
        ],
      },
    ],
  },
  {
    id: "e1c-financiera-hipoteca",
    setId: "e1c-financiera",
    index: 10,
    course: "1.º de Bachillerato (CCSS)",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fic1-hipoteca-1a",
            question: "¿Por qué 240?",
            steps: [
              { say: "Multiplicamos 20 años por 12 meses." },
            ],
            result: { say: "240 cuotas." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fic1-hipoteca-2a",
            question: "¿De dónde sale la fórmula?",
            steps: [
              { say: "Igualamos lo que vale hoy el préstamo con lo que valen hoy todas las cuotas: es una suma geométrica." },
            ],
            result: { say: "a = C · i / (1 − (1 + i) elevado a −n)." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fic1-hipoteca-3a",
            question: "¿Cuánto son intereses?",
            steps: [
              { say: "Restamos 159 724 − 120 000." },
            ],
            result: { say: "Unos 39 724 € de intereses." },
          },
        ],
      },
    ],
  },
];
