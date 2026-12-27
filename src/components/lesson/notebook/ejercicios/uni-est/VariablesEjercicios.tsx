"use client";

import { delLibro } from "../../uni-extra/ejercicios";
import { EJ_EST } from "../../uni-extra/ej-est";
import { CAL } from "../../uni-calc/dibujo";
import { AreaEntre, Curva, Grafica, Rotulo, Segmento } from "../../uni-calc/grafica";
import { BarrasMasa, masasDe } from "../../uni-est/barras";
import { CurvaDist, zonasPorPaso } from "../../uni-est/distribucion";
import { binomial, exponencial, normal, poisson, weibull } from "../../uni-est/distribuciones";
import { ESCALERA, INGRESO } from "../../uni-est/tema3";
import { Escalera } from "../../uni-est/tema3-piezas";
import { T } from "../../uni-inf/dibujo";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { StatementTable } from "../statement-table";

const r = String.raw;
const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });
const f = (tex: string, say: string, part?: string): ExerciseStep => ({ ...s(tex, say, part), fig: { from: 0 } });

export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Ingreso por persona en un polideportivo", level: "basico", lesson: 1, kind: "Variable discreta", source: "Examen final",
    statement: (
      <div>
        <p>Cada usuario de un polideportivo contrata una sola instalación al día. La tabla recoge el precio de cada una y la parte de los usuarios que la elige.</p>
        <StatementTable head={["Tenis", "Pádel", "Natación", "Gimnasio"]} rows={[{ label: "Precio (€)", cells: ["6", "4", "2", "1"] }, { label: "Demanda", cells: ["20 %", "40 %", "30 %", "10 %"] }]} />
        <p>a) Escribe la distribución del ingreso por persona. b) Calcula el ingreso medio y su desviación típica.</p>
      </div>
    ),
    steps: [
      f(r`P(6) = 0{,}2; \quad P(4) = 0{,}4; \quad P(2) = 0{,}3; \quad P(1) = 0{,}1`, "Llamamos X al ingreso por persona. Sus valores son los precios. Las probabilidades suman 1.", "a) Distribución"),
      f(r`E(X) = \sum x_i p_i = 6 \cdot 0{,}2 + 4 \cdot 0{,}4 + 2 \cdot 0{,}3 + 1 \cdot 0{,}1 = 3{,}5\ \text{€}`, "Multiplicamos cada precio por su probabilidad y sumamos.", "b) Media y desviación"),
      s(r`E(X^2) = \sum x_i^2 p_i = 36 \cdot 0{,}2 + 16 \cdot 0{,}4 + 4 \cdot 0{,}3 + 1 \cdot 0{,}1 = 14{,}9`, "Repetimos la cuenta con los precios al cuadrado."),
      s(r`\sigma^2 = E(X^2) - \mu^2 = 14{,}9 - 3{,}5^2 = 2{,}65`, "Restamos el cuadrado de la media."),
      s(r`\sigma = \sqrt{2{,}65} \approx 1{,}6279\ \text{€}`, "Cada persona deja 3,50 € de media, con una desviación típica de 1,63 €."),
    ],
    answer: "Media 3,5 €; desviación típica 1,6279 €",
  },
  {
    title: "De la función de distribución a la tabla", level: "medio", lesson: 1, kind: "Variable discreta", source: "Hoja de problemas",
    statement: "La figura muestra la función de distribución de una variable X que solo toma los valores 0, 1 y 3. Halla la función de probabilidad, la esperanza y la varianza.",
    datos: true,
    steps: [
      s(r`P(X = 0) = F(0) = 0{,}4`, "El primer salto, en 0, mide 0,4."),
      f(r`P(X = 1) = F(1) - F(0) = 0{,}75 - 0{,}4 = 0{,}35`, "En cada valor, la probabilidad es lo que sube la escalera."),
      s(r`P(X = 3) = F(3) - F(1) = 1 - 0{,}75 = 0{,}25`, "Las tres probabilidades suman 1."),
      s(r`E(X) = \sum x_i p_i = 0 \cdot 0{,}4 + 1 \cdot 0{,}35 + 3 \cdot 0{,}25 = 1{,}1`, "Con la tabla hecha, calculamos la media."),
      s(r`E(X^2) = \sum x_i^2 p_i = 0^2 \cdot 0{,}4 + 1^2 \cdot 0{,}35 + 3^2 \cdot 0{,}25 = 2{,}6`, "Elevamos los valores al cuadrado, no las probabilidades."),
      s(r`\sigma^2 = E(X^2) - \mu^2 = 2{,}6 - 1{,}1^2 = 1{,}39`, "La variable tiene media 1,1 y varianza 1,39."),
    ],
    answer: "Probabilidades 0,4; 0,35 y 0,25. Esperanza 1,1 y varianza 1,39",
  },
  {
    title: "¿Qué representa la densidad?", level: "basico", lesson: 2, kind: "Densidad", source: "Examen final",
    statement: "Explica qué representa la función de densidad de una variable aleatoria continua y escribe una de sus propiedades.",
    steps: [
      s(r`P(X = x) = 0`, "En una variable continua, un valor exacto tiene probabilidad 0. Por eso hace falta la densidad: dice cómo se reparte la probabilidad a lo largo del eje."),
      f(r`P(a \le X \le b) = \int_a^b f(x)\, dx`, "La probabilidad de un tramo es el área bajo la densidad. Donde la curva es alta, los valores son más frecuentes."),
      s(r`f(x) \ge 0; \quad \int_{-\infty}^{\infty} f(x)\, dx = 1`, "Propiedades: nunca es negativa y el área total vale 1. Con una basta."),
    ],
    answer: "Reparte la probabilidad en el eje: el área bajo ella entre a y b es la probabilidad de ese tramo. Su área total vale 1.",
  },
  {
    title: "Peticiones con éxito a un servidor", level: "reto", lesson: 2, kind: "Densidad", source: "Hoja de problemas",
    statement: "La proporción diaria de peticiones que un servidor resuelve con éxito tiene densidad $f(x) = cx + d$ entre 0 y 1, y 0 fuera. a) Halla c y d para que la media sea 2/3. b) Calcula la probabilidad de que un día haya más peticiones fallidas que resueltas.",
    steps: [
      s(r`\int_0^1 (cx + d)\, dx = \dfrac{c}{2} + d = 1`, "Primera condición: el área total vale 1.", "a) Constantes"),
      s(r`E(X) = \int_0^1 x(cx + d)\, dx = \dfrac{c}{3} + \dfrac{d}{2} = \dfrac{2}{3}`, "Segunda condición: la media que da el enunciado."),
      s(r`d = 1 - \dfrac{c}{2} \Rightarrow \dfrac{c}{3} + \dfrac{1}{2} - \dfrac{c}{4} = \dfrac{2}{3} \Rightarrow c = 2; \quad d = 0`, "Despejamos d en la primera y sustituimos en la segunda."),
      s(r`f(x) = 2x \ge 0`, "Entre 0 y 1 no es negativa: es una densidad válida."),
      f(r`P(X < 0{,}5) = \int_0^{0{,}5} 2x\, dx = 0{,}5^2 = 0{,}25`, "Hay más fallidas que resueltas cuando la proporción de éxito no llega a la mitad. Pasa el 25 % de los días.", "b) Más fallidas que resueltas"),
    ],
    answer: "c = 2 y d = 0; probabilidad 0,25",
  },
  {
    title: "Cinco usuarios y el pádel", level: "basico", lesson: 3, kind: "Binomial", source: "Examen final",
    statement: "En un polideportivo, el 40 % de los usuarios juega al pádel. Se eligen 5 usuarios al azar. ¿Qué probabilidad hay de que, como mucho, uno juegue al pádel?",
    steps: [
      s(r`X \sim B(5;\, 0{,}4)`, "X cuenta cuántos de los 5 juegan al pádel. Son pruebas independientes y con la misma probabilidad."),
      s(r`P(X \le 1) = P(X = 0) + P(X = 1)`, "«Como mucho uno» es ninguno o uno."),
      s(r`P(X = 0) = \binom{5}{0} \cdot 0{,}4^0 \cdot 0{,}6^5 = 0{,}07776`, "Ninguno: los cinco eligen otra cosa."),
      s(r`P(X = 1) = \binom{5}{1} \cdot 0{,}4^1 \cdot 0{,}6^4 = 5 \cdot 0{,}4 \cdot 0{,}1296 = 0{,}2592`, "Uno: puede ser cualquiera de los cinco."),
      f(r`P(X \le 1) = 0{,}07776 + 0{,}2592 \approx 0{,}3370`, "La probabilidad de que, como mucho, uno juegue al pádel es 0,3370."),
    ],
    answer: "0,3370",
  },
  {
    title: "Reventones en una carrera", level: "medio", lesson: 3, kind: "Binomial", source: "Examen final",
    statement: "En una carrera participan 20 coches de 4 ruedas. Cada neumático revienta antes del minuto 35 con probabilidad 0,0254, sin influir en los demás. ¿Qué probabilidad hay de que haya 2 o más reventones antes de ese minuto?",
    steps: [
      s(r`n = 20 \cdot 4 = 80 \Rightarrow X \sim B(80;\, 0{,}0254)`, "Contamos neumáticos, no coches. Son 80 pruebas independientes con la misma probabilidad."),
      s(r`P(X \ge 2) = 1 - P(X = 0) - P(X = 1)`, "Sumar de 2 a 80 sería eterno. Restamos a 1 los dos casos que no valen."),
      s(r`P(X = 0) = 0{,}9746^{80} \approx 0{,}1277`, "Los 80 neumáticos aguantan."),
      s(r`P(X = 1) = 80 \cdot 0{,}0254 \cdot 0{,}9746^{79} \approx 0{,}2662`, "Revienta uno y aguantan los otros 79. Hay 80 formas de elegir cuál."),
      f(r`P(X \ge 2) \approx 1 - 0{,}1277 - 0{,}2662 = 0{,}6061`, "Habrá 2 o más reventones antes del minuto 35 con probabilidad 0,6061."),
    ],
    answer: "0,6061",
  },
  {
    title: "Tiempo de respuesta de un asistente", level: "basico", lesson: 4, kind: "Normal", source: "Examen final",
    statement: "El tiempo de respuesta de un asistente virtual sigue una normal de media 10 s y desviación típica 0,5 s. Calcula la probabilidad de a) esperar más de 11 s; b) recibir la respuesta antes de 10 s. Datos: $P(Z < 1) = 0{,}841$; $P(Z < 2) = 0{,}977$.",
    steps: [
      s(r`z = \dfrac{x - \mu}{\sigma} = \dfrac{11 - 10}{0{,}5} = 2`, "Tipificamos: 11 s está dos desviaciones por encima de la media.", "a) Más de 11 s"),
      f(r`P(X > 11) = 1 - P(Z < 2) = 1 - 0{,}977 = 0{,}023`, "El dato da la cola izquierda y piden la derecha. Solo el 2,3 % de las respuestas tarda más de 11 s."),
      f(r`P(X < 10) = P(Z < 0) = 0{,}5`, "10 s es la media, y la normal es simétrica: la mitad de las respuestas llega antes.", "b) Antes de 10 s"),
    ],
    answer: "a) 0,023; b) 0,5",
  },
  {
    title: "Piezas dentro de especificación", level: "medio", lesson: 4, kind: "Normal", source: "Hoja de problemas",
    statement: "El diámetro de una pieza sigue una normal de media 20 mm y desviación típica 0,01 mm. Se acepta si está a 0,025 mm o menos de 20,015 mm. ¿Qué porcentaje de piezas se acepta? Datos: $P(Z < 1) = 0{,}8413$; $P(Z < 2{,}5) = 0{,}9938$; $P(Z < 4) \\approx 1$.",
    steps: [
      s(r`20{,}015 - 0{,}025 = 19{,}99; \quad 20{,}015 + 0{,}025 = 20{,}04`, "Escribimos los dos límites. No están centrados en la media de las piezas."),
      s(r`z_1 = \dfrac{19{,}99 - 20}{0{,}01} = -1; \quad z_2 = \dfrac{20{,}04 - 20}{0{,}01} = 4`, "Tipificamos cada límite con la media de las piezas, que es 20."),
      s(r`P(Z < -1) = 1 - P(Z < 1) = 1 - 0{,}8413 = 0{,}1587`, "El límite izquierdo es negativo: usamos la simetría."),
      f(r`P(-1 \le Z \le 4) \approx 1 - 0{,}1587 = 0{,}8413`, "Restamos las acumuladas. Se acepta el 84,13 % de las piezas; las rechazadas son casi todas pequeñas."),
    ],
    answer: "El 84,13 %",
  },
  {
    title: "Riesgo de apagón", level: "medio", lesson: 4, kind: "Normal", source: "Examen final",
    statement: "El consumo eléctrico de una región sigue una normal de media 743 MWh y desviación típica 1 MWh. Se producen 743 MWh, y hay un apagón si el consumo se aparta de lo producido más de un 0,5 %, por arriba o por abajo. Calcula la probabilidad de apagón. Dato: $P(Z < 3{,}715) = 0{,}9999$.",
    steps: [
      s(r`0{,}005 \cdot 743 = 3{,}715\ \text{MWh}`, "Pasamos el 0,5 % a MWh: es lo que puede desviarse el consumo."),
      s(r`z = \dfrac{x - \mu}{\sigma} = \dfrac{(743 + 3{,}715) - 743}{1} = 3{,}715`, "Tipificamos el límite superior. El inferior da lo mismo con signo menos."),
      s(r`P(Z > 3{,}715) = 1 - 0{,}9999 = 0{,}0001`, "Esta es la probabilidad de pasarse por arriba."),
      f(r`P(\text{apagón}) = 2 \cdot 0{,}0001 = 0{,}0002`, "Por simetría, las dos colas valen igual. La probabilidad de apagón es 0,0002: 2 de cada 10 000."),
    ],
    answer: "0,0002",
  },
  {
    title: "Cambio de variable en una normal", level: "basico", lesson: 5, kind: "Combinación lineal y TCL", source: "Examen final",
    statement: "La variable X sigue una normal de media 5 y desviación típica 2. Se define Y = 7 − 3X. Halla la media, la desviación típica y la distribución de Y.",
    steps: [
      s(r`E(Y) = 7 - 3 \cdot E(X) = 7 - 3 \cdot 5 = -8`, "La media sigue la misma cuenta que la variable."),
      s(r`\sigma_Y^2 = (-3)^2 \cdot \sigma_X^2 = 9 \cdot 4 = 36`, "El 7 no influye en la varianza y el −3 sale al cuadrado."),
      s(r`\sigma_Y = \sqrt{36} = 6`, "La desviación es la raíz, siempre positiva."),
      s(r`Y \sim N(-8;\, 6)`, "Al multiplicar una normal por un número y sumarle otro, sigue siendo normal."),
    ],
    answer: "Y es normal de media −8 y desviación típica 6",
    answerTex: r`Y \sim N(-8;\, 6)`,
  },
  {
    title: "Ingreso total de 64 usuarios", level: "reto", lesson: 5, kind: "Combinación lineal y TCL", source: "Examen final",
    statement: "El ingreso por persona de un polideportivo tiene media 3,5 € y desviación típica 1,6279 €. Un día acuden 64 personas, que eligen con independencia. ¿Qué probabilidad hay de ingresar más de 210 €? Datos: $P(Z < 1{,}075) = 0{,}8588$; $P(Z < 1{,}96) = 0{,}975$.",
    steps: [
      s(r`S = X_1 + X_2 + \cdots + X_{64}; \quad n = 64 \ge 30`, "El total es la suma de 64 variables independientes con la misma distribución. Podemos usar el teorema central del límite."),
      s(r`\mu_S = n\mu = 64 \cdot 3{,}5 = 224\ \text{€}`, "Las medias se suman."),
      s(r`\sigma_S = \sigma\sqrt{n} = 1{,}6279 \cdot \sqrt{64} \approx 13{,}023\ \text{€}`, "La desviación se multiplica por la raíz de 64, que es 8."),
      s(r`z = \dfrac{210 - 224}{13{,}023} \approx -1{,}075`, "Tipificamos con los datos del total. Sale negativo porque 210 no llega a la media."),
      f(r`P(S > 210) \approx P(Z > -1{,}075) = P(Z < 1{,}075) = 0{,}8588`, "Por simetría coincide con el dato. Se ingresarán más de 210 € con probabilidad 0,8588."),
    ],
    answer: "0,8588",
  },
  {
    title: "Entre dos preguntas", level: "basico", lesson: 6, kind: "Exponencial", source: "Examen final",
    statement: "El tiempo entre dos preguntas seguidas de un usuario a un asistente es exponencial de media 20 minutos. ¿Qué probabilidad hay de que la siguiente llegue entre 5 y 10 minutos después?",
    steps: [
      s(r`\lambda = \dfrac{1}{\mu} = \dfrac{1}{20} = 0{,}05\ \text{por minuto}`, "El enunciado da la media: el parámetro es su inversa."),
      s(r`P(5 \le T \le 10) = F(10) - F(5) = e^{-0{,}05 \cdot 5} - e^{-0{,}05 \cdot 10}`, "Al restar las acumuladas, los unos se van y queda lo que pasa de 5 menos lo que pasa de 10."),
      f(r`e^{-0{,}25} - e^{-0{,}5} \approx 0{,}7788 - 0{,}6065 = 0{,}1723`, "La siguiente pregunta llegará entre 5 y 10 minutos después con probabilidad 0,1723."),
    ],
    answer: "0,1723",
  },
  {
    title: "Tres preguntas sobre un tiempo", level: "medio", lesson: 6, kind: "Exponencial", source: "Examen final",
    statement: "El tiempo T hasta la siguiente incidencia de un sistema es exponencial de media 22 minutos. Calcula a) la probabilidad de que tarde 10 minutos o menos; b) la de que tarde entre 30 y 60 minutos; c) el tiempo que solo se supera el 10 % de las veces.",
    steps: [
      f(r`P(T \le 10) = 1 - e^{-10/22} \approx 0{,}3653`, "Con media 22, el exponente es el tiempo partido por 22.", "a) 10 minutos o menos"),
      f(r`P(30 \le T \le 60) = e^{-30/22} - e^{-60/22} \approx 0{,}2557 - 0{,}0654 = 0{,}1903`, "Lo que pasa de 30 menos lo que pasa de 60.", "b) Entre 30 y 60"),
      s(r`P(T > t_0) = e^{-t_0/22} = 0{,}1`, "Que se supere el 10 % de las veces significa que la cola derecha vale 0,1.", "c) Tiempo que se supera el 10 %"),
      f(r`-\dfrac{t_0}{22} = \ln 0{,}1 \Rightarrow t_0 = -22 \ln 0{,}1 \approx 50{,}66\ \text{min}`, "Tomamos logaritmos y despejamos. Solo el 10 % de las veces se tarda más de 50,66 minutos."),
    ],
    answer: "a) 0,3653; b) 0,1903; c) 50,66 min",
  },
  {
    title: "Garantía de un componente", level: "medio", lesson: 6, kind: "Exponencial", source: "Hoja de problemas",
    statement: "La vida de un componente es exponencial de media 7 años. a) ¿Qué porcentaje dura más de 14 años? b) Si falla dentro de la garantía, se devuelve el dinero. ¿Cuántos años de garantía se pueden ofrecer para devolverlo, como mucho, en el 30 % de los casos?",
    steps: [
      f(r`P(T > 14) = e^{-14/7} = e^{-2} \approx 0{,}1353`, "Más de 14 años es la cola derecha. Dura tanto el 13,53 % de los componentes.", "a) Más de 14 años"),
      s(r`P(T \le g) = 1 - e^{-g/7} = 0{,}3`, "Llamamos g a la garantía. Se devuelve el dinero si falla antes de g.", "b) Garantía"),
      s(r`e^{-g/7} = 0{,}7 \Rightarrow -\dfrac{g}{7} = \ln 0{,}7`, "Dejamos sola la exponencial y tomamos logaritmos."),
      f(r`g = -7 \ln 0{,}7 \approx 2{,}50\ \text{años}`, "Con unos dos años y medio de garantía se devuelve el dinero en el 30 % de los casos."),
    ],
    answer: "a) 13,53 %; b) unos 2,5 años",
  },
  {
    title: "Ruido que mide un sensor", level: "medio", lesson: 6, kind: "Exponencial", source: "Hoja de problemas",
    statement: "Un sensor mide un nivel de ruido con densidad $f(x) = k e^{-kx}$ para x > 0. El nivel medio es 26,3. a) Halla k. b) El ruido es dañino si pasa de 60. ¿Con qué probabilidad ocurre?",
    steps: [
      s(r`E(X) = \dfrac{1}{k} = 26{,}3`, "La densidad es la de una exponencial de parámetro k. Su media es la inversa de k.", "a) Constante"),
      s(r`k = \dfrac{1}{26{,}3} \approx 0{,}0380`, "Despejamos k."),
      f(r`P(X > 60) = e^{-60/26{,}3} \approx 0{,}1021`, "Es la cola derecha. El ruido es dañino el 10,21 % de las veces.", "b) Ruido dañino"),
    ],
    answer: "a) 0,038; b) 0,1021",
  },
  {
    title: "Preguntas en 40 minutos", level: "medio", lesson: 7, kind: "Poisson", source: "Examen final",
    statement: "El tiempo entre dos preguntas seguidas de un usuario es exponencial de media 20 minutos. a) ¿Cuántas preguntas se esperan en 40 minutos? b) ¿Qué probabilidad hay de que haga al menos dos en ese tiempo?",
    steps: [
      s(r`\lambda = \dfrac{t}{\mu} = \dfrac{40}{20} = 2\ \text{preguntas}`, "Si hay una cada 20 minutos, en 40 se esperan dos.", "a) Media en 40 minutos"),
      s(r`N \sim \text{Poisson}(2) \Rightarrow P(N \ge 2) = 1 - P(N = 0) - P(N = 1)`, "Ahora contamos preguntas en un intervalo: es una Poisson. Usamos el complementario.", "b) Al menos dos"),
      s(r`P(N = 0) = e^{-2}; \quad P(N = 1) = 2 e^{-2}`, "Sustituimos 0 y 1 en la fórmula."),
      f(r`P(N \ge 2) = 1 - 3 e^{-2} \approx 0{,}5940`, "Hará al menos dos preguntas en 40 minutos con probabilidad 0,5940."),
    ],
    answer: "a) 2 preguntas; b) 0,5940",
  },
  {
    title: "Oscilaciones de la red eléctrica", level: "medio", lesson: 7, kind: "Poisson", source: "Examen final",
    statement: "El tiempo entre dos oscilaciones seguidas de una red eléctrica es exponencial de media 5 minutos. Calcula la probabilidad de que a) pasen 4 minutos o menos entre dos oscilaciones; b) haya 3 o más oscilaciones en 40 minutos.",
    steps: [
      f(r`P(T \le 4) = 1 - e^{-4/5} = 1 - e^{-0{,}8} \approx 0{,}5507`, "Preguntan por un tiempo: exponencial con parámetro 1/5.", "a) 4 minutos o menos"),
      s(r`\lambda = \dfrac{t}{\mu} = \dfrac{40}{5} = 8\ \text{oscilaciones}`, "Ahora preguntan por un número de sucesos: Poisson. Calculamos su media en 40 minutos.", "b) 3 o más en 40 minutos"),
      s(r`P(N \ge 3) = 1 - e^{-8}\left(1 + 8 + \dfrac{8^2}{2}\right)`, "Restamos a 1 los casos 0, 1 y 2, con la exponencial como factor común."),
      f(r`P(N \ge 3) = 1 - 41 e^{-8} \approx 0{,}9862`, "Es casi seguro que haya 3 o más oscilaciones en 40 minutos: 0,9862."),
    ],
    answer: "a) 0,5507; b) 0,9862",
  },
  {
    title: "Duración de un neumático", level: "medio", lesson: 8, kind: "Weibull", source: "Examen final",
    statement: "La duración en minutos de un neumático de competición sigue una Weibull de forma 2,1 y escala 200. a) Calcula la probabilidad de que reviente antes del minuto 35. b) Halla la tasa de fallo h(t). c) ¿Los neumáticos se degradan, mejoran o no cambian con el uso?",
    steps: [
      s(r`\left(\dfrac{t}{\lambda}\right)^k = \left(\dfrac{35}{200}\right)^{2{,}1} = 0{,}175^{2{,}1} \approx 0{,}02573`, "Empezamos por el exponente: primero dividimos y luego elevamos.", "a) Antes del minuto 35"),
      f(r`F(35) = 1 - e^{-0{,}02573} \approx 0{,}0254`, "Revienta antes del minuto 35 el 2,54 % de los neumáticos."),
      s(r`h(t) = \dfrac{k}{\lambda}\left(\dfrac{t}{\lambda}\right)^{k - 1} = \dfrac{2{,}1}{200}\left(\dfrac{t}{200}\right)^{1{,}1}`, "La tasa de fallo es la densidad partida por la fiabilidad. Las exponenciales se van.", "b) Tasa de fallo"),
      s(r`k = 2{,}1 > 1 \Rightarrow h(t)\ \text{crece}`, "El exponente de t es positivo, así que el riesgo aumenta con el tiempo: los neumáticos se degradan.", "c) ¿Se degradan?"),
    ],
    answer: "a) 0,0254; b) tasa creciente; c) se degradan",
    answerTex: r`F(35) \approx 0{,}0254; \quad h(t) = 0{,}0105\left(\dfrac{t}{200}\right)^{1{,}1}`,
  },
  ...delLibro(EJ_EST, "est3-ejercicios"),
];

function IngresoFigure({ beat }: { beat: number }) {
  return (
    <BarrasMasa label="Distribución del ingreso por persona" masas={INGRESO} decimales={1} eje="ingreso (€)">
      {({ X, base }) => beat >= 2 && (
        <>
          <polygon points={`${X(3.5)},${base + 1} ${X(3.5) - 11},${base + 20} ${X(3.5) + 11},${base + 20}`} fill={CAL.p} />
          <T x={X(3.5)} y={base + 47} size={19} bold color={CAL.p}>media 3,5</T>
        </>
      )}
    </BarrasMasa>
  );
}

function EscaleraFigure({ beat }: { beat: number }) {
  return <Escalera masas={ESCALERA} saltos={beat >= 1} label="Función de distribución: vale 0,4 desde 0, 0,75 desde 1 y 1 desde 3" />;
}

const DENSIDAD = weibull(2.4, 5);
function DensidadFigure() {
  return <CurvaDist label="El área bajo la densidad entre a y b es la probabilidad de ese tramo" dist={DENSIDAD} variable="x" zona={{ tipo: "centro", a: 3, b: 5.5 }} texto="área = P(a ≤ X ≤ b)" xMarcas={[{ v: 3, label: "a" }, { v: 5.5, label: "b" }]} />;
}

function ServidorFigure() {
  const g = (x: number) => (x >= 0 && x <= 1 ? 2 * x : NaN);
  return (
    <Grafica label="Densidad f(x) = 2x entre 0 y 1 con el área hasta 0,5" vista={{ xMin: -0.1, xMax: 1.2, yMin: 0, yMax: 2.3 }} xMarcas={[{ v: 0.5, label: "0,5" }, { v: 1, label: "1" }]} yMarcas={[{ v: 1, label: "1" }, { v: 2, label: "2" }]} yLabel="f(x)" sinCuadricula>
      {(e) => (
        <>
          <AreaEntre e={e} f={g} a={0} b={0.5} opacity={0.3} />
          <Curva e={e} f={g} from={0} to={1} width={3.4} />
          <Segmento e={e} a={[0.5, 0]} b={[0.5, 1]} width={2} color={CAL.f} />
          <Segmento e={e} a={[1, 0]} b={[1, 2]} width={1.6} color={CAL.f} dashed />
          <Rotulo e={e} x={0.36} y={0.22} size={19} bold color={CAL.f}>0,25</Rotulo>
          <Rotulo e={e} x={0.66} y={1.6} size={20} bold anchor="end" color={CAL.f}>f(x) = 2x</Rotulo>
        </>
      )}
    </Grafica>
  );
}

function PadelFigure() {
  return <BarrasMasa label="Binomial de 5 pruebas con probabilidad 0,4: se suman 0 y 1" masas={masasDe(binomial(5, 0.4), 0, 5)} sel={[0, 1]} eje="juegan al pádel" lectura />;
}

function ReventonesFigure() {
  return <BarrasMasa label="Binomial de 80 pruebas con probabilidad 0,0254: se restan 0 y 1" masas={masasDe(binomial(80, 0.0254), 0, 7)} sel={[0, 1]} color={CAL.g} eje="reventones" texto="0 y 1 se restan: 1 − 0,3939" />;
}

const EXP5 = exponencial(1 / 5);
function OscilacionesFigure({ beat }: { beat: number }) {
  if (beat < 2) return <CurvaDist label="Exponencial de media 5 minutos con el área hasta 4" dist={EXP5} variable="T" zona={beat >= 1 ? { tipo: "izquierda", x: 4 } : undefined} />;
  return <BarrasMasa label="Poisson de media 8: se restan 0, 1 y 2" masas={masasDe(poisson(8), 0, 14)} sel={[0, 1, 2]} color={CAL.g} valores={false} eje="oscilaciones" texto="0, 1 y 2 se restan" />;
}

function PreguntasFigure() {
  return <BarrasMasa label="Poisson de media 2: se restan 0 y 1" masas={masasDe(poisson(2), 0, 7)} sel={[0, 1]} color={CAL.g} eje="preguntas" texto="0 y 1 se restan: 1 − 0,406" />;
}

const DIBUJOS: Record<string, ExerciseFigure> = {
  "Ingreso por persona en un polideportivo": IngresoFigure,
  "De la función de distribución a la tabla": EscaleraFigure,
  "¿Qué representa la densidad?": DensidadFigure,
  "Peticiones con éxito a un servidor": ServidorFigure,
  "Cinco usuarios y el pádel": PadelFigure,
  "Reventones en una carrera": ReventonesFigure,
  "Tiempo de respuesta de un asistente": zonasPorPaso({ label: "Normal de media 10 y desviación 0,5", dist: normal(10, 0.5) }, [{ desde: 0 }, { desde: 2, zona: { tipo: "derecha", x: 11 }, texto: "P(X > 11) ≈ 0,023" }, { desde: 3, zona: { tipo: "izquierda", x: 10 } }]),
  "Piezas dentro de especificación": zonasPorPaso({ label: "Normal de media 20 y desviación 0,01 entre 19,99 y 20,04", dist: normal(20, 0.01), hasta: 20.045, xMarcas: [19.97, 19.99, 20.01, 20.04].map((v) => ({ v, label: String(v).replace(".", ",") })) }, [{ desde: 0 }, { desde: 4, zona: { tipo: "centro", a: 19.99, b: 20.04 }, texto: "se acepta el 84,13 %" }]),
  "Riesgo de apagón": zonasPorPaso({ label: "Normal de media 743 y desviación 1 con las dos colas de apagón", dist: normal(743, 1), desde: 738.4, hasta: 747.6, xMarcas: [739.285, 743, 746.715].map((v) => ({ v, label: String(v).replace(".", ",") })) }, [{ desde: 0 }, { desde: 4, zona: { tipo: "colas", a: 739.285, b: 746.715 }, texto: "apagón: 0,0002" }]),
  "Ingreso total de 64 usuarios": zonasPorPaso({ label: "Normal del ingreso total, de media 224 y desviación 13,02, por encima de 210", dist: normal(224, 13.023), variable: "S", xMarcas: [185, 210, 224, 250].map((v) => ({ v, label: String(v) })) }, [{ desde: 0 }, { desde: 5, zona: { tipo: "derecha", x: 210 }, texto: "P(S > 210) ≈ 0,8588" }]),
  "Entre dos preguntas": zonasPorPaso({ label: "Exponencial de media 20 minutos entre 5 y 10", dist: exponencial(0.05), variable: "T", hasta: 80 }, [{ desde: 0 }, { desde: 3, zona: { tipo: "centro", a: 5, b: 10 } }]),
  "Tres preguntas sobre un tiempo": zonasPorPaso({ label: "Exponencial de media 22 minutos", dist: exponencial(1 / 22), variable: "T", hasta: 100 }, [
    { desde: 0 }, { desde: 1, zona: { tipo: "izquierda", x: 10 } }, { desde: 2, zona: { tipo: "centro", a: 30, b: 60 } }, { desde: 4, zona: { tipo: "derecha", x: 50.657 }, texto: "a la derecha de 50,66 queda 0,1" }]),
  "Garantía de un componente": zonasPorPaso({ label: "Exponencial de media 7 años", dist: exponencial(1 / 7), variable: "T", hasta: 32 }, [{ desde: 0 }, { desde: 1, zona: { tipo: "derecha", x: 14 } }, { desde: 4, zona: { tipo: "izquierda", x: 2.4967 }, texto: "antes de 2,5 años falla el 30 %" }]),
  "Ruido que mide un sensor": zonasPorPaso({ label: "Exponencial de media 26,3 por encima de 60", dist: exponencial(1 / 26.3), hasta: 120 }, [{ desde: 0 }, { desde: 3, zona: { tipo: "derecha", x: 60 } }]),
  "Preguntas en 40 minutos": PreguntasFigure,
  "Oscilaciones de la red eléctrica": OscilacionesFigure,
  "Duración de un neumático": zonasPorPaso({ label: "Weibull de forma 2,1 y escala 200 con el área hasta 35", dist: weibull(2.1, 200), variable: "T" }, [{ desde: 0 }, { desde: 2, zona: { tipo: "izquierda", x: 35 } }]),
};

export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => DIBUJOS[e.title] ?? null);

export default function VariablesEjercicios() {
  return <ExerciseNotebook id="est3-ejercicios" title="Variables aleatorias y distribuciones" level="Estadística; Tema 3" exercises={EXERCISES} figures={FIGURES} />;
}
