"use client";

import { Punto } from "../../uni-calc/grafica";
import { CAL } from "../../uni-emp/dibujo";
import { Brecha } from "../../uni-emp/A04Equilibrio";
import { equilibrio, renglones, type CurvaQ } from "../../uni-emp/tema1";
import { Guias, Linea, Mercado } from "../../uni-emp/tema1-piezas";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";

/**
 * University; Empresa; Tema 1 Organización de la actividad económica: ejercicios agrupados por tipo. Los que llevan
 * `source` son de la hoja de problemas o del examen final, sin decir de dónde. Dudas en `src/lib/tutor/dudas/uni-emp1.ts`.
 */

const r = String.raw;
const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });
const conFigura = (step: ExerciseStep): ExerciseStep => ({ ...step, fig: { from: 0 } });

const MERCADO = "Oferta, demanda y equilibrio";
const NOTICIAS = "Qué curva se mueve";
const CONCEPTOS = "Elegir, agentes y tipos de mercado";
const PRODUCTO = "PIB, PNB y valor añadido";
const TASAS = "Paro, inflación y déficits";
const HOJA = "Hoja de problemas";
const EXAMEN = "Examen final";

export const EXERCISES: ExerciseSpec[] = [
  // ── Oferta, demanda y equilibrio ────────────────────────────────────────
  {
    title: "La curva de demanda con dos rentas",
    level: "basico",
    lesson: 3,
    kind: MERCADO,
    source: HOJA,
    statement: r`La función de demanda de un producto A es $$Q_d = 3 \cdot \text{renta} - 2P_A + P_B - P_C.$$ a) Halla y representa la curva de demanda si la renta es 50, $P_B = 12$ y $P_C = 10$. b) ¿Qué le ocurre si la renta es 25, $P_B = 17$ y $P_C = 20$?`,
    steps: [
      s(r`Q_d = 3 \cdot 50 - 2P_A + 12 - 10 = 152 - 2P_A`, "Sustituimos todo menos el precio de A y juntamos los números.", "a) La curva"),
      s(r`P_A = 0 \Rightarrow Q_d = 152 \qquad Q_d = 0 \Rightarrow P_A = \dfrac{152}{2} = 76`, "Buscamos los cortes con los dos ejes."),
      s(r`Q_d = 3 \cdot 25 - 2P_A + 17 - 20 = 72 - 2P_A`, "Repetimos con los datos nuevos. La pendiente es la misma.", "b) Con los datos nuevos"),
      conFigura(s(r`72 - 152 = -80`, "A cada precio se piden 80 unidades menos: la curva se desplaza a la izquierda.")),
    ],
    answer: "a) Q_d = 152 − 2P_A; b) se desplaza 80 unidades a la izquierda: Q_d = 72 − 2P_A",
    answerTex: r`\text{a)}\ Q_d = 152 - 2P_A;\quad \text{b)}\ Q_d = 72 - 2P_A`,
  },
  {
    title: "La curva de oferta con dos salarios",
    level: "basico",
    lesson: 3,
    kind: MERCADO,
    source: HOJA,
    statement: r`La función de oferta de un producto A es $$Q_o = 4P_A - 25 \cdot \text{salario}.$$ a) Halla y representa la curva de oferta si el salario es 4. b) ¿Qué ocurre si el salario es 5?`,
    steps: [
      s(r`Q_o = 4P_A - 25 \cdot 4 = 4P_A - 100`, "Sustituimos el salario.", "a) Salario 4"),
      s(r`Q_o = 0 \Rightarrow P_A = \dfrac{100}{4} = 25 \qquad P_A = 50 \Rightarrow Q_o = 100`, "Buscamos dos puntos: el precio desde el que se vende y otro cualquiera."),
      s(r`Q_o = 4P_A - 25 \cdot 5 = 4P_A - 125`, "Cambiamos el salario a 5.", "b) Salario 5"),
      conFigura(s(r`-125 - (-100) = -25`, "A cada precio se ofrecen 25 unidades menos: producir es más caro y la curva va a la izquierda.")),
    ],
    answer: "a) Q_o = 4P_A − 100; b) se desplaza 25 unidades a la izquierda: Q_o = 4P_A − 125",
    answerTex: r`\text{a)}\ Q_o = 4P_A - 100;\quad \text{b)}\ Q_o = 4P_A - 125`,
  },
  {
    title: "El equilibrio y un sustitutivo más caro",
    level: "medio",
    lesson: 4,
    kind: MERCADO,
    source: HOJA,
    statement: r`En el mercado de A, $$Q_d = 3 \cdot \text{renta} - 2P_A + P_B - P_C, \qquad Q_o = 4P_A - 25 \cdot \text{salario},$$ con renta 50, $P_B = 12$, $P_C = 10$ y salario 4. a) Calcula el equilibrio. b) Calcula el nuevo equilibrio si $P_B$ aumenta hasta 30.`,
    steps: [
      s(r`Q_d = 152 - 2P_A \qquad Q_o = 4P_A - 100`, "Escribimos las dos curvas con los datos.", "a) Equilibrio inicial"),
      s(r`Q_d = Q_o \Rightarrow 152 - 2P_A = 4P_A - 100 \Rightarrow P_A = \dfrac{252}{6} = 42`, "Igualamos y despejamos el precio."),
      s(r`Q = 152 - 2 \cdot 42 = 68 \qquad Q = 4 \cdot 42 - 100 = 68`, "Sustituimos en las dos: coinciden."),
      s(r`Q_d = 3 \cdot 50 - 2P_A + 30 - 10 = 170 - 2P_A`, "Solo cambia la demanda. Como P_B lleva signo más, B es un sustitutivo.", "b) Con P_B = 30"),
      conFigura(s(r`170 - 2P_A = 4P_A - 100 \Rightarrow P_A = \dfrac{270}{6} = 45 \qquad Q = 170 - 2 \cdot 45 = 80`, "Igualamos otra vez. La demanda ha ido a la derecha: suben el precio y la cantidad.")),
    ],
    answer: "a) P_A = 42, Q = 68; b) P_A = 45, Q = 80",
    answerTex: r`\text{a)}\ P_A = 42,\ Q = 68;\quad \text{b)}\ P_A = 45,\ Q = 80`,
  },
  {
    title: "Un equilibrio con decimales",
    level: "medio",
    lesson: 4,
    kind: MERCADO,
    source: HOJA,
    statement: r`En el mismo mercado, la demanda es $Q_d = 152 - 2P_A$ y el salario sube a 5, así que $Q_o = 4P_A - 125$. Calcula el equilibrio y compáralo con el de salario 4 ($P_A = 42$ y $Q = 68$).`,
    steps: [
      s(r`Q_d = Q_o \Rightarrow 152 - 2P_A = 4P_A - 125`, "Igualamos las dos curvas."),
      s(r`6P_A = 277 \Rightarrow P_A = \dfrac{277}{6} \approx 46{,}17`, "Despejamos el precio. Guardamos la fracción para no perder decimales."),
      s(r`Q = 152 - 2 \cdot \dfrac{277}{6} = \dfrac{179}{3} \approx 59{,}67`, "Sustituimos con la fracción, no con el precio redondeado."),
      s(r`46{,}17 > 42 \qquad 59{,}67 < 68`, "Comparamos: con la oferta a la izquierda, el precio sube y la cantidad baja."),
    ],
    answer: "P_A ≈ 46,17 y Q ≈ 59,67; más caro y menos cantidad que con salario 4",
    answerTex: r`P_A \approx 46{,}17;\quad Q \approx 59{,}67`,
  },
  {
    title: "Cuatro variables y un equilibrio",
    level: "medio",
    lesson: 4,
    kind: MERCADO,
    source: HOJA,
    statement: r`En una ciudad, las funciones de un producto son $$Q_d = -2P_A + 2 \cdot \text{renta} - 0{,}2P_C + 2P_B + 3220, \qquad Q_o = P_A - 2 \cdot \text{coste de los factores}.$$ Datos, en unidades monetarias: renta 100, $P_C = 100$, $P_B = 500$ y coste de los factores 50. a) Obtén las curvas y represéntalas. b) Calcula el equilibrio.`,
    steps: [
      s(r`Q_d = -2P_A + 2 \cdot 100 - 0{,}2 \cdot 100 + 2 \cdot 500 + 3220 = 4400 - 2P_A`, "Sustituimos los datos en la demanda.", "a) Curvas"),
      s(r`Q_o = P_A - 2 \cdot 50 = P_A - 100`, "Y el coste en la oferta."),
      s(r`4400 - 2P_A = P_A - 100 \Rightarrow P_A = \dfrac{4500}{3} = 1500`, "Igualamos las dos y despejamos.", "b) Equilibrio"),
      conFigura(s(r`Q = 1500 - 100 = 1400`, "Sustituimos en la oferta, que es la más corta, y lo marcamos en el dibujo.")),
    ],
    answer: "a) Q_d = 4400 − 2P_A y Q_o = P_A − 100; b) P_A = 1500, Q = 1400",
    answerTex: r`Q_d = 4400 - 2P_A;\ Q_o = P_A - 100;\ P_A = 1500;\ Q = 1400`,
  },
  {
    title: "Tres cambios, uno cada vez",
    level: "reto",
    lesson: 5,
    kind: MERCADO,
    source: HOJA,
    statement: r`En un mercado, $$Q_d = -2P_A + 2 \cdot \text{renta} - 0{,}2P_C + 2P_B + 3220, \qquad Q_o = P_A - 2 \cdot \text{coste},$$ con renta 100, $P_C = 100$, $P_B = 500$ y coste 50, el equilibrio es $P_A = 1500$ y $Q = 1400$. Calcula el nuevo equilibrio en cada caso, por separado: a) la renta aumenta en 50; b) $P_B$ se reduce en 50; c) el coste de los factores se reduce en 25.`,
    steps: [
      s(r`Q_d = 4400 + 2 \cdot 50 - 2P_A = 4500 - 2P_A`, "La renta lleva un 2 delante: sumamos 100 a la demanda.", "a) Renta 150"),
      s(r`4500 - 2P_A = P_A - 100 \Rightarrow P_A = \dfrac{4600}{3} \approx 1533{,}33 \qquad Q \approx 1433{,}33`, "Igualamos. Suben el precio y la cantidad."),
      s(r`Q_d = 4400 - 2 \cdot 50 - 2P_A = 4300 - 2P_A`, "P_B también lleva un 2: ahora restamos 100.", "b) P_B = 450"),
      s(r`4300 - 2P_A = P_A - 100 \Rightarrow P_A = \dfrac{4400}{3} \approx 1466{,}67 \qquad Q \approx 1366{,}67`, "Igualamos. Bajan los dos."),
      s(r`Q_o = P_A - 2 \cdot 25 = P_A - 50`, "Ahora cambia la oferta, y la demanda es la del principio.", "c) Coste 25"),
      s(r`4400 - 2P_A = P_A - 50 \Rightarrow P_A = \dfrac{4450}{3} \approx 1483{,}33 \qquad Q \approx 1433{,}33`, "Igualamos. El precio baja y la cantidad sube."),
    ],
    answer: "a) P_A ≈ 1533,33 y Q ≈ 1433,33; b) P_A ≈ 1466,67 y Q ≈ 1366,67; c) P_A ≈ 1483,33 y Q ≈ 1433,33",
    answerTex: r`\begin{array}{l}\text{a)}\ P_A \approx 1533{,}33;\ Q \approx 1433{,}33\\\text{b)}\ P_A \approx 1466{,}67;\ Q \approx 1366{,}67\\\text{c)}\ P_A \approx 1483{,}33;\ Q \approx 1433{,}33\end{array}`,
  },
  {
    title: "¿Sobra o falta a 1600?",
    level: "basico",
    lesson: 4,
    kind: MERCADO,
    source: HOJA,
    statement: r`En un mercado, $Q_d = 4400 - 2P_A$ y $Q_o = P_A - 100$. Halla el exceso de demanda o de oferta si el precio de mercado fuese de 1600 unidades monetarias.`,
    steps: [
      s(r`Q_d = 4400 - 2 \cdot 1600 = 1200`, "Calculamos lo que se pide a ese precio."),
      s(r`Q_o = 1600 - 100 = 1500`, "Y lo que se ofrece."),
      conFigura(s(r`Q_o - Q_d = 1500 - 1200 = 300`, "Restamos. Se ofrece más de lo que se pide: es un exceso de oferta.")),
    ],
    answer: "Exceso de oferta de 300 unidades",
  },
  {
    title: "El Estado fija el precio",
    level: "medio",
    lesson: 4,
    kind: MERCADO,
    source: EXAMEN,
    statement: r`En un mercado, la demanda es $Q_d = 70 - 2P$ y la oferta, $Q_o = -20 + P$. a) Calcula el equilibrio. b) El Estado fija un precio de 25. ¿Qué ocurre y cuántas unidades se venden?`,
    steps: [
      s(r`Q_d = Q_o \Rightarrow 70 - 2P = -20 + P \Rightarrow P = \dfrac{90}{3} = 30`, "Igualamos y despejamos.", "a) Equilibrio"),
      s(r`Q = 70 - 2 \cdot 30 = 10`, "Sustituimos el precio en la demanda."),
      s(r`Q_d = 70 - 2 \cdot 25 = 20 \qquad Q_o = -20 + 25 = 5`, "Calculamos las dos cantidades con el precio fijado.", "b) Precio de 25"),
      conFigura(s(r`Q_d - Q_o = 20 - 5 = 15`, "Se pide más de lo que se ofrece: hay escasez. Solo se venden las 5 que se ofrecen.")),
    ],
    answer: "a) P = 30, Q = 10; b) exceso de demanda de 15 unidades, y se venden 5",
  },
  {
    title: "Leer el equilibrio en una tabla",
    level: "basico",
    lesson: 4,
    kind: MERCADO,
    statement: r`En un mercado, a los precios 2, 4, 6 y 8 € se piden 8, 6, 4 y 2 unidades, y se ofrecen 0, 2, 4 y 6. ¿Cuál es el equilibrio? ¿Qué pasa a 2 € y a 8 €?`,
    steps: [
      s(r`P = 6:\ Q_d = 4 = Q_o`, "Buscamos el precio con las dos cantidades iguales."),
      s(r`P = 2:\ Q_d - Q_o = 8 - 0 = 8`, "A 2 € faltan 8 unidades. Hay escasez, y el precio tiende a subir."),
      s(r`P = 8:\ Q_o - Q_d = 6 - 2 = 4`, "A 8 € sobran 4. Hay excedente, y el precio tiende a bajar."),
    ],
    answer: "Equilibrio: 6 € y 4 unidades; a 2 €, escasez de 8; a 8 €, excedente de 4",
  },
  // ── Qué curva se mueve ──────────────────────────────────────────────────
  {
    title: "Un vuelo barato contra el autobús",
    level: "reto",
    lesson: 5,
    kind: NOTICIAS,
    source: HOJA,
    statement: "Una compañía aérea de bajo coste empieza a volar entre dos ciudades que ya une una línea de autobús. a) ¿Qué ocurrirá con el precio y la cantidad de equilibrio de los billetes de autobús? b) ¿Y si además sube el precio del combustible que usan los autobuses?",
    steps: [
      s(renglones("avión y autobús: sustitutivos"), "Buscamos la relación entre los dos productos: los dos llevan al mismo sitio.", "a) Llega el avión"),
      s(renglones("demanda de autobús: a la izquierda", "P baja; Q baja"), "Parte de los viajeros se pasa al avión. Movemos la demanda y leemos el corte nuevo."),
      s(renglones("combustible: coste", "oferta de autobús: a la izquierda", "P sube; Q baja"), "El combustible es un coste: ahora movemos la oferta.", "b) Sube el combustible"),
      conFigura(s(renglones("Q: baja más", "P: depende de qué efecto sea mayor"), "Juntamos los dos efectos. En la cantidad van en el mismo sentido; en el precio, en contra.")),
    ],
    answer: "a) Bajan el precio y la cantidad; b) la cantidad baja aún más, y el precio puede subir o bajar",
  },
  {
    title: "Cuatro noticias del aceite de oliva",
    level: "medio",
    lesson: 5,
    kind: NOTICIAS,
    statement: "Di qué curva del mercado del aceite de oliva se mueve, hacia dónde y qué pasa con el precio de equilibrio: a) una sequía arruina la cosecha; b) se publica que es muy bueno para la salud; c) baja el precio del aceite de girasol; d) una máquina nueva recoge la aceituna a mitad de coste.",
    steps: [
      s(renglones("oferta a la izquierda: P sube"), "a) Con menos aceituna podemos ofrecer menos a cada precio."),
      s(renglones("demanda a la derecha: P sube"), "b) Cambian los gustos: a cada precio se compra más."),
      s(renglones("demanda a la izquierda: P baja"), "c) El girasol es un sustitutivo y ahora es más barato."),
      s(renglones("oferta a la derecha: P baja"), "d) Mejora la tecnología y bajan los costes."),
    ],
    answer: "a) Oferta, izquierda, P sube; b) demanda, derecha, P sube; c) demanda, izquierda, P baja; d) oferta, derecha, P baja",
  },
  // ── Elegir, agentes y tipos de mercado ──────────────────────────────────
  {
    title: "¿Cuánto cuesta un año de máster?",
    level: "medio",
    lesson: 1,
    kind: CONCEPTOS,
    statement: "Una ingeniera puede hacer un máster de un año, con una matrícula de 3000 €, o trabajar ese año en una de dos empresas: una le paga 18 000 € y la otra, 15 000 €. ¿Cuál es el coste de oportunidad de su tiempo si elige el máster? ¿Y el coste total de hacerlo?",
    steps: [
      s(renglones("descartadas: 18 000 €; 15 000 €"), "Escribimos lo que deja de hacer. En un año solo cabe un trabajo."),
      s(r`\text{coste de oportunidad} = 18\,000\ \text{€}`, "Nos quedamos con la mejor alternativa. No sumamos las dos."),
      s(r`\text{coste total} = \text{matrícula} + \text{coste de oportunidad} = 3000 + 18\,000 = 21\,000\ \text{€}`, "Añadimos lo que sí paga por estudiar."),
    ],
    answer: "Coste de oportunidad: 18 000 €; coste total: 21 000 €",
  },
  {
    title: "Tres operaciones en el flujo circular",
    level: "basico",
    lesson: 2,
    kind: CONCEPTOS,
    statement: "Di en qué mercado se hace cada operación, qué flujo real hay y hacia dónde va el dinero: a) una familia compra una bicicleta en una tienda; b) una fábrica contrata a una soldadora; c) una familia alquila un local a una panadería.",
    steps: [
      s(renglones("mercado de bienes", "bicicleta: empresa a familia", "dinero: familia a empresa"), "a) Se vende un producto terminado, así que estamos en el mercado de bienes."),
      s(renglones("mercado de factores", "trabajo: familia a empresa", "salario: empresa a familia"), "b) Se vende trabajo: pasamos al mercado de factores."),
      s(renglones("mercado de factores", "local: familia a empresa", "alquiler: empresa a familia"), "c) El local sirve para producir pan: también es un factor."),
    ],
    answer: "a) Bienes, el dinero va a la empresa; b) y c) factores, el dinero va a la familia",
  },
  {
    title: "¿Qué tipo de mercado es?",
    level: "basico",
    lesson: 6,
    kind: CONCEPTOS,
    statement: "Di en qué tipo de mercado está cada caso y por qué: a) tres empresas fabrican casi todos los aviones grandes del mundo; b) miles de ganaderos venden leche sin marca a la misma cooperativa; c) en una ciudad hay 200 cafeterías, cada una con su estilo; d) una sola empresa tiene la concesión del tren de cercanías.",
    steps: [
      s(renglones("pocos vendedores: oligopolio"), "a) Contamos tres vendedores, y entrar es carísimo."),
      s(renglones("muchos; producto igual: competencia perfecta"), "b) Nadie distingue la leche de un ganadero de la de otro. Es el que más se acerca a la competencia perfecta."),
      s(renglones("muchos; producto distinto: monopolística"), "c) Son muchas, pero diferenciadas: competencia monopolística."),
      s(renglones("un vendedor; concesión: monopolio"), "d) Hay un solo vendedor, protegido por una barrera legal."),
    ],
    answer: "a) Oligopolio; b) competencia perfecta; c) competencia monopolística; d) monopolio",
  },
  {
    title: "Verdadero o falso: decidir y competir",
    level: "medio",
    lesson: 6,
    kind: CONCEPTOS,
    source: EXAMEN,
    statement: "Verdadero o falso, y por qué: a) lo que define un monopolio es que hay un solo comprador; b) lo que define un monopolio es que hay muchos compradores; c) los consumidores buscan maximizar su utilidad, y los empresarios, su beneficio; d) solo las empresas asumen costes de oportunidad.",
    steps: [
      s(renglones("un solo vendedor: monopolio", "un solo comprador: monopsonio"), "a) Falsa: miramos el lado del vendedor, no el del comprador."),
      s(renglones("competencia perfecta: también muchos"), "b) Falsa: suele haberlos, pero los encontramos en casi todos los mercados. No es lo que lo define."),
      s(renglones("consumidores: utilidad", "empresas: beneficio"), "c) Verdadera: cada agente tiene su objetivo."),
      s(renglones("elegir = renunciar a algo"), "d) Falsa: todo el que elige con recursos escasos renuncia a una alternativa."),
    ],
    answer: "a) F; b) F; c) V; d) F",
  },
  // ── PIB, PNB y valor añadido ────────────────────────────────────────────
  {
    title: "Dos empresas: PIB, PIN, PNB y PNN",
    level: "medio",
    lesson: 7,
    kind: PRODUCTO,
    source: HOJA,
    statement: (
      <>
        <p>En un país solo operan dos empresas: A, nacional, y B, extranjera. Estos son sus datos de un año, en unidades monetarias. Calcula el PIB, el PIN, el PNB y el PNN del país.</p>
        <table style={{ borderCollapse: "collapse", margin: "0.6em 0", fontVariantNumeric: "tabular-nums" }}>
          <thead>
            <tr>
              {["", "Ventas fuera", "Ventas en el país", "Compras fuera", "Compras en el país", "Depreciación fuera", "Depreciación en el país"].map((h) => (
                <th key={h} scope="col" style={{ border: "1px solid #cbd5e1", padding: "0.2em 0.6em", fontWeight: 600 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[["A", 20, 5, 8, 2, 3, 1], ["B", 18, 10, 9, 5, 2, 1]].map((f) => (
              <tr key={f[0]}>{f.map((v, k) => <td key={k} style={{ border: "1px solid #cbd5e1", padding: "0.2em 0.6em", textAlign: "center" }}>{v}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </>
    ),
    steps: [
      s(r`\text{PIB} = \text{VA en el país} = (5 - 2) + (10 - 5) = 8`, "Sumamos el valor añadido dentro del país, de la nacional y de la extranjera."),
      s(r`\text{PIN} = \text{PIB} - D_{\text{en el país}} = 8 - (1 + 1) = 6`, "Restamos la depreciación de las dos en el país."),
      s(r`\text{PNB} = \text{VA de A} = (20 - 8) + (5 - 2) = 15`, "Sumamos el valor añadido de la nacional, dentro y fuera."),
      s(r`\text{PNN} = \text{PNB} - D_{\text{de A}} = 15 - (3 + 1) = 11`, "Restamos la depreciación de A en los dos sitios."),
    ],
    answer: "PIB = 8; PIN = 6; PNB = 15; PNN = 11",
  },
  {
    title: "Del bosque a la mesa",
    level: "basico",
    lesson: 7,
    kind: PRODUCTO,
    statement: "Una empresa forestal vende madera por 200 €. Un aserradero la compra y vende tableros por 500 €. Una fábrica compra los tableros y vende mesas por 1200 €. Calcula el valor añadido de cada empresa y comprueba lo que suman al PIB.",
    steps: [
      s(r`\text{VA} = \text{ventas} - \text{compras}:\quad 200 - 0 = 200\ \text{€}`, "Empezamos por la forestal. Suponemos que no compra nada."),
      s(r`500 - 200 = 300\ \text{€} \qquad 1200 - 500 = 700\ \text{€}`, "Restamos a las otras dos lo que compran."),
      s(r`200 + 300 + 700 = 1200\ \text{€}`, "Sumamos: sale el precio de las mesas, que es el producto final."),
    ],
    answer: "200 €, 300 € y 700 €; en total, 1200 €",
  },
  // ── Paro, inflación y déficits ──────────────────────────────────────────
  {
    title: "La tasa de paro en tres años",
    level: "basico",
    lesson: 8,
    kind: TASAS,
    source: HOJA,
    statement: "Un país tiene 1,5 millones de parados y 10 millones de activos el año 1; 1,5 y 8 millones el año 2, y 1,875 y 10 millones el año 3. Calcula la tasa de paro de cada año y comenta su evolución.",
    steps: [
      s(r`\text{tasa de paro} = \dfrac{\text{parados}}{\text{activos}} \cdot 100 = \dfrac{1{,}5}{10} \cdot 100 = 15\,\%`, "Aplicamos la fórmula al año 1. Los millones se van al dividir."),
      s(r`\dfrac{1{,}5}{8} \cdot 100 = 18{,}75\,\%`, "Año 2: tenemos los mismos parados y menos activos. La tasa sube."),
      s(r`\dfrac{1{,}875}{10} \cdot 100 = 18{,}75\,\%`, "Año 3: suben los parados y los activos en la misma proporción. La tasa no cambia."),
    ],
    answer: "15 %; 18,75 %; 18,75 %. Sube al caer los activos y luego se mantiene, aunque hay 375 000 parados más",
  },
  {
    title: "¿Deflación o desinflación?",
    level: "medio",
    lesson: 8,
    kind: TASAS,
    statement: "El IPC de un país es 120 el primer año, 126 el segundo y 128,52 el tercero. a) Calcula la inflación de cada año. b) ¿Hay deflación el tercer año? c) A una trabajadora le suben el sueldo un 3 % el segundo año. ¿Puede comprar más o menos que antes?",
    steps: [
      s(r`\text{inflación} = \dfrac{\text{IPC}_1 - \text{IPC}_0}{\text{IPC}_0} \cdot 100 = \dfrac{126 - 120}{120} \cdot 100 = 5\,\%`, "Calculamos la variación del segundo año.", "a) Inflación"),
      s(r`\dfrac{128{,}52 - 126}{126} \cdot 100 = 2\,\%`, "En el tercero dividimos entre 126, no entre 120."),
      s(r`2\,\% > 0`, "Los precios siguen subiendo, solo que más despacio. A eso lo llamamos desinflación.", "b) ¿Deflación?"),
      s(r`3\,\% < 5\,\%`, "Comparamos el sueldo con los precios: suben más los precios.", "c) El sueldo"),
    ],
    answer: "a) 5 % y 2 %; b) no, es desinflación; c) menos: pierde poder adquisitivo",
  },
  {
    title: "Radiografía de un país",
    level: "medio",
    lesson: 8,
    kind: TASAS,
    statement: "Un país tiene 40 millones de personas de 16 años o más: 21 millones ocupadas y 4 millones paradas. El Estado gasta 520 mil millones de euros e ingresa 490. El país importa 380 mil millones y exporta 410. Calcula las tasas de actividad y de paro, y di si hay déficit público y déficit comercial.",
    steps: [
      s(r`\text{activos} = \text{ocupados} + \text{parados} = 21 + 4 = 25`, "Sumamos primero los activos, en millones."),
      s(r`\text{actividad} = \dfrac{25}{40} \cdot 100 = 62{,}5\,\% \qquad \text{paro} = \dfrac{4}{25} \cdot 100 = 16\,\%`, "Calculamos las dos tasas: los activos van arriba en una y abajo en la otra."),
      s(r`\text{gastos} - \text{ingresos} = 520 - 490 = 30`, "Restamos las cuentas del Estado: gasta más de lo que ingresa, y hay déficit público."),
      s(r`\text{importaciones} - \text{exportaciones} = 380 - 410 = -30`, "Restamos el comercio con el exterior. Sale negativo: hay superávit comercial."),
    ],
    answer: "Actividad: 62,5 %; paro: 16 %; déficit público de 30 mil millones; superávit comercial de 30 mil millones",
  },
];

// ── Figuras ───────────────────────────────────────────────────────────────

/** Una curva que se desplaza: la primera, continua; la segunda, a trazos y en otro color. */
const Desplaza = ({ c, c2, qMax, pMax, p0, p02, marcasP, marcasQ, label, n, dx, dy }: { c: CurvaQ; c2: CurvaQ; qMax: number; pMax: number; p0: readonly [number, number]; p02: readonly [number, number]; marcasP: number[]; marcasQ: number[]; label: string; n: readonly [string, string]; dx: number; dy: number }) => (
  <Mercado label={label} qMax={qMax} pMax={pMax} marcasP={marcasP} marcasQ={marcasQ}>
    {(e) => (
      <>
        <Linea e={e} c={c} p0={p0[0]} p1={p0[1]} color={CAL.f} n={n[0]} dx={dx} dy={dy} />
        <Linea e={e} c={c2} p0={p02[0]} p1={p02[1]} color={CAL.bad} n={n[1]} dx={dx} dy={dy} />
      </>
    )}
  </Mercado>
);

const DemandaFigure: ExerciseFigure = () => (
  <Desplaza label="La demanda pasa de 152 − 2P a 72 − 2P: se desplaza a la izquierda" c={{ k: 152, m: -2 }} c2={{ k: 72, m: -2 }} qMax={170} pMax={85} p0={[0, 76]} p02={[0, 36]} marcasP={[36, 76]} marcasQ={[72, 152]} n={["a)", "b)"]} dx={34} dy={4} />
);
const OfertaFigure: ExerciseFigure = () => (
  <Desplaza label="La oferta pasa de 4P − 100 a 4P − 125: se desplaza a la izquierda" c={{ k: -100, m: 4 }} c2={{ k: -125, m: 4 }} qMax={150} pMax={75} p0={[25, 58]} p02={[31.25, 64.25]} marcasP={[25, 31.25, 50]} marcasQ={[75, 100]} n={["4", "5"]} dx={14} dy={4} />
);

const D1: CurvaQ = { k: 152, m: -2 };
const D2: CurvaQ = { k: 170, m: -2 };
const O1: CurvaQ = { k: -100, m: 4 };
const SustitutivoFigure: ExerciseFigure = () => {
  const [a, b] = [equilibrio(D1, O1), equilibrio(D2, O1)];
  return (
    <Mercado label="La demanda se desplaza a la derecha: el equilibrio pasa de 42 y 68 a 45 y 80" qMax={150} pMax={70} marcasP={[25]} marcasQ={[a.q, b.q]}>
      {(e) => (
        <>
          <Linea e={e} c={D1} p0={10} p1={68} color={CAL.f} n="D" en={64} dx={-22} dy={16} />
          <Linea e={e} c={D2} p0={12} p1={68} color={CAL.bad} n="D′" en={64} dx={20} dy={0} />
          <Linea e={e} c={O1} p0={25} p1={60} color={CAL.g} n="O" dx={0} dy={-10} />
          <Guias e={e} x={a.q} p={a.p} soloQ />
          <Guias e={e} x={b.q} p={b.p} color={CAL.bad} soloQ />
          <Punto e={e} x={a.q} y={a.p} color={CAL.f} r={6} />
          <Punto e={e} x={b.q} y={b.p} color={CAL.bad} r={6} />
        </>
      )}
    </Mercado>
  );
};

const D3: CurvaQ = { k: 4400, m: -2 };
const O3: CurvaQ = { k: -100, m: 1 };
const CiudadFigure: ExerciseFigure = () => (
  <Mercado label="Demanda 4400 − 2P y oferta P − 100: se cortan en el precio 1500 y la cantidad 1400" qMax={4800} pMax={2700} marcasP={[100, 1500, 2200]} marcasQ={[1400, 4400]}>
    {(e) => (
      <>
        <Linea e={e} c={D3} p0={0} p1={2200} color={CAL.f} n="Demanda" en={500} dx={34} dy={-10} />
        <Linea e={e} c={O3} p0={100} p1={2550} color={CAL.g} n="Oferta" dx={34} dy={4} />
        <Guias e={e} x={1400} p={1500} />
        <Punto e={e} x={1400} y={1500} color={CAL.ok} r={7} />
      </>
    )}
  </Mercado>
);
const SobraFigure: ExerciseFigure = () => (
  <Mercado label="Con el precio 1600 se ofrecen 1500 y se piden 1200: sobran 300" qMax={2300} pMax={2300} marcasP={[1600]} marcasQ={[1200, 1500]}>
    {(e) => (
      <>
        <Linea e={e} c={D3} p0={1080} p1={2200} color={CAL.f} n="Demanda" en={2100} dx={48} dy={0} />
        <Linea e={e} c={O3} p0={100} p1={2200} color={CAL.g} n="Oferta" dx={-4} dy={-10} />
        <Brecha e={e} d={D3} o={O3} p={1600} color={CAL.bad} arriba texto="sobran 300" />
      </>
    )}
  </Mercado>
);
const D4: CurvaQ = { k: 70, m: -2 };
const O4: CurvaQ = { k: -20, m: 1 };
const FijadoFigure: ExerciseFigure = () => (
  <Mercado label="Equilibrio en 30 y 10. Con el precio 25 se piden 20 y se ofrecen 5: faltan 15" qMax={32} pMax={43} marcasP={[20, 25, 30]} marcasQ={[5, 10, 20]}>
    {(e) => (
      <>
        <Linea e={e} c={D4} p0={20} p1={35} color={CAL.f} n="Demanda" en={21} dx={22} dy={-16} />
        <Linea e={e} c={O4} p0={20} p1={42} color={CAL.g} n="Oferta" dx={34} dy={4} />
        <Guias e={e} x={10} p={30} />
        <Punto e={e} x={10} y={30} color={CAL.ok} r={7} />
        <Brecha e={e} d={D4} o={O4} p={25} color={CAL.bad} arriba={false} texto="faltan 15" dx={18} />
      </>
    )}
  </Mercado>
);

const DB: CurvaQ = { k: 120, m: -10 };
const OB: CurvaQ = { k: -30, m: 20 };
const DB2: CurvaQ = { k: 90, m: -10 };
const OB2: CurvaQ = { k: -60, m: 20 };
const AutobusFigure: ExerciseFigure = () => {
  const [a, b, c] = [equilibrio(DB, OB), equilibrio(DB2, OB), equilibrio(DB2, OB2)];
  return (
    <Mercado label="Billetes de autobús: la demanda va a la izquierda y la oferta también. La cantidad baja dos veces" qMax={140} pMax={13} marcasQ={[]}>
      {(e) => (
        <>
          <Linea e={e} c={DB} p0={0} p1={12} color={CAL.f} n="D" en={11} dx={18} dy={-2} />
          <Linea e={e} c={DB2} p0={0} p1={9} color={CAL.p} n="D′" en={0.9} dx={-18} dy={10} />
          <Linea e={e} c={OB} p0={1.5} p1={8} color={CAL.g} n="O" dx={0} dy={-10} />
          <Linea e={e} c={OB2} p0={3} p1={9.5} color={CAL.bad} n="O′" dx={0} dy={-10} />
          {([[a, "1", CAL.f], [b, "2", CAL.p], [c, "3", CAL.bad]] as const).map(([v, n, color]) => (
            <g key={n}>
              <Guias e={e} x={v.q} p={v.p} color={color} soloQ />
              <circle cx={e.X(v.q)} cy={e.Y(v.p)} r={11} fill="#fff" stroke={color} strokeWidth={2} />
              <text x={e.X(v.q)} y={e.Y(v.p) + 6} textAnchor="middle" fontSize={17} fontWeight={700} fill={color}>{n}</text>
            </g>
          ))}
        </>
      )}
    </Mercado>
  );
};

const POR_TITULO: Record<string, ExerciseFigure> = {
  "La curva de demanda con dos rentas": DemandaFigure,
  "La curva de oferta con dos salarios": OfertaFigure,
  "El equilibrio y un sustitutivo más caro": SustitutivoFigure,
  "Cuatro variables y un equilibrio": CiudadFigure,
  "¿Sobra o falta a 1600?": SobraFigure,
  "El Estado fija el precio": FijadoFigure,
  "Un vuelo barato contra el autobús": AutobusFigure,
};

export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => POR_TITULO[e.title] ?? null);

export default function EconomiaEjercicios() {
  return <ExerciseNotebook id="emp1-ejercicios" title="Organización de la actividad económica" level="Empresa; Tema 1" exercises={EXERCISES} figures={FIGURES} />;
}
