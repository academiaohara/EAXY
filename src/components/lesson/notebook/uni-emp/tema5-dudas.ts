import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 8 lecciones del Tema 5 de Empresa, una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const E01_DOUBTS: Pages = [
  [
    d("servicios", "¿Una peluquería también produce?", "Sí. Su producto es un servicio: el corte de pelo. Los factores son el personal, el local y los materiales.", "Lo que cambia es que no puede guardarlo en un almacén."),
    d("subproducto", "¿Subproducto y residuo son lo mismo?", "No. El subproducto se puede vender o aprovechar; el residuo hay que tratarlo o tirarlo.", "El serrín es un residuo, pero si se vende para hacer aglomerado pasa a ser un subproducto."),
  ],
  [
    d("mec-auto", "¿Cómo distingo mecanizar de automatizar?", "Mira quién controla. Si una persona maneja la máquina, es mecanización. Si la máquina mide y corrige sola, es automatización.", "Un taladro de columna es mecanización; una lavadora con programas, automatización."),
  ],
  [
    d("calidad-dos", "¿Un producto puede cumplir el diseño y no tener calidad?", "Sí: tiene la interna, pero no la externa. Está bien hecho, pero no es lo que quería el cliente.", "Hacen falta las dos."),
    d("eficiencia", "¿Coste y eficiencia son lo mismo?", "Van juntos: un sistema es más eficiente si consigue la misma producción con menos coste.", "Eficaz es otra cosa: cumplir el objetivo, cueste lo que cueste."),
  ],
  [d("dos-prioridades", "¿Puedo elegir dos objetivos?", "Sí, si no se estorban. Calidad y plazo fiable pueden ir juntos; máxima variedad y mínimo coste, casi nunca.", "El justo a tiempo nació para reducir ese conflicto.")],
  [d("carpintera", "¿Por qué la carpintera es un factor?", "Porque su trabajo es algo que la empresa necesita para producir, igual que los tableros.", "Cortar es la tarea que hace; ella es quien aporta el trabajo.")],
];

export const E02_DOUBTS: Pages = [
  [d("euros", "¿Por qué se mide en euros?", "Porque no se pueden sumar horas, kilos de harina y kilovatios. En euros, sí.", "Si solo hay un factor, vale medir en unidades: pizzas por hora de trabajo.")],
  [
    d("parcial-alta", "¿Una parcial alta es buena señal?", "No por sí sola. Será alta si ese factor pesa poco en el coste.", "Lo útil es compararla con la del año anterior o con la de otra empresa."),
  ],
  [
    d("cual-uso", "¿Precios constantes o corrientes?", "Los que diga el enunciado. Los constantes miden si se trabaja mejor; los corrientes mezclan también las subidas de precios.", "Si solo hay una tabla con el precio de cada mes, usa cada precio en su mes."),
    d("doble-doble", "¿Producir el doble no es mejorar?", "Es crecer. Si para hacer el doble gastas el doble, cada euro rinde igual que antes.", "La productividad es un cociente: arriba y abajo se multiplican por dos."),
  ],
  [d("indice", "¿Qué significa un índice de 1,08?", "Que la productividad nueva es 1,08 veces la antigua: ha crecido un 8 %.", "Un índice de 0,9 sería una bajada del 10 %.")],
  [d("veinte", "¿El 20 % se calcula sobre 600?", "No. Se calcula sobre la productividad, que es 600 entre 400.", "Después multiplica la productividad nueva por lo que se gasta en febrero.")],
];

export const E03_DOUBTS: Pages = [
  [
    d("fijo-siempre", "¿Un coste fijo no cambia nunca?", "Puede cambiar, pero no porque se produzca más o menos. Si el dueño sube el alquiler, sigue siendo fijo.", "A largo plazo todos los costes acaban cambiando: se puede dejar el local."),
    d("fijo-indirecto", "¿Los fijos son siempre indirectos?", "No. La máquina que solo hace un producto es un coste fijo y directo.", "Son dos preguntas distintas: si depende de la cantidad y si se sabe de qué producto es."),
  ],
  [d("medio-minimo", "¿Hasta dónde baja el coste medio?", "Se acerca a c_v, sin llegar: siempre queda un trocito de coste fijo por repartir.", "En la práctica puede volver a subir si la fábrica se satura.")],
  [d("medio-marginal", "¿En qué se diferencian el medio y el marginal?", "El medio reparte todo el coste entre todas las unidades. El marginal solo mira lo que añade la última.", "El medio divide; el marginal resta.")],
  [d("cme-cv", "¿El coste medio es c_v?", "No: c_v es solo la parte variable de cada unidad. Al medio hay que sumarle su parte del fijo.", "Solo coinciden si no hay costes fijos.")],
  [d("dos-puntos", "¿Por qué bastan dos puntos?", "Porque el coste total es una recta, y dos puntos la fijan.", "El primero da el coste fijo; la subida hasta el segundo, el variable.")],
];

export const E04_DOUBTS: Pages = [
  [
    d("nombres", "¿Umbral de rentabilidad es otra cosa?", "No: es otro nombre del punto muerto. También se dice punto de equilibrio.", "No lo confundas con el equilibrio del mercado, que es el corte de oferta y demanda."),
    d("vender-producir", "¿Q es lo producido o lo vendido?", "En este modelo se supone que se vende todo lo que se produce, así que es lo mismo.", "Si sobran unidades, los ingresos se calculan con las vendidas."),
  ],
  [d("margen-beneficio", "¿El margen es el beneficio?", "No. El margen es lo que deja cada unidad para pagar los costes fijos. El beneficio llega cuando ya están pagados.", "Antes del punto muerto hay margen, pero no hay beneficio.")],
  [d("cme-precio", "¿Por qué el coste medio es igual al precio?", "En el punto muerto, ingresos y costes totales son iguales. Si divides los dos entre las mismas unidades, siguen siéndolo.", "Ingresos entre unidades es el precio; costes entre unidades, el coste medio.")],
  [d("decimales", "¿Y si sale con decimales?", "Se redondea hacia arriba si el producto va por unidades: con 5714 todavía se pierde un poco; con 5715 ya se gana.", "En el examen suele salir exacto.")],
  [d("precio-corte", "¿Cómo sé el precio sin probar?", "Con 200 unidades, el coste es 600 + 2 · 200 = 1000 €. Los ingresos tienen que valer lo mismo.", "Reparte esos 1000 € entre las 200 unidades.")],
];

export const E05_DOUBTS: Pages = [
  [
    d("financiero", "¿Es el apalancamiento del Tema 4?", "No. Aquel es financiero y viene de las deudas. Este es operativo y viene de los costes fijos.", "Los dos se parecen en que aumentan las ganancias y también las pérdidas."),
  ],
  [d("negativo", "¿Puede salir negativo?", "Sí, si la empresa está en pérdidas: el margen total no cubre los fijos. En el punto muerto no se puede calcular, porque se divide entre cero.", "Se suele interpretar solo cuando hay beneficio.")],
  [d("precio-influye", "¿El precio no influye en la elección?", "Si se vende al mismo precio con los dos procesos, no: los ingresos son iguales y basta con comparar costes.", "Si uno permite vender más caro, hay que comparar los beneficios.")],
  [d("fabricar-otros", "¿Fabricar o comprar es solo cuestión de coste?", "Es el primer filtro. También cuentan la calidad, el plazo y no depender de un proveedor.", "Y hay que tener capacidad libre para fabricar.")],
  [d("corte-tres", "¿Y el corte de comprar y robot?", "Está en 200, pero ahí el taller es más barato que los dos. Ese corte no separa ningún tramo.", "Sigue siempre la recta que queda más abajo.")],
];

export const E06_DOUBTS: Pages = [
  [d("coste-unidad", "¿Por qué baja el coste por unidad?", "Porque los costes fijos se reparten entre muchas unidades y cada puesto repite una sola tarea.", "Son las economías de escala.")],
  [
    d("lotes-masa", "¿Un lote grande no es producción en masa?", "Se acerca, pero en los lotes la máquina se para y se ajusta para otro modelo. En masa, la cadena hace siempre lo mismo.", "La frontera no es exacta: fíjate en si se cambia de producto."),
    d("proyecto-artesanal", "¿Un traje a medida es un proyecto?", "No: es artesanal. El proyecto es una obra grande y única, con muchas tareas que coordinar.", "Un edificio, un barco o un puente."),
  ],
  [d("cualificados", "¿Los operarios de la cadena están cualificados?", "En la producción en masa clásica, no: hacen tareas simples y repetidas que se aprenden pronto.", "En los sistemas flexibles sí se necesita gente cualificada.")],
  [d("gantt", "¿Cómo se planifica un proyecto?", "Con un diagrama de Gantt, que dibuja cada tarea como una barra en el tiempo, o con un PERT, que ordena las tareas en una red.", "Los dos sirven para saber qué tareas no pueden retrasarse.")],
  [d("sillas", "¿Por qué las 300 sillas van en medio?", "Son muchas más que un traje, pero no una producción sin fin: después el taller hará otro modelo.", "Es una tanda, un lote.")],
];

export const E07_DOUBTS: Pages = [
  [d("cero-existencias", "¿De verdad no hay existencias?", "Hay las mínimas para que el flujo no se corte. El objetivo es acercarse a cero.", "En el dibujo, una caja entre puesto y puesto.")],
  [d("riesgo-jit", "¿No es peligroso quedarse sin existencias?", "Sí: si falla un proveedor, la fábrica se para. Por eso el JIT necesita proveedores fiables y máquinas bien mantenidas.", "Muchas empresas guardan hoy algo de reserva de las piezas críticas.")],
  [
    d("especialistas", "¿Un especialista no trabaja mejor?", "En una sola tarea, quizá. Pero en JIT la demanda cambia, y hace falta gente que pueda pasar de una máquina a otra.", "Por eso se habla de operarios versátiles o polivalentes."),
    d("ajuste", "¿Por qué importa ajustar rápido?", "Si preparar la máquina cuesta tres horas, nadie hará lotes de diez piezas. Si cuesta tres minutos, sí.", "Reducir ese tiempo es lo que permite los lotes pequeños."),
  ],
  [d("kanban", "¿Qué pone en la tarjeta kanban?", "La pieza, la cantidad, de qué puesto sale y a cuál va.", "Va con la caja; al vaciarse, la tarjeta vuelve atrás.")],
  [d("quien-primero", "¿Quién se mueve primero?", "El cliente. Hasta que no se lleva una camisa, todos los contenedores están llenos y producir sería acumular.", "Después, el puesto que tenga su contenedor vacío.")],
];

export const E08_DOUBTS: Pages = [
  [
    d("mejorar-montar", "¿Y si acelero el corte?", "No sirve de nada: seguirían saliendo 40 por hora y se acumularían piezas antes de montar.", "Solo aumenta la capacidad quien mejora el cuello de botella."),
    d("pico", "¿Se puede producir por encima de la capacidad?", "Durante poco tiempo, sí, con horas extra: es la capacidad pico. La normal es la que se puede mantener.", "Por eso la definición dice «en condiciones normales»."),
  ],
  [d("averia-funcional", "¿Qué pasa si falla una máquina en la funcional?", "Se usa otra de la misma sección. Se va más despacio, pero no se para todo.", "En la línea no hay repuesto: se detiene entera.")],
  [d("por-que-u", "¿Por qué en U y no en línea?", "Porque el principio y el final quedan juntos, y una persona llega a todas las máquinas con pocos pasos.", "En una línea larga tendría que ir y volver.")],
  [d("mezcla", "¿Una fábrica puede mezclarlas?", "Sí, es lo normal: secciones para fabricar las piezas y una línea para montarlas.", "Se elige para cada parte del proceso.")],
  [d("cruces", "¿Por qué importan los cruces?", "Cada cruce es material que va y vuelve: se tarda más y se estorba a otras piezas.", "Con el orden correcto, la línea dibuja la U.")],
];
