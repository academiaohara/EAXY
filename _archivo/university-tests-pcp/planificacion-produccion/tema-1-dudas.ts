import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;

/** Tema 1. Modelos lineales: «¿por qué?» de cada paso, por id de pregunta. */
export const DUDAS_TEMA_1: TestDoubts = {
  "p7-explicitas": [
    {
      at: 1,
      doubts: [
        duda(
          "p7-explicitas-por-que-j",
          "¿Para qué sirve la condición j > i?",
          [
            { say: "Sin ella saldrían todas las parejas, también las repetidas al revés y las de un índice consigo mismo:", tex: r`(1,\,2) \text{ y } (2,\,1);\quad (1,\,1)` },
            { say: "x₁ + x₂ ≤ 1 y x₂ + x₁ ≤ 1 son la misma restricción. Con j > i cada pareja sale una sola vez y nunca con i = j." },
          ],
          "La condición j > i evita escribir dos veces la misma restricción y emparejar un índice consigo mismo.",
        ),
      ],
    },
  ],
  "p7-vertice": [
    {
      at: 2,
      doubts: [
        duda(
          "p7-vertice-no-interior",
          "¿Por qué el óptimo no puede estar dentro de la región?",
          [
            { say: "En un punto interior podemos movernos un poco en cualquier dirección sin salir de la región." },
            { say: "Si nos movemos en el sentido del vector del objetivo, z mejora. Así que ese punto no era el mejor.", tex: r`z = c_1 x + c_2 y` },
            { say: "Solo cuando una restricción nos frena dejamos de poder mejorar: eso pasa en el borde." },
          ],
          "Desde un punto interior siempre se puede mejorar: el óptimo está en el borde y, si es único, en una esquina.",
        ),
      ],
    },
  ],
  "p7-holgura-precio": [
    {
      at: 2,
      doubts: [
        duda(
          "p7-holgura-restar",
          "¿Y si se quitara una unidad del recurso en vez de añadirla?",
          [
            { say: "Sobran 2: con una menos seguirían sobrando 1, y el plan óptimo se puede seguir haciendo." },
            { say: "El óptimo no cambia mientras la holgura no se acabe:", tex: r`b_i - 2 \le b_i' \Rightarrow \Delta z = 0` },
          ],
          "Mientras la holgura no se agote, cambiar el recurso no mueve el óptimo: el precio sombra es 0 en todo ese rango.",
        ),
      ],
    },
  ],
  "p7-precio-calculo": [
    {
      at: 2,
      doubts: [
        duda(
          "p7-precio-mismo-vertice",
          "¿Por qué el nuevo óptimo sigue siendo el corte de las mismas dos rectas?",
          [
            { say: "Al cambiar un poco el término de la derecha, la recta se desplaza paralela y el vértice resbala por la otra recta." },
            { say: "Mientras no llegue a otra esquina, las dos restricciones que forman el óptimo son las mismas:", tex: r`x + y = 8;\quad 2x + y = 13 \Rightarrow x = 5,\ y = 3` },
          ],
          "Dentro del rango del término de la derecha, el óptimo lo forman las mismas restricciones; solo se mueve el punto de corte.",
        ),
      ],
    },
  ],
  "p7-infinitas": [
    {
      at: 1,
      doubts: [
        duda(
          "p7-infinitas-detectar",
          "¿Cómo se ve sin dibujar que la recta de nivel es paralela a una restricción?",
          [
            { say: "Dos rectas son paralelas si sus coeficientes de x e y son proporcionales:", tex: r`\frac{2}{1} = \frac{2}{1}` },
            { say: "Además, esa restricción tiene que ser una de las que forman el óptimo. Si es otra, el empate no llega a darse." },
          ],
          "Coeficientes proporcionales a los de una restricción que forma el óptimo: hay infinitas soluciones en ese lado.",
        ),
      ],
    },
  ],
  "p7-mochila": [
    {
      at: 1,
      doubts: [
        duda(
          "p7-mochila-entera",
          "¿Y si hubiera varios objetos de cada tipo?",
          [
            { say: "Entonces la decisión es cuántos se meten: la variable es entera, no binaria.", tex: r`x_i \in \{0,\,1,\,2,\,\dots\}` },
            { say: "Si de cada tipo hay como mucho u_i unidades, se añade la cota:", tex: r`x_i \le u_i` },
          ],
          "Con un objeto de cada tipo la variable es binaria; con varios, entera con su cota.",
        ),
      ],
    },
  ],
  "p7-transporte-variables": [
    {
      at: 2,
      doubts: [
        duda(
          "p7-transporte-restricciones",
          "¿Y cuántas restricciones tiene ese modelo?",
          [
            { say: "Una por cada almacén, para no enviar más de lo que tiene:", tex: r`\sum_j x_{ij} \le k_i:\ 2` },
            { say: "Y una por cada cliente, para servirle lo que pide:", tex: r`\sum_i x_{ij} \ge d_j:\ 3` },
          ],
          "Tiene 2 + 3 = 5 restricciones, además de que las variables no sean negativas.",
        ),
      ],
    },
  ],
  "p7-coste-fijo": [
    {
      at: 3,
      doubts: [
        duda(
          "p7-coste-fijo-y-sola",
          "¿Qué impide poner y = 1 sin producir nada?",
          [
            { say: "La restricción no lo impide: con y = 1 y x = 0 se cumple." },
            { say: "Pero el objetivo cobra f por y = 1. Al minimizar el coste, el solver no paga un coste fijo que no necesita.", tex: r`\min\ z = \text{costes variables} + f\,y` },
          ],
          "Lo impide el objetivo: poner y = 1 cuesta f, y sin producir no sirve de nada.",
        ),
      ],
    },
  ],
  "p7-elegir-m": [
    {
      at: 2,
      doubts: [
        duda(
          "p7-elegir-m-relajacion",
          "¿Por qué una M grande hace más lento al solver?",
          [
            { say: "Para buscar el óptimo entero, el solver resuelve primero el problema dejando las binarias entre 0 y 1." },
            { say: "Con M igual a un millón, producir 400 solo pide y = 0,0004: el coste fijo casi no se paga en esa relajación.", tex: r`y \ge \frac{400}{10^6} = 0{,}0004` },
            { say: "La relajación queda muy lejos del problema real y el solver tiene que explorar muchas más ramas." },
          ],
          "Una M ajustada hace que la relajación se parezca al problema entero, y el solver acaba antes.",
        ),
      ],
    },
  ],
  "p7-valor-absoluto": [
    {
      at: 3,
      doubts: [
        duda(
          "p7-valor-absoluto-max",
          "¿Por qué no sirve para maximizar el valor absoluto?",
          [
            { say: "Las dos restricciones solo ponen d por encima de los dos números:", tex: r`d \ge x - 5;\quad d \ge 5 - x` },
            { say: "Al maximizar d, nada la frena por arriba: d crecería sin límite aunque x no cambiase." },
          ],
          "El truco solo vale al minimizar; para maximizar un valor absoluto hace falta una binaria.",
        ),
      ],
    },
  ],
  "p7-k-de-n": [
    {
      at: 1,
      doubts: [
        duda(
          "p7-k-de-n-cero",
          "¿Por qué y = 0 no obliga a incumplir la restricción?",
          [
            { say: "Con y = 0, el término M la deja muy floja:", tex: r`g_i(x) \le b_i + M` },
            { say: "Se puede cumplir o no; simplemente no se exige." },
          ],
          "y = 0 deja la restricción libre; si se cumple igualmente, no pasa nada.",
        ),
      ],
    },
  ],
  "p7-implicacion": [
    {
      at: 2,
      doubts: [
        duda(
          "p7-implicacion-reves",
          "¿Qué expresaría a ≥ b?",
          [
            { say: "Prohíbe el caso a = 0 con b = 1:", tex: r`0 \ge 1\ \text{no}` },
            { say: "Es decir: si se hace B, se hace A. Es la implicación al revés." },
          ],
          "a ≥ b es «si B entonces A»; el sentido de la desigualdad dice cuál implica a cuál.",
        ),
      ],
    },
  ],
  "p7-disyuncion-signo": [
    {
      at: 2,
      doubts: [
        duda(
          "p7-disyuncion-signo-m",
          "¿Qué valor tiene que tener M?",
          [
            { say: "Con y = 0 la restricción no puede quitar ningún plan bueno. Hace falta que b − M quede por debajo de cualquier valor posible de g(x):", tex: r`b - M \le g_{\text{mín}}` },
            { say: "Despejamos:", tex: r`M \ge b - g_{\text{mín}}` },
          ],
          "M tiene que ser al menos b menos el valor más pequeño que pueda tomar g(x).",
        ),
      ],
    },
  ],
  "p7-dominado": [
    {
      at: 3,
      doubts: [
        duda(
          "p7-dominado-b",
          "¿Por qué no está dominado B, si tiene la menor f₁?",
          [
            { say: "Para dominar a B, otro punto tendría que ser igual o mejor en los dos objetivos." },
            { say: "B tiene la menor f₂ de todos: nadie le iguala en eso.", tex: r`f_2(B) = 2 \le 3,\ 4,\ 5` },
          ],
          "B pierde en f₁ pero gana en f₂: ningún punto lo domina.",
        ),
      ],
    },
  ],
  "p7-meta-desviacion": [
    {
      at: 1,
      doubts: [
        duda(
          "p7-meta-desviacion-signos",
          "¿Cómo sé cuál es n y cuál p?",
          [
            { say: "Si s se queda por debajo de 150, hay que sumarle algo para llegar: eso es n.", tex: r`s + n = 150` },
            { say: "Si se pasa, hay que restarle algo: eso es p.", tex: r`s - p = 150` },
          ],
          "n completa lo que falta y p resta lo que sobra; las dos son mayores o iguales que cero.",
        ),
      ],
    },
  ],
  "p7-coste-reducido": [
    {
      at: 2,
      doubts: [
        duda(
          "p7-coste-reducido-entrar",
          "¿Cuánto tendría que mejorar su beneficio para que se fabricase?",
          [
            { say: "Cada unidad hace bajar z en 5. Si su beneficio subiera 5, el efecto sería cero:", tex: r`-5 + 5 = 0` },
            { say: "A partir de ahí, fabricarla ya no empeora el objetivo y puede entrar en la solución." },
          ],
          "Su beneficio tendría que subir más de 5 por unidad.",
        ),
      ],
    },
  ],
  "p7-libre": [
    {
      at: 2,
      doubts: [
        duda(
          "p7-libre-inflada",
          "¿Valdría también 5 y 20?",
          [
            { say: "La resta da lo mismo:", tex: r`5 - 20 = -15` },
            { say: "Representa el mismo x, pero con las dos partes infladas." },
          ],
          "Sí representa −15; si el objetivo castiga las dos partes, el solver deja una a cero.",
        ),
      ],
    },
  ],
  "p7-tramos-delta": [
    {
      at: 2,
      doubts: [
        duda(
          "p7-tramos-delta-diez",
          "¿Por qué no x_2 = 10, lo que pasa de 100?",
          [
            { say: "Con δ_2 = 1, la restricción del tramo obliga a:", tex: r`100 \le x_2 \le 120` },
            { say: "Un 10 no cabe: aquí cada x_i es la x entera, no lo que pasa del corte." },
          ],
          "x_2 vale 110.",
        ),
      ],
    },
  ],
  "p7-tramos-binarias": [
    {
      at: 2,
      doubts: [
        duda(
          "p7-tramos-binarias-suben",
          "¿Y si las pendientes suben?",
          [
            { say: "Entonces el primer trozo es el más barato y el solver lo llena antes." },
            { say: "Los trozos salen en orden, como en la función real." },
          ],
          "Al minimizar con pendientes que suben, sobran las binarias.",
        ),
      ],
    },
  ],
};
