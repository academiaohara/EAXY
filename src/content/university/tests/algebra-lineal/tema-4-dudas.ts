import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;

/** Tema 4. Aplicaciones lineales: «¿por qué?» de cada paso, por id de pregunta. */
export const DUDAS_TEMA_4: TestDoubts = {
  "a4-es-lineal": [
    { at: 1, doubts: [duda("a4-el-separar", "¿Cómo se separa T en dos vectores?", [
      { say: "Agrupamos lo que va con x en cada componente.", tex: r`(2x,\ 0) = x(2, 0)` },
      { say: "Agrupamos lo que va con y.", tex: r`(-y,\ 3y) = y(-1, 3)` },
    ], "Son las columnas de la matriz de T.")] },
    { at: 2, doubts: [duda("a4-el-respeta", "¿Por qué eso basta para ser lineal?", [
      { say: "Escribimos T como un producto por una matriz.", tex: r`T(v) = A\,v` },
      { say: "Usamos que el producto de matrices reparte las sumas y saca los números.", tex: r`A(\lambda u + \mu v) = \lambda Au + \mu Av` },
    ], "Toda aplicación dada por una matriz es lineal.")] },
  ],
  "a4-cero-vf": [
    { at: 1, doubts: [duda("a4-cv-cero", "¿Por qué escribimos el 0 como 0 por u?", [
      { say: "Tomamos cualquier vector u y lo multiplicamos por el número 0.", tex: r`0 \cdot u = 0` },
      { say: "Aplicamos la condición del producto de la definición.", tex: r`T(0 \cdot u) = 0 \cdot T(u)` },
    ], "Así sacamos el 0 fuera de T.")] },
    { at: 2, doubts: [duda("a4-cv-nulo", "¿Por qué 0 por T(u) es el vector nulo?", [
      { say: "Multiplicamos cada componente de T(u) por 0.", tex: r`0 \cdot (a, b) = (0, 0)` },
      { say: "Concluimos que la imagen del nulo es el nulo.", tex: r`T(0) = 0` },
    ], "Vale para cualquier aplicación lineal.")] },
  ],
  "a4-imagen-combinacion": [
    { at: 1, doubts: [duda("a4-ic-linealidad", "¿Por qué podemos sacar el 3 y el −2?", [
      { say: "Recordamos la definición con dos números cualesquiera.", tex: r`T(\lambda u + \mu v) = \lambda T(u) + \mu T(v)` },
      { say: "Tomamos λ igual a 3 y μ igual a −2.", tex: r`T(3u - 2v) = 3T(u) - 2T(v)` },
    ], "No hace falta saber quiénes son u y v.")] },
    { at: 2, doubts: [duda("a4-ic-cuenta", "¿Por qué la segunda componente da 8?", [
      { say: "Multiplicamos: 3 por 2 da 6.", tex: r`3(1, 2) = (3, 6)` },
      { say: "Restamos −2 por (0, −1), que es sumar 2.", tex: r`-2(0, -1) = (0, 2)` },
    ], "6 + 2 = 8.")] },
  ],
  "a4-ligado-vf": [
    { at: 1, doubts: [duda("a4-lv-ligado", "¿Qué quiere decir que un sistema sea ligado?", [
      { say: "Buscamos una combinación que dé el vector nulo.", tex: r`\lambda_1 u_1 + \dots + \lambda_k u_k = 0` },
      { say: "Exigimos que algún coeficiente no sea cero.", tex: r`\lambda_j \ne 0` },
    ], "Uno de los vectores depende de los demás.")] },
    { at: 2, doubts: [duda("a4-lv-imagenes", "¿Por qué las imágenes quedan ligadas?", [
      { say: "Aplicamos T a la combinación y usamos la linealidad.", tex: r`T(\lambda_1 u_1 + \dots) = \lambda_1 T(u_1) + \dots` },
      { say: "Usamos que la imagen del nulo es el nulo.", tex: r`T(0) = 0` },
    ], "La misma combinación, con un coeficiente no nulo, anula las imágenes.")] },
  ],
  "a4-desde-datos": [
    { at: 1, doubts: [duda("a4-dd-semisuma", "¿Cómo se ve que e₁ es la semisuma?", [
      { say: "Sumamos los dos vectores de los datos.", tex: r`(1, 1) + (1, -1) = (2, 0)` },
      { say: "Dividimos entre 2.", tex: r`\tfrac{1}{2}(2, 0) = (1, 0)` },
    ], "Es justo e₁.")] },
    { at: 2, doubts: [duda("a4-dd-imagen", "¿Por qué la imagen también es la semisuma?", [
      { say: "Aplicamos la linealidad a la combinación.", tex: r`T\big(\tfrac{1}{2}a + \tfrac{1}{2}b\big) = \tfrac{1}{2}T(a) + \tfrac{1}{2}T(b)` },
      { say: "Sustituimos los datos y sumamos.", tex: r`(1, 0) + (0, 1) = (1, 1)` },
    ], "La imagen de e₁ es (1, 1).")] },
  ],
  "a4-tamano": [
    { at: 1, doubts: [duda("a4-ta-columnas", "¿Por qué hay una columna por vector de salida?", [
      { say: "Recordamos que la columna j es la imagen del vector j de la base.", tex: r`A e_j = T(e_j)` },
      { say: "Contamos los vectores de la base de salida.", tex: r`3` },
    ], "Tres columnas.")] },
    { at: 2, doubts: [duda("a4-ta-filas", "¿Por qué hay cinco filas?", [
      { say: "Contamos las coordenadas de cada imagen, que vive en el espacio de llegada.", tex: r`T(e_j) = (y_1, \dots, y_5)` },
      { say: "Escribimos el tamaño, primero filas y luego columnas.", tex: r`5 \times 3` },
    ], "Cinco filas y tres columnas.")] },
  ],
  "a4-matriz": [
    { at: 1, doubts: [duda("a4-ma-imagenes", "¿Cómo calculamos T(e₃)?", [
      { say: "Sustituimos x = 0, y = 0, z = 1.", tex: r`T(0, 0, 1) = (0 - 1,\ 0 + 1)` },
      { say: "Operamos.", tex: r`(-1, 1)` },
    ], "Es la tercera columna.")] },
    { at: 2, doubts: [duda("a4-ma-filas", "¿Por qué las filas tienen los coeficientes?", [
      { say: "Multiplicamos la primera fila por el vector (x, y, z).", tex: r`(1, 0, -1)(x, y, z)^t = x - z` },
      { say: "Comparamos con la primera componente de T.", tex: r`x - z` },
    ], "Cada fila da una componente.")] },
  ],
  "a4-cambio-base": [
    { at: 1, doubts: [duda("a4-cb-caminos", "¿Qué son los dos caminos?", [
      { say: "Partimos de las coordenadas en B′ y las pasamos a B con P; luego aplicamos A.", tex: r`A\,P\,X_{B'}` },
      { say: "Por el otro lado aplicamos M y pasamos de C′ a C con Q.", tex: r`Q\,M\,X_{B'}` },
    ], "Los dos dan las coordenadas de T(v) en C.")] },
    { at: 2, doubts: [duda("a4-cb-despejar", "¿Por qué Q va invertida a la izquierda?", [
      { say: "Multiplicamos los dos lados por la inversa de Q por la izquierda.", tex: r`Q^{-1}Q\,M = Q^{-1}AP` },
      { say: "Simplificamos la identidad.", tex: r`M = Q^{-1}AP` },
    ], "Q tiene inversa porque es una matriz de cambio de base.")] },
  ],
  "a4-semejantes-vf": [
    { at: 1, doubts: [duda("a4-sv-misma", "¿Por qué hay una sola P?", [
      { say: "Recordamos que en un endomorfismo usamos la misma base a la salida y a la llegada.", tex: r`B' = C'` },
      { say: "Así la matriz de cambio de llegada es la misma que la de salida.", tex: r`Q = P` },
    ], "Por eso las dos matrices son semejantes.")] },
    { at: 2, doubts: [duda("a4-sv-cancelan", "¿Por qué se cancelan los determinantes de P?", [
      { say: "Multiplicamos los dos factores de P.", tex: r`\det(P^{-1}) \det P = \det(P^{-1}P)` },
      { say: "Usamos que el producto es la identidad.", tex: r`\det I = 1` },
    ], "Queda solo el determinante de A.")] },
  ],
  "a4-composicion": [
    { at: 1, doubts: [duda("a4-co-aplicar", "¿Cómo se aplica S a (x + y, 0)?", [
      { say: "Recordamos que S cambia de sitio las dos componentes.", tex: r`S(a, b) = (b, a)` },
      { say: "Sustituimos a por x + y y b por 0.", tex: r`S(x + y,\ 0) = (0,\ x + y)` },
    ], "La primera componente queda nula.")] },
    { at: 2, doubts: [duda("a4-co-producto", "¿Por qué la de S va a la izquierda?", [
      { say: "Escribimos la composición con matrices: T toca primero al vector.", tex: r`M(S)\big(M(T)X\big)` },
      { say: "Agrupamos el producto de matrices.", tex: r`\big(M(S)M(T)\big)X` },
    ], "La que actúa después va a la izquierda.")] },
  ],
  "a4-nucleo": [
    { at: 1, doubts: [duda("a4-nu-sistema", "¿Por qué igualamos las componentes a cero?", [
      { say: "Recordamos que el núcleo son los vectores que van al nulo.", tex: r`T(x, y, z) = (0, 0)` },
      { say: "Igualamos cada componente a cero.", tex: r`x + y = 0,\quad y - z = 0` },
    ], "Es un sistema homogéneo.")] },
    { at: 2, doubts: [duda("a4-nu-parametro", "¿Cómo despejamos con y como parámetro?", [
      { say: "De la segunda ecuación sacamos z.", tex: r`z = y` },
      { say: "De la primera sacamos x.", tex: r`x = -y` },
    ], "Todos los vectores del núcleo son múltiplos de (−1, 1, 1).")] },
  ],
  "a4-dim-imagen": [
    { at: 1, doubts: [duda("a4-di-columnas", "¿Por qué la dimensión de la imagen es el rango?", [
      { say: "Recordamos que las columnas generan la imagen.", tex: r`\operatorname{Im} T = \langle c_1, c_2, c_3 \rangle` },
      { say: "Contamos cuántas columnas son independientes: eso es el rango.", tex: r`\operatorname{rg} A` },
    ], "El rango por filas y por columnas coincide.")] },
    { at: 2, doubts: [duda("a4-di-filas", "¿Cómo vemos que el rango es 1?", [
      { say: "Comparamos las dos filas.", tex: r`(2, 4, 6) = 2(1, 2, 3)` },
      { say: "Restamos el doble de la primera a la segunda.", tex: r`F_2 - 2F_1 = (0, 0, 0)` },
    ], "Queda una sola fila no nula.")] },
  ],
  "a4-dim-nucleo": [
    { at: 1, doubts: [duda("a4-dn-supra", "¿Qué quiere decir suprayectiva?", [
      { say: "Recordamos que la imagen tiene que ser todo el espacio de llegada.", tex: r`\operatorname{Im} T = \mathbb{R}^3` },
      { say: "Tomamos su dimensión.", tex: r`\dim \operatorname{Im} T = 3` },
    ], "La imagen tiene dimensión 3.")] },
    { at: 2, doubts: [duda("a4-dn-teorema", "¿Qué dice el teorema de la dimensión?", [
      { say: "Repartimos la dimensión de salida entre el núcleo y la imagen.", tex: r`5 = \dim \ker T + \dim \operatorname{Im} T` },
      { say: "Despejamos.", tex: r`\dim \ker T = 5 - 3` },
    ], "El núcleo tiene dimensión 2.")] },
  ],
  "a4-inyectiva-vf": [
    { at: 1, doubts: [duda("a4-iv-nucleo", "¿Por qué el núcleo de una inyectiva es el cero?", [
      { say: "Suponemos que un vector va al nulo, igual que el propio nulo.", tex: r`T(v) = 0 = T(0)` },
      { say: "Como vectores distintos van a imágenes distintas, tienen que ser el mismo.", tex: r`v = 0` },
    ], "El núcleo es solo el cero.")] },
    { at: 2, doubts: [duda("a4-iv-todo", "¿Por qué un subespacio de dimensión 3 es todo el espacio?", [
      { say: "Tomamos una base de la imagen: tres vectores libres.", tex: r`w_1,\ w_2,\ w_3` },
      { say: "En un espacio de dimensión 3, tres vectores libres ya son base de todo.", tex: r`\langle w_1, w_2, w_3 \rangle = \mathbb{R}^3` },
    ], "Por eso es suprayectivo y, con lo anterior, biyectivo.")] },
  ],
  "a4-antiimagen": [
    { at: 1, doubts: [duda("a4-an-sistema", "¿Por qué hay que resolver un sistema?", [
      { say: "Recordamos que la antiimagen son los vectores que van a (1, 3).", tex: r`T(x, y) = (1, 3)` },
      { say: "Igualamos componente a componente.", tex: r`x + y = 1,\quad 2x + 2y = 3` },
    ], "Sus soluciones forman la antiimagen.")] },
    { at: 2, doubts: [duda("a4-an-incompatible", "¿Cómo se ve que es incompatible?", [
      { say: "Dividimos la segunda ecuación entre 2.", tex: r`x + y = \tfrac{3}{2}` },
      { say: "Comparamos con la primera, que pide otro valor.", tex: r`x + y = 1` },
    ], "No hay ningún vector: (1, 3) no está en la imagen.")] },
  ],
  "a4-antiimagen-vf": [
    { at: 1, doubts: [duda("a4-av-nucleo", "¿Adónde van los vectores del núcleo?", [
      { say: "Recordamos la definición de núcleo.", tex: r`\ker T = \{k : T(k) = 0\}` },
      { say: "Leemos su imagen.", tex: r`T(k) = 0` },
    ], "Todos van al vector nulo.")] },
    { at: 2, doubts: [duda("a4-av-contiene", "¿Por qué el 0 está en U?", [
      { say: "Recordamos que todo subespacio contiene al vector nulo.", tex: r`0 \in U` },
      { say: "Así la imagen de cada vector del núcleo cae en U.", tex: r`T(k) = 0 \in U` },
    ], "El núcleo está dentro de la antiimagen de U.")] },
  ],
};
