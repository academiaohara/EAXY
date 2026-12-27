import { renglones } from "@/components/lesson/notebook/uni-emp/tema5";
import type { DoubtSection } from "@/lib/tutor/doubts";
import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;
const en = (at: number, id: string, question: string, pasos: [string, string][], result: string): DoubtSection => ({
  at,
  doubts: [duda(id, question, pasos.map(([say, tex]) => ({ say, tex })), result)],
});

/** Tema 5. El sistema productivo: «¿por qué?» de los pasos, por id de pregunta. */
export const DUDAS_TEMA_5: TestDoubts = {
  "e5-automatizacion": [en(1, "e5-au-taladro", "¿Un taladro eléctrico es automatización?", [["Usamos un motor, pero decidimos nosotros dónde y cuánto.", renglones("control: la persona")], ["Lo llamamos mecanización.", renglones("máquina manejada")]], "No: hay máquina, pero la controla una persona.")],
  "e5-flexibilidad": [en(2, "e5-fl-plazo", "¿Hacerlo en un día no es plazo?", [["El plazo lo contamos desde el pedido hasta la entrega.", renglones("pedido a entrega")], ["Ese día lo usamos para cambiar de modelo.", renglones("modelo A a modelo B")]], "No: es el tiempo de cambio, no el de entrega.")],
  "e5-botijos": [en(2, "e5-bo-constantes", "¿Y con los precios del primer mes?", [["Valoramos las cantidades nuevas con los precios antiguos.", r`\dfrac{800}{20 \cdot 20 + 20 \cdot 1} = \dfrac{800}{420}`], ["Nos sale la misma productividad que antes.", r`\dfrac{800}{420} = \dfrac{400}{210}`]], "No cambiaría: se hace el doble con el doble.")],
  "e5-variacion": [en(1, "e5-va-restar", "¿Por qué no basta con restar?", [["Al restar tenemos la subida, pero no en porcentaje.", r`2 - 1{,}6 = 0{,}4`], ["La comparamos con lo que había.", r`\dfrac{0{,}4}{1{,}6} = 0{,}25`]], "Hay que dividir entre el valor de partida.")],
  "e5-variable": [en(1, "e5-vr-sube", "¿Y si sube el alquiler?", [["Cambia el precio, pero no por hacer más galletas.", renglones("motivo: el dueño")], ["Si no depende de la cantidad, lo llamamos fijo.", renglones("alquiler: fijo")]], "Sigue siendo un coste fijo.")],
  "e5-medio": [en(2, "e5-me-doble", "¿Y si produce el doble?", [["Repartimos los mismos costes fijos entre 2000.", r`\dfrac{5000}{2000} = 2{,}5`], ["Sumamos el variable.", r`2{,}5 + 3 = 5{,}5\ \text{€}`]], "Baja a 5,50 €, porque solo se reparte la parte fija.")],
  "e5-coste-variable": [en(1, "e5-cv-margen", "¿Qué son esos 10 €?", [["Repartimos los costes fijos entre las unidades del punto muerto.", r`\dfrac{100\,000}{10\,000} = 10`], ["Cada unidad tiene que dejarnos esos 10 €.", r`p - c_v = 10`]], "Es el margen: lo que aporta cada venta para pagar los fijos.")],
  "e5-medio-muerto": [en(1, "e5-mm-otra", "¿Sale igual sumando fijo y variable?", [["Sacamos el coste variable del margen.", r`c_v = 40 - 10 = 30`], ["Le sumamos la parte del fijo.", r`30 + \dfrac{100\,000}{10\,000} = 40`]], "Sí: en el punto muerto el coste medio es siempre el precio.")],
  "e5-beneficio": [en(1, "e5-be-muerto", "¿Cómo sé que hay beneficio?", [["Calculamos el punto muerto.", r`Q_0 = \dfrac{900}{8 - 5} = 300`], ["Vemos que vende más.", r`500 > 300`]], "Porque vende por encima del punto muerto.")],
  "e5-reduce": [en(2, "e5-re-vender", "¿Vender más no lo reduce?", [["Buscamos las ventas en la fórmula y no están.", r`Q_0 = \dfrac{C_F}{p - c_v}`], ["Con más ventas nos alejamos del punto, pero no lo movemos.", renglones("mismo punto; más beneficio")]], "No: el punto muerto no depende de lo que se vende.")],
  "e5-apalancamiento": [en(2, "e5-ap-cero", "¿Con qué caída se queda sin beneficio?", [["Buscamos una caída del beneficio del 100 %.", r`3 \cdot x = 100`], ["Despejamos.", r`x = \dfrac{100}{3} \approx 33\,\%`]], "Con una caída de las ventas de un tercio.")],
  "e5-riesgo": [en(2, "e5-ri-numeros", "¿Puedo verlo con números?", [["Damos a las dos un beneficio de 100.", r`B = 100`], ["Ponemos unos fijos de 300 y otros de 100.", r`1 + \dfrac{300}{100} = 4;\quad 1 + \dfrac{100}{100} = 2`]], "Sí: la de más costes fijos tiene el doble de apalancamiento.")],
  "e5-procesos": [en(2, "e5-pr-corte", "¿Desde cuándo convendría B?", [["Igualamos los dos costes.", r`2000 + 6Q = 8000 + 2Q`], ["Despejamos.", r`Q = \dfrac{6000}{4} = 1500`]], "Desde 1500 unidades; con 1000 todavía no.")],
  "e5-proyecto": [en(1, "e5-py-varios", "¿Y si hace diez puentes al año?", [["Cada río nos pide un diseño distinto.", renglones("diez obras diferentes")], ["Cada uno lo planificamos por separado.", renglones("diez proyectos")]], "Serían diez proyectos, no un lote.")],
  "e5-masa": [en(2, "e5-ma-fijos", "¿Por qué tiene muchos costes fijos?", [["Pagamos la cadena antes de fabricar nada.", renglones("máquinas; naves")], ["Los repartimos entre muchísimas unidades.", renglones("coste por unidad: bajo")]], "Porque la maquinaria es cara, pero se amortiza con el volumen.")],
  "e5-jit": [en(2, "e5-ji-picos", "¿Cómo se atienden los picos de demanda?", [["Cambiamos el ritmo de trabajo.", renglones("más operarios en la célula")], ["Hacemos lotes pequeños de lo que se pide.", renglones("ajuste rápido")]], "Con flexibilidad, no con almacenes.")],
  "e5-kanban": [en(1, "e5-ka-parado", "¿Estar parado no es perder dinero?", [["Si producimos sin pedido, gastamos material y sitio.", renglones("pieza sin comprador")], ["Mientras esperamos, limpiamos o ajustamos la máquina.", renglones("mantenimiento")]], "Es peor fabricar algo que nadie ha pedido.")],
  "e5-cuello": [en(2, "e5-cu-media", "¿Por qué no se hace la media?", [["Los puestos dependen unos de otros.", renglones("sin soldar no hay qué pintar")], ["Solo podemos sacar lo que pasa por el más lento.", renglones("30 por hora")]], "Porque lo que un puesto no hace no llega al siguiente.")],
  "e5-funcional": [en(2, "e5-fu-linea", "¿Cómo sería por producto?", [["Pondríamos las máquinas en el orden de una pieza.", renglones("torno; fresadora; pintura")], ["Todas las piezas seguirían ese camino.", renglones("una sola línea")]], "En fila y con un único recorrido.")],
  "e5-celula-u": [en(2, "e5-ce-linea", "¿Y en una línea recta?", [["Entre el principio y el final tendríamos toda la nave.", renglones("ir y volver")], ["En la U los dejamos juntos.", renglones("dar media vuelta")]], "Habría que andar mucho más para atender las mismas máquinas.")],
};
