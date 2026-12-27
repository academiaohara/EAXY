import { renglones } from "@/components/lesson/notebook/uni-emp/tema1";
import type { TestQuestion } from "../types";

const r = String.raw;

/** Tema 1. Organización de la actividad económica: escasez, mercados, equilibrio y magnitudes económicas. */
export const TEMA_1: TestQuestion[] = [
  {
    id: "e1-escasez",
    lesson: "escasez-coste-oportunidad",
    q: "¿Por qué hay que elegir en economía?",
    options: ["Porque el Estado limita lo que se compra", "Porque los precios suben cada año", "Porque los recursos son limitados y las necesidades, no", "Porque las empresas producen menos de lo que pueden"],
    answer: 2,
    steps: [
      { say: "Las necesidades no se acaban y los recursos sí:", tex: renglones("necesidades: sin límite", "recursos: limitados") },
      { say: "Esa diferencia obliga a repartir los recursos entre varios usos:", tex: renglones("escasez: hay que elegir") },
    ],
  },
  {
    id: "e1-oportunidad",
    lesson: "escasez-coste-oportunidad",
    q: "Con una nave vacía, una empresa puede montar un taller, alquilarla por 900 € al mes o usarla de almacén y ahorrarse 700 €. Si monta el taller, ¿cuál es el coste de oportunidad de la nave?",
    options: ["900 € al mes", "1600 € al mes", "700 € al mes", "0 €, porque la nave es suya"],
    answer: 0,
    steps: [
      { say: "Las alternativas que deja son dos, y no caben a la vez en la nave:", tex: renglones("alquilar: 900 €", "almacén: 700 €") },
      { say: "Cuenta solo la mejor:", tex: r`900 > 700` },
    ],
  },
  {
    id: "e1-decisiones",
    lesson: "escasez-coste-oportunidad",
    q: "¿Qué afirmación describe mejor cómo deciden los agentes económicos?",
    options: [
      "Consumidores y empresas buscan el máximo beneficio en euros",
      "Los consumidores buscan utilidad y las empresas, beneficio; solo las empresas asumen costes de oportunidad",
      "Las empresas buscan beneficio, y los consumidores, gastar lo mínimo posible",
      "Los consumidores buscan utilidad y las empresas, beneficio; unos y otras asumen costes de oportunidad",
    ],
    answer: 3,
    steps: [
      { say: "Cada agente tiene su objetivo:", tex: renglones("consumidores: utilidad o bienestar", "empresas: beneficio") },
      { say: "Todos deciden con recursos escasos, así que al elegir renuncian a algo:", tex: renglones("coste de oportunidad: los dos") },
    ],
  },
  {
    id: "e1-flujo",
    lesson: "agentes-sistemas",
    q: "En el flujo circular de la renta, ¿qué ocurre en el mercado de factores productivos?",
    options: ["Las empresas venden bienes a las familias", "Las familias ofrecen su trabajo y reciben un salario", "Las familias pagan a las empresas por sus compras", "El Estado cobra impuestos a las empresas"],
    answer: 1,
    steps: [
      { say: "Los factores son lo que se usa para producir, y los tienen las familias:", tex: renglones("trabajo; tierra; capital") },
      { say: "Van a las empresas, y el dinero hace el camino contrario:", tex: renglones("trabajo: familias a empresas", "salario: empresas a familias") },
    ],
  },
  {
    id: "e1-mixta",
    lesson: "agentes-sistemas",
    q: "Casi todas las empresas son privadas y los precios se forman en el mercado, pero el Estado fija un salario mínimo y paga la sanidad. ¿Qué sistema es?",
    options: ["Economía mixta", "Economía planificada", "Economía de mercado pura", "Monopolio del Estado"],
    answer: 0,
    steps: [
      { say: "La base es el mercado:", tex: renglones("propiedad privada; precios libres") },
      { say: "Pero el Estado interviene para asegurar un bienestar mínimo:", tex: renglones("mercado + intervención del Estado") },
    ],
  },
  {
    id: "e1-curva",
    lesson: "demanda-oferta",
    q: r`La función de demanda es $Q_d = 2R - 4P + P_B$, con renta $R = 30$ y $P_B = 20$. ¿Cuál es la curva de demanda?`,
    options: [r`$Q_d = 60 - 4P$`, r`$Q_d = 50 - 4P$`, r`$Q_d = 80 - 4P$`, r`$Q_d = 80 + 4P$`],
    answer: 2,
    steps: [
      { say: "Se sustituye todo menos el precio del producto:", tex: r`Q_d = 2 \cdot 30 - 4P + 20` },
      { say: "Se juntan los números:", tex: r`Q_d = 80 - 4P` },
    ],
  },
  {
    id: "e1-equilibrio",
    lesson: "equilibrio-mercado",
    q: r`En un mercado, la demanda es $Q_d = 70 - 2P$ y la oferta, $Q_o = -20 + P$. ¿Dónde está el equilibrio?`,
    options: ["Precio 10 y cantidad 30", "Precio 30 y cantidad 10", "Precio 35 y cantidad 0", "Precio 25 y cantidad 20"],
    answer: 1,
    steps: [
      { say: "En el equilibrio se pide lo mismo que se ofrece, y se despeja el precio:", tex: r`70 - 2P = -20 + P \Rightarrow P = \dfrac{90}{3} = 30` },
      { say: "Con ese precio, la cantidad:", tex: r`Q = 70 - 2 \cdot 30 = 10` },
    ],
  },
  {
    id: "e1-precio-fijado",
    lesson: "equilibrio-mercado",
    q: r`Con demanda $Q_d = 70 - 2P$ y oferta $Q_o = -20 + P$, el Estado fija un precio de 25. ¿Qué ocurre?`,
    options: ["Se genera un exceso de oferta de 15 unidades", "Se genera un exceso de demanda de 20 unidades", "El mercado sigue en equilibrio", "La cantidad demandada supera a la ofrecida en 15 unidades"],
    answer: 3,
    steps: [
      { say: "Se calculan las dos cantidades con el precio fijado:", tex: r`Q_d = 70 - 2 \cdot 25 = 20 \qquad Q_o = -20 + 25 = 5` },
      { say: "Se pide más de lo que se ofrece. La diferencia:", tex: r`20 - 5 = 15` },
    ],
  },
  {
    id: "e1-excedente",
    lesson: "equilibrio-mercado",
    q: "El precio de un producto está por encima del de equilibrio y nadie lo regula. ¿Qué pasará?",
    options: ["Habrá excedente y el precio tenderá a bajar", "Habrá escasez y el precio tenderá a subir", "Habrá excedente y el precio tenderá a subir", "Habrá escasez y el precio tenderá a bajar"],
    answer: 0,
    steps: [
      { say: "Con un precio alto se ofrece mucho y se pide poco:", tex: r`Q_o > Q_d` },
      { say: "A los vendedores les sobra producto, y para venderlo rebajan:", tex: renglones("excedente: P baja") },
    ],
  },
  {
    id: "e1-sustitutivo",
    lesson: "desplazamientos-curvas",
    q: "Sube el precio de la mantequilla, sustitutiva de la margarina. ¿Qué pasa en el mercado de la margarina?",
    options: ["Su oferta se desplaza a la izquierda", "Su demanda se desplaza a la izquierda", "Su demanda se desplaza a la derecha", "Se recorre la misma curva de demanda, sin desplazarla"],
    answer: 2,
    steps: [
      { say: "Parte de quienes compraban mantequilla se pasa a la margarina:", tex: renglones("al mismo precio, se pide más margarina") },
      { say: "Cambia algo distinto del precio de la propia margarina, así que se mueve la curva entera:", tex: renglones("demanda: a la derecha") },
    ],
  },
  {
    id: "e1-movimiento",
    lesson: "desplazamientos-curvas",
    q: "Una panadería rebaja el pan y vende más barras. Si no cambia nada más, ¿qué ha ocurrido con la demanda de pan?",
    options: ["La curva se ha desplazado a la derecha", "Se ha pasado a otro punto de la misma curva", "La curva se ha desplazado a la izquierda", "La curva ha cambiado de pendiente"],
    answer: 1,
    steps: [
      { say: "Lo que ha cambiado es el precio del propio producto:", tex: renglones("P baja; cantidad demandada sube") },
      { say: "Esa relación ya está dibujada en la curva de demanda:", tex: renglones("mismo dibujo; otro punto") },
    ],
  },
  {
    id: "e1-costes",
    lesson: "desplazamientos-curvas",
    q: "Sube el precio del plástico con el que se fabrican juguetes. ¿Qué ocurre con el equilibrio del mercado de juguetes?",
    options: ["Suben el precio y la cantidad", "Bajan el precio y la cantidad", "Baja el precio y sube la cantidad", "Sube el precio y baja la cantidad"],
    answer: 3,
    steps: [
      { say: "El plástico es un coste de los fabricantes:", tex: renglones("oferta: a la izquierda") },
      { say: "El nuevo corte está más arriba en la curva de demanda:", tex: renglones("P sube; Q baja") },
    ],
  },
  {
    id: "e1-monopolio",
    lesson: "tipos-mercado",
    q: "¿Qué caracteriza a un monopolio?",
    options: ["Hay un único comprador", "Hay muchos compradores", "Hay un único vendedor", "Hay pocos vendedores que se reparten el mercado"],
    answer: 2,
    steps: [
      { say: "Los mercados se distinguen por el número de vendedores:", tex: renglones("uno: monopolio", "pocos: oligopolio", "muchos: competencia") },
      { say: "El número de compradores no lo define:", tex: renglones("un solo comprador: monopsonio") },
    ],
  },
  {
    id: "e1-monopolistica",
    lesson: "tipos-mercado",
    q: "En un barrio hay cincuenta peluquerías, cada una con su estilo y sus precios, y es fácil abrir otra. ¿Qué tipo de mercado es?",
    options: ["Competencia monopolística", "Competencia perfecta", "Oligopolio", "Monopolio"],
    answer: 0,
    steps: [
      { say: "Son muchas y la entrada es libre, así que quedan dos opciones:", tex: renglones("perfecta; monopolística") },
      { say: "Decide el producto: aquí no es igual en todas.", tex: renglones("producto diferenciado: monopolística") },
    ],
  },
  {
    id: "e1-pib",
    lesson: "pib-pnb",
    q: "Una empresa extranjera tiene una fábrica en nuestro país. ¿Dónde cuenta el valor añadido de esa fábrica?",
    options: ["En nuestro PNB, pero no en nuestro PIB", "En nuestro PIB, pero no en nuestro PNB", "En nuestro PIB y en nuestro PNB", "En ninguno de los dos, porque es extranjera"],
    answer: 1,
    steps: [
      { say: "El PIB mira dónde se produce:", tex: renglones("en el país: entra en el PIB") },
      { say: "El PNB mira de quién es la empresa:", tex: renglones("extranjera: no entra en el PNB") },
    ],
  },
  {
    id: "e1-pnn",
    lesson: "pib-pnb",
    q: "Las empresas nacionales añaden 40 en el país y 25 fuera, con depreciaciones de 5 y 3. Las extranjeras añaden 30 en el país, con depreciación 4. ¿Cuánto vale el PNN?",
    options: ["65", "61", "70", "57"],
    answer: 3,
    steps: [
      { say: "El producto nacional suma lo de las empresas nacionales, dentro y fuera:", tex: r`\text{PNB} = 40 + 25 = 65` },
      { say: "Para que sea neto se resta la depreciación de esas mismas empresas:", tex: r`\text{PNN} = 65 - (5 + 3) = 57` },
    ],
  },
  {
    id: "e1-paro",
    lesson: "paro-inflacion",
    q: "Un país tiene 30 millones de personas de 16 años o más, 18 millones de ocupados y 2 millones de parados. ¿Cuál es la tasa de paro?",
    options: ["11,1 %", "6,7 %", "10 %", "66,7 %"],
    answer: 2,
    steps: [
      { say: "Los activos son los ocupados más los parados:", tex: r`18 + 2 = 20` },
      { say: "La tasa de paro se calcula sobre ellos:", tex: r`\dfrac{2}{20} \cdot 100 = 10\,\%` },
    ],
  },
  {
    id: "e1-inflacion",
    lesson: "paro-inflacion",
    q: "El IPC pasa de 100 a 108 en un año, y de 108 a 111,24 en el siguiente. ¿Qué ocurre en el segundo año?",
    options: ["Hay deflación, porque la tasa baja", "Hay una inflación del 3 %, menor que la del primero", "Hay una inflación del 11,24 %", "Los precios bajan un 5 %"],
    answer: 1,
    steps: [
      { say: "El primer año la subida es del 8 %. El segundo se compara con 108:", tex: r`\dfrac{111{,}24 - 108}{108} \cdot 100 = 3\,\%` },
      { say: "La tasa es positiva: los precios siguen subiendo, pero más despacio:", tex: renglones("desinflación, no deflación") },
    ],
  },
  {
    id: "e1-deficit",
    lesson: "paro-inflacion",
    q: "¿Cuándo tiene un país déficit comercial?",
    options: ["Cuando importa más de lo que exporta", "Cuando el Estado gasta más de lo que ingresa", "Cuando exporta más de lo que importa", "Cuando su moneda se aprecia"],
    answer: 0,
    steps: [
      { say: "«Comercial» se refiere a las compras y ventas con otros países:", tex: renglones("importaciones; exportaciones") },
      { say: "Hay déficit si sale más dinero por las compras del que entra por las ventas:", tex: r`\text{importaciones} > \text{exportaciones}` },
    ],
  },
];
