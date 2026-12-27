import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 8 lecciones del Tema 1 de Empresa, una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const A01_DOUBTS: Pages = [
  [
    d("rico", "¿Una persona muy rica tiene escasez?", "Sí: le sobra dinero, pero su día tiene 24 horas, como el de todos.", "La escasez es de recursos en general, no solo de dinero."),
    d("pobreza", "¿Escasez es lo mismo que pobreza?", "No. Pobreza es tener muy poco; escasez, no tener para todo lo que se quiere.", "En la lección 4 «escasez» tiene otro sentido: falta de un producto a un precio dado."),
  ],
  [d("dinero-capital", "¿El dinero es un factor productivo?", "El dinero por sí solo no produce. Sirve para comprar máquinas, que sí producen.", "Por eso se separan capital financiero y capital productivo.")],
  [
    d("suma", "¿Por qué no se suman los 40 y los 30?", "Porque en esa tarde solo cabía una de las dos. No podías ganar 70 €.", "Se cuenta la mejor alternativa, y solo una."),
    d("gratis", "¿Algo gratis tiene coste de oportunidad?", "Sí. Un concierto gratis te ocupa la tarde, y podrías haberla usado en otra cosa.", "El coste de oportunidad no hace falta pagarlo."),
  ],
  [d("sin-precio", "¿Y si lo que dejo no tiene precio?", "Se valora en lo que tengas: horas, puntos de nota o unidades de producto.", "Lo importante es comparar las alternativas en la misma unidad.")],
  [d("cinco-horas", "¿Cómo sé cuántas mesas pierdo?", "Mira las horas que ocupa el pedido y piensa cuántas mesas saldrían en ellas.", "Las mesas que sí se fabrican no son un coste.")],
];

export const A02_DOUBTS: Pages = [
  [d("autonomo", "¿Un autónomo es familia o empresa?", "Las dos cosas, según lo que haga: empresa cuando vende, familia cuando compra la cena.", "Los agentes son papeles, no personas.")],
  [
    d("banco", "¿Dónde están los bancos?", "En este esquema simple no salen. Son empresas que llevan el ahorro de unos a otros.", "También falta el resto del mundo: importaciones y exportaciones."),
    d("alquiler", "¿Un alquiler va en qué mercado?", "Si una familia alquila un local a una empresa, en el de factores.", "Lo que recibe por él es una renta, igual que un salario."),
  ],
  [d("espana", "¿Qué sistema tenemos aquí?", "Una economía mixta: la mayoría de las empresas son privadas, y hay sanidad, educación y pensiones públicas.", "Casi todos los países europeos están en ese punto intermedio.")],
  [d("estado-compra", "¿Y si compra el Estado?", "Se hace igual: recibe un producto y paga. Actúa como un comprador más.", "Lo que cambia es de dónde sale el dinero: de los impuestos.")],
  [d("dos-iguales", "¿Cómo distingo dos flechas que van igual?", "Por el mercado. Las dos salen de la empresa, pero una lleva productos y la otra, dinero por el trabajo.", "Mira el rótulo que hay encima de cada par.")],
];

export const A03_DOUBTS: Pages = [
  [d("ejes", "¿Por qué el precio va en vertical?", "Es una costumbre de los economistas, aunque en la función la Q dependa de P.", "En matemáticas iría al revés. En el examen, precio arriba.")],
  [d("oferta-oferta", "¿«Oferta» no es una rebaja?", "En la calle, sí. En economía es lo que se está dispuesto a vender a cada precio.", "Una rebaja es un cambio de precio.")],
  [
    d("signo-b", "¿Por qué el precio de B suma y el de C resta?", "Porque B es un sustitutivo: si se encarece, la gente se pasa a tu producto. C es un complementario.", "Se ve con calma en la lección 5."),
    d("funcion-curva", "¿Función y curva no son lo mismo?", "La función tiene varias variables. La curva deja fijas todas menos el precio.", "Si cambia la renta, la misma función da otra curva."),
  ],
  [d("negativa", "¿Qué pasa si la oferta sale negativa?", "Que a ese precio nadie vende. La curva empieza donde la cantidad ofrecida es 0.", "Por eso su primer punto está sobre el eje del precio y no en el origen.")],
  [d("empezar", "¿Por dónde empiezo?", "Sustituye los datos y calcula la cantidad demandada con P = 0: es el corte de la demanda con el eje horizontal.", "Después busca el precio que deja la demanda en 0.")],
];

export const A04_DOUBTS: Pages = [
  [d("quien-fija", "¿Quién decide que sean 5 €?", "Nadie en concreto. Los vendedores van probando, y a 5 € no hay motivo para cambiar.", "Por eso se habla de que el precio lo pone el mercado.")],
  [d("excedente-stock", "¿Se venden 110 o 50?", "Se venden 50. A 7 € nadie quiere más, aunque haya 110 preparados.", "Los otros 60 son el excedente.")],
  [
    d("tope", "¿Y si el Estado fija un precio máximo de 7 €?", "No pasa nada: el mercado se queda en 5 €, que está permitido.", "Un tope solo se nota si está por debajo del equilibrio."),
    d("signo-exceso", "¿El exceso puede ser negativo?", "Se da en positivo y se dice de qué es: de demanda si faltan unidades, de oferta si sobran.", "En el test, muchas opciones cambian solo esa palabra."),
  ],
  [d("cual-uso", "¿En qué curva sustituyo?", "En la que quieras: en el equilibrio las dos dan la misma cantidad.", "Hacerlo en las dos es la mejor comprobación.")],
  [d("sobran", "¿Hacia dónde está el excedente?", "Por encima del equilibrio: con precio alto se ofrece más de lo que se pide.", "Resta las dos cantidades de la tarjeta hasta que salgan 30.")],
];

export const A05_DOUBTS: Pages = [
  [d("cantidad-demanda", "¿«Baja la demanda» si sube el precio?", "Lo que baja es la cantidad demandada. La demanda, la curva entera, sigue igual.", "En un examen, esa diferencia de palabras cuenta.")],
  [
    d("mismo-inferior", "¿Un bien es inferior para todo el mundo?", "No: depende de la renta de cada uno. Un coche de segunda mano puede ser normal para un estudiante e inferior para su jefa.", "Los problemas dicen de qué tipo es, o se ve en el signo de la renta."),
    d("sin-relacion", "¿Y si los productos no tienen relación?", "Entonces el precio de uno no mueve la demanda del otro.", "El precio de los tornillos no cambia cuántos yogures compras."),
  ],
  [d("izquierda-arriba", "¿La oferta se mueve a la izquierda o hacia arriba?", "En una recta que sube, las dos cosas se ven igual. Di izquierda: a cada precio se ofrece menos.", "Pensar en horizontal evita líos con las dos curvas.")],
  [d("dos-curvas", "¿Cómo sé qué queda sin decidir?", "Mira cada curva por separado. Si las dos empujan P hacia arriba, sube; si una la sube y otra la baja, no se sabe.", "Con números sí se puede calcular.")],
  [d("solo-una", "¿No cambian las dos curvas?", "En estas noticias, no. La otra se queda quieta y el equilibrio se desliza por ella.", "Pregúntate si afecta a quien compra o a lo que cuesta producir.")],
];

export const A06_DOUBTS: Pages = [
  [d("existe", "¿Existe de verdad?", "Pura, casi nunca. Se acercan productos como el trigo o las divisas.", "Sirve de referencia para comparar los otros mercados.")],
  [
    d("legal", "¿Un monopolio es ilegal?", "Tenerlo, no. Lo que se persigue es abusar de él o pactar precios entre empresas.", "Algunos los concede el propio Estado, como una patente."),
    d("natural", "¿Qué es un monopolio natural?", "Uno en el que sale más barato que haya una sola empresa, como una red de agua.", "Tender dos redes de tuberías sería un derroche."),
  ],
  [d("nombre", "¿Por qué «monopolística» si hay muchas?", "Porque cada empresa es la única que vende su versión, y sobre ella tiene algo de poder.", "Pero sus vecinas venden algo muy parecido, así que el poder es pequeño.")],
  [d("cuantos-pocos", "¿Cuántos son «pocos»?", "No hay un número fijo. Son pocos si lo que hace uno afecta claramente a los demás.", "Cuatro operadoras son pocas; cien panaderías, muchas.")],
  [d("agua", "¿El agua no la venden muchas marcas?", "Eso es agua embotellada. La del grifo llega a tu casa por una sola red.", "El mercado se define por el producto y por la zona.")],
];

export const A07_DOUBTS: Pages = [
  [d("agricultor", "¿El agricultor no compra nada?", "Para simplificar, aquí no. En la realidad compraría semillas y gasóleo, y habría que restarlos.", "Los salarios no se restan: son parte del valor añadido.")],
  [
    d("nacionalidad", "¿El PNB mira empresas o personas?", "En sentido estricto, la renta de todos los factores nacionales: empresas y trabajadores.", "En los problemas de la asignatura se usan solo empresas."),
    d("mayor", "¿Cuál es mayor, el PIB o el PNB?", "Depende. Si las empresas del país producen mucho fuera, el PNB; si hay mucha empresa extranjera dentro, el PIB.", "En muchos países se parecen bastante."),
  ],
  [d("amortizacion", "¿Depreciación y amortización son lo mismo?", "Casi: la depreciación es la pérdida de valor, y la amortización, cómo la apunta la empresa.", "La amortización se ve en el Tema 4.")],
  [d("depreciacion-cual", "¿Qué depreciación resto?", "La de las mismas casillas que has sumado. Si has cogido el país, la del país.", "Mezclarlas es el fallo más común.")],
  [d("extranjera-fuera", "¿La extranjera de fuera cuenta en algo?", "En nada de este país: ni está aquí ni es de aquí.", "Suma en el PIB y en el PNB de otro.")],
];

export const A08_DOUBTS: Pages = [
  [
    d("estudiante", "¿Un estudiante es un parado?", "No, si no busca trabajo: es inactivo. Si busca y puede empezar, sí cuenta como parado.", "Lo que decide es si busca, no si le hace falta."),
    d("baja", "¿Quien está de baja o de vacaciones?", "Sigue siendo ocupado: conserva su empleo.", "Solo está ausente durante un tiempo."),
  ],
  [d("puntos", "¿De 110 a 115,5 no sube un 5,5 %?", "Sube 5,5 puntos del índice, pero se compara con 110, no con 100.", "5,5 entre 110 es 0,05: un 5 %.")],
  [d("cambio-dos", "¿El cambio se da en $/€ o en €/$?", "De las dos formas, y una es la inversa de la otra.", "Si 1 € son 1,10 $, 1 $ son unos 0,91 €.")],
  [d("baja-paro", "¿La tasa de paro puede subir sin más parados?", "Sí: basta con que haya menos activos, porque se divide entre menos.", "Por eso se miran los dos datos, no solo la tasa.")],
  [d("orden", "¿Qué línea muevo antes?", "La de los activos: necesitas saber cuántos son para calcular el paro.", "El 75 % de 20 personas te da los activos.")],
];
