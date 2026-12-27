import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;

/** Tema 1. Números reales y complejos: «¿por qué?» de cada paso, por id de pregunta. */
export const DUDAS_TEMA_1: TestDoubts = {
  "a1-dos-abs": [
    { at: 1, doubts: [duda("a1-da-centro", "¿Por qué entre −1 y 4 la suma vale siempre 5?", [
      { say: "Quitamos las barras: en ese tramo x + 1 es positivo y x − 4 es negativo.", tex: r`|x + 1| = x + 1,\ |x - 4| = 4 - x` },
      { say: "Sumamos: la x se va.", tex: r`(x + 1) + (4 - x) = 5` },
    ], "Es la distancia de −1 a 4: desde un punto intermedio, las dos distancias la completan.")] },
    { at: 2, doubts: [duda("a1-da-fuera", "¿Por qué cambiamos los dos signos si x < −1?", [
      { say: "Probamos con x = −2: lo de dentro de las dos barras es negativo.", tex: r`-2 + 1 = -1,\ -2 - 4 = -6` },
      { say: "Quitamos cada barra cambiando el signo y sumamos.", tex: r`-(x + 1) - (x - 4) = 3 - 2x` },
    ], "A la derecha de 4 las dos barras se quitan sin cambiar nada.")] },
  ],
  "a1-triangular": [
    { at: 1, doubts: [duda("a1-tr-signos", "¿Por qué con signos distintos no hay igualdad?", [
      { say: "Sumamos 3 y −5: uno compensa al otro.", tex: r`3 + (-5) = -2` },
      { say: "Comparamos con la suma de los valores absolutos.", tex: r`|-2| = 2 < 3 + 5 = 8` },
    ], "Solo hay igualdad cuando los dos tienen el mismo signo o alguno es 0.")] },
    { at: 2, doubts: [duda("a1-tr-nombre", "¿Por qué se llama desigualdad triangular?", [
      { say: "Pensamos x e y como desplazamientos seguidos en la recta.", tex: r`0 \to x \to x + y` },
      { say: "Comparamos: ir directo nunca es más largo que ir en dos tramos.", tex: r`|x + y| \le |x| + |y|` },
    ], "En el plano es el lado de un triángulo, que nunca supera la suma de los otros dos.")] },
  ],
  "a1-producto": [
    { at: 1, doubts: [duda("a1-pr-cuatro", "¿Por qué salen cuatro términos?", [
      { say: "Multiplicamos el 2 por los dos términos del segundo factor.", tex: r`2 \cdot 1,\ 2 \cdot (-i)` },
      { say: "Multiplicamos también 3i por los dos.", tex: r`3i \cdot 1,\ 3i \cdot (-i)` },
    ], "Es la propiedad distributiva, igual que con binomios reales.")] },
    { at: 2, doubts: [duda("a1-pr-signo", "¿Por qué −3i² suma 3?", [
      { say: "Sustituimos i² por −1.", tex: r`-3i^2 = -3 \cdot (-1)` },
      { say: "Multiplicamos los signos.", tex: r`-3 \cdot (-1) = 3` },
    ], "Por eso la parte real es 2 + 3 = 5.")] },
  ],
  "a1-potencia-i": [
    { at: 1, doubts: [duda("a1-pi-ciclo", "¿Por qué se repiten cada cuatro?", [
      { say: "Calculamos las primeras potencias.", tex: r`i^1 = i,\ i^2 = -1,\ i^3 = -i,\ i^4 = 1` },
      { say: "Multiplicamos otra vez por i: volvemos a empezar.", tex: r`i^5 = i^4 \cdot i = i` },
    ], "Multiplicar por i es girar π/2: cuatro giros dan la vuelta entera.")] },
    { at: 2, doubts: [duda("a1-pi-resto", "¿Por qué desaparece el 506?", [
      { say: "Escribimos la potencia separando los bloques de cuatro.", tex: r`(i^4)^{506}` },
      { say: "Sustituimos i elevado a 4 por 1.", tex: r`1^{506} = 1` },
    ], "Solo queda i³ = −i.")] },
  ],
  "a1-cociente": [
    { at: 1, doubts: [duda("a1-co-conj", "¿Por qué multiplicamos por 1 − i?", [
      { say: "Buscamos que el denominador sea real.", tex: r`(1 + i)(1 - i) = 1 - i^2` },
      { say: "Calculamos.", tex: r`1 - (-1) = 2` },
    ], "Multiplicar arriba y abajo por lo mismo no cambia el cociente.")] },
    { at: 2, doubts: [duda("a1-co-cuadrado", "¿Cómo sale −2i?", [
      { say: "Desarrollamos el cuadrado de una resta.", tex: r`(1 - i)^2 = 1 - 2i + i^2` },
      { say: "Sustituimos i² = −1: los términos reales se anulan.", tex: r`1 - 2i - 1 = -2i` },
    ], "Dividido entre 2 queda −i.")] },
  ],
  "a1-argumento": [
    { at: 1, doubts: [duda("a1-ar-cuadrante", "¿Por qué la arcotangente no basta?", [
      { say: "Calculamos b/a para 1 + i y para −1 − i.", tex: r`\frac{1}{1} = \frac{-1}{-1} = 1` },
      { say: "Vemos que dan lo mismo aunque son puntos opuestos.", tex: r`\operatorname{arctg} 1 = \frac{\pi}{4}` },
    ], "La arcotangente solo devuelve ángulos del primer o cuarto cuadrante.")] },
    { at: 2, doubts: [duda("a1-ar-restar", "¿Por qué restamos π y no lo sumamos?", [
      { say: "Sumamos π: sale 5π/4.", tex: r`\frac{\pi}{4} + \pi = \frac{5\pi}{4} > \pi` },
      { say: "Restamos π: sale un ángulo del intervalo.", tex: r`\frac{\pi}{4} - \pi = -\frac{3\pi}{4}` },
    ], "Los dos son el mismo punto; el principal es el que cae en (−π; π].")] },
  ],
  "a1-exponencial": [
    { at: 1, doubts: [duda("a1-ex-modulo", "¿Por qué el módulo es √(1 + 3)?", [
      { say: "Elevamos al cuadrado las dos partes.", tex: r`(-1)^2 = 1,\ (\sqrt{3})^2 = 3` },
      { say: "Sumamos y sacamos la raíz.", tex: r`\sqrt{4} = 2` },
    ], "El signo de la parte real no afecta al módulo.")] },
    { at: 2, doubts: [duda("a1-ex-sumar", "¿Por qué sumamos π?", [
      { say: "Situamos z: parte real negativa e imaginaria positiva.", tex: r`-1 + \sqrt{3}\,i` },
      { say: "Comprobamos que −π/3 apunta al cuarto cuadrante, al opuesto de z.", tex: r`-\frac{\pi}{3} + \pi = \frac{2\pi}{3}` },
    ], "Sumar π lleva del cuarto cuadrante al segundo.")] },
  ],
  "a1-moivre": [
    { at: 1, doubts: [duda("a1-mo-modulo", "¿Por qué el módulo es 32?", [
      { say: "Escribimos √2 como potencia de 2.", tex: r`\sqrt{2} = 2^{1/2}` },
      { say: "Elevamos a 10.", tex: r`(2^{1/2})^{10} = 2^5 = 32` },
    ], "De Moivre eleva el módulo a la potencia.")] },
    { at: 2, doubts: [duda("a1-mo-vuelta", "¿Por qué 5π/2 es lo mismo que π/2?", [
      { say: "Restamos una vuelta entera.", tex: r`\frac{5\pi}{2} - 2\pi = \frac{\pi}{2}` },
      { say: "Recordamos que una vuelta entera no mueve el punto.", tex: r`e^{2\pi i} = 1` },
    ], "El ángulo π/2 apunta hacia arriba: 32i.")] },
  ],
  "a1-por-2i": [
    { at: 1, doubts: [duda("a1-2i-exp", "¿Por qué el argumento de 2i es π/2?", [
      { say: "Situamos 2i: está en el eje imaginario, por encima del origen.", tex: r`(0;\ 2)` },
      { say: "Medimos el ángulo desde el semieje real positivo.", tex: r`\theta = \frac{\pi}{2}` },
    ], "Su módulo es 2.")] },
    { at: 2, doubts: [duda("a1-2i-suma", "¿Por qué se suman los argumentos?", [
      { say: "Multiplicamos dos exponenciales de la misma base.", tex: r`e^{i\alpha}\,e^{i\theta} = e^{i(\alpha + \theta)}` },
      { say: "Comprobamos con 1: multiplicado por 2i da 2i, girado π/2 y al doble.", tex: r`1 \cdot 2i = 2i` },
    ], "Sumar un ángulo positivo es girar en sentido antihorario.")] },
  ],
  "a1-inverso": [
    { at: 1, doubts: [duda("a1-in-conj", "¿Por qué z por su conjugado es |z|²?", [
      { say: "Escribimos z = a + bi y multiplicamos por a − bi.", tex: r`(a + bi)(a - bi) = a^2 - b^2 i^2` },
      { say: "Sustituimos i² = −1.", tex: r`a^2 + b^2 = |z|^2` },
    ], "Por eso el conjugado dividido entre |z|² es el inverso.")] },
    { at: 2, doubts: [duda("a1-in-exp", "¿Por qué el argumento cambia de signo?", [
      { say: "Escribimos 1 como e elevado a 0 y dividimos.", tex: r`\frac{e^{i \cdot 0}}{e^{i\theta}} = e^{i(0 - \theta)}` },
      { say: "Al dividir se restan los ángulos.", tex: r`0 - \theta = -\theta` },
    ], "Solo si |z| = 1 el inverso coincide con el conjugado.")] },
  ],
  "a1-raices-cuartas": [
    { at: 1, doubts: [duda("a1-rc-cuatro", "¿Por qué son cuatro raíces?", [
      { say: "Sumamos vueltas enteras al ángulo antes de dividir entre 4.", tex: r`\frac{\theta + 2k\pi}{4}` },
      { say: "Damos valores a k: con k = 4 se repite la primera.", tex: r`k = 0, 1, 2, 3` },
    ], "Un complejo no nulo tiene exactamente n raíces n-ésimas.")] },
    { at: 2, doubts: [duda("a1-rc-opuesta", "¿Por qué cada raíz tiene su opuesta?", [
      { say: "Avanzamos dos raíces: giramos dos veces π/2.", tex: r`e^{i\pi/2}\,e^{i\pi/2} = e^{i\pi} = -1` },
      { say: "Multiplicar por −1 es cambiar de signo.", tex: r`w_2 = -w_0,\ w_3 = -w_1` },
    ], "Por eso suman 0 de dos en dos.")] },
  ],
  "a1-cubicas": [
    { at: 1, doubts: [duda("a1-cu-pi", "¿Por qué el ángulo de −8 es π?", [
      { say: "Situamos −8: en el semieje real negativo.", tex: r`(-8;\ 0)` },
      { say: "Medimos media vuelta desde el semieje positivo.", tex: r`-8 = 8\,e^{i\pi}` },
    ], "Su módulo es 8, y su raíz cúbica, 2.")] },
    { at: 2, doubts: [duda("a1-cu-binomica", "¿Cómo pasamos 2e^(iπ/3) a binómica?", [
      { say: "Calculamos el coseno y el seno de π/3.", tex: r`\cos\frac{\pi}{3} = \frac{1}{2},\ \operatorname{sen}\frac{\pi}{3} = \frac{\sqrt{3}}{2}` },
      { say: "Multiplicamos por el módulo 2.", tex: r`1 + \sqrt{3}\,i` },
    ], "La de ángulo −π/3 es su conjugada.")] },
  ],
  "a1-imaginario-puro": [
    { at: 1, doubts: [duda("a1-ip-producto", "¿Cómo sale (a − 6) − (2 + 3a)i?", [
      { say: "Multiplicamos término a término por el conjugado de z₂.", tex: r`(1 - 3i)(a - 2i) = a - 2i - 3a\,i + 6i^2` },
      { say: "Sustituimos i² = −1 y agrupamos.", tex: r`(a - 6) - (2 + 3a)\,i` },
    ], "El denominador es a² + 4, real y positivo.")] },
    { at: 2, doubts: [duda("a1-ip-anular", "¿Por qué anulamos la parte real?", [
      { say: "Recordamos que imaginario puro es estar en el eje vertical.", tex: r`\text{Re}\,w = 0` },
      { say: "Comprobamos que con a = 6 la parte imaginaria no se anula.", tex: r`2 + 3 \cdot 6 = 20 \ne 0` },
    ], "El cociente vale −20i/40 = −i/2.")] },
  ],
  "a1-circunferencia": [
    { at: 1, doubts: [duda("a1-ci-centro", "¿Por qué el centro es 1 − i?", [
      { say: "Sacamos el signo menos factor común de los dos términos.", tex: r`-1 + i = -(1 - i)` },
      { say: "Leemos la distancia de z a ese punto.", tex: r`|z - (1 - i)|` },
    ], "Hay que escribirlo siempre como |z − c| para leer el centro.")] },
    { at: 2, doubts: [duda("a1-ci-interior", "¿Por qué no entra el interior?", [
      { say: "Tomamos el centro: su distancia a sí mismo es 0.", tex: r`|c - c| = 0 \ne 2` },
      { say: "Notamos que la igualdad solo la cumplen los puntos a distancia 2.", tex: r`|z - c| = 2` },
    ], "Con ≤ sería el círculo con su interior.")] },
  ],
  "a1-grado-impar": [
    { at: 1, doubts: [duda("a1-gi-pareja", "¿Por qué van en parejas?", [
      { say: "Conjugamos la igualdad p(z) = 0: los coeficientes reales no cambian.", tex: r`\overline{p(z)} = p(\overline{z})` },
      { say: "Concluimos que el conjugado también es raíz.", tex: r`p(\overline{z}) = \overline{0} = 0` },
    ], "Si z no es real, z y su conjugado son dos raíces distintas.")] },
    { at: 2, doubts: [duda("a1-gi-contar", "¿Por qué quedan un número impar de raíces reales?", [
      { say: "Contamos: n raíces en total y 2k no reales.", tex: r`n = (\text{reales}) + 2k` },
      { say: "Restamos: impar menos par es impar.", tex: r`n - 2k\ \text{impar}` },
    ], "Un número impar es al menos 1.")] },
  ],
  "a1-polinomio-i": [
    { at: 1, doubts: [duda("a1-pi-conj", "¿Por qué −i también tiene que ser raíz?", [
      { say: "Recordamos que los coeficientes son reales.", tex: r`p(\overline{z}) = \overline{p(z)}` },
      { say: "Conjugamos la raíz i.", tex: r`\overline{i} = -i` },
    ], "La pareja da el factor real x² + 1.")] },
    { at: 2, doubts: [duda("a1-pi-cero", "¿Cómo comprobamos que p(0) = −5?", [
      { say: "Sustituimos x = 0 en el producto.", tex: r`(0 + 1)(0 - 5)` },
      { say: "Multiplicamos.", tex: r`1 \cdot (-5) = -5` },
    ], "Hay otros: cualquier a(x² + 1)(x − r) con a·r = 5.")] },
  ],
};
