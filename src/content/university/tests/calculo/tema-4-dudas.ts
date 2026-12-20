import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;

/** Tema 4. Funciones de varias variables: «¿por qué?» de cada paso, por id de pregunta. */
export const DUDAS_TEMA_4: TestDoubts = {
  "c4-dominio": [
    { at: 1, doubts: [duda("c4-do-raiz", "¿Por qué mayor o igual y no mayor?", [
      { say: "Comprobamos que la raíz de 0 existe.", tex: r`\sqrt{0} = 0` },
      { say: "Probamos un punto del borde: (3, 0).", tex: r`\sqrt{9 - 9 - 0} = 0` },
    ], "Los puntos del borde también son del dominio.")] },
    { at: 2, doubts: [duda("c4-do-disco", "¿Por qué es un disco?", [
      { say: "Escribimos la distancia al origen.", tex: r`d = \sqrt{x^2 + y^2}` },
      { say: "Pedimos que no pase de 3.", tex: r`x^2 + y^2 \le 9 \Leftrightarrow d \le 3` },
    ], "Son los puntos a distancia 3 o menos del origen.")] },
  ],
  "c4-nivel": [
    { at: 1, doubts: [duda("c4-ni-que", "¿Qué es una curva de nivel?", [
      { say: "Cortamos la superficie con un plano horizontal a altura c.", tex: r`z = c` },
      { say: "Proyectamos el corte sobre el plano xy.", tex: r`f(x, y) = c` },
    ], "Son los puntos donde f vale lo mismo.")] },
    { at: 2, doubts: [duda("c4-ni-eje", "¿Por qué tiene el eje horizontal?", [
      { say: "Observamos que x es la que depende de y al cuadrado.", tex: r`x = y^2 + c` },
      { say: "Damos valores opuestos a y: dan la misma x.", tex: r`y = 1,\ y = -1 \to x = 1 + c` },
    ], "Es simétrica respecto de la recta y = 0, que es su eje.")] },
  ],
  "c4-rectas": [
    { at: 1, doubts: [duda("c4-re-sustituir", "¿Por qué el numerador es 0?", [
      { say: "Elevamos al cuadrado y = x.", tex: r`y^2 = x^2` },
      { say: "Restamos.", tex: r`x^2 - x^2 = 0` },
    ], "Sobre la bisectriz, f vale 0 en todos los puntos.")] },
    { at: 2, doubts: [duda("c4-re-basta", "¿Entonces el límite doble vale 0?", [
      { say: "Probamos otra recta: el eje x, con y = 0.", tex: r`\frac{x^2}{x^2} = 1` },
      { say: "Comparamos con la bisectriz.", tex: r`1 \ne 0` },
    ], "No: una recta solo da un candidato; aquí el límite doble no existe.")] },
  ],
  "c4-no-existe": [
    { at: 1, doubts: [duda("c4-ne-valores", "¿Cómo salen 1/2 y 2/3?", [
      { say: "Sustituimos m = 0.", tex: r`\frac{1 + 0}{2 + 0} = \frac{1}{2}` },
      { say: "Sustituimos m = 1.", tex: r`\frac{1 + 1}{2 + 1} = \frac{2}{3}` },
    ], "Cada recta da su valor.")] },
    { at: 2, doubts: [duda("c4-ne-polares", "¿No hay que probar con polares?", [
      { say: "Recordamos para qué sirven las polares: para demostrar que un límite existe.", tex: r`|f - l| \le g(r) \to 0` },
      { say: "Aquí ya hay dos caminos con valores distintos.", tex: r`\frac{1}{2} \ne \frac{2}{3}` },
    ], "Con eso basta: el límite no existe y no hace falta nada más.")] },
  ],
  "c4-polares": [
    { at: 1, doubts: [duda("c4-po-cubo", "¿Cómo sale r al cubo?", [
      { say: "Elevamos x = r cos θ al cubo.", tex: r`x^3 = r^3\cos^3\theta` },
      { say: "Dividimos entre r².", tex: r`\frac{r^3}{r^2} = r` },
    ], "Queda r por el cubo del coseno.")] },
    { at: 2, doubts: [duda("c4-po-cota", "¿Por qué podemos quitar el coseno?", [
      { say: "Acotamos el coseno: está entre −1 y 1.", tex: r`|\cos^3\theta| \le 1` },
      { say: "Multiplicamos por r.", tex: r`|r\cos^3\theta| \le r` },
    ], "La cota no depende de θ y tiende a 0.")] },
  ],
  "c4-parcial": [
    { at: 1, doubts: [duda("c4-pa-constante", "¿Por qué x² se queda igual?", [
      { say: "Recordamos que en la parcial respecto de y, x no cambia.", tex: r`x = \text{cte}` },
      { say: "Derivamos la exponencial: es ella misma.", tex: r`(e^{y})' = e^{y}` },
    ], "Una constante por e elevado a y se deriva dejando la constante.")] },
    { at: 2, doubts: [duda("c4-pa-valor", "¿Cuánto vale e elevado a 0?", [
      { say: "Recordamos que todo número no nulo elevado a 0 es 1.", tex: r`e^0 = 1` },
      { say: "Multiplicamos por 2².", tex: r`4 \cdot 1 = 4` },
    ], "Por eso sale 4.")] },
  ],
  "c4-plano": [
    { at: 1, doubts: [duda("c4-pl-parciales", "¿Por qué 2 y 2?", [
      { say: "Derivamos x² + y² respecto de x.", tex: r`f_x = 2x` },
      { say: "Sustituimos x = 1.", tex: r`2 \cdot 1 = 2` },
    ], "Por simetría, fy también vale 2.")] },
    { at: 2, doubts: [duda("c4-pl-comprobar", "¿Cómo comprobamos el plano?", [
      { say: "Sustituimos el punto (1, 1).", tex: r`2 + 2 - 2 = 2` },
      { say: "Comparamos con la altura del punto.", tex: r`z_0 = 2` },
    ], "El plano pasa por (1, 1, 2), como debe.")] },
  ],
  "c4-diferenciable": [
    { at: 1, doubts: [duda("c4-di-continua", "¿Por qué diferenciable implica continua?", [
      { say: "Escribimos la diferenciabilidad: f se parece al plano tangente.", tex: r`f(x_0 + h, y_0 + k) = f(x_0, y_0) + f_x h + f_y k + E` },
      { say: "Hacemos h y k tender a 0: todo lo añadido tiende a 0.", tex: r`f(x_0 + h, y_0 + k) \to f(x_0, y_0)` },
    ], "Eso es justo la continuidad.")] },
    { at: 2, doubts: [duda("c4-di-parciales", "¿Y las parciales no bastan?", [
      { say: "Recordamos que las parciales solo miran por los ejes.", tex: r`(x_0 + t, y_0),\ (x_0, y_0 + t)` },
      { say: "Pensamos en xy/(x² + y²): tiene parciales 0 en el origen y por la bisectriz vale 1/2.", tex: r`f(t, t) = \frac{1}{2}` },
    ], "Tener parciales no asegura ni la continuidad.")] },
  ],
  "c4-gradiente": [
    { at: 1, doubts: [duda("c4-gr-fy", "¿Cómo sale x² + 3y²?", [
      { say: "Derivamos x²y respecto de y: x² queda como constante.", tex: r`(x^2y)_y = x^2` },
      { say: "Derivamos y³.", tex: r`(y^3)' = 3y^2` },
    ], "Sumamos los dos términos.")] },
    { at: 2, doubts: [duda("c4-gr-sustituir", "¿Cómo sale 13?", [
      { say: "Elevamos y = 2 al cuadrado y multiplicamos por 3.", tex: r`3 \cdot 4 = 12` },
      { say: "Sumamos x² = 1.", tex: r`1 + 12 = 13` },
    ], "La primera componente es 2 · 1 · 2 = 4.")] },
  ],
  "c4-direccional": [
    { at: 1, doubts: [duda("c4-de-unitario", "¿Por qué tiene que ser unitario?", [
      { say: "Comparamos con un vector doble: daría el doble.", tex: r`(3, 4) \cdot (2, 0) = 6` },
      { say: "Pedimos módulo 1 para medir la pendiente sin depender del vector.", tex: r`|u| = 1` },
    ], "(1, 0) ya tiene módulo 1.")] },
    { at: 2, doubts: [duda("c4-de-parcial", "¿Coincide con alguna parcial?", [
      { say: "Observamos que (1, 0) es la dirección del eje x.", tex: r`u = (1, 0)` },
      { say: "Recordamos qué derivada mira el eje x.", tex: r`D_{(1, 0)} f = f_x` },
    ], "Es la parcial respecto de x, la primera componente.")] },
  ],
  "c4-maxima": [
    { at: 1, doubts: [duda("c4-ma-coseno", "¿De dónde sale el coseno?", [
      { say: "Escribimos el producto escalar con módulos.", tex: r`a \cdot b = |a||b|\cos\alpha` },
      { say: "Ponemos |u| = 1.", tex: r`\nabla f \cdot u = |\nabla f|\cos\alpha` },
    ], "Solo cambia con el ángulo.")] },
    { at: 2, doubts: [duda("c4-ma-modulo", "¿Cómo sale 5?", [
      { say: "Elevamos al cuadrado y sumamos.", tex: r`3^2 + 4^2 = 25` },
      { say: "Hacemos la raíz.", tex: r`\sqrt{25} = 5` },
    ], "El módulo del gradiente es 5.")] },
  ],
  "c4-ortogonal": [
    { at: 1, doubts: [duda("c4-or-nivel", "¿Por qué la derivada en la curva de nivel es 0?", [
      { say: "Recorremos la curva: f vale siempre c.", tex: r`f(x(t), y(t)) = c` },
      { say: "Derivamos con la regla de la cadena.", tex: r`\nabla f \cdot (x', y') = 0` },
    ], "(x′, y′) es tangente a la curva.")] },
    { at: 2, doubts: [duda("c4-or-perp", "¿Por qué producto escalar 0 es perpendicular?", [
      { say: "Escribimos el producto escalar con el coseno.", tex: r`|a||b|\cos\alpha = 0` },
      { say: "Si ningún vector es nulo, el coseno es 0.", tex: r`\alpha = 90^{\circ}` },
    ], "Forman un ángulo recto.")] },
  ],
  "c4-schwarz": [
    { at: 1, doubts: [duda("c4-sc-x", "¿Cómo sale 3x²y²?", [
      { say: "Tratamos y² como constante.", tex: r`y^2 = \text{cte}` },
      { say: "Derivamos x³.", tex: r`(x^3)' = 3x^2` },
    ], "Queda 3x² por y².")] },
    { at: 2, doubts: [duda("c4-sc-orden", "¿Importa el orden?", [
      { say: "Derivamos al revés: primero respecto de y.", tex: r`f_y = 2x^3y` },
      { say: "Ahora respecto de x.", tex: r`f_{yx} = 6x^2y` },
    ], "Da lo mismo: es el teorema de Schwarz.")] },
  ],
  "c4-cadena": [
    { at: 1, doubts: [duda("c4-ca-derivadas", "¿Por qué 1 y 2t?", [
      { say: "Derivamos x = t.", tex: r`x' = 1` },
      { say: "Derivamos y = t².", tex: r`y' = 2t` },
    ], "Son las componentes de la velocidad del camino.")] },
    { at: 2, doubts: [duda("c4-ca-comprobar", "¿Cómo lo comprobamos sin la regla?", [
      { say: "Sustituimos el camino en z.", tex: r`z = t^2 + t^4` },
      { say: "Derivamos y ponemos t = 1.", tex: r`2t + 4t^3 = 6` },
    ], "Sale lo mismo.")] },
  ],
  "c4-implicita": [
    { at: 1, doubts: [duda("c4-im-formula", "¿De dónde sale −Fx/Fy?", [
      { say: "Derivamos la ecuación respecto de x, con y función de x.", tex: r`2x + 2y\,y' = 0` },
      { say: "Despejamos y′.", tex: r`y' = -\frac{x}{y}` },
    ], "Es la misma fórmula.")] },
    { at: 2, doubts: [duda("c4-im-signo", "¿Por qué es negativa?", [
      { say: "Miramos la circunferencia en (3, 4): está en el arco de arriba a la derecha.", tex: r`y = \sqrt{25 - x^2}` },
      { say: "Al aumentar x hasta 4, y baja hasta 3.", tex: r`x = 4 \Rightarrow y = 3` },
    ], "La pendiente es negativa.")] },
  ],
  "c4-hessiano": [
    { at: 1, doubts: [duda("c4-he-formula", "¿Por qué fxy al cuadrado?", [
      { say: "Escribimos el determinante de la hessiana.", tex: r`f_{xx}f_{yy} - f_{xy}f_{yx}` },
      { say: "Usamos que las cruzadas son iguales.", tex: r`f_{xy} = f_{yx}` },
    ], "Queda fxx fyy menos fxy al cuadrado.")] },
    { at: 2, doubts: [duda("c4-he-silla", "¿Por qué no miramos fxx?", [
      { say: "Recordamos que fxx solo decide cuando el hessiano es positivo.", tex: r`\det H > 0` },
      { say: "Con hessiano negativo, en una dirección sube y en otra baja.", tex: r`\det H < 0` },
    ], "Eso es un punto de silla.")] },
  ],
  "c4-criticos": [
    { at: 1, doubts: [duda("c4-cr-derivar", "¿Cómo se deriva 4y?", [
      { say: "Derivamos respecto de y: es una recta de pendiente 4.", tex: r`(4y)' = 4` },
      { say: "Derivamos y².", tex: r`(y^2)' = 2y` },
    ], "fy = 2y + 4.")] },
    { at: 2, doubts: [duda("c4-cr-cuadrados", "¿Se puede ver sin derivar?", [
      { say: "Completamos cuadrados.", tex: r`(x - 1)^2 + (y + 2)^2 - 5` },
      { say: "Buscamos dónde se anulan los dos cuadrados.", tex: r`x = 1,\ y = -2` },
    ], "Es el centro del paraboloide: un mínimo.")] },
  ],
  "c4-absolutos": [
    { at: 1, doubts: [duda("c4-ab-interior", "¿Por qué el máximo está en el borde?", [
      { say: "Recordamos que un extremo en el interior tiene gradiente nulo.", tex: r`\nabla f = (0, 0)` },
      { say: "Aquí el gradiente es (1, 1), nunca nulo.", tex: r`(1, 1) \ne (0, 0)` },
    ], "Dentro no hay candidatos.")] },
    { at: 2, doubts: [duda("c4-ab-esquinas", "¿Por qué en una esquina?", [
      { say: "Evaluamos las cuatro esquinas.", tex: r`f(0, 0) = 0,\ f(1, 0) = 1,\ f(0, 1) = 1,\ f(1, 1) = 2` },
      { say: "En los lados f es una recta: sus extremos están en las puntas.", tex: r`f(x, 1) = x + 1` },
    ], "El mayor valor es 2.")] },
  ],
  "c4-lagrange": [
    { at: 1, doubts: [duda("c4-la-ecuaciones", "¿Cómo salen esas ecuaciones?", [
      { say: "Calculamos los gradientes.", tex: r`\nabla f = (2x, 2y);\quad \nabla g = (1, 1)` },
      { say: "Igualamos con λ.", tex: r`\nabla f = \lambda \nabla g` },
    ], "Como las dos son λ, x = y.")] },
    { at: 2, doubts: [duda("c4-la-minimo", "¿Por qué es mínimo y no máximo?", [
      { say: "Probamos otro punto de la recta.", tex: r`f(4, 0) = 16 > 8` },
      { say: "Pensamos en la geometría: f es la distancia al origen al cuadrado.", tex: r`d = \sqrt{8} \approx 2{,}83` },
    ], "Sobre una recta no hay distancia máxima; la mínima es 8.")] },
  ],
  "c4-multiplicador": [
    { at: 1, doubts: [duda("c4-mu-tangencia", "¿Por qué la curva de nivel toca sin cruzar?", [
      { say: "Si la cruzara, al moverse por la condición f subiría a un lado y bajaría al otro.", tex: r`f < c,\ f > c` },
      { say: "Entonces el punto no sería extremo: tienen que ser tangentes.", tex: r`\text{tangentes}` },
    ], "Curvas tangentes tienen la misma normal.")] },
    { at: 2, doubts: [duda("c4-mu-normales", "¿Por qué eso hace paralelos los gradientes?", [
      { say: "Recordamos que cada gradiente es perpendicular a su curva de nivel.", tex: r`\nabla f \perp \{f = c\};\ \nabla g \perp \{g = 0\}` },
      { say: "Si las dos curvas son tangentes, sus perpendiculares van en la misma recta.", tex: r`\nabla f = \lambda \nabla g` },
    ], "Por eso aparece el multiplicador λ.")] },
  ],
};
