import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;

/** Tema 6. Geometría euclídea: «¿por qué?» de cada paso, por id de pregunta. */
export const DUDAS_TEMA_6: TestDoubts = {
  "a6-condiciones": [
    { at: 1, doubts: [duda("a6-co-lineal", "¿Cómo se ve que es lineal?", [
      { say: "Miramos los términos: todos llevan una x y una y.", tex: r`x_1y_1,\quad x_2y_2` },
      { say: "Comprobamos que al multiplicar x por k sale factor común.", tex: r`2kx_1y_1 + 3kx_2y_2 = k(2x_1y_1 + 3x_2y_2)` },
    ], "Un término suelto, como un 1, rompería la linealidad.")] },
    { at: 2, doubts: [duda("a6-co-positiva", "¿Cuándo vale 0?", [
      { say: "Vemos que ningún sumando puede ser negativo.", tex: r`2x_1^2 \ge 0,\quad 3x_2^2 \ge 0` },
      { say: "Pedimos que los dos sean 0.", tex: r`x_1 = x_2 = 0` },
    ], "Solo en el vector nulo, como pide la definición.")] },
  ],
  "a6-cuadrado-suma": [
    { at: 1, doubts: [duda("a6-cs-doble", "¿Por qué sale un 2?", [
      { say: "Multiplicamos término a término.", tex: r`u \cdot u + u \cdot v + v \cdot u + v \cdot v` },
      { say: "Juntamos los dos del medio, que son iguales por la simetría.", tex: r`u \cdot v = v \cdot u` },
    ], "Es el mismo desarrollo que con números.")] },
    { at: 2, doubts: [duda("a6-cs-signo", "¿Puede ser menor que la suma de los cuadrados?", [
      { say: "Sumamos los cuadrados sin el término cruzado.", tex: r`4 + 9 = 13` },
      { say: "Restamos el doble del producto.", tex: r`13 - 4 = 9` },
    ], "Pasa cuando los vectores forman un ángulo obtuso.")] },
  ],
  "a6-gram": [
    { at: 1, doubts: [duda("a6-gr-diagonal", "¿Por qué van en la diagonal?", [
      { say: "Calculamos el cuadrado del primer vector de la base.", tex: r`x_1 = 1,\ x_2 = 0 \Rightarrow 1` },
      { say: "Calculamos el del segundo.", tex: r`x_1 = 0,\ x_2 = 1 \Rightarrow 10` },
    ], "En la diagonal van los cuadrados de los vectores de la base.")] },
    { at: 2, doubts: [duda("a6-gr-cruzado", "¿De dónde sale el 2?", [
      { say: "Desarrollamos el producto con la matriz.", tex: r`g_{12}x_1x_2 + g_{21}x_2x_1` },
      { say: "Sumamos los dos términos, que son iguales.", tex: r`2g_{12}x_1x_2` },
    ], "El mismo número aparece en dos posiciones.")] },
  ],
  "a6-producto-gram": [
    { at: 1, doubts: [duda("a6-pg-fila", "¿Cómo sale la fila?", [
      { say: "Multiplicamos por la primera columna de G.", tex: r`1 \cdot 2 + (-1) \cdot 1 = 1` },
      { say: "Multiplicamos por la segunda.", tex: r`1 \cdot 1 + (-1) \cdot 3 = -2` },
    ], "Queda (1, −2).")] },
    { at: 2, doubts: [duda("a6-pg-cero", "¿Qué significa que dé 0?", [
      { say: "Recordamos la definición de ortogonales.", tex: r`u \cdot v = 0` },
      { say: "Comparamos con el producto usual.", tex: r`1 \cdot 2 + (-1) \cdot 1 = 1` },
    ], "Son ortogonales para este producto, aunque no lo sean para el usual.")] },
  ],
  "a6-cambio-base": [
    { at: 1, doubts: [duda("a6-cb-columnas", "¿Por qué C da las coordenadas antiguas?", [
      { say: "Probamos con el primer vector de la base nueva.", tex: r`\hat x = (1, 0)^t` },
      { say: "Multiplicamos por C: sale su primera columna.", tex: r`C(1, 0)^t = c_1` },
    ], "En las columnas están los vectores nuevos escritos en la base antigua.")] },
    { at: 2, doubts: [duda("a6-cb-traspuesta", "¿Por qué aparece la traspuesta?", [
      { say: "Trasponemos el producto de C por el vector.", tex: r`(C\hat x)^t = \hat x^t C^t` },
      { say: "Lo colocamos a la izquierda de G.", tex: r`\hat x^t C^t G C\, \hat y` },
    ], "En un producto escalar hay dos vectores que cambian de base, uno a cada lado.")] },
  ],
  "a6-criterio": [
    { at: 1, doubts: [duda("a6-cr-primero", "¿Qué es el primer menor?", [
      { say: "Tomamos la esquina superior izquierda de orden 1.", tex: r`\Delta_1 = g_{11}` },
      { say: "Vemos que es el cuadrado del primer vector de la base.", tex: r`e_1 \cdot e_1 = a` },
    ], "Por eso tiene que ser positivo.")] },
    { at: 2, doubts: [duda("a6-cr-igual", "¿Por qué no vale a = 4?", [
      { say: "Sustituimos a por 4 en el cuadrado escalar.", tex: r`4x_1^2 + 4x_1x_2 + x_2^2 = (2x_1 + x_2)^2` },
      { say: "Buscamos un vector no nulo que lo anule.", tex: r`(1, -2) \to 0` },
    ], "Un vector no nulo de cuadrado 0 no puede ser.")] },
  ],
  "a6-diagonal-vf": [
    { at: 1, doubts: [duda("a6-dv-falta", "¿Qué le falta a la diagonal?", [
      { say: "Miramos solo los vectores de la base.", tex: r`e_1,\ e_2,\ e_3` },
      { say: "Recordamos que se pide para todos los vectores.", tex: r`x \cdot x > 0\ \text{si}\ x \ne 0` },
    ], "Fuera de la base puede haber cuadrados negativos.")] },
    { at: 2, doubts: [duda("a6-dv-vector", "¿Qué vector tiene cuadrado negativo?", [
      { say: "Probamos con dos coordenadas de signo contrario.", tex: r`x = (1, -1, 0)` },
      { say: "Calculamos su cuadrado.", tex: r`1 + 1 - 2 \cdot 2 = -2` },
    ], "Ese vector basta para descartarla.")] },
  ],
  "a6-norma": [
    { at: 1, doubts: [duda("a6-no-suma", "¿Por qué se suman los cuatro números?", [
      { say: "Desarrollamos el cuadrado escalar.", tex: r`x_1^2 + 2x_1x_2 + 3x_2^2` },
      { say: "Sustituimos las dos coordenadas por 1.", tex: r`1 + 2 + 3 = 6` },
    ], "Con (1, 1) cada número de G entra una vez.")] },
    { at: 2, doubts: [duda("a6-no-usual", "¿Por qué no es la raíz de 2?", [
      { say: "Calculamos la norma con el producto usual.", tex: r`\sqrt{1^2 + 1^2} = \sqrt 2` },
      { say: "Recordamos que la norma depende del producto elegido.", tex: r`\lVert u \rVert = \sqrt{u^t G\, u}` },
    ], "Aquí el producto es el de G.")] },
  ],
  "a6-angulo": [
    { at: 1, doubts: [duda("a6-an-formula", "¿De dónde sale esa división?", [
      { say: "Escribimos la relación entre el producto y el ángulo.", tex: r`u \cdot v = \lVert u \rVert\,\lVert v \rVert\cos\theta` },
      { say: "Despejamos el coseno.", tex: r`\cos\theta = \frac{u \cdot v}{\lVert u \rVert\,\lVert v \rVert}` },
    ], "Con cualquier producto escalar sale un número entre −1 y 1.")] },
    { at: 2, doubts: [duda("a6-an-obtuso", "¿Por qué se resta a 180?", [
      { say: "Buscamos el ángulo de coseno 1/2.", tex: r`\cos 60^{\circ} = \frac{1}{2}` },
      { say: "Cambiamos el signo con el suplementario.", tex: r`\cos(180^{\circ} - 60^{\circ}) = -\frac{1}{2}` },
    ], "El ángulo entre vectores va de 0 a 180 grados.")] },
  ],
  "a6-pitagoras": [
    { at: 1, doubts: [duda("a6-pi-norma", "¿Por qué el cuadrado de la norma es un producto?", [
      { say: "Escribimos la definición de norma.", tex: r`\lVert w \rVert = \sqrt{w \cdot w}` },
      { say: "Elevamos al cuadrado con w = u + v.", tex: r`\lVert u + v \rVert^2 = (u + v) \cdot (u + v)` },
    ], "Después se desarrolla como un cuadrado.")] },
    { at: 2, doubts: [duda("a6-pi-pitagoras", "¿Dónde está el triángulo?", [
      { say: "Ponemos v a continuación de u: forman un ángulo recto.", tex: r`u \cdot v = 0` },
      { say: "Cerramos el triángulo con la suma, que es la hipotenusa.", tex: r`\lVert u + v \rVert^2 = \lVert u \rVert^2 + \lVert v \rVert^2` },
    ], "Vale con cualquier producto escalar.")] },
  ],
  "a6-gram-schmidt": [
    { at: 1, doubts: [duda("a6-gs-coeficiente", "¿Por qué ese cociente?", [
      { say: "Pedimos que el resto sea ortogonal a u₁.", tex: r`(v_2 - k\,u_1) \cdot u_1 = 0` },
      { say: "Despejamos k.", tex: r`k = \frac{v_2 \cdot u_1}{u_1 \cdot u_1}` },
    ], "Es el coeficiente de la proyección de v₂ sobre u₁.")] },
    { at: 2, doubts: [duda("a6-gs-comprobar", "¿Cómo se comprueba?", [
      { say: "Multiplicamos el resultado por u₁.", tex: r`(1, -1) \cdot (1, 1) = 1 - 1` },
      { say: "Vemos que da 0.", tex: r`u_2 \cdot u_1 = 0` },
    ], "Si no diera 0, habría un error en el coeficiente.")] },
  ],
  "a6-dimension": [
    { at: 1, doubts: [duda("a6-di-ecuacion", "¿Por qué pierde solo una?", [
      { say: "Despejamos una incógnita.", tex: r`x = -y - z - t` },
      { say: "Contamos los parámetros que quedan.", tex: r`y,\ z,\ t` },
    ], "Cada ecuación independiente quita una dimensión.")] },
    { at: 2, doubts: [duda("a6-di-suma", "¿Por qué suman la del espacio?", [
      { say: "Recordamos que todo vector se descompone en las dos partes.", tex: r`E = U \oplus U^{\perp}` },
      { say: "Sumamos las dimensiones de una suma directa.", tex: r`\dim E = \dim U + \dim U^{\perp}` },
    ], "El producto escalar cambia cuál es el suplemento, no su dimensión.")] },
  ],
  "a6-suplemento": [
    { at: 1, doubts: [duda("a6-su-ecuacion", "¿Por qué sale una ecuación?", [
      { say: "Pedimos que el producto con (1, 1) sea 0.", tex: r`(1, 1)\,G\,(x, y)^t = 0` },
      { say: "Sustituimos la fila ya calculada.", tex: r`(1, 2) \cdot (x, y) = x + 2y` },
    ], "Con el producto usual habría salido x + y = 0.")] },
    { at: 2, doubts: [duda("a6-su-otro", "¿Vale cualquier otra solución?", [
      { say: "Damos otro valor a y.", tex: r`y = 1 \Rightarrow x = -2` },
      { say: "Comparamos con el anterior.", tex: r`(-2, 1) = -(2, -1)` },
    ], "Todos los múltiplos no nulos generan la misma recta.")] },
  ],
  "a6-proyeccion": [
    { at: 1, doubts: [duda("a6-pr-cuadrado", "¿Por qué se divide entre el cuadrado y no entre la norma?", [
      { say: "Pasamos a un vector unitario: se divide una vez.", tex: r`\frac{v \cdot u}{\lVert u \rVert}` },
      { say: "Multiplicamos por el vector unitario: se divide otra vez.", tex: r`\frac{v \cdot u}{\lVert u \rVert} \cdot \frac{u}{\lVert u \rVert} = \frac{v \cdot u}{u \cdot u}\,u` },
    ], "Las dos normas juntas dan el cuadrado.")] },
    { at: 2, doubts: [duda("a6-pr-resto", "¿Cómo se comprueba?", [
      { say: "Restamos la proyección al vector.", tex: r`(3, 1) - (2, 2) = (1, -1)` },
      { say: "Multiplicamos el resto por (1, 1).", tex: r`1 - 1 = 0` },
    ], "El resto es ortogonal, así que la proyección está bien.")] },
  ],
  "a6-proyeccion-vf": [
    { at: 1, doubts: [duda("a6-pv-unica", "¿Por qué de una sola manera?", [
      { say: "Restamos dos descomposiciones del mismo vector.", tex: r`p - p' = q' - q` },
      { say: "Vemos que ese vector está en V y es ortogonal a V.", tex: r`V \cap V^{\perp} = \{0\}` },
    ], "Solo puede ser 0, así que las dos son la misma.")] },
    { at: 2, doubts: [duda("a6-pv-nulo", "¿El vector nulo está en el suplemento?", [
      { say: "Multiplicamos el 0 por cualquier vector de V.", tex: r`0 \cdot w = 0` },
      { say: "Comprobamos que cumple la condición.", tex: r`0 \in V^{\perp}` },
    ], "Está en todos los subespacios.")] },
  ],
  "a6-simetrico": [
    { at: 1, doubts: [duda("a6-si-ga", "¿Por qué GA y no A?", [
      { say: "Escribimos la condición de simetría con matrices.", tex: r`x^t A^t G y = x^t G A y` },
      { say: "Igualamos las matrices del centro.", tex: r`(GA)^t = GA` },
    ], "Solo basta con mirar A si la base es ortonormal.")] },
    { at: 2, doubts: [duda("a6-si-dos", "¿De dónde sale el 2?", [
      { say: "Multiplicamos la segunda fila de G por la primera columna de A.", tex: r`0 \cdot 1 + 2 \cdot 1 = 2` },
      { say: "Hacemos lo mismo con la primera fila y la segunda columna.", tex: r`1 \cdot a + 0 \cdot 3 = a` },
    ], "Son las dos posiciones que tienen que coincidir.")] },
  ],
  "a6-propios-vf": [
    { at: 1, doubts: [duda("a6-pp-sustituir", "¿Cómo aparecen λ y el otro valor?", [
      { say: "Sustituimos T(u) por su múltiplo.", tex: r`T(u) \cdot v = \lambda\,u \cdot v` },
      { say: "Hacemos lo mismo con T(v).", tex: r`u \cdot T(v) = \mu\,u \cdot v` },
    ], "Los dos son vectores propios.")] },
    { at: 2, doubts: [duda("a6-pp-factor", "¿Por qué el que se anula es el producto?", [
      { say: "Miramos el primer factor.", tex: r`\lambda \ne \mu \Rightarrow \lambda - \mu \ne 0` },
      { say: "Dividimos entre él.", tex: r`u \cdot v = 0` },
    ], "Si los valores fueran iguales, no se podría dividir.")] },
  ],
  "a6-espectral-vf": [
    { at: 1, doubts: [duda("a6-es-base", "¿Por qué hay una base ortonormal?", [
      { say: "Recordamos el teorema: un operador simétrico es diagonalizable.", tex: r`E = S(\lambda_1) \oplus \dots \oplus S(\lambda_k)` },
      { say: "Elegimos una base ortonormal en cada subespacio propio.", tex: r`S(\lambda) \perp S(\mu)` },
    ], "Al juntarlas, siguen siendo ortogonales.")] },
    { at: 2, doubts: [duda("a6-es-traspuesta", "¿Por qué P traspuesta por P es la identidad?", [
      { say: "Multiplicamos la columna i por la columna j.", tex: r`p_i \cdot p_j` },
      { say: "Usamos que son unitarias y ortogonales.", tex: r`p_i \cdot p_i = 1,\quad p_i \cdot p_j = 0` },
    ], "Quedan unos en la diagonal y ceros fuera.")] },
  ],
  "a6-segundo-propio": [
    { at: 1, doubts: [duda("a6-sp-ortogonales", "¿Por qué son ortogonales?", [
      { say: "Comprobamos que los valores propios son distintos.", tex: r`3 \ne -1` },
      { say: "Aplicamos la propiedad de las matrices simétricas.", tex: r`S(3) \perp S(-1)` },
    ], "No hace falta conocer la matriz A.")] },
    { at: 2, doubts: [duda("a6-sp-dimension", "¿Por qué es solo una recta?", [
      { say: "Sumamos las dimensiones de los subespacios propios.", tex: r`\dim S(3) + \dim S(-1) = 2` },
      { say: "Despejamos la que falta.", tex: r`\dim S(-1) = 1` },
    ], "Basta con un vector para generarla.")] },
  ],
};
