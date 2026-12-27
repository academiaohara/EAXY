"use client";

/** Ondas y Electromagnetismo; Tema 6: ejercicios resueltos. */

import { delLibro } from "../../uni-extra/ejercicios";
import { EJ_OYE } from "../../uni-extra/ej-oye";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import {
  BarraHiloFigura, BobinaFigura, BucleFigura, CampoYFigura, DosHilosFigura, GraficaBFigura, ImanFigura,
  RielFigura, SeisFigura, SolenoideFigura, ToroideFigura, VarillasVFigura, EspiraAcercaFigura,
} from "./InduccionFiguras";

const r = String.raw;
const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });
const f = (from: number, step: ExerciseStep): ExerciseStep => ({ ...step, fig: { from } });

export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Bobina alrededor de un solenoide", level: "basico", lesson: 1, kind: "Flujo magnético", source: "Examen final",
    statement: "Un solenoide muy largo de 5,0 cm de diámetro tiene 1200 espiras por metro y lleva 2,5 A. Lo rodea una bobina de 10 espiras rectangulares de 20 cm × 10 cm. Halla el flujo total en la bobina.",
    datos: true,
    steps: [
      f(0, s(r`B = \mu_0\,n\,I = \mu_0 \cdot 1200 \cdot 2{,}5 = 3000\,\mu_0\ \text{T}`, "Solo hay campo dentro del solenoide.")),
      f(1, s(r`S = \pi a^2 = \pi \cdot 0{,}025^2\ \text{m}^2`, "El área que cuenta es la sección del solenoide, no la del rectángulo.")),
      f(2, s(r`\Phi = N\,B\,S = 10 \cdot 3000\,\mu_0 \cdot \pi \cdot 0{,}025^2 = 18{,}75\,\mu_0\,\pi\ \text{Wb}`, "Sumamos el flujo de las diez espiras.")),
      s(r`\Phi \approx 7{,}4 \cdot 10^{-5}\ \text{Wb}`, "Con el valor de μ₀ queda este número."),
    ],
    answer: "18,75 μ₀π Wb ≈ 7,4 · 10⁻⁵ Wb", answerTex: r`18{,}75\,\mu_0\pi \approx 7{,}4 \cdot 10^{-5}\ \text{Wb}`,
  },
  {
    title: "Un imán que cae junto a una espira", level: "basico", lesson: 2, kind: "Sentido de la corriente", source: "Examen final",
    statement: "En cinco casos un imán cae y una espira está en reposo. En cada dibujo se indica el sentido de la corriente inducida visto desde arriba. ¿Qué dibujos son correctos?",
    datos: true,
    steps: [
      s(r`\vec{B}_{iman}: \; N \to \text{fuera}, \; S \to \text{dentro}`, "El campo sale del polo N y entra por el S: eso fija hacia dónde apunta en la espira."),
      f(1, s(r`1: \; \vec{B} \downarrow, \; \Phi \downarrow \; \Rightarrow \; \vec{B}_{ind} \downarrow \; \Rightarrow \; \text{horaria}`, "El imán se aleja con el N por debajo. El dibujo 1 es correcto.")),
      f(2, s(r`2: \; \vec{B} \downarrow, \; \Phi \uparrow \; \Rightarrow \; \vec{B}_{ind} \uparrow \; \Rightarrow \; \text{antihoraria}`, "Se acerca con el N por delante. El 2 es correcto.")),
      f(3, s(r`3: \; \vec{B} \uparrow, \; \Phi \uparrow \; \Rightarrow \; \vec{B}_{ind} \downarrow \; \Rightarrow \; \text{horaria}`, "Con el S por delante sale al revés que en el dibujo: el 3 es falso.")),
      f(4, s(r`4: \; \vec{B} \uparrow, \; \Phi \downarrow \; \Rightarrow \; \vec{B}_{ind} \uparrow \; \Rightarrow \; \text{antihoraria}`, "Se aleja con el N por arriba. El 4 es correcto.")),
      f(5, s(r`5: \; \vec{B} \downarrow, \; \Phi \downarrow \; \Rightarrow \; \text{horaria}`, "Es la situación del dibujo 1, pero dibujada al revés: el 5 es falso.")),
    ],
    answer: "Correctos: 1, 2 y 4",
  },
  {
    title: "Ordenar las fem de una gráfica B(t)", level: "basico", lesson: 2, kind: "Ordenar fem", source: "Examen final",
    statement: "Una espira está fija, perpendicular a un campo uniforme cuyo módulo varía como en la gráfica. Ordena los intervalos 1 a 4 de menor a mayor fem inducida.",
    datos: true,
    steps: [
      s(r`|\varepsilon| = S|\dfrac{dB}{dt}|`, "El área es fija: la fem es proporcional a la pendiente."),
      f(1, s(r`|\dfrac{dB}{dt}|_1 = \dfrac{4}{1} = 4; \quad |\dfrac{dB}{dt}|_2 = 0`, "Subida fuerte en el 1 y tramo plano en el 2.")),
      f(2, s(r`|\dfrac{dB}{dt}|_3 = \dfrac{2}{1} = 2; \quad |\dfrac{dB}{dt}|_4 = \dfrac{2}{2} = 1`, "Las bajadas también inducen: cuenta el módulo.")),
      f(3, s(r`\varepsilon_2 < \varepsilon_4 < \varepsilon_3 < \varepsilon_1`, "Ordenamos por pendiente, de menor a mayor.")),
    ],
    answer: "2, 4, 3, 1",
  },
  {
    title: "Seis espiras que se mueven", level: "medio", lesson: 4, kind: "Ordenar fem", source: "Examen parcial",
    statement: "Seis espiras rectangulares iguales se mueven con la misma velocidad hacia la derecha. En cada región el campo es uniforme y su módulo lo indica la densidad de marcas. Ordena las fem de mayor a menor y da el sentido de cada corriente.",
    datos: true,
    steps: [
      s(r`|\varepsilon| = B\,\ell\,v`, "Solo hay fem si la espira corta un borde lateral; ℓ es el lado que lo corta."),
      f(1, s(r`\varepsilon_B = \varepsilon_C = 0`, "B está entera dentro y C corta el borde superior, paralelo a v: su flujo no cambia.")),
      f(2, s(r`B_F > B_D > B_A; \quad \ell_F = \ell_E > \ell_D = \ell_A`, "Comparamos densidad de campo y lado que corta el borde.")),
      f(3, s(r`\varepsilon_F > \varepsilon_E > \varepsilon_D > \varepsilon_A > \varepsilon_B = \varepsilon_C = 0`, "E y D tienen el mismo campo, y E corta con el lado largo.")),
      f(4, s(r`\text{A, D, F: antihoraria}; \quad \text{E: horaria}`, "Lenz en cada una: sale y el saliente baja (A, F), entra y el entrante sube (D), sale y el entrante baja (E).")),
    ],
    answer: "F > E > D > A > B = C = 0; A, D y F, antihoraria; E, horaria",
  },
  {
    title: "Varilla sobre dos barras en V", level: "medio", lesson: 3, kind: "Varilla que se mueve", source: "Examen final",
    statement: "Dos barras conductoras parten de O formando 45° con los ejes. Una varilla horizontal se apoya en ellas en A y B y sube con velocidad constante v; en $t = 0$ estaba en O. Hay un campo uniforme B entrante. Halla la fem en el circuito AOB en función de t y su sentido.",
    datos: true,
    steps: [
      f(0, s(r`y = v\,t; \quad AB = 2y = 2vt`, "A 45°, cada extremo está a la misma distancia horizontal que la altura.")),
      f(1, s(r`S = \dfrac{AB \cdot y}{2} = \dfrac{2vt \cdot vt}{2} = v^2 t^2`, "El circuito es un triángulo.")),
      f(2, s(r`\Phi = B\,S = B\,v^2 t^2`, "Campo uniforme y perpendicular.")),
      s(r`|\varepsilon| = \dfrac{d\Phi}{dt} = 2\,B\,v^2 t`, "Derivamos respecto al tiempo."),
      f(4, s(r`\Phi \uparrow \; \Rightarrow \; \vec{B}_{ind} \text{ saliente} \; \Rightarrow \; \text{antihoraria}`, "El flujo entrante crece: la corriente crea campo saliente.")),
    ],
    answer: "2Bv²t, antihoraria",
  },
  {
    title: "Riel móvil en un campo que crece", level: "reto", lesson: 4, kind: "Varilla que se mueve", source: "Examen parcial",
    statement: "Un circuito rectangular de resistencia R tiene un riel móvil de longitud L que parte de $x = 0$ hacia la derecha con velocidad constante v. El campo, entrante, es $B(t) = B_0\\left(1 - \\frac{1}{1+t}\\right)$. Halla la fem y la corriente, la fuerza sobre el riel y la potencia disipada.",
    datos: true,
    steps: [
      f(0, s(r`B = \dfrac{B_0\,t}{1+t}; \quad S = L\,v\,t`, "Cambian a la vez el campo y el área.", "a) Fem y corriente")),
      f(1, s(r`\Phi = B\,S = \dfrac{B_0 L v\,t^2}{1+t}`, "Escribimos el flujo completo.")),
      s(r`|\varepsilon| = \dfrac{d\Phi}{dt} = \dfrac{B_0 L v\,t\,(t+2)}{(1+t)^2}`, "Derivamos el cociente."),
      f(3, s(r`i = \dfrac{|\varepsilon|}{R} = \dfrac{B_0 L v\,t\,(t+2)}{R\,(1+t)^2}`, "El flujo entrante crece: la corriente es antihoraria.")),
      f(4, s(r`F = i\,L\,B(t) = \dfrac{B_0^2 L^2 v\,t^2 (t+2)}{R\,(1+t)^3}`, "La fuerza usa el campo de ese instante, no B₀. Va hacia la izquierda.", "b) Fuerza")),
      s(r`P = i^2 R = \dfrac{B_0^2 L^2 v^2 t^2 (t+2)^2}{R\,(1+t)^4}`, "La potencia disipada es la de la resistencia.", "c) Potencia"),
    ],
    answer: "i = B₀Lvt(t+2)/(R(1+t)²), antihoraria; F = B₀²L²vt²(t+2)/(R(1+t)³), a la izquierda; P = i²R", answerTex: r`i = \dfrac{B_0 L v\,t\,(t+2)}{R\,(1+t)^2} \text{ (antihoraria)}; \quad F = \dfrac{B_0^2 L^2 v\,t^2(t+2)}{R(1+t)^3}; \quad P = i^2 R`,
  },
  {
    title: "Bucle de acero que se cierra", level: "medio", lesson: 4, kind: "Espira que cambia de tamaño", source: "Examen final",
    statement: "Un hilo de acero de 0,10 mm de diámetro y resistividad $1{,}7\\cdot 10^{-7}\\ \\Omega\\,\\text{m}$ forma un bucle circular de 30 cm de radio. Al tirar de sus extremos, el radio disminuye 2 cm cada segundo. Hay un campo entrante de 0,50 T. Halla la fem a los 9 s y la corriente con su sentido.",
    datos: true,
    steps: [
      f(0, s(r`r = r_0 - u\,t = 30 - 2 \cdot 9 = 12\ \text{cm}`, "Radio del bucle a los 9 s, con u el ritmo de cierre.", "a) Fem")),
      f(1, s(r`|\varepsilon| = B\,2\pi r\,u = 0{,}50 \cdot 2\pi \cdot 0{,}12 \cdot 0{,}02`, "Derivamos el flujo B π r².")),
      s(r`|\varepsilon| = 2{,}4 \cdot 10^{-3}\,\pi \approx 7{,}5 \cdot 10^{-3}\ \text{V}`, "Calculamos."),
      s(r`R = \rho\,\dfrac{2\pi r}{\pi (d/2)^2} = 1{,}7 \cdot 10^{-7} \cdot \dfrac{2\pi \cdot 0{,}12}{\pi \cdot (5 \cdot 10^{-5})^2} \approx 16{,}3\ \Omega`, "La longitud es la del bucle y el área, la sección del hilo.", "b) Corriente"),
      s(r`i = \dfrac{|\varepsilon|}{R} \approx 4{,}6 \cdot 10^{-4}\ \text{A}`, "Ley de Ohm."),
      f(5, s(r`\Phi \downarrow \; \Rightarrow \; \vec{B}_{ind} \text{ entrante} \; \Rightarrow \; \text{horaria}`, "El flujo entrante disminuye y la corriente lo repone.")),
    ],
    answer: "7,5 · 10⁻³ V; 4,6 · 10⁻⁴ A, horaria", answerTex: r`\varepsilon \approx 7{,}5\cdot 10^{-3}\ \text{V}; \; i \approx 4{,}6\cdot 10^{-4}\ \text{A} \text{ (horaria)}`,
  },
  {
    title: "Barra y espira junto a un hilo", level: "medio", lesson: 6, kind: "Espira junto a un hilo", source: "Examen final",
    statement: "Un hilo muy largo lleva 30 A hacia la derecha. a) Una barra ab de 2 cm, perpendicular al hilo y con el extremo a a 2 cm de él, se mueve paralela al hilo, hacia la derecha, a π cm/s: halla la diferencia de potencial y qué extremo es el positivo. b) Se cambia por una espira de 2 cm (perpendicular al hilo) por $\\sqrt{10\\pi}$ cm (paralelo) y 10 Ω, con la misma velocidad: halla la corriente. c) La espira se aleja del hilo a esa velocidad desde los 2 cm: halla la fuerza total en $t = 1/\\pi$ s.",
    datos: true,
    steps: [
      f(0, s(r`|V_a - V_b| = \int_d^{d+L} v\,\dfrac{\mu_0 I}{2\pi r}\,dr = \dfrac{\mu_0 I v}{2\pi}\ln\dfrac{d+L}{d}`, "B cambia a lo largo de la barra: integramos v B.", "a) Barra")),
      f(1, s(r`V_a - V_b = 2 \cdot 10^{-7} \cdot 30 \cdot 0{,}01\pi \cdot \ln 2 = 6\pi \ln 2 \cdot 10^{-8}\ \text{V}`, "v × B apunta hacia el hilo: a es el extremo positivo.")),
      f(2, s(r`\Phi = \text{constante} \; \Rightarrow \; i = 0`, "Al moverse paralela al hilo, la distancia no cambia.", "b) Espira paralela")),
      f(3, s(r`r = d + v\,t = 2 + \pi \cdot \dfrac{1}{\pi} = 3\ \text{cm}`, "Posición del lado cercano en ese instante.", "c) Espira que se aleja")),
      s(r`|\varepsilon| = \dfrac{\mu_0 I w v}{2\pi}\left(\dfrac{1}{r} - \dfrac{1}{r+L}\right) = \dfrac{\mu_0 I w L v}{2\pi\,r(r+L)}`, "Derivamos el flujo con el logaritmo; w es el lado paralelo."),
      f(5, s(r`F = i\,w\,(B_{cerca} - B_{lejos}) = \left(\dfrac{\mu_0 I w L}{2\pi\,r(r+L)}\right)^2 \dfrac{v}{R}`, "La corriente es i = fem / R y la fuerza total atrae la espira hacia el hilo.")),
      s(r`F = \left(8 \cdot 10^{-5}\right)^2 \cdot 10\pi \cdot 10^{-4} \cdot \dfrac{0{,}01\pi}{10} = 6{,}4\,\pi^2 \cdot 10^{-15}\ \text{N}`, "Sustituimos: el paréntesis vale 8·10⁻⁵ T y w² = 10π cm²."),
    ],
    answer: "6π ln 2 · 10⁻⁸ V, con a positivo; i = 0; F = 6,4π² · 10⁻¹⁵ N, hacia el hilo", answerTex: r`V_a - V_b = 6\pi \ln 2 \cdot 10^{-8}\ \text{V}; \quad i = 0; \quad F = 6{,}4\,\pi^2 \cdot 10^{-15}\ \text{N}`,
  },
  {
    title: "Espira que se acerca a un hilo", level: "medio", lesson: 6, kind: "Espira junto a un hilo", source: "Examen final",
    statement: "Una espira rectangular de resistencia R, con lado a perpendicular al hilo y b paralelo, se acerca con velocidad constante v a un hilo muy largo con corriente I hacia arriba. En $t = 0$ el lado más próximo está a distancia l. Halla el flujo en función de t, la fem, la corriente con su sentido y la fuerza total. Desprecia la autoinducción.",
    datos: true,
    steps: [
      f(0, s(r`d(t) = l - v\,t`, "Distancia del lado cercano al hilo.", "a) Flujo")),
      f(1, s(r`\Phi(t) = \dfrac{\mu_0 I b}{2\pi}\ln\dfrac{d+a}{d}`, "Integramos en franjas paralelas al hilo; B es entrante.")),
      s(r`|\varepsilon| = \dfrac{\mu_0 I b}{2\pi}\left(\dfrac{1}{d} - \dfrac{1}{d+a}\right)v = \dfrac{\mu_0 I a b v}{2\pi\,d(d+a)}`, "Derivamos con la regla de la cadena; d' = −v.", "b) Fem"),
      f(3, s(r`i = \dfrac{|\varepsilon|}{R} = \dfrac{\mu_0 I a b v}{2\pi R\,d(d+a)}`, "El flujo entrante crece: la corriente es antihoraria.", "c) Corriente")),
      f(4, s(r`F = i\,b\,(B(d) - B(d+a)) = \left(\dfrac{\mu_0 I a b}{2\pi\,d(d+a)}\right)^2 \dfrac{v}{R}`, "La fuerza total repele: empuja la espira lejos del hilo.", "d) Fuerza")),
    ],
    answer: "F = (μ₀Iab/(2πd(d+a)))²v/R, con d = l − vt", answerTex: r`F = \left(\dfrac{\mu_0 I a b}{2\pi d(d+a)}\right)^2\dfrac{v}{R}`,
  },
  {
    title: "Espira entre dos hilos", level: "reto", lesson: 6, kind: "Espira junto a un hilo", source: "Examen final",
    statement: "Una espira de base b, altura c y resistencia R está a distancia a a la derecha de un hilo vertical con corriente $I_1$ constante hacia arriba, y a distancia d por debajo de un hilo horizontal con $I_2 = I_0(1 + \\operatorname{sen}\\omega t)$ hacia la derecha. Halla el flujo, la fem y la corriente en un instante en que $I_2$ disminuye, y la fuerza total.",
    datos: true,
    steps: [
      f(0, s(r`\Phi_1 = \dfrac{\mu_0 I_1 c}{2\pi}\ln\dfrac{a+b}{a}`, "El hilo vertical: franjas verticales. Campo entrante.", "a) Flujo")),
      f(1, s(r`\Phi = \Phi_1 + \dfrac{\mu_0 I_2 b}{2\pi}\ln\dfrac{d+c}{d}`, "El horizontal: franjas horizontales. También entrante, así que se suman.")),
      s(r`|\varepsilon| = \dfrac{\mu_0 b}{2\pi}\ln\dfrac{d+c}{d}\, I_0\,\omega |\cos\omega t|`, "Solo cambia I₂; el primer término es constante.", "b) Fem y corriente"),
      f(3, s(r`i = \dfrac{|\varepsilon|}{R}; \quad \Phi \downarrow \; \Rightarrow \; \text{horaria}`, "El flujo entrante disminuye y la corriente lo repone.")),
      f(4, s(r`F_x = -\dfrac{\mu_0 I_1 i\,c}{2\pi}\left(\dfrac{1}{a} - \dfrac{1}{a+b}\right)`, "Lados verticales con el hilo 1: atraen hacia él, a la izquierda.", "c) Fuerza")),
      f(5, s(r`F_y = +\dfrac{\mu_0 I_2 i\,b}{2\pi}\left(\dfrac{1}{d} - \dfrac{1}{d+c}\right)`, "Lados horizontales con el hilo 2: atraen hacia arriba. Las demás fuerzas se anulan por parejas.")),
    ],
    answer: "Corriente horaria y atracción hacia los dos hilos", answerTex: r`i = \dfrac{\mu_0 b\,I_0\,\omega |\cos\omega t|}{2\pi R}\ln\dfrac{d+c}{d} \text{ (horaria)}; \quad F_x < 0; \; F_y > 0`,
  },
  {
    title: "Campo que crece con la altura", level: "reto", lesson: 7, kind: "Campo que cambia con la posición", source: "Examen final",
    statement: "Una espira rectangular de lados a (según y) y b (según x), con un vértice en el origen y resistencia R, está en el plano xy. El campo es $B = k\\,y\\,t^2$, perpendicular y saliente. Halla el flujo, la fem, la corriente con su sentido y la fuerza sobre cada lado.",
    datos: true,
    steps: [
      f(0, s(r`\Phi = \int_0^a k\,y\,t^2\,b\,dy = \dfrac{k\,a^2 b\,t^2}{2}`, "Franjas horizontales: en cada una B es constante.", "a) Flujo")),
      f(1, s(r`|\varepsilon| = \dfrac{d\Phi}{dt} = k\,a^2 b\,t`, "Derivamos respecto a t.", "b) Fem y corriente")),
      f(2, s(r`i = \dfrac{k\,a^2 b\,t}{R}`, "El flujo saliente crece: corriente horaria.")),
      f(3, s(r`F_{y=0} = 0; \quad F_{y=a} = i\,b\,k\,a\,t^2 = \dfrac{k^2 a^3 b^2 t^3}{R}`, "Abajo B es cero. Arriba apunta hacia −y, hacia dentro de la espira.", "c) Fuerzas")),
      f(4, s(r`F_{vert} = i\int_0^a k\,y\,t^2\,dy = \dfrac{k^2 a^4 b\,t^3}{2R}`, "En los lados verticales B cambia con y. Salen opuestas y se anulan.")),
    ],
    answer: "Total: k²a³b²t³/R hacia −y", answerTex: r`F = \dfrac{k^2 a^3 b^2 t^3}{R}`,
  },
  {
    title: "Solenoide y bobina que lo abraza", level: "medio", lesson: 8, kind: "Inducción mutua", source: "Examen parcial",
    statement: "Un solenoide muy largo de radio a y n espiras por metro lleva $I = I_0(1 - e^{-t/\\tau})$. Lo abraza una bobina coaxial de N espiras y radio b > a. Halla la fem en la bobina, el sentido de la corriente inducida y la inducción mutua.",
    datos: true,
    steps: [
      s(r`B = \mu_0\,n\,I`, "Campo dentro del solenoide; fuera es nulo."),
      f(1, s(r`\Phi_{total} = N\,B\,\pi a^2 = \mu_0\,n\,N\,\pi a^2\,I`, "El área con campo es la del solenoide, no π b².")),
      s(r`M = \dfrac{\Phi_{total}}{I} = \mu_0\,n\,N\,\pi a^2`, "Dividimos el flujo de la bobina por la corriente que lo crea."),
      s(r`|\varepsilon| = M\,\dfrac{dI}{dt} = \dfrac{\mu_0 n N \pi a^2 I_0}{\tau}\,e^{-t/\tau}`, "Derivamos la corriente."),
      f(4, s(r`\Phi \uparrow \; \Rightarrow \; i_{ind} \text{ opuesta a } I`, "La corriente crece, así que la inducida gira al revés que la del solenoide.")),
    ],
    answer: "μ₀nNπa²I₀e^(−t/τ)/τ, opuesta a I; M = μ₀nNπa²", answerTex: r`M = \mu_0\,n\,N\,\pi a^2; \quad |\varepsilon| = \dfrac{\mu_0 n N \pi a^2 I_0}{\tau}e^{-t/\tau}`,
  },
  {
    title: "Toroide alrededor de un hilo", level: "reto", lesson: 8, kind: "Inducción mutua", source: "Examen final",
    statement: "Una bobina toroidal de sección rectangular (radio interior a, ancho radial b, altura c) y N vueltas tiene en su eje un hilo recto muy largo con $I = I_0\\,\\operatorname{sen}\\omega t$. Halla el flujo en el toroide, la tensión en circuito abierto y la inducción mutua.",
    datos: true,
    steps: [
      s(r`B = \dfrac{\mu_0 I}{2\pi r}`, "El hilo crea un campo que rodea el eje y atraviesa cada vuelta de frente.", "a) Flujo"),
      f(1, s(r`\Phi_1 = \int_a^{a+b} \dfrac{\mu_0 I}{2\pi r}\,c\,dr = \dfrac{\mu_0 I c}{2\pi}\ln\dfrac{a+b}{a}`, "Una vuelta: franjas de altura c y ancho dr.")),
      f(2, s(r`\Phi = \dfrac{\mu_0 N I c}{2\pi}\ln\left(1 + \dfrac{b}{a}\right)`, "Las N vueltas reciben el mismo flujo.")),
      s(r`V = -\dfrac{d\Phi}{dt} = -\dfrac{\mu_0 N c I_0 \omega}{2\pi}\ln\left(1 + \dfrac{b}{a}\right)\cos\omega t`, "Sin circuito cerrado la tensión es la fem.", "b) Tensión"),
      s(r`M = \dfrac{\Phi}{I} = \dfrac{\mu_0 N c}{2\pi}\ln\left(1 + \dfrac{b}{a}\right)`, "Flujo del toroide por cada amperio del hilo.", "c) Inducción mutua"),
    ],
    answer: "M = μ₀Nc ln(1 + b/a)/(2π)", answerTex: r`M = \dfrac{\mu_0 N c}{2\pi}\ln\left(1+\dfrac{b}{a}\right)`,
  },
  {
    title: "Conectar una bobina", level: "medio", lesson: 9, kind: "Transitorio RL",
    statement: "Se conectan en serie $10$ V, $5\\ \\Omega$ y $0{,}5$ H. Halla τ, la corriente final, la corriente en $t = 0{,}1$ s y la energía final de la bobina.",
    steps: [
      { tex: String.raw`\tau = \dfrac{0{,}5}{5} = 0{,}1\ \text{s}`, say: "La constante de tiempo." },
      { tex: String.raw`I_f = \dfrac{10}{5} = 2\ \text{A}`, say: "Al final la bobina es un cable." },
      { tex: String.raw`I(0{,}1) = 2 (1 - e^{-1}) \approx 1{,}26\ \text{A}`, say: "Ha pasado un tiempo τ." },
      { tex: String.raw`U = \dfrac{1}{2} \cdot 0{,}5 \cdot 2^2 = 1\ \text{J}`, say: "Energía del campo magnético." },
    ],
    answer: "τ = 0,1 s; 2 A; 1,26 A; 1 J", answerTex: String.raw`I(0{,}1) \approx 1{,}26\ \text{A}; \quad U = 1\ \text{J}`,
  },
  {
    title: "Desconectar una bobina", level: "basico", lesson: 9, kind: "Transitorio RL",
    statement: "Por una bobina de $0{,}4$ H circulan $2$ A cuando se desconecta la pila y queda cerrada sobre $20\\ \\Omega$. Halla la tensión inicial en la resistencia y la corriente a los $0{,}04$ s.",
    steps: [
      { tex: String.raw`V_R(0) = 20 \cdot 2 = 40\ \text{V}`, say: "La corriente no salta: sigue siendo 2 A." },
      { tex: String.raw`\tau = \dfrac{0{,}4}{20} = 0{,}02\ \text{s}`, say: "La constante de tiempo." },
      { tex: String.raw`I(0{,}04) = 2 e^{-2} \approx 0{,}27\ \text{A}`, say: "Han pasado dos constantes de tiempo." },
    ],
    answer: "40 V; 0,27 A", answerTex: String.raw`V_R = 40\ \text{V}; \quad I \approx 0{,}27\ \text{A}`,
  },
  {
    title: "Un circuito RLC en serie", level: "medio", lesson: 10, kind: "Corriente alterna",
    statement: "Una fuente de $100$ V de amplitud y $\\omega = 100$ rad/s alimenta en serie $R = 30\\ \\Omega$, $L = 0{,}7$ H y $C = 333\\ \\mu\\text{F}$. Halla la impedancia, la amplitud de la corriente, el desfase y la potencia media.",
    steps: [
      { tex: String.raw`X_L = 100 \cdot 0{,}7 = 70\ \Omega; \quad X_C = \dfrac{1}{100 \cdot 333 \cdot 10^{-6}} \approx 30\ \Omega`, say: "Las dos reactancias." },
      { tex: String.raw`Z = \sqrt{30^2 + (70 - 30)^2} = 50\ \Omega`, say: "La impedancia." },
      { tex: String.raw`I_0 = \dfrac{100}{50} = 2\ \text{A}`, say: "La amplitud de la corriente." },
      { tex: String.raw`\tan \varphi = \dfrac{40}{30} \Rightarrow \varphi \approx 53{,}1^\circ`, say: "La corriente va retrasada." },
      { tex: String.raw`P = \dfrac{1}{2} \cdot 100 \cdot 2 \cdot 0{,}6 = 60\ \text{W}`, say: "Potencia media." },
    ],
    answer: "Z = 50 Ω; 2 A; 53,1°; 60 W", answerTex: String.raw`Z = 50\ \Omega; \quad P = 60\ \text{W}`,
  },
  {
    title: "Resonancia de un circuito", level: "basico", lesson: 10, kind: "Corriente alterna",
    statement: "Un circuito en serie tiene $L = 0{,}1$ H, $C = 10\\ \\mu\\text{F}$, $R = 50\\ \\Omega$ y una fuente de $10$ V de amplitud. Halla la frecuencia de resonancia y las amplitudes de la corriente y de la tensión en la bobina.",
    steps: [
      { tex: String.raw`\omega_0 = \dfrac{1}{\sqrt{0{,}1 \cdot 10^{-5}}} = 1000\ \text{rad/s}; \quad f \approx 159\ \text{Hz}`, say: "La frecuencia de resonancia." },
      { tex: String.raw`I_0 = \dfrac{10}{50} = 0{,}2\ \text{A}`, say: "En resonancia Z = R." },
      { tex: String.raw`V_L = I_0\, \omega_0 L = 0{,}2 \cdot 100 = 20\ \text{V}`, say: "La bobina tiene más tensión que la fuente." },
    ],
    answer: "1000 rad/s; 0,2 A; 20 V", answerTex: String.raw`\omega_0 = 1000\ \text{rad/s}; \quad V_L = 20\ \text{V}`,
  },
  ...delLibro(EJ_OYE, "oye6-ejercicios"),
];

const DIBUJOS: Record<string, ExerciseFigure> = {
  "Bobina alrededor de un solenoide": SolenoideFigura,
  "Un imán que cae junto a una espira": ImanFigura,
  "Ordenar las fem de una gráfica B(t)": GraficaBFigura,
  "Seis espiras que se mueven": SeisFigura,
  "Varilla sobre dos barras en V": VarillasVFigura,
  "Riel móvil en un campo que crece": RielFigura,
  "Bucle de acero que se cierra": BucleFigura,
  "Barra y espira junto a un hilo": BarraHiloFigura,
  "Espira que se acerca a un hilo": EspiraAcercaFigura,
  "Espira entre dos hilos": DosHilosFigura,
  "Campo que crece con la altura": CampoYFigura,
  "Solenoide y bobina que lo abraza": BobinaFigura,
  "Toroide alrededor de un hilo": ToroideFigura,
};
export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => DIBUJOS[e.title] ?? null);

export default function InduccionEjercicios() {
  return <ExerciseNotebook id="oye6-ejercicios" title="Inducción electromagnética" level="Ondas y Electromagnetismo; Tema 6" exercises={EXERCISES} figures={FIGURES} />;
}
