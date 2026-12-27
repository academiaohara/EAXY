"use client";

import { delLibro } from "../../uni-extra/ejercicios";
import { EJ_EST } from "../../uni-extra/ej-est";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { StatementTable } from "../statement-table";
import {
  FIG_AFICIONADOS, FIG_CALORIAS, FIG_CORTES, FIG_CUANTOS, FIG_ENERGIA, FIG_NOVENTAYNUEVE, FIG_OCHENTA, FIG_PAQUETES, FIG_PARTIDOS, FIG_PILOTO, FIG_TELEVISION, FIG_VELOCIDAD,
} from "./EstimacionFiguras";

const r = String.raw;
/** `from` redibuja la figura en ese paso desde el estado indicado. */
const s = (tex: string, say: string, from?: number, part?: string): ExerciseStep => ({ tex, say, ...(from === undefined ? {} : { fig: { from } }), ...(part ? { part } : {}) });

export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Calorías en dos ciudades", level: "basico", lesson: 1, kind: "Estimación puntual", source: "Examen final",
    statement: (
      <div>
        <p>Se mide el consumo diario de calorías en una muestra de cada una de dos ciudades. Da una estimación puntual de la media de cada ciudad. ¿Coincide con la media real?</p>
        <StatementTable head={["n", "media", "desviación"]} rows={[{ label: "Ciudad A", cells: ["5000", "2500,6", "199,2"] }, { label: "Ciudad B", cells: ["10 000", "2505,1", "302,3"] }]} />
      </div>
    ),
    datos: true,
    steps: [
      s(r`\hat\mu_A = \bar x_A = 2500{,}6`, "Estimamos la media de la ciudad A con la media de su muestra.", 0, "a) Estimaciones"),
      s(r`\hat\mu_B = \bar x_B = 2505{,}1`, "Hacemos lo mismo con la ciudad B.", 1),
      s(r`\bar x_A \approx \mu_A ; \quad \bar x_B \approx \mu_B`, "No podemos asegurar que coincidan: son medias de muestras, no de toda la población, y con otras muestras saldrían otros valores.", 2, "b) ¿Coinciden?"),
    ],
    answer: "2500,6 y 2505,1 kcal; son estimaciones, no las medias reales",
  },
  {
    title: "Seguidores de los partidos", level: "basico", lesson: 1, kind: "Estimación puntual", source: "Examen final",
    statement: "De 700 personas encuestadas al azar, 497 siguen los partidos de un equipo por televisión. Estima el porcentaje de la población que los sigue y justifica qué estimador usas.",
    datos: true,
    steps: [
      s(r`\hat p = \dfrac{x}{n} = \dfrac{497}{700} = 0{,}71`, "Dividimos los que siguen los partidos entre los encuestados.", 0),
      s(r`p \approx \hat p = 71\,\%`, "Usamos la proporción muestral porque es un estimador insesgado de la proporción de la población. Concluimos que se estima un 71 %.", 1),
    ],
    answer: "71 %",
  },
  {
    title: "La media de dieciséis paquetes", level: "medio", lesson: 2, kind: "Distribución de la media",
    statement: "El peso de unos paquetes es normal con desviación $\\sigma = 4$ g. Se toma una muestra de 16. ¿Qué probabilidad hay de que la media muestral quede a 2 g o menos de la media real? Datos: $P(Z \\le 0{,}5) = 0{,}6915$; $P(Z \\le 2) = 0{,}9772$.",
    datos: true,
    steps: [
      s(r`\sigma_{\bar X} = \dfrac{\sigma}{\sqrt n} = \dfrac{4}{\sqrt{16}} = 1`, "Calculamos la desviación de la media de 16 paquetes.", 0),
      s(r`z = \dfrac{2}{\sigma_{\bar X}} = \dfrac{2}{1} = 2`, "Medimos los 2 g en desviaciones de la media.", 1),
      s(r`P(-2 \le Z \le 2) = 2 \cdot 0{,}9772 - 1 = 0{,}9544`, "Tomamos la zona central. Concluimos que en el 95,44 % de las muestras la media queda a 2 g o menos.", 2),
    ],
    answer: "0,9544",
  },
  {
    title: "Intervalo al 80 % con desviación conocida", level: "basico", lesson: 3, kind: "Intervalo para la media", source: "Examen final",
    statement: "En una muestra de 5000 personas de una ciudad, el consumo medio es de 2500,6 kcal. Se conoce $\\sigma = 200$ kcal. Construye el intervalo de confianza al 80 % para la media e indica qué pasaría con su anchura si la varianza fuera mayor. Datos: $P(Z < 0{,}8416) = 0{,}8$; $P(Z < 1{,}2816) = 0{,}9$.",
    datos: true,
    steps: [
      s(r`1 - \dfrac{\alpha}{2} = 1 - \dfrac{0{,}20}{2} = 0{,}9 \Rightarrow z = 1{,}2816`, "Repartimos el 20 % que sobra entre las dos colas y buscamos el área 0,9.", 0, "a) Intervalo"),
      s(r`E = z\,\dfrac{\sigma}{\sqrt n} = 1{,}2816 \cdot \dfrac{200}{\sqrt{5000}} \approx 3{,}625`, "Calculamos el error."),
      s(r`\bar x \pm E = 2500{,}6 \pm 3{,}625 \Rightarrow \left[2496{,}975;\ 2504{,}225\right]`, "Restamos y sumamos el error. Concluimos, con un 80 % de confianza, que la media está en ese intervalo.", 2),
      s(r`\sigma^2 \uparrow \Rightarrow E \uparrow`, "Si la varianza crece, aumentamos el error: el intervalo se ensancha.", undefined, "b) Más varianza"),
    ],
    answer: "[2496,975; 2504,225] kcal; con más varianza se ensancha",
  },
  {
    title: "Al 99 % con 36 y con 100 datos", level: "medio", lesson: 3, kind: "Intervalo para la media", source: "Hoja de problemas",
    statement: "Un consumo es normal con $\\sigma = 10$. Una muestra de 36 datos tiene media 120. a) Halla el intervalo al 99 % para la media. b) ¿Cambia si la misma media sale de 100 datos? Datos: $P(Z < 2{,}33) = 0{,}99$; $P(Z < 2{,}58) = 0{,}995$.",
    datos: true,
    steps: [
      s(r`1 - \dfrac{\alpha}{2} = 1 - \dfrac{0{,}01}{2} = 0{,}995 \Rightarrow z = 2{,}58`, "Buscamos el valor que acumula 0,995.", 0, "a) n = 36"),
      s(r`E = z\,\dfrac{\sigma}{\sqrt n} = 2{,}58 \cdot \dfrac{10}{\sqrt{36}} = 4{,}3`, "Calculamos el error con 36 datos."),
      s(r`120 \pm 4{,}3 \Rightarrow \left[115{,}7;\ 124{,}3\right]`, "Restamos y sumamos el error a la media.", 2),
      s(r`E = 2{,}58 \cdot \dfrac{10}{\sqrt{100}} = 2{,}58`, "Repetimos el error con 100 datos.", undefined, "b) n = 100"),
      s(r`120 \pm 2{,}58 \Rightarrow \left[117{,}42;\ 122{,}58\right]`, "Vemos que, con más datos, el intervalo al 99 % es más corto.", 4),
    ],
    answer: "a) [115,7; 124,3]; b) [117,42; 122,58], más corto",
  },
  {
    title: "Velocidad punta de un piloto", level: "medio", lesson: 4, kind: "Intervalo para la media", source: "Examen final",
    statement: "Las velocidades punta (km/h) de un piloto en seis vueltas son 300, 297, 306, 305, 301 y 303; puede suponerse normalidad. a) Intervalo al 90 % para la media e interpretación. b) Con la misma muestra, ¿qué ocurre con la confianza si el intervalo es más ancho? Datos: $P(t_5 < 2{,}015) = 0{,}95$; $P(t_5 < 1{,}4759) = 0{,}9$; $P(t_6 < 1{,}9432) = 0{,}95$.",
    datos: true,
    steps: [
      s(r`\bar x = \dfrac{\sum x_i}{n} = \dfrac{1812}{6} = 302`, "Calculamos la media de las seis vueltas.", undefined, "a) Intervalo"),
      s(r`S = \sqrt{\dfrac{\sum (x_i - \bar x)^2}{n - 1}} = \sqrt{\dfrac{56}{5}} \approx 3{,}3466`, "Calculamos la cuasidesviación dividiendo entre 5."),
      s(r`gl = n - 1 = 5 ; \quad 1 - \dfrac{\alpha}{2} = 0{,}95 \Rightarrow t = 2{,}015`, "Elegimos la t con 5 grados de libertad y área 0,95.", 2),
      s(r`E = t\,\dfrac{S}{\sqrt n} = 2{,}015 \cdot \dfrac{3{,}3466}{\sqrt 6} \approx 2{,}753`, "Calculamos el error."),
      s(r`302 \pm 2{,}753 \Rightarrow \left[299{,}247;\ 304{,}753\right]`, "Construimos el intervalo. Interpretamos: el 90 % de los intervalos obtenidos así contienen la velocidad media del piloto.", 4),
      s(r`E \uparrow \Rightarrow t \uparrow \Rightarrow 1 - \alpha \uparrow`, "Con la misma muestra solo podemos ensanchar subiendo el valor t: el intervalo más ancho tiene más confianza.", undefined, "b) Más ancho"),
    ],
    answer: "[299,247; 304,753] km/h; más ancho significa más confianza",
  },
  {
    title: "Consumo medio de energía", level: "medio", lesson: 4, kind: "Intervalo para la media", source: "Examen final",
    statement: "Veintidós registros de consumo (MWh) tienen media 743,2007 y $S = 0{,}991454$; el test de Shapiro-Wilk da un p-valor 0,443. Escribe la expresión del intervalo para la media y calcúlalo al 90 %. Datos: $P(t_{21} < 1{,}7207) = 0{,}95$; $P(t_{22} < 1{,}7171) = 0{,}95$.",
    datos: true,
    steps: [
      s(r`p = 0{,}443 > 0{,}05`, "No rechazamos la normalidad, así que podemos usar la t."),
      s(r`IC = \bar x \pm t_{n-1;\,1-\alpha/2}\,\dfrac{S}{\sqrt n}`, "Escribimos la expresión general, porque no conocemos σ."),
      s(r`gl = 22 - 1 = 21 ; \quad t = 1{,}7207`, "Tomamos el dato con 21 grados de libertad; el de 22 nos sobra.", 2),
      s(r`743{,}2007 \pm 1{,}7207 \cdot \dfrac{0{,}991454}{\sqrt{22}} \approx 743{,}2007 \pm 0{,}3637 \Rightarrow \left[742{,}8370;\ 743{,}5644\right]`, "Sustituimos. Concluimos, con un 90 % de confianza, que el consumo medio está en ese intervalo.", 3),
    ],
    answer: "[742,8370; 743,5644] MWh",
  },
  {
    title: "Gasto de los aficionados", level: "medio", lesson: 4, kind: "Intervalo para la media", source: "Examen final",
    statement: "121 aficionados que se desplazan a ver a su equipo gastan de media 400 € al día, con cuasidesviación 55 €. El gasto se supone normal e independiente. a) Escribe los datos en notación estadística. b) Halla el intervalo al 95 % para el gasto medio e interprétalo. Datos: $P(t_{120} < 1{,}6577) = 0{,}95$; $P(t_{120} < 1{,}9799) = 0{,}975$.",
    datos: true,
    steps: [
      s(r`X \sim N(\mu;\ \sigma) ; \quad n = 121 ; \quad \bar x = 400 ; \quad S = 55`, "Llamamos X al gasto diario de un aficionado; no conocemos σ.", undefined, "a) Notación"),
      s(r`gl = 120 ; \quad 1 - \dfrac{\alpha}{2} = 0{,}975 \Rightarrow t = 1{,}9799`, "Elegimos la t con 120 grados de libertad y área 0,975.", 1, "b) Intervalo"),
      s(r`E = t\,\dfrac{S}{\sqrt n} = 1{,}9799 \cdot \dfrac{55}{\sqrt{121}} \approx 9{,}90`, "Calculamos el error."),
      s(r`400 \pm 9{,}90 \Rightarrow \left[390{,}10;\ 409{,}90\right]`, "Construimos el intervalo. Concluimos, con un 95 % de confianza, que el gasto medio está entre 390,10 € y 409,90 €.", 3),
    ],
    answer: "[390,10; 409,90] €",
  },
  {
    title: "Proporción de cortes totales", level: "medio", lesson: 5, kind: "Intervalo para la proporción", source: "Examen final",
    statement: "De 200 fallos de una red, 154 fueron un corte total del servicio. Halla el intervalo al 95 % para la proporción de cortes totales y di si el error es menor que 0,04. Dato: $z = 1{,}96$.",
    datos: true,
    steps: [
      s(r`\hat p = \dfrac{x}{n} = \dfrac{154}{200} = 0{,}77`, "Calculamos la proporción de la muestra."),
      s(r`E = z\sqrt{\dfrac{\hat p\,(1 - \hat p)}{n}} = 1{,}96\sqrt{\dfrac{0{,}77 \cdot 0{,}23}{200}} \approx 0{,}0583`, "Como n es mayor que 30, usamos la aproximación normal para el error."),
      s(r`0{,}77 \pm 0{,}0583 \Rightarrow \left[0{,}7117;\ 0{,}8283\right]`, "Restamos y sumamos. Concluimos, con un 95 % de confianza, que entre el 71,17 % y el 82,83 % de los fallos son cortes totales.", 2),
      s(r`E \approx 0{,}0583 > 0{,}04`, "Comparamos: con 200 fallos no llegamos a la precisión pedida.", 3),
    ],
    answer: "[0,7117; 0,8283]; no, el error es 0,0583",
  },
  {
    title: "Velocidad media con error de 2 km/h", level: "basico", lesson: 6, kind: "Tamaño de la muestra", source: "Examen final",
    statement: "Una velocidad sigue una normal con desviación poblacional 4 km/h. ¿Cuántas mediciones hacen falta para estimar la media con un error máximo de 2 km/h y una confianza del 95 %? Dato: $P(Z < 1{,}96) = 0{,}975$.",
    datos: true,
    steps: [
      s(r`1 - \dfrac{\alpha}{2} = 0{,}975 \Rightarrow z = 1{,}96`, "Buscamos el valor crítico del 95 %.", 0),
      s(r`n \ge \left(\dfrac{z\,\sigma}{E}\right)^2 = \left(\dfrac{1{,}96 \cdot 4}{2}\right)^2 = 15{,}3664`, "Despejamos n de la fórmula del error."),
      s(r`n = 16`, "Redondeamos hacia arriba. Concluimos que necesitamos al menos 16 mediciones.", 2),
    ],
    answer: "16 mediciones",
  },
  {
    title: "Cuántos fallos hay que revisar", level: "medio", lesson: 6, kind: "Tamaño de la muestra", source: "Examen final",
    statement: "Se quiere estimar la proporción de cortes totales con un error menor que 0,04 y una confianza del 95 % ($z = 1{,}96$). a) Calcula n usando la muestra previa, en la que 154 de 200 fallos fueron cortes. b) Calcula n si no hubiera ninguna información previa.",
    datos: true,
    steps: [
      s(r`n \ge \dfrac{z^2\,\hat p\,(1 - \hat p)}{E^2} = \dfrac{1{,}96^2 \cdot 0{,}77 \cdot 0{,}23}{0{,}04^2} \approx 425{,}22`, "Usamos la proporción de la muestra previa, 0,77.", undefined, "a) Con muestra previa"),
      s(r`n = 426`, "Redondeamos hacia arriba: necesitamos 426 fallos.", 1),
      s(r`n \ge \dfrac{1{,}96^2 \cdot 0{,}5 \cdot 0{,}5}{0{,}04^2} = 600{,}25`, "Sin información tomamos el caso peor, p = 0,5.", undefined, "b) Sin información"),
      s(r`n = 601`, "Redondeamos hacia arriba. Concluimos que con 601 fallos garantizamos el error sea cual sea la proporción.", 3),
    ],
    answer: "a) 426; b) 601",
  },
  {
    title: "Audiencia de una cadena", level: "medio", lesson: 6, kind: "Tamaño de la muestra", source: "Examen final",
    statement: "Una cadena quiere estimar el porcentaje de personas que siguen sus retransmisiones con un error máximo del 3 % y una confianza del 98 %. No tiene datos previos. ¿A cuántas personas debe preguntar? Dato: $P(Z < 2{,}3263) = 0{,}99$.",
    datos: true,
    steps: [
      s(r`1 - \dfrac{\alpha}{2} = 1 - \dfrac{0{,}02}{2} = 0{,}99 \Rightarrow z = 2{,}3263`, "Buscamos el valor crítico del 98 %.", 0),
      s(r`p = 0{,}5 ; \quad E = 0{,}03`, "Tomamos el caso peor y pasamos el error a tanto por uno."),
      s(r`n \ge \dfrac{z^2\,p\,(1-p)}{E^2} = \dfrac{2{,}3263^2 \cdot 0{,}25}{0{,}03^2} \approx 1503{,}24`, "Sustituimos en la fórmula del tamaño."),
      s(r`n = 1504`, "Redondeamos hacia arriba. Concluimos que debe preguntar al menos a 1504 personas.", 3),
    ],
    answer: "1504 personas",
  },
  ...delLibro(EJ_EST, "est4-ejercicios"),
];

const DIBUJOS: Record<string, ExerciseFigure> = {
  "Calorías en dos ciudades": FIG_CALORIAS,
  "Seguidores de los partidos": FIG_PARTIDOS,
  "La media de dieciséis paquetes": FIG_PAQUETES,
  "Intervalo al 80 % con desviación conocida": FIG_OCHENTA,
  "Al 99 % con 36 y con 100 datos": FIG_NOVENTAYNUEVE,
  "Velocidad punta de un piloto": FIG_PILOTO,
  "Consumo medio de energía": FIG_ENERGIA,
  "Gasto de los aficionados": FIG_AFICIONADOS,
  "Proporción de cortes totales": FIG_CORTES,
  "Velocidad media con error de 2 km/h": FIG_VELOCIDAD,
  "Cuántos fallos hay que revisar": FIG_CUANTOS,
  "Audiencia de una cadena": FIG_TELEVISION,
};
export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => DIBUJOS[e.title] ?? null);

export default function EstimacionEjercicios() {
  return <ExerciseNotebook id="est4-ejercicios" title="Estimación" level="Estadística; Tema 4" exercises={EXERCISES} figures={FIGURES} />;
}
