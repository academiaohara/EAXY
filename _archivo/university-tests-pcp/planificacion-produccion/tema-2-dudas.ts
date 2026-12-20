import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;

/** Tema 2. Previsión de la demanda: «¿por qué?» de cada paso, por id de pregunta. */
export const DUDAS_TEMA_2: TestDoubts = {
  "p1-componentes": [
    {
      at: 2,
      doubts: [
        duda(
          "p1-componentes-ciclo",
          "¿Por qué no es un ciclo?",
          [
            { say: "Un ciclo son subidas y bajadas de varios años, ligadas a la economía." },
            { say: "Aquí el patrón se repite dentro de cada año, siempre en el mismo trimestre." },
          ],
          "Lo que se repite cada año es estacionalidad; lo que dura varios años, ciclo.",
        ),
      ],
    },
  ],
  "p1-objetivo": [
    {
      at: 2,
      doubts: [
        duda(
          "p1-objetivo-plan",
          "¿Qué pasa si se planifica con el objetivo?",
          [
            { say: "Se contrata, se compra y se fabrica para unas ventas que quizá no lleguen." },
            { say: "El resultado es stock de más y capacidad pagada que no se usa." },
          ],
          "Se planifica con lo que se espera, y el objetivo sirve para medir el esfuerzo comercial.",
        ),
      ],
    },
  ],
  "p1-metodo": [
    {
      at: 2,
      doubts: [
        duda(
          "p1-metodo-regresion",
          "¿Y si de todas formas se usa una regresión?",
          [
            { say: "Los coeficientes de tendencia y temporada saldrían casi 0 y no significativos." },
            { say: "El modelo quedaría en la media de la serie, con más trabajo y sin ganar nada." },
          ],
          "Con una serie estable, una media o un alisado dan lo mismo con menos cálculo.",
        ),
      ],
    },
  ],
  "p1-ingenua": [
    {
      at: 2,
      doubts: [
        duda(
          "p1-ingenua-para-que",
          "¿Para qué sirve una previsión tan simple?",
          [
            { say: "No cuesta nada calcularla y a veces acierta bastante." },
            { say: "Por eso se usa como vara de medir: la U de Theil compara cada modelo con ella." },
          ],
          "Un método que no mejora a la ingenua no merece la pena.",
        ),
      ],
    },
  ],
  "p1-media-movil": [
    {
      at: 2,
      doubts: [
        duda(
          "p1-media-movil-primera",
          "¿Por qué no entra la primera semana?",
          [
            { say: "La media es móvil: cada semana entra el dato nuevo y sale el más antiguo." },
            { say: "Con tres semanas, para la quinta solo cuentan la segunda, la tercera y la cuarta." },
          ],
          { say: "Se promedian siempre los tres últimos datos:", tex: r`\tfrac{Y_2 + Y_3 + Y_4}{3}` },
        ),
      ],
    },
  ],
  "p1-alisado": [
    {
      at: 2,
      doubts: [
        duda(
          "p1-alisado-otra-forma",
          "¿Se puede calcular de otra forma?",
          [
            { say: "Reordenando, es una media entre el último dato y la previsión anterior:", tex: r`\alpha\,Y_t + (1 - \alpha)\,\hat{Y}_t` },
            { say: "Con los datos:", tex: r`0{,}2 \cdot 110 + 0{,}8 \cdot 100 = 22 + 80 = 102` },
          ],
          "Las dos formas dan lo mismo: 102 unidades.",
        ),
      ],
    },
  ],
  "p1-alfa": [
    {
      at: 2,
      doubts: [
        duda(
          "p1-alfa-uno",
          "¿Qué pasa con $\\alpha = 1$?",
          [
            { say: "La previsión se corrige con todo el error:", tex: r`\hat{Y}_{t+1} = \hat{Y}_t + (Y_t - \hat{Y}_t) = Y_t` },
            { say: "Es justo la previsión ingenua: repite el último dato." },
          ],
          "Cuanto más se acerca $\\alpha$ a 1, más se parece el alisado a la ingenua.",
        ),
      ],
    },
  ],
  "p1-dma": [
    {
      at: 2,
      doubts: [
        duda(
          "p1-dma-signo",
          "¿Por qué se quitan los signos?",
          [
            { say: "Con signo, los errores de más y de menos se anulan.", tex: r`3 - 5 + 2 - 4 = -4` },
            { say: "Eso dice hacia qué lado se equivoca, no cuánto." },
          ],
          "Para medir cuánto se equivoca se usan los valores absolutos.",
        ),
      ],
    },
  ],
  "p1-senal": [
    {
      at: 2,
      doubts: [
        duda(
          "p1-senal-por-que-dma",
          "¿Por qué se divide entre la DMA?",
          [
            { say: "La suma de errores depende del tamaño de las ventas: no es lo mismo vender 50 que 20 000." },
            { say: "Al dividir entre la DMA se mide en errores típicos, y el mismo límite sirve para cualquier serie." },
          ],
          "La señal es la suma de errores contada en desviaciones medias.",
        ),
      ],
    },
  ],
  "p1-senal-calculo": [
    {
      at: 2,
      doubts: [
        duda(
          "p1-senal-calculo-negativa",
          "¿Y si la señal sale negativa?",
          [
            { say: "Quiere decir que se vende menos de lo previsto una y otra vez." },
            { say: "Se compara su valor absoluto con el límite: el límite es de más y de menos." },
          ],
          { say: "Se revisa el modelo si:", tex: r`|ST| > \text{límite}` },
        ),
      ],
    },
  ],
  "p1-theil": [
    {
      at: 2,
      doubts: [
        duda(
          "p1-theil-ingenua",
          "¿Por qué el denominador es el error de la ingenua?",
          [
            { say: "La ingenua prevé cada periodo con el dato anterior." },
            { say: "Su error es el cambio de un periodo al siguiente:", tex: r`Y_t - Y_{t-1}` },
            { say: "Hay un cambio menos que datos, por eso se divide entre n − 1." },
          ],
          "El denominador es el ECM de repetir el último dato.",
        ),
      ],
    },
  ],
  "p1-ficticias": [
    {
      at: 2,
      doubts: [
        duda(
          "p1-ficticias-cuatro",
          "¿Qué pasa si se ponen las cuatro?",
          [
            { say: "En cada fila una de las cuatro vale 1 y las demás 0: su suma es siempre 1." },
            { say: "Esa columna de unos ya está en el término independiente." },
            { say: "La regresión no puede separar los dos efectos y no tiene solución única." },
          ],
          "Siempre se pone una variable menos que temporadas.",
        ),
      ],
    },
  ],
  "p1-prever-trim": [
    {
      at: 2,
      doubts: [
        duda(
          "p1-prever-trim-t",
          "¿Cómo sale t = 15?",
          [
            { say: "Los tres primeros años son 12 trimestres." },
            { say: "El tercer trimestre del año 4 es tres más:", tex: r`12 + 3 = 15` },
          ],
          "El periodo t no se reinicia cada año: cuenta todos los trimestres desde el primero.",
        ),
      ],
    },
  ],
  "p1-deshacer": [
    {
      at: 2,
      doubts: [
        duda(
          "p1-deshacer-raiz",
          "¿Por qué se eleva al cuadrado?",
          [
            { say: "Con $\\lambda = 0{,}5$ la transformación es la raíz cuadrada:", tex: r`y^* = y^{0{,}5} = \sqrt{y}` },
            { say: "Lo contrario de la raíz es elevar al cuadrado, que es elevar a 1/0,5." },
          ],
          { say: "Se deshace con la potencia inversa:", tex: r`\hat{y} = 12^2 = 144` },
        ),
      ],
    },
  ],
  "p1-logaritmo": [
    {
      at: 2,
      doubts: [
        duda(
          "p1-logaritmo-exacto",
          "¿Cuál es el valor exacto?",
          [
            { say: "El cociente de ventas es e elevado al coeficiente:", tex: r`\tfrac{y'}{y} = e^{0{,}04} = 1{,}0408` },
            { say: "Las ventas suben un 4,08 %, casi lo mismo que la aproximación." },
          ],
          "Para coeficientes pequeños, el coeficiente por 100 es el tanto por ciento.",
        ),
      ],
    },
  ],
  "p1-holt-por-que": [
    {
      at: 2,
      doubts: [
        duda(
          "p1-holt-por-que-arreglo",
          "¿Cómo se arregla?",
          [
            { say: "Añadiendo una tendencia que se alise a la vez que el nivel: es el método de Holt." },
            { say: "La previsión pasa a ser el nivel más la pendiente:", tex: r`\hat{Y}_{n+1} = \hat{X}_n + T_n` },
          ],
          "Con Holt, la previsión sube con la serie.",
        ),
      ],
    },
  ],
  "p1-holt-prevision": [
    {
      at: 1,
      doubts: [
        duda(
          "p1-holt-prevision-veces",
          "¿Por qué la tendencia se suma más de una vez?",
          [
            { say: "La tendencia es lo que sube la serie en cada periodo." },
            { say: "En tres periodos sube tres veces:", tex: r`3\cdot 4 = 12` },
          ],
          "Por eso se multiplica la tendencia por k.",
        ),
      ],
    },
  ],
  "p1-winters-indice": [
    {
      at: 2,
      doubts: [
        duda(
          "p1-winters-indice-aditivo",
          "¿Y si el modelo fuera aditivo?",
          [
            { say: "Entonces el índice se suma en lugar de multiplicar, y va en unidades, no en tanto por uno." },
            { say: "Se usa cuando la temporada suma lo mismo cada año." },
          ],
          "Con índices multiplicativos, la temporada crece con el nivel.",
        ),
      ],
    },
  ],
  "p1-causal-dw": [
    {
      at: 1,
      doubts: [
        duda(
          "p1-causal-dw-rachas",
          "¿Por qué sale pequeño si los residuos van en rachas?",
          [
            { say: "Si cada residuo se parece al anterior, las diferencias son pequeñas:", tex: r`e_t - e_{t-1} \approx 0` },
            { say: "El numerador queda mucho menor que el denominador." },
          ],
          "Por eso d baja hacia 0.",
        ),
      ],
    },
  ],
  "p1-causal-residuos": [
    {
      at: 2,
      doubts: [
        duda(
          "p1-causal-residuos-log",
          "¿Por qué ayuda un logaritmo?",
          [
            { say: "El logaritmo encoge más los valores grandes que los pequeños." },
            { say: "Si la dispersión crece con el nivel, al transformar se iguala." },
          ],
          "Con la variable transformada, el abanico se cierra.",
        ),
      ],
    },
  ],
  "p1-causal-vif": [
    {
      at: 2,
      doubts: [
        duda(
          "p1-causal-vif-diez",
          "¿Qué quiere decir que pase de 10?",
          [
            { say: "Un VIF de 10 sale con un R² de 0,9:", tex: r`\tfrac{1}{1 - 0{,}9} = 10` },
            { say: "Los demás regresores explican el 90 % de ese, y apenas aporta nada propio." },
          ],
          "Por encima de 10, el regresor está casi repetido.",
        ),
      ],
    },
  ],
};
