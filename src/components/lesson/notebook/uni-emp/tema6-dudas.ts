import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 7 lecciones del Tema 6 de Empresa (Marketing), una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const F01_DOUBTS: Pages = [
  [d("crea-necesidades", "¿El marketing crea necesidades?", "Parte de las que ya existen y las convierte en el deseo de un producto concreto.", "Tener sed es una necesidad. Querer un refresco de cola es un deseo.")],
  [
    d("despues-venta", "¿Qué hay después de la venta?", "Garantía, reparaciones y atención al cliente. Un cliente contento repite y lo recomienda.", "Por eso se dice que el marketing acaba después que las ventas."),
    d("sin-publicidad", "¿Puede haber marketing sin publicidad?", "Sí. Una empresa puede estudiar a sus clientes, diseñar bien y fijar el precio sin anunciarse.", "Muchos proveedores industriales venden casi sin publicidad."),
  ],
  [d("cuatro-pes", "¿Por qué se habla de las 4 P?", "Por sus nombres en inglés: product, price, place y promotion.", "Son producto, precio, distribución y comunicación.")],
  [d("volver-atras", "¿Se hace una sola vez?", "No. Las ventas dan información nueva, y con ella se vuelve a analizar.", "El análisis y las decisiones se repiten mientras exista el producto.")],
  [d("segmento-lado", "¿Elegir el segmento no es ya una decisión?", "Lo es, pero previa: dice a quién se va a vender. Con eso se diseña después el mix.", "El mix son solo cuatro cosas: producto, precio, distribución y comunicación.")],
];

export const F02_DOUBTS: Pages = [
  [
    d("primaria-mejor", "¿Primaria quiere decir más importante?", "No. Quiere decir que la información se obtiene de primera mano, para ese estudio.", "Se empieza por las secundarias, que son más rápidas y baratas."),
    d("big-data", "¿El big data es primario o secundario?", "Puede ser las dos cosas. Se suele poner con las primarias cuando la empresa recoge los datos para su estudio.", "Si analiza registros que ya tenía, son datos secundarios internos."),
  ],
  [d("cual-primero", "¿Cuál se hace antes?", "Lo habitual es empezar por el cualitativo: descubre qué razones hay. Después, el cuantitativo mide cuánta gente tiene cada una.", "Así el cuestionario pregunta por lo que importa.")],
  [d("cuotas-estratos", "¿Cuotas y estratos no son lo mismo?", "Se parecen: los dos reparten la muestra por grupos. En el estratificado, las personas de cada grupo salen por sorteo; en el de cuotas, las elige el entrevistador.", "Por eso solo el estratificado es probabilístico.")],
  [d("trabajo-campo", "¿Qué es el trabajo de campo?", "Pasar el cuestionario: en la calle, por teléfono o por Internet.", "Es la fase más cara, y por eso va cuando todo lo demás está cerrado.")],
  [d("piloto", "¿No se prueba antes el cuestionario?", "Es lo recomendable: se pasa a unas pocas personas para ver si se entiende. Es parte de su diseño.", "En el esquema de clase no aparece como fase aparte.")],
];

export const F03_DOUBTS: Pages = [
  [
    d("cuantos-segmentos", "¿Cuantos más segmentos, mejor?", "No. Cada uno tiene que ser lo bastante grande para que atenderlo compense.", "Un segmento de diez personas no paga el diseño de un producto."),
    d("conductual", "¿Qué es una variable conductual?", "La que mira cómo se compra: cuánto, cada cuánto y buscando qué ventaja.", "Por ejemplo, quien vuela por trabajo y quien vuela una vez al año."),
  ],
  [d("concentrar-riesgo", "¿Concentrarse no es arriesgado?", "Sí: si ese segmento falla, no hay otro. A cambio, una empresa pequeña puede conocerlo mejor que nadie.", "Por eso es frecuente en empresas que empiezan.")],
  [d("otros-ejes", "¿Los ejes son siempre precio y calidad?", "No. Se eligen las dos características que más pesan al comprar.", "Para un coche podrían ser tamaño y consumo.")],
  [d("cuota-unidades", "¿La cuota va en euros o en unidades?", "En cualquiera de las dos, pero igual arriba y abajo de la división.", "Una marca cara tiene más cuota en euros que en unidades.")],
  [d("hueco-vacio", "¿Un hueco vacío es siempre una oportunidad?", "No. Puede estar vacío porque nadie quiere eso.", "Precio alto y calidad baja es un hueco en casi todos los mercados.")],
];

export const F04_DOUBTS: Pages = [
  [
    d("servicio-producto", "¿Un servicio también es un producto?", "Sí. Producto es todo lo que se ofrece para satisfacer una necesidad: un bien o un servicio.", "Un corte de pelo es un producto, aunque no se pueda guardar."),
    d("marca-blanca", "¿Quién fabrica la marca del distribuidor?", "Un fabricante, a menudo uno que también tiene marca propia. El supermercado pone su nombre.", "También se la llama marca blanca."),
  ],
  [d("tamanos-cuentan", "¿Cada tamaño cuenta como un producto?", "Suele contarse cada variante que se vende por separado. Lo importante es usar el mismo criterio en todas las líneas.", "Si el enunciado da la lista, cuenta la lista.")],
  [
    d("todos-siguen", "¿Todos los productos siguen esta curva?", "No. Es un modelo: hay modas que mueren en meses y productos que llevan un siglo en la madurez.", "Sirve para decidir qué hacer en cada momento."),
    d("beneficio-negativo", "¿Por qué se pierde dinero al principio?", "Ya se han pagado el diseño y el lanzamiento, y aún se vende poco.", "El beneficio pasa a ser positivo cuando las ventas despegan."),
  ],
  [d("alargar", "¿Se puede evitar el declive?", "Se puede retrasar: mejorar el producto, buscarle otros usos o venderlo en otro país.", "Si no compensa, se retira.")],
  [d("un-dato", "¿Basta con mirar las ventas?", "No: 100 unidades pueden ser del crecimiento o del declive. Hay que ver si suben o bajan.", "El beneficio ayuda: en la introducción es negativo.")],
];

export const F05_DOUBTS: Pages = [
  [d("coste-suelo", "¿Nunca se vende por debajo del coste?", "Alguna vez, con un producto y durante un tiempo, para atraer clientes que compren otras cosas.", "Si toda la empresa vende así, pierde dinero.")],
  [d("bajar-siempre", "¿Por qué no se empieza siempre barato?", "Porque quien más desea la novedad pagaría más. Además, subir un precio cuesta más que bajarlo.", "La penetración compensa cuando hay muchos compradores sensibles al precio.")],
  [
    d("discriminar-legal", "¿Discriminar precios es legal?", "Sí, si el criterio es razonable: edad, día o antelación. No lo es si se basa en el sexo o en el origen de la persona.", "Las entradas de cine más baratas entre semana son un ejemplo."),
    d("cautivo-paquete", "¿Cómo distingo cautivo de paquete?", "En el paquete se compra todo junto y sale más barato. En el cautivo se compra barato lo principal y después, caro, lo que necesita para funcionar.", "Una impresora con sus cartuchos es precio cautivo."),
  ],
  [d("dos-margenes", "¿Margen sobre el coste o sobre el precio?", "Son dos cuentas distintas. La misma ganancia es un porcentaje mayor del coste que del precio, porque el coste es menor.", "Mira qué dice el enunciado antes de operar.")],
  [d("mas-clientes", "¿No interesa vender a todos?", "Solo si compensa. Bajar el precio gana clientes, pero reduce el margen con todos los demás.", "El beneficio es margen por número de clientes.")],
];

export const F06_DOUBTS: Pages = [
  [d("encarecen", "¿Los intermediarios no encarecen?", "Añaden su margen, pero ahorran transporte, almacén y contactos. A menudo hacerlo uno mismo sale más caro.", "Cuando no aportan nada, desaparecen del canal.")],
  [
    d("web-tercero", "¿Vender en una web es siempre directo?", "Solo si la web es de la marca. Si es una plataforma que compra y revende, hay un intermediario.", "Se mira quién le vende al cliente final."),
    d("mayorista-minorista", "¿Qué diferencia a mayorista y minorista?", "A quién venden. El mayorista vende a otras empresas; el minorista, al consumidor.", "No depende del tamaño de la tienda."),
  ],
  [d("exclusiva-uno", "¿Exclusiva es una sola tienda en todo el mundo?", "No: es un único punto de venta en cada zona.", "Una marca de coches de lujo puede tener un concesionario por provincia.")],
  [d("transportista", "¿La empresa de transporte cuenta?", "No. Lleva el producto, pero no lo compra ni lo vende.", "Se cuentan las empresas que lo compran para revenderlo.")],
  [d("directo-selectivo", "¿Puede ser directo y selectivo a la vez?", "Sí: son dos decisiones distintas. Una marca puede tener pocas tiendas, y que todas sean suyas.", "El canal cuenta empresas; la cobertura, puntos de venta.")],
];

export const F07_DOUBTS: Pages = [
  [
    d("redes-sociales", "¿Las redes sociales son publicidad?", "El anuncio pagado, sí. Responder a los comentarios ya es conversar: relaciones públicas o atención al cliente.", "Lo que cuenta es para qué se usa, no el medio."),
    d("promocion-descuento", "¿Promoción y descuento son lo mismo?", "El descuento temporal es una promoción. También lo son los regalos, los concursos y las muestras.", "Todas caducan."),
  ],
  [d("patrocinio", "¿Patrocinar no es hacer publicidad?", "Se parece, pero busca una imagen favorable y trato con la gente, no anunciar un producto concreto.", "En esta asignatura va con las relaciones públicas.")],
  [d("examen-trampa", "¿Cuál es la trampa del examen?", "Cambiar el sentido: decir que la publicidad es un diálogo o que las relaciones públicas van en un solo sentido.", "Comprueba primero si el cliente puede contestar.")],
  [d("una-sola", "¿Hay que elegir solo una?", "No. Lo normal es combinarlas: un anuncio da a conocer, una promoción anima a probar y un vendedor cierra.", "Todas tienen que decir lo mismo de la marca.")],
  [d("anuncio-corto", "¿Un anuncio no vende enseguida?", "Alguno sí, si avisa de una oferta. Pero la publicidad de marca trabaja sobre la actitud, y eso lleva tiempo.", "Lo inmediato es la oferta, no el anuncio.")],
];
