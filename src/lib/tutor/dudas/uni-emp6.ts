import { renglones } from "@/components/lesson/notebook/uni-emp/tema6";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Empresa: dudas de alumno de cada ejercicio del cuaderno `emp6-ejercicios` (Tema 6, Marketing;
 * `ejercicios/uni-emp/MarketingEjercicios.tsx`). Una duda por paso, en orden: la primera va al paso 1.
 * Cómo se escriben: `docs/tutor-dudas.md`.
 */

const COURSE = "Ingeniería; Empresa";
const r = String.raw;

/** [pregunta, pasos de la explicación (frase y cuenta), conclusión] */
type D = [string, [string, string?][], string];

const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uemp6-${slug}`,
  setId: "emp6-ejercicios",
  index,
  course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const doubt: Doubt = {
      id: `uemp6-${slug}-${k + 1}`,
      question,
      steps: pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) })),
      result: { say: result },
    };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_EMP6: ExerciseDoubts[] = [
  ejercicio(0, "no-es-ventas", [
    ["¿Qué hace el marketing después de vender?", [["Atendemos dudas, averías y devoluciones.", renglones("garantía; atención")], ["Preguntamos si el cliente está contento y usamos la respuesta.", renglones("opinión: mejora")]], "Cuida al cliente para que vuelva."],
    ["¿Qué más hay en la comunicación, aparte de publicidad?", [["Añadimos otras cuatro herramientas.", renglones("promoción; relaciones públicas", "fuerza de ventas; marketing directo")]], "La publicidad es una de cinco."],
    ["¿Y si el producto ya existe?", [["Seguimos necesitando saber para quién es.", renglones("cliente: ¿quién?")], ["Con eso decidimos precio, tiendas y mensaje.", renglones("mix adaptado")]], "También entonces se empieza por el cliente."],
    ["¿No se pueden hacer a la vez?", [["Si fijamos el precio sin saber quién compra, lo hacemos a ciegas.", renglones("¿20 € o 60 €?")], ["Por eso analizamos primero y decidimos después.", renglones("estratégico; operativo")]], "Se repiten muchas veces, pero en ese orden."],
  ]),
  ejercicio(1, "examen-comunicacion", [
    ["¿Qué quiere decir bilateral?", [["Miramos cuántos hablan: en «bi» tenemos dos.", renglones("bilateral: empresa y cliente")], ["Con un anuncio de televisión no podemos conversar.", renglones("unilateral: solo empresa")]], "Bilateral es que hay diálogo."],
    ["¿Un patrocinio es un diálogo?", [["Si solo ponemos el logotipo, apenas lo hay.", renglones("logotipo: imagen")], ["Pero en el acto tratamos con la gente, los medios y la comunidad.", renglones("trato: confianza mutua")]], "Se clasifican como bilaterales por el trato que buscan."],
    ["¿Una promoción nunca deja efecto después?", [["Cuando acaba el 2x1, solemos ver que las ventas bajan otra vez.", renglones("oferta: suben", "después: bajan")]], "Alguna vez queda un cliente nuevo, pero su objetivo es inmediato."],
    ["¿La fuerza de ventas tiene que ser en persona?", [["En una tienda o a domicilio, hablamos cara a cara.", renglones("personal")], ["Por teléfono también la tenemos, a distancia.", renglones("a distancia")]], "No: lo que cuenta es que alguien vende y escucha."],
  ]),
  ejercicio(2, "patinete", [
    ["¿Estudiar a los rivales no es estrategia de empresa?", [["También: usamos el mismo análisis del entorno.", renglones("microentorno: competidores")], ["En marketing lo miramos para saber qué ofrecer.", renglones("hueco en el mercado")]], "Es el mismo estudio con otro fin."],
    ["¿Qué tiene que ver el pago con el precio?", [["Comparamos pagar 600 € de golpe o 50 € al mes.", r`12 \cdot 50 = 600 \text{ €}`], ["El total es igual, pero a plazos llegamos a más gente.", renglones("más clientes")]], "La forma de cobro es parte de la política de precios."],
    ["¿Cómo sé que es un segmento?", [["Buscamos un rasgo común al comprar.", renglones("lo usan a diario para ir a trabajar")], ["Vemos que piden lo mismo: batería y resistencia.", renglones("necesidad parecida")]], "Es un grupo con la misma necesidad."],
    ["¿Es un canal directo?", [["Miramos de quién son las tiendas de bicicletas.", renglones("no son de la marca")], ["Contamos una empresa en medio.", renglones("productor; tienda; cliente")]], "No: es indirecto y corto."],
    ["¿Por qué no es publicidad?", [["En una carrera asociamos la marca a algo que gusta.", renglones("imagen")], ["No anunciamos un modelo ni un precio.", renglones("sin mensaje de venta")]], "Busca imagen, y eso son relaciones públicas."],
  ]),
  ejercicio(3, "fuente-primaria", [
    ["¿La información interna es primaria?", [["Pensamos en las ventas del año pasado.", renglones("registro ya hecho")], ["No las apuntamos para este estudio.", renglones("secundaria interna")]], "No: ya existía, aunque sea de la propia empresa."],
    ["¿Observar vale como estudio?", [["Nos fijamos en qué estante se para la gente.", renglones("tiempo ante el estante")], ["Obtenemos datos que nadie tenía.", renglones("dato nuevo")]], "Sí, y a veces es más fiable que preguntar."],
    ["¿Y si el artículo lo escribe la misma experta?", [["Si la entrevistamos, responde a nuestras preguntas.", renglones("primaria")], ["Si leemos su artículo, usamos algo ya publicado.", renglones("secundaria")]], "La persona es la misma, pero la fuente cambia."],
  ]),
  ejercicio(4, "gimnasio", [
    ["¿Por qué no hacer solo la encuesta?", [["Para escribir las opciones necesitamos conocer las razones.", renglones("precio; horario; ¿otra?")], ["Si falta una, no la descubrimos.", renglones("razón perdida")]], "Se mediría con precisión algo incompleto."],
    ["¿A cuántas personas se entrevista?", [["Con un grupo de 6 a 10 personas solemos tener bastante.", renglones("un grupo: 6 a 10")], ["Paramos cuando dejan de salir razones nuevas.", renglones("ideas repetidas: fin")]], "Pocas: no se busca un porcentaje."],
    ["¿Y si contestan pocos?", [["Comprobamos si los que contestan se parecen a todos.", renglones("edad; antigüedad")], ["Si solo tenemos a los más enfadados, no nos vale.", renglones("muestra sesgada")]], "Importa a quién representan, no solo cuántos son."],
  ]),
  ejercicio(5, "encuesta-cine", [
    ["¿Cuál sería la población correcta?", [["Volvemos a la pregunta: por qué va poco la gente de la ciudad.", renglones("vecinos que van poco")], ["A esos no los encontramos en el cine.", renglones("calle; teléfono; Internet")]], "Los vecinos que casi no van."],
    ["¿Más gente no arregla la muestra?", [["Si preguntamos a 2000 a la salida, todos siguen siendo espectadores.", renglones("2000 espectadores")], ["Repetimos el mismo sesgo diez veces.", r`10 \cdot 200 = 2000`]], "No: el tamaño no corrige una mala elección."],
    ["¿Qué más hay que cuidar al preguntar?", [["Hacemos una sola pregunta cada vez.", renglones("precio; comodidad: por separado")], ["Usamos palabras que todos entiendan.", renglones("corta y clara")]], "Preguntas cortas, neutras y de una en una."],
  ]),
  ejercicio(6, "tres-estrategias", [
    ["¿Pero no hay sales gourmet?", [["Sí, y quien las vende hace lo contrario: segmentamos por gusto.", renglones("sal fina; en escamas")], ["Aquí hablamos de una única sal para todos.", renglones("una oferta")]], "La estrategia es de la empresa, no del producto."],
    ["¿Qué inconveniente tiene?", [["Diseñamos y anunciamos varias ofertas.", renglones("3 cuentas; 3 mensajes")], ["Con cada una gastamos más.", renglones("coste mayor")]], "Vende más, pero cuesta más."],
    ["¿No es muy poca gente?", [["Son pocos, pero les vendemos ropa muy especial.", renglones("pocos; precio alto")], ["Con pocos rivales ganamos cuota.", renglones("cuota alta")]], "Compensa si el segmento paga el esfuerzo."],
  ]),
  ejercicio(7, "pizzeria", [
    ["¿Y barata y buena del todo?", [["La buena calidad la pagamos en ingredientes y tiempo.", renglones("coste alto")], ["Con un precio mínimo no llegamos a cubrirlo.", renglones("precio < coste")]], "Es un sitio muy atractivo, pero difícil de sostener."],
    ["¿Por qué sigue abierta C, entonces?", [["Pensamos en otras razones para comprar allí.", renglones("única junto a la estación")], ["Esas razones no las vemos en este mapa.", renglones("ejes: precio; calidad")]], "El mapa solo enseña dos características."],
    ["¿De dónde salen el 4 y el 7?", [["Usamos una escala de 0 a 10 en cada eje.", renglones("precio 4; calidad 7")], ["Elegimos un punto dentro del hueco.", renglones("calidad alta; precio algo bajo")]], "Son orientativos: valdría cualquier punto cercano."],
    ["¿Cómo sé si hay clientes?", [["Hacemos una pequeña encuesta en el barrio.", renglones("fuente primaria")], ["Miramos cuánta gente vive cerca y qué gasta.", renglones("fuente secundaria")]], "Con un estudio de mercado, aunque sea sencillo."],
  ]),
  ejercicio(8, "fases", [
    ["¿Perder dinero no es mala señal?", [["Antes de vender ya hemos pagado diseño y lanzamiento.", renglones("gastos primero")], ["Los cobros los tenemos después.", renglones("ventas más tarde")]], "En la introducción es lo normal."],
    ["¿De dónde sale el 7?", [["Dividimos las ventas del año 3 entre las del año 1.", r`\frac{140}{20} = 7`]], "Quiere decir que vende siete veces más."],
    ["¿No sigue creciendo, aunque sea un poco?", [["Calculamos cuánto sube en porcentaje.", r`\frac{2}{310} \cdot 100 = 0{,}65\,\%`], ["Lo comparamos con la subida anterior y vemos que es casi nada.", renglones("años 1 a 3: por 7")]], "Un cambio tan pequeño es estabilidad: madurez."],
    ["¿Con beneficio de 8 hay que retirarlo?", [["Todavía ganamos algo.", r`8 > 0`], ["Pero si sigue bajando, pronto perderemos.", renglones("62; 60; 8")]], "Aún no, pero toca renovarlo o preparar la retirada."],
  ]),
  ejercicio(9, "seis-precios", [
    ["¿Cómo distingo las dos?", [["Nos fijamos en el precio de salida.", renglones("alto: descremación", "bajo: penetración")], ["Y pensamos a quién buscamos primero.", renglones("quien paga más; cuanta más gente, mejor")]], "Una empieza por arriba y la otra por abajo."],
    ["¿No es un paquete?", [["En el paquete lo compramos todo a la vez.", renglones("un solo pago")], ["Aquí compramos las cápsulas durante años.", renglones("compra repetida")]], "No: el cautivo ata las compras futuras."],
    ["¿Por qué está al fondo?", [["Para llegar pasamos por los demás pasillos.", renglones("más productos a la vista")], ["En ellos dejamos la ganancia.", renglones("pollo: 0; resto: +")]], "El beneficio está en lo que compras de camino."],
    ["¿Por qué le interesa a la empresa?", [["Ganamos menos en cada cosa, pero vendemos tres.", renglones("más unidades")], ["Sin el menú, algunos solo pediríamos la hamburguesa.", renglones("una venta en vez de tres")]], "Vende productos que solos no se comprarían."],
    ["¿No es un descuento?", [["El descuento lo damos por comprar mucho o pagar pronto.", renglones("volumen; pronto pago")], ["Aquí cambiamos el precio según la hora.", renglones("momento")]], "Se parece, pero depende del momento: es discriminación."],
  ]),
  ejercicio(10, "prepago", [
    ["¿Hay más tipos de cobertura?", [["En esta clasificación tenemos tres.", renglones("intensiva; selectiva; exclusiva")]], "Solo tres. «Agresiva», por ejemplo, no es un tipo de distribución."],
    ["¿Y si faltara en algún sitio?", [["No exigimos que esté en todos, sino que lo intente.", renglones("cuantos más, mejor")], ["En la selectiva, en cambio, rechazamos tiendas a propósito.", renglones("se eligen")]], "Seguiría siendo intensiva."],
    ["¿Se pueden mezclar canales?", [["Vendemos por la tienda propia y también por el quiosco.", renglones("directo + indirecto")], ["Así llegamos a clientes distintos.", renglones("más ventas")]], "Sí, es muy habitual."],
  ]),
  ejercicio(11, "consumo-industrial", [
    ["¿Qué es un producto industrial?", [["Miramos quién compra y para qué.", renglones("empresa: para producir")], ["Si lo compramos para casa, es de consumo.", renglones("persona: para usarlo")]], "El que compran las empresas para su proceso productivo."],
    ["¿Por qué deciden varias personas?", [["Contamos con quien la usa, quien la paga y quien la mantiene.", renglones("producción; finanzas; mantenimiento")]], "Porque afecta a varios departamentos y cuesta mucho."],
    ["¿No podría venderse la prensa con un distribuidor?", [["Podríamos hacerlo en un país lejano.", renglones("distribuidor técnico")], ["Lo normal es que tratemos con el cliente, porque hay que adaptarla.", renglones("montaje; formación")]], "A veces sí, pero domina el canal directo."],
    ["¿La prensa no se anuncia?", [["Sí, pero elegimos medios especializados.", renglones("catálogos; revistas; ferias")], ["En televisión pagaríamos por gente que no la compra.", renglones("alcance inútil")]], "Se anuncia poco y en medios del sector."],
  ]),
  ejercicio(12, "estratos", [
    ["¿Qué significa 0,05?", [["De cada 100 estudiantes preguntamos a 5.", r`0{,}05 = 5\,\%`]], "Es la parte de la población que entra en la muestra."],
    ["¿Por qué tantos de grado?", [["Vemos qué parte de la población son.", r`\frac{1200}{2000} = 60\,\%`], ["Mantenemos la misma parte en la muestra.", r`\frac{60}{100} = 60\,\%`]], "Porque pesan lo mismo que en el campus."],
    ["¿Y si saliera un número con decimales?", [["Redondeamos al entero más próximo.", renglones("30,4: 30 personas")], ["Después comprobamos que la suma sigue siendo 100.", renglones("se ajusta un grupo")]], "Se redondea y se revisa el total."],
    ["¿Diez de doctorado no son muy pocos?", [["Para opinar sobre todo el campus nos bastan.", renglones("peso: 10 %")], ["Para hablar solo de doctorado necesitaríamos más.", renglones("otro estudio")]], "Depende de si se quiere sacar una conclusión solo de ese grupo."],
    ["¿Qué gano frente a un sorteo general?", [["Sorteando entre todos podríamos no sacar a nadie de doctorado.", renglones("doctorado: 0; 8; 15...")], ["Por estratos lo aseguramos.", renglones("doctorado: 10")]], "Que ningún grupo quede mal representado por azar."],
  ]),
  ejercicio(13, "valor-segmento", [
    ["¿De dónde sale 0,35?", [["Escribimos el porcentaje como decimal.", r`35\,\% = \frac{35}{100} = 0{,}35`]], "Es el 35 % dividido entre 100."],
    ["¿Puedo sumar los dos porcentajes?", [["Si los sumamos, sale el 55 %, y no tiene sentido.", r`35 + 20 = 55`], ["Los multiplicamos, porque el segundo es una parte del primero.", r`0{,}35 \cdot 0{,}20 = 0{,}07`]], "No: se multiplican, y queda el 7 % de la ciudad."],
    ["¿Eso es lo que ganaría la tienda?", [["Hemos calculado lo que gastan todos, en todas las tiendas.", r`1\,512\,000 \text{ €}`], ["Nosotros solo nos llevamos una parte.", renglones("cuota: 5 %")]], "No: es el tamaño de todo el mercado."],
    ["¿Son 75 600 € de beneficio?", [["No, son ingresos: aún tenemos que pagar los gastos.", renglones("ventas - gastos = beneficio")]], "Son ventas. El beneficio será bastante menor."],
  ]),
  ejercicio(14, "cuota", [
    ["¿Las ventas del mercado incluyen las de la empresa?", [["Sumamos las de todas, también las suyas.", r`450\,000 + 2\,550\,000 = 3\,000\,000`]], "Sí: el mercado es el total."],
    ["¿Cómo baja si vende más?", [["Miramos la fracción: abajo ha crecido más que arriba.", r`\frac{495\,000}{3\,600\,000} < \frac{450\,000}{3\,000\,000}`]], "Su trozo crece, pero la tarta crece más."],
    ["¿Por qué divido entre el primer año?", [["Medimos el cambio desde donde empezamos.", r`\frac{45\,000}{450\,000} = 0{,}10`]], "El crecimiento se compara con el valor de partida."],
    ["¿Cuánto tendría que haber vendido?", [["Para mantener el 15 % aplicamos la cuota al mercado nuevo.", r`3\,600\,000 \cdot 0{,}15 = 540\,000 \text{ €}`], ["Restamos lo que vendió.", r`540\,000 - 495\,000 = 45\,000 \text{ €}`]], "540 000 €: le han faltado 45 000 €."],
  ]),
  ejercicio(15, "gama", [
    ["¿Por qué no son 9?", [["Si contamos productos, tenemos 9.", r`4 + 2 + 3 = 9`], ["Para la amplitud contamos familias.", renglones("3 líneas")]], "9 es el total de productos, no la amplitud."],
    ["¿Más profundidad es mejor?", [["Con más variantes acertamos con más clientes.", renglones("más ventas")], ["Pero almacenamos y fabricamos más cosas distintas.", renglones("más coste")]], "Depende de si cada variante se vende."],
    ["¿Para qué sirve la media?", [["Con un solo número comparamos dos empresas.", renglones("media 3; media 8")]], "Resume cuánto se especializa la gama."],
    ["¿Y si lanzara otro detergente?", [["Lo ponemos en una línea que ya existe.", r`4 + 1 = 5`], ["La amplitud la dejamos en 3.", renglones("amplitud: 3")]], "Entonces cambiaría la profundidad, no la amplitud."],
  ]),
  ejercicio(16, "margen", [
    ["¿Y si se fabrican menos?", [["Repartimos los mismos costes fijos entre menos lámparas.", r`\frac{60\,000}{5000} + 8 = 20 \text{ €}`]], "El coste unitario sube: con 5000 serían 20 €."],
    ["¿Por qué se multiplica por 1,25?", [["Sumamos el coste entero y su 25 %.", r`14 + 14 \cdot 0{,}25 = 17{,}50`], ["Sacamos factor común.", r`14 \cdot (1 + 0{,}25) = 14 \cdot 1{,}25`]], "Es el coste más una cuarta parte."],
    ["¿Por qué sale 20 % y no 25 %?", [["Tenemos la misma ganancia: 3,50 €.", undefined], ["Primero la comparamos con 14 y ahora con 17,50.", r`\frac{3{,}50}{14} = 0{,}25;\quad \frac{3{,}50}{17{,}50} = 0{,}20`]], "Porque el precio es mayor que el coste."],
    ["¿No convendría subir hasta 20 €?", [["Ganaríamos más por unidad.", r`20 - 14 = 6 \text{ €}`], ["Pero muchos clientes los perderíamos: el rival cobra menos.", r`20 > 18`]], "Solo si la lámpara ofrece algo que el cliente valore."],
  ]),
  ejercicio(17, "impresora", [
    ["¿Es legal vender perdiendo?", [["En general podemos hacerlo.", renglones("precio libre")], ["No nos lo permiten si engaña al cliente o busca echar a un rival.", renglones("competencia desleal")]], "Sí, salvo que sea una práctica desleal."],
    ["¿Por qué el cartucho es tan caro?", [["Con la impresora ya comprada, no podemos elegir otro.", renglones("compatible: solo el suyo")], ["Por eso le cobramos un margen alto.", r`\frac{20}{25} = 80\,\%`]], "Porque el cliente ya está atado."],
    ["¿Qué pasa si compra cartuchos de otra marca?", [["Nos quedamos solo con la pérdida.", r`B = -10 \text{ €}`]], "El negocio falla: por eso las marcas ponen trabas a los compatibles."],
    ["¿Y si no compra ninguno?", [["Perdemos los 10 € de la impresora.", r`-10 + 0 \cdot 20 = -10`]], "Se pierde dinero con ese cliente."],
    ["¿Por qué no es líder en pérdidas?", [["En el líder en pérdidas atraemos a la tienda para que compre cosas distintas.", renglones("leche; y después, lo demás")], ["Aquí vendemos algo que el producto necesita.", renglones("impresora; cartucho")]], "Porque lo segundo es imprescindible para usar lo primero."],
  ]),
  ejercicio(18, "intermediarios", [
    ["¿Ese 20 % es beneficio del mayorista?", [["Con esos 2 € pagamos almacén, transporte y personal.", r`12 - 10 = 2 \text{ €}`]], "No todo: es su margen, y de ahí salen sus gastos."],
    ["¿Puedo sumar 20 % y 50 %?", [["Si sumamos, nos sale otra cosa.", r`10 \cdot 1{,}70 = 17 \text{ €}`], ["El segundo porcentaje lo aplicamos a 12.", r`10 \cdot 1{,}20 \cdot 1{,}50 = 18 \text{ €}`]], "No: los porcentajes encadenados se multiplican."],
    ["¿Por qué se restan los 3 €?", [["El envío lo pagamos nosotros, no el cliente.", r`16 - 3 = 13`]], "Porque es un gasto que antes no tenía."],
    ["¿Quién pierde entonces?", [["Al mayorista y a la tienda los dejamos sin su parte.", undefined], ["Esa parte la calculamos restando.", r`18 - 10 = 8 \text{ €}`]], "Los intermediarios, que ganaban 8 € entre los dos."],
    ["¿Se puede evitar el conflicto con las tiendas?", [["Ponemos el mismo precio en la web y en la tienda.", renglones("18 € en los dos sitios")], ["O vendemos en la web modelos distintos.", renglones("edición solo en web")]], "Sí, si la web no compite en precio con ellas."],
  ]),
];
