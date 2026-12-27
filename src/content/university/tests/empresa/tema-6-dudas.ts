import { renglones } from "@/components/lesson/notebook/uni-emp/tema6";
import type { DoubtSection } from "@/lib/tutor/doubts";
import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;
const en = (at: number, id: string, question: string, pasos: [string, string][], result: string): DoubtSection => ({
  at,
  doubts: [duda(id, question, pasos.map(([say, tex]) => ({ say, tex })), result)],
});

/** Tema 6. Marketing: «¿por qué?» de los pasos, por id de pregunta. */
export const DUDAS_TEMA_6: TestDoubts = {
  "e6-marketing-ventas": [en(2, "e6-mv-posventa", "¿Qué hace el marketing tras la venta?", [["Atendemos la garantía y las quejas.", renglones("posventa")], ["Con lo que aprendemos mejoramos el producto.", renglones("vuelta a la necesidad")]], "Cuida al cliente y recoge información.")],
  "e6-estrategico": [en(1, "e6-es-segmento", "¿Elegir el segmento también es estratégico?", [["Decidimos a quién vender antes de diseñar el mix.", renglones("segmento; después, mix")], ["No tocamos todavía producto ni precio.", renglones("análisis y orientación")]], "Sí, forma parte de la fase estratégica.")],
  "e6-fuente-primaria": [en(2, "e6-fp-interna", "¿Y los datos de la propia empresa?", [["Miramos si existían antes del estudio.", renglones("ventas del año pasado")], ["Como ya los teníamos, no son primarios.", renglones("secundaria interna")]], "Son una fuente secundaria interna.")],
  "e6-cualitativo": [en(2, "e6-cu-para-que", "¿Entonces para qué sirve?", [["Descubrimos razones que no conocíamos.", renglones("¿por qué?")], ["Después las medimos con una encuesta.", renglones("¿cuántos?")]], "Para saber qué preguntar luego a mucha gente.")],
  "e6-estratificado": [en(1, "e6-et-otra", "¿Hay otra forma de hacerlo?", [["Calculamos qué parte de los clientes entra en la muestra.", r`\frac{80}{800} = 0{,}10`], ["La aplicamos a las empresas.", r`200 \cdot 0{,}10 = 20`]], "Sí, y da lo mismo: 20.")],
  "e6-fases-encuesta": [en(1, "e6-fe-poblacion", "¿Población son los habitantes?", [["Aquí llamamos población al grupo que queremos conocer.", renglones("madres con bebés; talleres...")], ["De ella sacamos la muestra.", renglones("muestra: una parte")]], "No: es el grupo del que se quiere hablar, sea cual sea.")],
  "e6-concentrado": [en(1, "e6-co-riesgo", "¿No pierde muchos clientes?", [["Renunciamos a los demás segmentos.", renglones("menos clientes")], ["A cambio, conocemos muy bien a uno.", renglones("menos rivales")]], "Sí, y es una renuncia a propósito.")],
  "e6-variables": [en(2, "e6-va-psico", "¿No es psicográfica?", [["En las psicográficas miramos el estilo de vida y los valores.", renglones("aventurero; ecologista")], ["Aquí miramos el uso que hace del hotel.", renglones("trabajo; vacaciones")]], "No: describe el comportamiento de compra.")],
  "e6-cuota": [en(1, "e6-cq-suma", "¿Por qué se suman sus ventas?", [["El mercado lo formamos con todas las empresas.", renglones("mercado = empresa + rivales")], ["Si la dejamos fuera, las cuotas no suman 100.", r`20 + 80 = 100`]], "Porque ella también es parte del mercado.")],
  "e6-amplitud": [en(2, "e6-am-total", "¿Y el 10 qué es?", [["Sumamos los productos de todas las líneas.", r`5 + 3 + 2 = 10`], ["A ese total lo llamamos longitud de la gama.", renglones("longitud: 10")]], "El número total de productos.")],
  "e6-madurez": [en(1, "e6-ma-hacer", "¿Qué hace la empresa en esta fase?", [["Competimos en precio y defendemos la cuota.", renglones("precio y comunicación")], ["Preparamos el siguiente producto.", renglones("renovar a tiempo")]], "Defender su sitio y preparar el relevo.")],
  "e6-perdidas-inicio": [en(2, "e6-pi-cuando", "¿Cuándo empieza a ganar?", [["Al crecer las ventas, repartimos los gastos entre más unidades.", renglones("crecimiento")], ["Entonces vemos que los ingresos superan a los gastos.", renglones("ingresos > gastos")]], "Al entrar en la fase de crecimiento.")],
  "e6-margen": [en(2, "e6-mg-precio", "¿Y si el margen fuera sobre el precio?", [["Entonces el coste sería el 75 % del precio.", r`24 = 0{,}75 \cdot P`], ["Despejamos el precio.", r`P = \frac{24}{0{,}75} = 32 \text{ €}`]], "Saldrían 32 €. Por eso hay que leer sobre qué va el margen.")],
  "e6-descremacion": [en(1, "e6-de-nombre", "¿De dónde viene el nombre?", [["Pensamos en la leche: la crema se queda arriba.", renglones("crema: lo mejor")], ["Aquí la crema son los clientes que más pagan.", renglones("primero, ellos")]], "De quitar la crema. Algunos apuntes lo llaman precio de selección.")],
  "e6-limites": [en(1, "e6-li-lider", "¿Y el líder en pérdidas?", [["Es una excepción que hacemos con un solo producto.", renglones("leche a precio de coste")], ["La ganancia la buscamos en los demás.", renglones("resto del carro")]], "Rompe el límite a propósito, y solo en un producto.")],
  "e6-intensiva": [en(1, "e6-in-porque", "¿Por qué interesa estar en tantos sitios?", [["Quien se queda sin saldo no busca una tienda concreta.", renglones("compra urgente")], ["Si no nos encuentra cerca, elige otra marca.", renglones("venta perdida")]], "Porque es una compra frecuente y poco pensada.")],
  "e6-canal-directo": [en(1, "e6-cd-mensajero", "¿El mensajero no está en medio?", [["Transporta el paquete, pero no lo compra.", renglones("servicio de transporte")], ["Solo contamos a quien compra para revender.", renglones("intermediarios: 0")]], "No cuenta: no es un intermediario comercial.")],
  "e6-comunicacion": [en(2, "e6-cm-largo", "¿Por qué la publicidad tarda?", [["Trabajamos sobre lo que la gente piensa de la marca.", renglones("actitud")], ["Eso lo cambiamos a base de repetir.", renglones("meses")]], "Porque cambia actitudes, y después llegan las compras.")],
  "e6-promocion": [en(2, "e6-pr-anuncio", "¿Y si la oferta se anuncia en la tele?", [["Separamos el medio y el incentivo.", renglones("anuncio: publicidad", "regalo: promoción")], ["Las dos herramientas las usamos juntas.", renglones("se combinan")]], "La taza sigue siendo una promoción; el anuncio la da a conocer.")],
};
