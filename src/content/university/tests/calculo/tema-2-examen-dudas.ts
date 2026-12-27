import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;

/** Tema 2. Preguntas de exámenes parciales: «¿por qué?» de cada paso, por id de pregunta. */
export const DUDAS_TEMA_2_EXAMEN: TestDoubts = {
  "c2x-sumas": [
    { at: 1, doubts: [duda("c2x-su-superior", "¿Por qué la suma superior queda por encima?", [
      { say: "En cada trozo, la suma superior usa el valor más alto de f.", tex: r`M_i = \sup f\ \text{en}\ [x_{i-1};\,x_i]` },
      { say: "Sus rectángulos cubren toda el área bajo la curva, y algo más.", tex: r`\sum M_i\,\Delta x_i \ge \int_0^1 f(x)\,dx` },
    ], "Con la inferior pasa al revés: sus rectángulos se quedan por debajo.")] },
    { at: 2, doubts: [duda("c2x-su-constante", "¿Puede una suma inferior valer 10?", [
      { say: "Si f vale 10 en todo [0; 1], todas las sumas valen 10.", tex: r`f = 10 \Rightarrow s(f, P) = S(f, P) = 10` },
      { say: "En general, la inferior no pasa de 10.", tex: r`s(f, P) \le 10` },
    ], "Por eso «s(f, P) ≥ 10 siempre» es falso: solo es igual en casos especiales.")] },
  ],
  "c2x-primitiva-cuadrado": [
    { at: 1, doubts: [duda("c2x-pc-potencia", "¿Por qué se integra como una potencia?", [
      { say: "La derivada de x − 3 es 1: la integral es como la de una potencia de x.", tex: r`\int u^n\,du = \frac{u^{n+1}}{n + 1}` },
      { say: "Con n = −2, el exponente pasa a −1.", tex: r`\frac{(x - 3)^{-1}}{-1} = -\frac{1}{x - 3}` },
    ], "Solo con n = −1 sale un logaritmo.")] },
    { at: 2, doubts: [duda("c2x-pc-derivar", "¿Cómo se deriva −1/(x − 3)?", [
      { say: "La escribimos como potencia.", tex: r`-(x - 3)^{-1}` },
      { say: "Bajamos el exponente y le restamos 1.", tex: r`-(-1)(x - 3)^{-2} = \frac{1}{(x - 3)^2}` },
    ], "Sale el integrando: la primitiva es correcta.")] },
  ],
};
