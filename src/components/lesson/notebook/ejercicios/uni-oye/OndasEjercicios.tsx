"use client";

import { delLibro } from "../../uni-extra/ejercicios";
import { EJ_OYE } from "../../uni-extra/ej-oye";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import {
  AltavozFigura, AmbulanciaFigura, ArmonicosFigura, CrestasFigura, EcoFigura, GraficaExtremoFigura, MasFigura,
  OctavoFigura, PeriodoFigura, PerroFigura, PuntoMedioFigura, SumaFigura, VecinosFigura,
} from "./OndasFiguras";

const r = String.raw;
const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });
const desde = (from: number, step: ExerciseStep): ExerciseStep => ({ ...step, fig: { from } });

export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Masa que arranca hacia atrás", level: "basico", lesson: 1, kind: "Movimiento armónico", source: "Examen final",
    statement: "Una masa unida a un muelle de constante $2$ N/m oscila sin rozamiento con periodo $\\pi$ s. En $t = 0$ pasa por el equilibrio con velocidad $-8$ m/s. Calcula la masa, la amplitud y la fase inicial, y escribe $x(t) = A\\,\\operatorname{sen}(\\omega t + \\varphi)$.",
    datos: true,
    steps: [
      s(r`\omega = \dfrac{2\pi}{T} = \dfrac{2\pi}{\pi} = 2\ \text{rad/s}`, "La frecuencia angular sale del periodo.", "a) Masa"),
      s(r`m = \dfrac{k}{\omega^2} = \dfrac{2}{2^2} = 0{,}5\ \text{kg}`, "Despejamos la masa."),
      s(r`A = \sqrt{x_0^2 + \left(\dfrac{v_0}{\omega}\right)^2} = \sqrt{0 + 4^2} = 4\ \text{m}`, "La amplitud.", "b) Amplitud y fase"),
      desde(0, s(r`\operatorname{sen}\varphi = 0 ; \quad \cos\varphi = \dfrac{v_0}{A\,\omega} = \dfrac{-8}{8} = -1 \Rightarrow \varphi = \pi`, "Posición y velocidad en t = 0 fijan la fase.")),
      s(r`x = A\,\operatorname{sen}(\omega t + \varphi) = 4\,\operatorname{sen}(2t + \pi)\ \text{m}`, "Sustituimos.", "c) Ecuación"),
    ],
    answer: "0,5 kg; A = 4 m; x = 4 sen(2t + π) m",
    answerTex: r`m = 0{,}5\ \text{kg} ; \quad A = 4\ \text{m} ; \quad x = 4\,\operatorname{sen}(2t+\pi)\ \text{m}`,
  },
  {
    title: "Periodo de un muelle en un fluido", level: "basico", lesson: 2, kind: "Oscilador amortiguado", source: "Examen final",
    statement: "Una masa de $400$ g unida a un muelle de $1000$ N/m oscila dentro de un fluido con periodo $\\pi/20$ s. Calcula la constante de amortiguamiento $\\gamma$.",
    datos: true,
    steps: [
      s(r`\omega_0 = \sqrt{\dfrac{k}{m}} = \sqrt{\dfrac{1000}{0{,}4}} = 50\ \text{rad/s}`, "La frecuencia sin rozamiento."),
      desde(0, s(r`\omega = \dfrac{2\pi}{T} = \dfrac{2\pi}{\pi/20} = 40\ \text{rad/s}`, "La frecuencia que de verdad tiene.")),
      s(r`\gamma = \sqrt{\omega_0^2 - \omega^2} = \sqrt{50^2 - 40^2} = 30\ \text{s}^{-1}`, "Despejamos γ."),
    ],
    answer: "γ = 30 s⁻¹",
    answerTex: r`\gamma = 30\ \text{s}^{-1}`,
  },
  {
    title: "Amplitud a la octava parte", level: "medio", lesson: 2, kind: "Oscilador amortiguado", source: "Examen final",
    statement: "Un bloque de $1{,}75$ kg unido a un muelle de $7$ N/m oscila en un fluido viscoso. A los $5$ s la amplitud es la octava parte de la inicial. Calcula la constante $b$ de la fuerza de rozamiento y la frecuencia angular.",
    datos: true,
    steps: [
      s(r`e^{-\gamma t} = \dfrac{1}{8} \Rightarrow \gamma = \dfrac{\ln 8}{t} = \dfrac{\ln 8}{5} \approx 0{,}416\ \text{s}^{-1}`, "La envolvente nos da γ."),
      desde(0, s(r`b = 2m\,\gamma = 3{,}5 \cdot \dfrac{\ln 8}{5} \approx 1{,}46\ \text{kg/s}`, "De γ a b.", "a) Rozamiento")),
      s(r`\omega_0^2 = \dfrac{k}{m} = \dfrac{7}{1{,}75} = 4\ \text{s}^{-2}`, "Sin rozamiento.", "b) Frecuencia"),
      s(r`\omega = \sqrt{\omega_0^2 - \gamma^2} = \sqrt{4 - 0{,}416^2} \approx 1{,}96\ \text{rad/s}`, "La frecuencia amortiguada."),
    ],
    answer: "b ≈ 1,46 kg/s; ω ≈ 1,96 rad/s",
    answerTex: r`b \approx 1{,}46\ \text{kg/s} ; \quad \omega \approx 1{,}96\ \text{rad/s}`,
  },
  {
    title: "Función de onda desde una gráfica", level: "medio", lesson: 3, kind: "Función de onda", source: "Examen final",
    statement: "El extremo $x = 0$ de una cuerda larga se mueve como indica la gráfica. La onda que genera avanza hacia $+x$ a $5$ m/s. Escribe $y(x, t)$.",
    datos: true,
    steps: [
      desde(0, s(r`A = 0{,}1\ \text{m} ; \quad T = 0{,}2\ \text{s} \Rightarrow \omega = \dfrac{2\pi}{T} = 10\pi\ \text{rad/s}`, "Leemos amplitud y periodo.")),
      s(r`\lambda = v\,T = 5 \cdot 0{,}2 = 1\ \text{m} \Rightarrow k = \dfrac{2\pi}{\lambda} = 2\pi\ \text{m}^{-1}`, "La longitud de onda."),
      s(r`y = A\,\operatorname{sen}(\omega t - kx + \varphi)`, "Avanza hacia +x: signos contrarios."),
      s(r`y(0,0) = 0 ; \quad \text{sube} \Rightarrow \varphi = 0`, "En t = 0 el extremo está en el centro y subiendo."),
      s(r`y = 0{,}1\,\operatorname{sen}(10\pi t - 2\pi x) = 0{,}1\,\operatorname{sen}\left(2\pi(5t - x)\right)\ \text{m}`, "La función de onda."),
    ],
    answer: "y = 0,1 sen 2π(5t − x) m",
    answerTex: r`y = 0{,}1\,\operatorname{sen}\left(2\pi(5t - x)\right)\ \text{m}`,
  },
  {
    title: "Cuerda tensada con 50 newtons", level: "reto", lesson: 4, kind: "Función de onda", source: "Examen final",
    statement: "Por una cuerda con una tensión de $50$ N avanza hacia $-x$ una onda transversal de $2$ cm de amplitud. Las crestas distan $70$ cm y un punto hace $200$ ciclos en $12$ s. En $t = 0$ el punto $x = 0$ está en $y = 1$ cm y subiendo. Calcula: a) velocidad de la onda y velocidad transversal máxima; b) $\\mu$; c) $y(x,t)$; d) velocidad transversal en $x = 10$ cm, $t = 2$ ms.",
    datos: true,
    steps: [
      s(r`f = \dfrac{N}{t} = \dfrac{200}{12} = \dfrac{50}{3}\ \text{Hz} ; \quad v = \lambda f = 0{,}7 \cdot \dfrac{50}{3} \approx 11{,}7\ \text{m/s}`, "Frecuencia y velocidad de la onda.", "a) Velocidades"),
      s(r`v_{y,max} = A\,2\pi f = 0{,}02 \cdot \dfrac{100\pi}{3} = \dfrac{2\pi}{3} \approx 2{,}09\ \text{m/s}`, "La máxima de un punto."),
      s(r`\mu = \dfrac{F}{v^2} = \dfrac{50}{(35/3)^2} \approx 0{,}367\ \text{kg/m}`, "La masa por metro.", "b) Densidad"),
      desde(0, s(r`y(0,0) = A\,\operatorname{sen}\varphi \Rightarrow \operatorname{sen}\varphi = \dfrac{1}{2} ; \quad \cos\varphi > 0 \Rightarrow \varphi = \dfrac{\pi}{6}`, "Sube en t = 0: el coseno es positivo.", "c) Función")),
      s(r`y = 0{,}02\,\operatorname{sen}\left(\dfrac{100\pi}{3}t + \dfrac{20\pi}{7}x + \dfrac{\pi}{6}\right)\ \text{m}`, "Signo + porque va hacia −x."),
      s(r`v_y = A\,\omega\,\cos(\omega t + kx + \varphi) = \dfrac{2\pi}{3}\cos\left(\dfrac{\pi}{15} + \dfrac{2\pi}{7} + \dfrac{\pi}{6}\right)`, "Derivamos y sustituimos.", "d) Punto e instante"),
      s(r`v_y \approx \dfrac{2\pi}{3}\,\cos(0{,}519\,\pi) \approx -0{,}125\ \text{m/s}`, "El ángulo está en radianes."),
    ],
    answer: "v ≈ 11,7 m/s; μ ≈ 0,367 kg/m; v_y ≈ −0,125 m/s",
    answerTex: r`v \approx 11{,}7\ \text{m/s} ; \quad \mu \approx 0{,}367\ \text{kg/m} ; \quad v_y \approx -0{,}125\ \text{m/s}`,
  },
  {
    title: "Tensión con dos armónicos", level: "medio", lesson: 5, kind: "Ondas estacionarias", source: "Examen final",
    statement: "Una cuerda de $1{,}5$ m fija en los extremos y de $\\mu = 4\\cdot 10^{-3}$ kg/m tiene el armónico $n$ a $375$ Hz y el $n+2$ a $525$ Hz. Calcula la tensión.",
    datos: true,
    steps: [
      s(r`f_{n+2} - f_n = 2f_1 \Rightarrow f_1 = \dfrac{525 - 375}{2} = 75\ \text{Hz}`, "La fundamental."),
      desde(0, s(r`n = \dfrac{f_n}{f_1} = \dfrac{375}{75} = 5`, "Comprobamos qué armónico es.")),
      s(r`v = 2L\,f_1 = 2 \cdot 1{,}5 \cdot 75 = 225\ \text{m/s}`, "La velocidad en la cuerda."),
      s(r`F = \mu\,v^2 = 4 \cdot 10^{-3} \cdot 225^2 = 202{,}5\ \text{N}`, "La tensión."),
    ],
    answer: "F = 202,5 N",
  },
  {
    title: "Dos ondas enfrentadas", level: "reto", lesson: 5, kind: "Ondas estacionarias", source: "Examen final",
    statement: "Dos ondas de $4$ cm de amplitud, $157$ m de longitud de onda y $60$ m/s viajan en sentidos opuestos con fase inicial nula. Calcula $k$ y la frecuencia, escribe las dos ondas y su suma, y halla la elongación del punto $x = 1$ m en $t = 10$ s.",
    datos: true,
    steps: [
      s(r`k = \dfrac{2\pi}{\lambda} = \dfrac{2\pi}{157} \approx 0{,}040\ \text{m}^{-1}`, "El número de onda.", "a) k y frecuencia"),
      s(r`f = \dfrac{v}{\lambda} = \dfrac{60}{157} \approx 0{,}382\ \text{Hz} ; \quad \omega = k\,v \approx 2{,}40\ \text{rad/s}`, "La frecuencia."),
      s(r`y_1 = 0{,}04\,\operatorname{sen}(kx - \omega t) ; \quad y_2 = 0{,}04\,\operatorname{sen}(kx + \omega t)`, "Cambia solo el signo del tiempo.", "b) Las ondas"),
      desde(0, s(r`y = y_1 + y_2 = 0{,}08\,\operatorname{sen}(kx)\,\cos(\omega t)\ \text{m}`, "Sumamos los dos senos.", "c) Suma")),
      s(r`y = 0{,}08\,\operatorname{sen}(0{,}040)\,\cos(24{,}0) \approx 1{,}4 \cdot 10^{-3}\ \text{m}`, "Con x = 1 y t = 10, en radianes.", "d) Un punto"),
    ],
    answer: "y = 0,08 sen(0,040x) cos(2,40t); y(1; 10) ≈ 1,4 mm",
    answerTex: r`y = 0{,}08\,\operatorname{sen}(0{,}040x)\cos(2{,}40t) ; \quad y(1;10) \approx 1{,}4\ \text{mm}`,
  },
  {
    title: "Sonoridad de un altavoz", level: "basico", lesson: 6, kind: "Intensidad y decibelios", source: "Examen final",
    statement: "A $4$ m de un altavoz la intensidad es $6{,}2\\cdot 10^{-5}$ W/m². Calcula el nivel en decibelios y la distancia a la que sería de $58$ dB.",
    datos: true,
    steps: [
      desde(0, s(r`\beta_1 = 10\,\log\dfrac{I_1}{I_0} = 10\,\log\dfrac{6{,}2 \cdot 10^{-5}}{10^{-12}} \approx 77{,}9\ \text{dB}`, "El nivel a 4 m.", "a) Nivel")),
      s(r`\beta_1 - \beta_2 = 20\,\log\dfrac{r_2}{r_1} \Rightarrow r_2 = r_1\,10^{(\beta_1 - \beta_2)/20}`, "Comparamos dos distancias.", "b) Distancia"),
      s(r`r_2 = 4 \cdot 10^{19{,}924/20} \approx 39{,}7\ \text{m}`, "Sustituimos sin redondear antes: 77,924 − 58 = 19,924."),
    ],
    answer: "77,9 dB; unos 39,7 m",
    answerTex: r`\beta \approx 77{,}9\ \text{dB} ; \quad r_2 \approx 39{,}7\ \text{m}`,
  },
  {
    title: "Cuántos altavoces caben", level: "medio", lesson: 6, kind: "Intensidad y decibelios", source: "Examen final",
    statement: "Cada altavoz emite $17$ W y todos están juntos. ¿Cuántos se pueden conectar como máximo sin superar $80$ dB a $250$ m? Con ese número, ¿qué nivel hay a $5$ m? $I_0 = 10^{-12}$ W/m².",
    datos: true,
    steps: [
      s(r`I_{max} = I_0\,10^{\beta/10} = 10^{-12} \cdot 10^{8} = 10^{-4}\ \text{W/m}^2`, "La intensidad permitida.", "a) Número"),
      s(r`P_{max} = I_{max}\,4\pi r^2 = 10^{-4} \cdot 4\pi \cdot 250^2 = 25\pi \approx 78{,}5\ \text{W}`, "La potencia total permitida."),
      desde(0, s(r`N \le \dfrac{P_{max}}{17} \approx 4{,}6 \Rightarrow N = 4`, "Redondeamos hacia abajo.")),
      s(r`\beta = 10\,\log\dfrac{4 \cdot 17}{4\pi \cdot 5^2 \cdot 10^{-12}} \approx 113{,}4\ \text{dB}`, "Los cuatro a 5 m.", "b) Nivel a 5 m"),
    ],
    answer: "4 altavoces; 113,4 dB",
  },
  {
    title: "Dos fuentes y un punto descentrado", level: "reto", lesson: 6, kind: "Intensidad y decibelios", source: "Examen final",
    statement: "Dos fuentes idénticas están separadas una distancia $d$. En el punto medio P cada una, sola, da $42$ dB. El punto Q está en el segmento que las une, a $d/4$ de la segunda. Halla el nivel en Q con las dos encendidas.",
    datos: true,
    steps: [
      s(r`I_P = \dfrac{P}{4\pi (d/2)^2}`, "Intensidad en el punto P de una fuente de potencia P."),
      desde(0, s(r`I_2 = I_P\left(\dfrac{d/2}{d/4}\right)^2 = 4\,I_P ; \quad I_1 = I_P\left(\dfrac{d/2}{3d/4}\right)^2 = \dfrac{4}{9}\,I_P`, "Cada una según su distancia a Q.")),
      s(r`I_Q = I_1 + I_2 = \dfrac{40}{9}\,I_P`, "Se suman intensidades."),
      s(r`\beta_Q = \beta_P + 10\,\log\dfrac{40}{9} = 42 + 6{,}5 \approx 48{,}5\ \text{dB}`, "Pasamos a decibelios."),
    ],
    answer: "48,5 dB",
  },
  {
    title: "El coche que oye la ambulancia", level: "medio", lesson: 7, kind: "Doppler", source: "Examen final",
    statement: "Una ambulancia a $72$ km/h emite $640$ Hz. El conductor de un coche que va por delante oye $630$ Hz. ¿A qué velocidad y en qué sentido circula? Sonido: $340$ m/s.",
    datos: true,
    steps: [
      s(r`v_A = \dfrac{72}{3{,}6} = 20\ \text{m/s}`, "Pasamos a m/s."),
      s(r`f' = f\,\dfrac{v - v_C}{v - v_A}`, "El coche se aleja y la ambulancia lo persigue."),
      s(r`630 = 640 \cdot \dfrac{340 - v_C}{320} \Rightarrow 340 - v_C = 315`, "Sustituimos."),
      desde(0, s(r`v_C = 25\ \text{m/s} = 90\ \text{km/h}`, "Sale positiva: se mueve en el mismo sentido que la ambulancia.")),
    ],
    answer: "90 km/h en el mismo sentido",
  },
  {
    title: "La sirena que solo oye el perro", level: "reto", lesson: 7, kind: "Doppler", source: "Examen final",
    statement: "Un coche va a $30$ m/s y una ambulancia viene de frente a $v_A$ con una sirena de $1$ kHz. El conductor oye hasta $6$ kHz y su perro hasta $30$ kHz. ¿Para qué velocidades la oye solo el perro? Sonido: $300$ m/s.",
    datos: true,
    steps: [
      s(r`f' = f\,\dfrac{v + v_C}{v - v_A} = 1 \cdot \dfrac{330}{300 - v_A}\ \text{kHz}`, "Los dos se acercan."),
      s(r`\dfrac{330}{300 - v_A} > 6 \Rightarrow v_A > 245\ \text{m/s}`, "El conductor ya no la oye."),
      s(r`\dfrac{330}{300 - v_A} \le 30 \Rightarrow v_A \le 289\ \text{m/s}`, "El perro todavía la oye."),
      desde(0, s(r`245 < v_A \le 289\ \text{m/s} ; \quad 245 \cdot 3{,}6 = 882\ \text{km/h}`, "Más de 800 km/h: una ambulancia no puede.")),
    ],
    answer: "245 m/s < v_A ≤ 289 m/s; inalcanzable",
    answerTex: r`245 < v_A \le 289\ \text{m/s}`,
  },
  {
    title: "Silbar corriendo hacia una pared", level: "medio", lesson: 8, kind: "Doppler", source: "Examen final",
    statement: "Una persona corre a $5$ m/s hacia una pared mientras silba a $440$ Hz. ¿Qué frecuencia tiene el eco que oye? Sonido: $340$ m/s.",
    datos: true,
    steps: [
      desde(0, s(r`f_P = f\,\dfrac{v}{v - u} = 440 \cdot \dfrac{340}{335} \approx 446{,}6\ \text{Hz}`, "Lo que recibe la pared.")),
      desde(1, s(r`f' = f_P\,\dfrac{v + u}{v} = f\,\dfrac{v + u}{v - u}`, "La pared devuelve y el corredor se acerca.")),
      s(r`f' = 440 \cdot \dfrac{345}{335} \approx 453{,}1\ \text{Hz}`, "Sustituimos."),
    ],
    answer: "453,1 Hz",
  },
  {
    title: "Amplitud de una oscilación forzada", level: "medio", lesson: 9, kind: "Oscilación forzada",
    statement: "Una masa de $0{,}5$ kg con $k = 50$ N/m y $b = 1$ kg/s recibe una fuerza $2 \\cos \\omega t$ (N). Halla la amplitud para $\\omega = 5$ y $\\omega = 10$ rad/s.",
    steps: [
      { tex: String.raw`\omega_0 = \sqrt{\dfrac{50}{0{,}5}} = 10\ \text{rad/s}; \quad \gamma = \dfrac{1}{2 \cdot 0{,}5} = 1\ \text{s}^{-1}`, say: "Las constantes del oscilador." },
      { tex: String.raw`A(5) = \dfrac{4}{\sqrt{75^2 + 10^2}} \approx 0{,}053\ \text{m}`, say: "Lejos de la resonancia." },
      { tex: String.raw`A(10) = \dfrac{4}{2 \cdot 1 \cdot 10} = 0{,}20\ \text{m}`, say: "En la frecuencia propia crece casi cuatro veces." },
    ],
    answer: "A(5) ≈ 0,053 m; A(10) = 0,20 m", answerTex: String.raw`A(5) \approx 0{,}053\ \text{m}; \quad A(10) = 0{,}20\ \text{m}`,
  },
  {
    title: "Frecuencia de resonancia", level: "reto", lesson: 9, kind: "Oscilación forzada",
    statement: "Para el oscilador con $\\omega_0 = 10$ rad/s, $\\gamma = 1$ s$^{-1}$ y $F_0/m = 4$ N/kg, halla la frecuencia de resonancia, la amplitud máxima y el desfase en $\\omega = \\omega_0$.",
    steps: [
      { tex: String.raw`\omega_r = \sqrt{100 - 2} \approx 9{,}90\ \text{rad/s}`, say: "El máximo de la amplitud." },
      { tex: String.raw`A_{max} = \dfrac{4}{\sqrt{2^2 + (2 \cdot 9{,}90)^2}} \approx 0{,}201\ \text{m}`, say: "Sustituimos en la amplitud." },
      { tex: String.raw`\tan \delta = \dfrac{20}{0} \Rightarrow \delta = 90^\circ`, say: "La respuesta va un cuarto de ciclo por detrás." },
    ],
    answer: "ω_r ≈ 9,90 rad/s; 0,201 m; 90°", answerTex: String.raw`\omega_r \approx 9{,}90\ \text{rad/s}; \quad \delta = 90^\circ`,
  },
  ...delLibro(EJ_OYE, "oye7-ejercicios"),
];

const DIBUJOS: Record<string, ExerciseFigure> = {
  "Masa que arranca hacia atrás": MasFigura,
  "Periodo de un muelle en un fluido": PeriodoFigura,
  "Amplitud a la octava parte": OctavoFigura,
  "Función de onda desde una gráfica": GraficaExtremoFigura,
  "Cuerda tensada con 50 newtons": CrestasFigura,
  "Tensión con dos armónicos": ArmonicosFigura,
  "Dos ondas enfrentadas": SumaFigura,
  "Sonoridad de un altavoz": AltavozFigura,
  "Cuántos altavoces caben": VecinosFigura,
  "Dos fuentes y un punto descentrado": PuntoMedioFigura,
  "El coche que oye la ambulancia": AmbulanciaFigura,
  "La sirena que solo oye el perro": PerroFigura,
  "Silbar corriendo hacia una pared": EcoFigura,
};
export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => DIBUJOS[e.title] ?? null);

export default function OndasEjercicios() {
  return <ExerciseNotebook id="oye7-ejercicios" title="Oscilaciones y ondas" level="Ondas y Electromagnetismo; Tema 7" exercises={EXERCISES} figures={FIGURES} />;
}
