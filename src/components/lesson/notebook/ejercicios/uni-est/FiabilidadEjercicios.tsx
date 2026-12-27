"use client";

import { delLibro } from "../../uni-extra/ejercicios";
import { EJ_EST } from "../../uni-extra/ej-est";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { CAL } from "../../uni-calc/dibujo";
import { Curva, Grafica, Punto, Rotulo } from "../../uni-calc/grafica";
import { Tx } from "../../uni-alg/hojas";
import { Hoja } from "../../uni-alg/matriz";
import { b, Bloques, paralelo, serie, type Sistema } from "../../uni-est/bloques";

const r = String.raw;
const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });

export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Vida de un rodamiento", level: "basico", lesson: 1, kind: "Fiabilidad y tasa de fallo", source: "Hoja de problemas",
    statement: "La vida de un rodamiento, en horas, sigue una Weibull de forma $k = 0{,}5$ y escala $\\lambda = 5000$. Halla su fiabilidad a las 6000 horas y di si el rodamiento se degrada con el uso.",
    steps: [
      s(r`R(t) = 1 - F(t) = e^{-(t/\lambda)^{k}}`, "En la Weibull, lo que queda por encima de t es una sola exponencial.", "a) Fiabilidad"),
      s(r`R(6000) = e^{-(6000/5000)^{0{,}5}} = e^{-1{,}0954} \approx 0{,}3344`, "Sustituimos t, k y λ: un tercio de los rodamientos supera las 6000 horas."),
      s(r`h(t) = \dfrac{k}{\lambda}\left(\dfrac{t}{\lambda}\right)^{k-1}; \quad k - 1 = -0{,}5 < 0`, "Como k es menor que 1, la tasa de fallo decrece: no se degrada, falla sobre todo al principio.", "b) ¿Se degrada?"),
    ],
    answer: "R(6000) = 0,3344; no se degrada",
    answerTex: r`R(6000) \approx 0{,}3344 ; \quad k < 1`,
  },
  {
    title: "Tasa de fallo que crece", level: "medio", lesson: 1, kind: "Fiabilidad y tasa de fallo",
    statement: "El tiempo, en años, hasta que aparece una avería sigue una Weibull con $k = 2{,}5$ y $\\lambda = 5$. Calcula la tasa de fallo a los 2 y a los 8 años. ¿Es más probable que falle un equipo joven o uno viejo que sigue funcionando?",
    steps: [
      s(r`h(t) = \dfrac{k}{\lambda}\left(\dfrac{t}{\lambda}\right)^{k-1} = \dfrac{2{,}5}{5}\left(\dfrac{t}{5}\right)^{1{,}5}`, "Escribimos la tasa de fallo de la Weibull con sus dos parámetros.", "a) Tasa de fallo"),
      { ...s(r`h(2) = 0{,}5 \cdot 0{,}4^{1{,}5} \approx 0{,}1265`, "A los 2 años el riesgo es bajo."), fig: { from: 0 } },
      { ...s(r`h(8) = 0{,}5 \cdot 1{,}6^{1{,}5} \approx 1{,}0119`, "A los 8 años es unas ocho veces mayor."), fig: { from: 2 } },
      s(r`k = 2{,}5 > 1 \Rightarrow h(t) \uparrow`, "La tasa crece: el riesgo de fallar es mayor en el equipo viejo, porque se desgasta.", "b) Conclusión"),
    ],
    answer: "h(2) = 0,1265; h(8) = 1,0119; falla más el viejo",
    answerTex: r`h(2) \approx 0{,}1265 ; \quad h(8) \approx 1{,}0119`,
  },
  {
    title: "Doce piezas en una máquina", level: "basico", lesson: 2, kind: "Sistemas en serie", source: "Hoja de problemas",
    statement: "Una máquina tiene 12 componentes independientes y se para si falla cualquiera. La vida de cada uno es exponencial de media 500 horas. Todos se cambian cada 200 horas. ¿Qué probabilidad hay de que la máquina falle entre dos cambios?",
    steps: [
      s(r`R_i(200) = e^{-t/\mu} = e^{-200/500} = e^{-0{,}4} \approx 0{,}6703`, "Fiabilidad de una pieza durante las 200 horas."),
      s(r`R_S = R_i^{12} = e^{-12 \cdot 0{,}4} = e^{-4{,}8} \approx 0{,}0082`, "Si falla cualquiera se para: es una serie de 12."),
      s(r`P(\text{falla}) = 1 - R_S = 1 - 0{,}0082 = 0{,}9918`, "Es casi seguro que la máquina falla antes del cambio."),
    ],
    answer: "0,9918",
  },
  {
    title: "Dos exponenciales y una normal", level: "medio", lesson: 2, kind: "Sistemas en serie", source: "Hoja de problemas",
    statement: "Un equipo necesita tres componentes independientes. $C_1$ y $C_2$ tienen vida exponencial de media 28 000 horas; la de $C_3$ es normal de media 3000 horas y desviación 200. Halla la probabilidad de que $C_1$ supere las 3000 horas y la fiabilidad del equipo en ese instante.",
    datos: true,
    steps: [
      s(r`R_1(3000) = e^{-3000/28\,000} \approx 0{,}8984`, "Exponencial: el parámetro es la inversa de la media.", "a) Componente 1"),
      { ...s(r`R_3(3000) = P(T_3 > 3000) = 0{,}5`, "En una normal, por encima de la media queda la mitad.", "b) Equipo"), fig: { from: 0 } },
      { ...s(r`R_S = R_1 \cdot R_2 \cdot R_3 = 0{,}8984 \cdot 0{,}8984 \cdot 0{,}5 \approx 0{,}4036`, "Hacen falta los tres: el equipo llega a 3000 horas unas 4 veces de cada 10."), fig: { from: 2 } },
    ],
    answer: "R_1 = 0,8984; equipo 0,4036",
    answerTex: r`R_1 \approx 0{,}8984 ; \quad R_S \approx 0{,}4036`,
  },
  {
    title: "Cuántas copias hacen falta", level: "medio", lesson: 3, kind: "Sistemas en paralelo", source: "Hoja de problemas",
    statement: "Se ponen componentes iguales en paralelo, con redundancia activa e independientes. La vida de cada uno es exponencial de media 4 años. ¿Cuántos hacen falta como mínimo para que la fiabilidad a los 9 años sea al menos 0,706?",
    steps: [
      s(r`R(9) = e^{-9/4} = e^{-2{,}25} \approx 0{,}1054`, "Fiabilidad de un solo componente a los 9 años."),
      s(r`R_P = 1 - (1 - 0{,}1054)^n = 1 - 0{,}8946^n \ge 0{,}706`, "En paralelo: uno menos que fallen todos."),
      s(r`0{,}8946^n \le 0{,}294 \Rightarrow n \ge \dfrac{\ln 0{,}294}{\ln 0{,}8946} \approx 10{,}99`, "Tomamos logaritmos; el sentido cambia al dividir por un número negativo."),
      s(r`n = 11`, "Redondeamos hacia arriba: hacen falta al menos 11 componentes."),
    ],
    answer: "11 componentes",
  },
  {
    title: "Bombas y depuradora", level: "medio", lesson: 4, kind: "Sistemas mixtos", source: "Hoja de problemas",
    statement: "El agua va de un pozo a un depósito así: dos bombas en paralelo, una depuradora y otras dos bombas en paralelo. Las vidas son exponenciales independientes: media de 20 000 horas la depuradora y de 30 000 cada bomba. Halla la probabilidad de que dure más de 20 000 horas la depuradora, una bomba y el sistema completo.",
    steps: [
      s(r`R_D = e^{-20/20} = e^{-1} \approx 0{,}3679`, "Medimos el tiempo en miles de horas.", "a) Depuradora"),
      s(r`R_B = e^{-20/30} \approx 0{,}5134`, "Una bomba, con media 30.", "b) Bomba"),
      { ...s(r`R_{par} = 1 - (1 - 0{,}5134)^2 \approx 0{,}7632`, "Cada pareja de bombas está en paralelo.", "c) Sistema"), fig: { from: 0 } },
      { ...s(r`R_S = R_{par} \cdot R_D \cdot R_{par} = 0{,}7632^2 \cdot 0{,}3679 \approx 0{,}2143`, "La pareja, la depuradora y la otra pareja van en serie: el sistema dura más de 20 000 horas con probabilidad 0,2143."), fig: { from: 3 } },
    ],
    answer: "0,3679; 0,5134; sistema 0,2143",
    answerTex: r`R_D \approx 0{,}3679 ; \quad R_B \approx 0{,}5134 ; \quad R_S \approx 0{,}2143`,
  },
  {
    title: "Motor con encendido duplicado", level: "medio", lesson: 4, kind: "Sistemas mixtos", source: "Examen final",
    statement: "Un motor rinde bien si funcionan el encendido (dos componentes, de fiabilidad 0,99 y 0,995) y la inyección (tres, de 0,999; 0,98 y 0,99). Cada subsistema necesita todos los suyos y todo es independiente. a) Dibuja el diagrama y halla la fiabilidad. b) Se duplica el encendido entero (basta una copia): halla la nueva fiabilidad. c) Con el motor de b), ¿cuál es si una copia del encendido funciona y la otra falla? ¿Y si falla el tercer componente de la inyección?",
    datos: true,
    steps: [
      { ...s(r`R_E = 0{,}99 \cdot 0{,}995 = 0{,}98505`, "El encendido es una serie de dos.", "a) Sin duplicar"), fig: { from: 0 } },
      s(r`R_I = 0{,}999 \cdot 0{,}98 \cdot 0{,}99 \approx 0{,}9692`, "La inyección es una serie de tres."),
      s(r`R_S = R_E \cdot R_I = 0{,}98505 \cdot 0{,}96923 \approx 0{,}9547`, "Los dos subsistemas van en serie."),
      { ...s(r`R_{2E} = 1 - (1 - 0{,}98505)^2 \approx 0{,}99978`, "Las dos copias del encendido van en paralelo.", "b) Duplicado"), fig: { from: 3 } },
      s(r`R_S = R_{2E} \cdot R_I = 0{,}99978 \cdot 0{,}96923 \approx 0{,}9690`, "La duplicación sube la fiabilidad de 0,9547 a 0,9690."),
      { ...s(r`R_{2E} = 1 \Rightarrow R = R_I \approx 0{,}9692`, "Con una copia funcionando seguro, el encendido ya no falla.", "c) Sabiendo el estado"), fig: { from: 5 } },
      { ...s(r`R_{I_3} = 0 \Rightarrow R = 0`, "El tercer componente de inyección está en serie: si falla, el motor no rinde."), fig: { from: 6 } },
    ],
    answer: "0,9547; 0,9690; 0,9692; 0",
    answerTex: r`0{,}9547 ; \quad 0{,}9690 ; \quad 0{,}9692 ; \quad 0`,
  },
  {
    title: "Cuatro cámaras de control", level: "reto", lesson: 4, kind: "Sistemas mixtos", source: "Examen final",
    statement: "Cuatro cámaras independientes revisan una pieza. Detectan defecto con probabilidad 0,07 las cámaras 1 y 3; 0,005 la 2, y 0,01 la 4. La pieza pasa como buena (suceso F) si se cumple al menos una condición: ni la 1 ni la 2 ven defecto, no lo ve la 3 o no lo ve la 4. a) Dibuja el diagrama y escribe F con sucesos. b) ¿Es P(F) mayor que la probabilidad de que cada cámara, por separado, no vea defecto? c) Halla P(F). d) ¿Cuánto vale si las cámaras 2 y 3 no vieron defecto?",
    datos: true,
    steps: [
      { ...s(r`F = (F_1 \cap F_2) \cup F_3 \cup F_4`, "Cada bloque es «la cámara no ve defecto»: 1 y 2 van en serie, y esa rama en paralelo con 3 y 4.", "a) Diagrama"), fig: { from: 0 } },
      s(r`P(F) = P\left((F_1 \cap F_2) \cup F_3 \cup F_4\right) \ge P(F_3), \ P(F_4), \ P(F_1 \cap F_2)`, "Una unión no es menos probable que sus partes: la 3, la 4 y la rama 1-2. La 1 y la 2 sueltas se comparan en c).", "b) Comparación"),
      s(r`P(F_1) = 0{,}93 ; \quad P(F_2) = 0{,}995 ; \quad P(F_3) = 0{,}93 ; \quad P(F_4) = 0{,}99`, "No ver defecto es el complementario de detectarlo.", "c) Probabilidad"),
      s(r`P(F_1 \cap F_2) = 0{,}93 \cdot 0{,}995 = 0{,}92535`, "La rama en serie se multiplica."),
      s(r`P(F) = 1 - (1 - 0{,}92535) \cdot 0{,}07 \cdot 0{,}01 \approx 0{,}999948`, "Uno menos que fallen las tres ramas. Es mayor que las cuatro probabilidades, así que la respuesta a b) es sí."),
      { ...s(r`P(F \mid F_2 \cap F_3) = 1`, "La cámara 3 sola ya basta: si no ve defecto, la pieza pasa seguro.", "d) Sabiendo dos cámaras"), fig: { from: 5 } },
    ],
    answer: "sí; 0,999948; 1",
    answerTex: r`P(F) \approx 0{,}999948 ; \quad P(F \mid F_2 \cap F_3) = 1`,
  },
  {
    title: "Una obra con dos caminos", level: "medio", lesson: 5, kind: "Componentes con distribución", source: "Hoja de problemas",
    statement: "Para ir de A a B se construyen a la vez tres tramos, que dan dos caminos: el 1 y el 2 (hacen falta los dos) o el 3 solo. Las duraciones, en meses, son exponenciales independientes de parámetros 1/10, 1/5 y 1/12. Halla la probabilidad de que tarden más de 12 meses: a) el tramo 3; b) el camino 1-2; c) la apertura del primer camino.",
    datos: true,
    steps: [
      s(r`P(T_3 > 12) = e^{-12/12} = e^{-1} \approx 0{,}3679`, "Exponencial de parámetro 1/12.", "a) Tramo 3"),
      s(r`F_1 = 1 - e^{-1{,}2} \approx 0{,}6988 ; \quad F_2 = 1 - e^{-2{,}4} \approx 0{,}9093`, "Probabilidad de que cada tramo esté terminado en 12 meses.", "b) Camino 1-2"),
      { ...s(r`P(\text{1-2} > 12) = 1 - F_1 \cdot F_2 = 1 - 0{,}6988 \cdot 0{,}9093 \approx 0{,}3646`, "El camino está listo solo si lo están los dos tramos."), fig: { from: 0 } },
      { ...s(r`P(\text{ninguno}) = 0{,}3646 \cdot 0{,}3679 \approx 0{,}1341`, "Tardan más de 12 meses en abrir solo si fallan los dos caminos: ocurre con probabilidad 0,1341.", "c) Algún camino"), fig: { from: 3 } },
    ],
    answer: "0,3679; 0,3646; 0,1341",
  },
  {
    title: "Tren o autobús de reserva", level: "reto", lesson: 5, kind: "Componentes con distribución", source: "Examen final",
    statement: "Se puede llegar en tren o, si falla, en autobús. El tren necesita al menos uno de dos frenos (redundancia activa), la comunicación, la catenaria y un sistema auxiliar. Vidas en horas, independientes: cada freno, exponencial de parámetro 1/5; comunicación, exponencial de media 7; catenaria, exponencial de parámetro 1/10; auxiliar, Weibull con $k = 2$ y $\\lambda = 8$; autobús, exponencial de parámetro 1/8. El tren tarda 3 horas y el autobús, 4. a) Diagrama. b) Fiabilidad en función de las de los componentes. c) Probabilidad de llegar. d) ¿Y si han robado el cable (no hay catenaria ni auxiliar)?",
    datos: true,
    steps: [
      { ...s(r`R = 1 - (1 - R_T)(1 - R_B)`, "Tren y autobús van en paralelo; dentro del tren, los frenos en paralelo y lo demás en serie.", "a) y b) Diagrama"), fig: { from: 0 } },
      s(r`R_T = \left[1 - (1 - R_f)^2\right] R_{com} \cdot R_{cat} \cdot R_{aux}`, "Escribimos el tren por bloques."),
      s(r`R_f = e^{-3/5} \approx 0{,}5488 ; \quad R_{com} = e^{-3/7} \approx 0{,}6514`, "Cada pieza del tren se evalúa a las 3 horas.", "c) Llegar"),
      s(r`R_{cat} = e^{-3/10} \approx 0{,}7408 ; \quad R_{aux} = e^{-(3/8)^2} \approx 0{,}8688`, "La auxiliar es Weibull: se eleva 3/8 al cuadrado."),
      s(r`R_T = 0{,}7964 \cdot 0{,}6514 \cdot 0{,}7408 \cdot 0{,}8688 \approx 0{,}3339`, "Los dos frenos juntos valen 0,7964."),
      s(r`R_B = e^{-4/8} \approx 0{,}6065`, "El autobús tiene que aguantar 4 horas."),
      { ...s(r`R = 1 - (1 - 0{,}3339)(1 - 0{,}6065) \approx 0{,}7379`, "Llegamos con probabilidad 0,7379."), fig: { from: 6 } },
      { ...s(r`R_{cat} = R_{aux} = 0 \Rightarrow R = R_B \approx 0{,}6065`, "Sin cable el tren no anda: solo queda el autobús, con probabilidad 0,6065.", "d) Sin cable"), fig: { from: 7 } },
    ],
    answer: "0,7379; sin cable 0,6065",
    answerTex: r`R \approx 0{,}7379 ; \quad R_{\text{sin cable}} \approx 0{,}6065`,
  },
  {
    title: "Dos líneas y una avería", level: "medio", lesson: 6, kind: "Un componente ha fallado", source: "Examen final",
    statement: "Un sistema tiene dos líneas en paralelo, cada una con tres componentes en serie, M, R y C, de fiabilidades 0,9998; 0,9999 y 0,99975. Todo es independiente. a) Dibuja el diagrama. b) Halla la fiabilidad de una línea y la del sistema. c) ¿Cuál es si falla el componente R de la línea 1?",
    datos: true,
    steps: [
      { ...s(r`R = 1 - (1 - R_{L1})(1 - R_{L2})`, "Dos ramas en serie, puestas en paralelo.", "a) Diagrama"), fig: { from: 0 } },
      s(r`R_L = 0{,}9998 \cdot 0{,}9999 \cdot 0{,}99975 \approx 0{,}99945`, "Cada línea es una serie.", "b) Fiabilidad"),
      s(r`R = 1 - (1 - 0{,}99945)^2 = 1 - 0{,}00055^2 \approx 0{,}9999997`, "El sistema solo falla si caen las dos líneas."),
      { ...s(r`R_{L1} = 0 \Rightarrow R = R_{L2} \approx 0{,}99945`, "Sin R, la línea 1 queda cortada: el sistema vale lo que la línea 2.", "c) Con la avería"), fig: { from: 3 } },
    ],
    answer: "línea 0,99945; sistema 0,9999997; con avería 0,99945",
    answerTex: r`R_L \approx 0{,}99945 ; \quad R \approx 0{,}9999997 ; \quad R_{av} \approx 0{,}99945`,
  },
  ...delLibro(EJ_EST, "est7-ejercicios"),
];

/** Antes del paso `desde`, las piezas sueltas; después, el diagrama. */
function Sueltas({ piezas }: { piezas: readonly (readonly [string, string])[] }) {
  const porFila = piezas.length > 3 ? Math.ceil(piezas.length / 2) : piezas.length;
  return (
    <>
      {piezas.map(([nombre, dato], i) => {
        const fila = Math.floor(i / porFila);
        const enFila = Math.min(porFila, piezas.length - fila * porFila);
        const cx = 240 + (i - fila * porFila - (enFila - 1) / 2) * 112;
        return <Bloques key={nombre} sistema={b(nombre, nombre, dato)} cx={cx} cy={(piezas.length > 3 ? 105 : 160) + fila * 100} bw={64} bh={52} />;
      })}
    </>
  );
}

const Pie = ({ children, y = 285, color = CAL.ink }: { children: string; y?: number; color?: string }) => (
  <Tx x={240} y={y} size={20} bold anchor="middle" color={color}>{children}</Tx>
);

function TasaFigure({ beat }: { beat: number }) {
  const h = (t: number) => 0.5 * (t / 5) ** 1.5;
  return (
    <Grafica label="Tasa de fallo creciente, con los valores a los 2 y a los 8 años" vista={{ xMin: 0, xMax: 9.5, yMin: 0, yMax: 1.4 }} xLabel="t (años)" yLabel="h(t)"
      xMarcas={[2, 5, 8].map((v) => ({ v, label: String(v) }))} yMarcas={[{ v: 0.5, label: "0,5" }, { v: 1, label: "1" }]}>
      {(e) => (
        <>
          <Curva e={e} f={h} to={9.2} color={CAL.bad} width={3.4} />
          {beat >= 2 && <><Punto e={e} x={2} y={h(2)} r={6} color={CAL.f} /><Rotulo e={e} x={2} y={h(2)} dy={-16} size={18} bold color={CAL.f}>0,1265</Rotulo></>}
          {beat >= 3 && <><Punto e={e} x={8} y={h(8)} r={6} color={CAL.f} /><Rotulo e={e} x={8} y={h(8)} dx={-12} dy={-8} size={18} bold anchor="end" color={CAL.f}>1,0119</Rotulo></>}
        </>
      )}
    </Grafica>
  );
}

function NormalFigure({ beat }: { beat: number }) {
  const sistema = serie(b("C_1", "C_1", beat >= 3 ? "0,8984" : "exp."), b("C_2", "C_2", beat >= 3 ? "0,8984" : "exp."), b("C_3", "C_3", beat >= 2 ? "0,5" : "normal"));
  return (
    <Hoja label="Los tres componentes del equipo">
      {beat < 2 ? <Sueltas piezas={[["C_1", "exp."], ["C_2", "exp."], ["C_3", "normal"]]} /> : <Bloques sistema={sistema} bw={84} />}
      {beat >= 3 && <Pie y={250}>R ≈ 0,4036</Pie>}
    </Hoja>
  );
}

function BombasFigure({ beat }: { beat: number }) {
  const bomba = (k: number) => b(`B${k}`, `B${k}`, beat >= 3 ? "0,5134" : "media 30");
  const sistema = serie(paralelo(bomba(1), bomba(2)), b("D", "D", beat >= 3 ? "0,3679" : "media 20"), paralelo(bomba(3), bomba(4)));
  return (
    <Hoja label="Bombas en paralelo, depuradora y otras dos bombas en paralelo">
      <Bloques sistema={sistema} bw={82} cy={145} />
      {beat >= 3 && <Pie y={255}>{beat >= 4 ? "sistema ≈ 0,2143" : "cada pareja ≈ 0,7632"}</Pie>}
    </Hoja>
  );
}

const MOTOR: readonly (readonly [string, string])[] = [["E_1", "0,99"], ["E_2", "0,995"], ["I_1", "0,999"], ["I_2", "0,98"], ["I_3", "0,99"]];
function MotorFigure({ beat }: { beat: number }) {
  const pieza = (id: string, i: number) => b(id, MOTOR[i]![0], MOTOR[i]![1]);
  const inyeccion = [pieza("I_1", 2), pieza("I_2", 3), pieza("C_3", 4)];
  const enc = (a: string) => serie(pieza(`E_1${a}`, 0), pieza(`E_2${a}`, 1));
  const doble = beat >= 4;
  const sistema = doble ? serie(paralelo(enc(""), enc("'")), ...inyeccion) : serie(enc(""), ...inyeccion);
  return (
    <Hoja label="Diagrama del motor: encendido e inyección">
      {beat < 1 ? <Sueltas piezas={MOTOR} /> : (
        <Bloques sistema={sistema} bw={58} cy={140} fijos={beat >= 6 ? ["E_1", "E_2"] : []} caidos={beat >= 6 ? (beat >= 7 ? ["C_3"] : ["E_1'"]) : []} estado={beat >= 6} />
      )}
      {beat >= 1 && <Pie y={250}>{beat >= 7 ? "falla I_3: R = 0" : beat >= 6 ? "una copia segura: R ≈ 0,9692" : beat >= 5 ? "R ≈ 0,9690" : beat >= 4 ? "encendido doble ≈ 0,99978" : beat >= 3 ? "R ≈ 0,9547" : "encendido y después inyección"}</Pie>}
    </Hoja>
  );
}

const CAMARAS: readonly (readonly [string, string])[] = [["F_1", "0,93"], ["F_2", "0,995"], ["F_3", "0,93"], ["F_4", "0,99"]];
function CamarasFigure({ beat }: { beat: number }) {
  const cam = (i: number) => b(CAMARAS[i]![0], CAMARAS[i]![0], beat >= 3 ? CAMARAS[i]![1] : `cám. ${i + 1}`);
  return (
    <Hoja label="Cámaras: la rama 1 y 2 en paralelo con la 3 y con la 4">
      {beat < 1 ? <Sueltas piezas={CAMARAS.map(([n], i) => [n, `cám. ${i + 1}`] as const)} />
        : <Bloques sistema={paralelo(serie(cam(0), cam(1)), cam(2), cam(3))} bw={90} cy={135} fijos={beat >= 6 ? ["F_2", "F_3"] : []} estado={beat >= 6} />}
      {beat >= 5 && <Pie y={270}>{beat >= 6 ? "la rama de F_3 asegura el paso: 1" : "P(F) ≈ 0,999948"}</Pie>}
    </Hoja>
  );
}

function ObraFigure({ beat }: { beat: number }) {
  if (beat < 3) {
    return (
      <Hoja label="Plano: de A a B por los tramos 1 y 2 o por el tramo 3">
        <path d="M 70 230 L 240 80 L 410 230 Z" fill="none" stroke={CAL.ink} strokeWidth={3} />
        {([[70, 230, "A"], [410, 230, "B"], [240, 80, ""]] as const).map(([x, y, t]) => (
          <g key={x}>
            <circle cx={x} cy={y} r={9} fill={CAL.f} />
            {t && <Tx x={x} y={y + 34} size={21} bold anchor="middle" color={CAL.ink}>{t}</Tx>}
          </g>
        ))}
        <Tx x={135} y={145} size={19} bold anchor="end" color={CAL.ink}>tramo 1</Tx>
        <Tx x={345} y={145} size={19} bold anchor="start" color={CAL.ink}>tramo 2</Tx>
        <Tx x={240} y={258} size={19} bold anchor="middle" color={CAL.ink}>tramo 3</Tx>
      </Hoja>
    );
  }
  return (
    <Hoja label="Bloques de la obra: tramos 1 y 2 en serie, en paralelo con el tramo 3">
      <Bloques sistema={paralelo(serie(b("1", "tramo 1", "0,6988"), b("2", "tramo 2", "0,9093")), b("3", "tramo 3", "0,6321"))} bw={96} cy={130} />
      <Tx x={240} y={230} size={18} anchor="middle" color={CAL.muted}>en cada bloque: P(listo en 12 meses)</Tx>
      <Pie y={266}>{beat >= 4 ? "ningún camino en 12 meses: 0,1341" : "camino 1-2 tarda más: 0,3646"}</Pie>
    </Hoja>
  );
}

const TREN: readonly (readonly [string, string])[] = [["freno", "Exp"], ["freno", "Exp"], ["com.", "Exp"], ["caten.", "Exp"], ["aux.", "Weibull"], ["bus", "Exp"]];
function TrenFigure({ beat }: { beat: number }) {
  const ver = beat >= 7;
  const sistema: Sistema = paralelo(
    serie(paralelo(b("f1", "freno", ver ? "0,5488" : "Exp"), b("f2", "freno", ver ? "0,5488" : "Exp")), b("com", "com.", ver ? "0,6514" : "Exp"), b("cat", "caten.", ver ? "0,7408" : "Exp"), b("aux", "aux.", ver ? "0,8688" : "Weibull")),
    b("bus", "autobús", ver ? "0,6065" : "Exp"),
  );
  return (
    <Hoja label="Diagrama: el tren en paralelo con el autobús">
      {beat < 1 ? <Sueltas piezas={TREN.map(([n, d], i) => [i === 1 ? "freno " : n, d] as const)} />
        : <Bloques sistema={sistema} bw={72} cy={135} caidos={beat >= 8 ? ["cat", "aux"] : []} estado={beat >= 8} />}
      {beat >= 7 && <Pie y={265}>{beat >= 8 ? "sin cable: solo el autobús, 0,6065" : "llegar: R ≈ 0,7379"}</Pie>}
    </Hoja>
  );
}

function LineasFigure({ beat }: { beat: number }) {
  const linea = (k: number) => serie(b(`M${k}`, `M_${k}`), b(`R${k}`, `R_${k}`), b(`C${k}`, `C_${k}`));
  return (
    <Hoja label="Dos líneas en paralelo con tres componentes en serie">
      {beat < 1 ? <Sueltas piezas={[["M", "0,9998"], ["R", "0,9999"], ["C", "0,99975"]]} />
        : <Bloques sistema={paralelo(linea(1), linea(2))} bw={74} cy={140} caidos={beat >= 4 ? ["R1"] : []} estado={beat >= 4} />}
      {beat >= 3 && <Pie y={250}>{beat >= 4 ? "queda la línea 2: 0,99945" : "sistema ≈ 0,9999997"}</Pie>}
    </Hoja>
  );
}

const DIBUJOS: Record<string, ExerciseFigure> = {
  "Tasa de fallo que crece": TasaFigure,
  "Dos exponenciales y una normal": NormalFigure,
  "Bombas y depuradora": BombasFigure,
  "Motor con encendido duplicado": MotorFigure,
  "Cuatro cámaras de control": CamarasFigure,
  "Una obra con dos caminos": ObraFigure,
  "Tren o autobús de reserva": TrenFigure,
  "Dos líneas y una avería": LineasFigure,
};

export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => DIBUJOS[e.title] ?? null);

export default function FiabilidadEjercicios() {
  return <ExerciseNotebook id="est7-ejercicios" title="Fiabilidad" level="Estadística; Tema 7" exercises={EXERCISES} figures={FIGURES} />;
}
