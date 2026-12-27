import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 7 lecciones del Tema 3 de Empresa, una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const C01_DOUBTS: Pages = [
  [
    d("para-que", "¿Para qué estudiarlo si no se controla?", "Para adaptarse antes que los demás. Quien ve venir una ley o una moda tiene tiempo de prepararse.", "El tiempo no se controla, pero se mira la previsión."),
    d("clientes-fuera", "¿Los clientes son parte del entorno?", "Sí. Influyen en la empresa, pero no pertenecen a ella.", "Los empleados, en cambio, están dentro."),
  ],
  [d("todas-igual", "¿Afecta a todas por igual?", "No. Llega a todas, pero a unas más: una subida de la luz se nota mucho más en una fundición que en una gestoría.", "Lo que lo hace general es que no va dirigido a un sector.")],
  [d("sector-que-es", "¿Qué es exactamente un sector?", "Las empresas que cubren la misma necesidad a los mismos clientes con una técnica parecida.", "Una pizzería y una fábrica de tejas usan horno, pero no son del mismo sector.")],
  [d("ley-sector", "¿Y una ley solo para mi sector?", "Una norma que solo regula tu actividad te afecta a ti y a tus competidores: actúa sobre tu sector.", "En el examen, la normativa que aparece es para todo tipo de empresas, y eso es entorno general.")],
  [d("proveedor-general", "¿Por qué el proveedor no es general?", "Porque ese proveedor vende piezas de bicicleta. A una panadería no le importa lo que cobre.", "La prueba: piensa en una empresa de otro sector y pregunta si le afecta.")],
];

export const C02_DOUBTS: Pages = [
  [
    d("potencial-rival", "¿En qué se diferencian un rival y uno potencial?", "El rival ya vende en el sector. El potencial todavía no, pero puede entrar si ve que se gana dinero.", "Lo que lo frena son las barreras de entrada, que vienen en la lección siguiente."),
    d("sustituto-rival", "¿Un sustitutivo no es un competidor?", "Compite por el mismo cliente, pero con otro producto. Por eso se llama también competencia indirecta.", "Es más peligroso si da más por el mismo precio, o lo mismo por menos."),
  ],
  [d("pocas-pelean", "¿Con dos empresas no hay rivalidad?", "Puede haberla, y mucha, si son del mismo tamaño y venden lo mismo.", "Hay menos cuando una es mucho mayor y las demás la siguen.")],
  [d("consumidor", "¿Yo, como cliente, tengo poder?", "Solo, muy poco: tu compra es una parte mínima de las ventas. Tienes más si es fácil irte a otra marca.", "Por eso algunas empresas ponen permanencias: suben el coste de cambiar.")],
  [d("dos-fuerzas", "¿Un hecho puede tocar dos fuerzas?", "Sí. Si tu proveedor monta su propia tienda, pasa a ser también un competidor.", "En el examen, responde por lo que cuenta el enunciado.")],
  [d("plato-sustitutivo", "¿El plato preparado no es un rival?", "Es comida, pero no es una pizzería: cubre la misma necesidad con otro producto.", "La pizzería vecina sí vende lo mismo: esa es la rivalidad.")],
];

export const C03_DOUBTS: Pages = [
  [
    d("patente-fin", "¿Qué pasa cuando acaba la patente?", "Cualquiera puede fabricar el invento. Por eso aparecen medicamentos genéricos al cabo de los años.", "La barrera legal desaparece; las económicas pueden seguir."),
    d("concesion-licencia", "¿Concesión y licencia son lo mismo?", "No. La licencia permite ejercer una actividad, y puede haber muchas. La concesión encarga un servicio o un bien público, a menudo a una sola empresa.", "Un bar necesita licencia; una autopista de peaje, concesión."),
  ],
  [d("escala-siempre", "¿Producir más siempre abarata?", "No siempre. A partir de cierto tamaño, coordinarlo todo puede encarecer cada unidad.", "Eso se llama deseconomía de escala. Aquí se usa el tramo en que el coste baja.")],
  [d("salida-entrada", "¿Puede ser barrera de entrada y de salida?", "Sí. Un horno carísimo que solo sirve para vidrio frena a quien quiere entrar y atrapa a quien ya entró.", "Lo decide desde qué lado se mira.")],
  [d("precio-baja", "¿Y si las de dentro bajan el precio?", "La cantidad mínima sube, porque se divide entre una diferencia menor.", "Es una forma de defender el mercado.")],
  [d("diez-mil", "¿Cómo leo la cantidad en el eje?", "Está en miles: un 5 son 5000 unidades al año.", "Busca dónde se cruza la curva con la recta verde del precio.")],
];

export const C04_DOUBTS: Pages = [
  [
    d("came", "¿Y después del DAFO?", "Se decide qué hacer: corregir debilidades, afrontar amenazas, mantener fortalezas y explotar oportunidades.", "Las iniciales forman CAME."),
    d("doble", "¿Un hecho puede ser amenaza y oportunidad?", "Sí, según para quién. Una ley que prohíbe el plástico amenaza a quien hace bolsas y favorece a quien hace cestas.", "Se clasifica siempre desde la empresa que se analiza."),
  ],
  [d("mas-importante", "¿Las de apoyo importan menos?", "No. No tocan el producto, pero pueden ser la ventaja: una buena compra de materia prima abarata todo lo demás.", "Se llaman así porque sirven a las primarias.")],
  [d("un-negocio", "¿Y si solo hay un negocio?", "Los niveles siguen existiendo, aunque los decida la misma persona.", "Elegir estar solo en ese negocio ya es una decisión corporativa.")],
  [d("precio-propio", "¿Vender caro es debilidad o amenaza?", "Debilidad: el precio lo pone la empresa. Que un rival venda barato es una amenaza.", "Mira quién toma la decisión.")],
  [d("ayudas", "¿Las ayudas no son una fortaleza?", "No: las ofrece el Estado, así que vienen de fuera. Son una oportunidad que hay que aprovechar.", "Un horno nuevo ya comprado sí sería una fortaleza.")],
];

export const C05_DOUBTS: Pages = [
  [
    d("aguas", "¿Por qué «aguas arriba»?", "Se imagina la cadena como un río: nace en la materia prima y acaba en el cliente.", "Arriba es hacia atrás; abajo, hacia delante."),
    d("horizontal", "¿Y la integración horizontal?", "Es crecer en la misma fase, por ejemplo comprando otra fábrica de ropa. Algunos esquemas llaman así a ampliar la gama de productos.", "En las dos se mueve a lo ancho, no a lo largo de la cadena."),
  ],
  [d("total-existe", "¿Hay empresas totalmente integradas?", "Muy pocas: casi todas compran fuera la energía, el transporte o las máquinas.", "En los ejercicios, mira solo las fases que da el enunciado.")],
  [d("subcontratar-comprar", "¿Subcontratar es lo mismo que comprar?", "Se parece. Al subcontratar encargas a otra empresa una tarea hecha según tus instrucciones.", "Comprar tornillos de catálogo es una compra; encargar que te cosan tus diseños, subcontratar.")],
  [d("comprar-rival", "¿Y si compra a un competidor?", "Está en la misma fase, así que no es vertical: crece a lo ancho.", "Para ser vertical, la otra tiene que ser su proveedor o su cliente.")],
  [d("saltar", "¿Se puede saltar una fase?", "En la realidad, sí: podría tener tiendas y pagar a otra por el reparto. En este dibujo, la empresa va seguida.", "Aquí llegar a la tienda incluye el reparto.")],
];

export const C06_DOUBTS: Pages = [
  [d("mejor-tres", "¿Conviene crecer en los tres?", "No necesariamente. Cada eje pide dinero y atención, y muchas empresas rentables son especialistas y locales.", "El dibujo dice dónde está la empresa, no si le va bien.")],
  [d("sabor-nuevo", "¿Un sabor nuevo es diversificar?", "No: es ampliar la gama dentro del mismo negocio. Diversificar es entrar en otro negocio.", "Un fabricante de yogures que abre hoteles sí diversifica.")],
  [
    d("licencia-franquicia", "¿Licencia y franquicia son lo mismo?", "La licencia cede un derecho, como fabricar un producto. La franquicia cede el negocio entero: marca, imagen, método y formación.", "En las dos, quien lo usa paga y pone su dinero."),
    d("fusion-absorcion", "¿Fusión o absorción?", "En la fusión, dos empresas se unen y forman una nueva. En la absorción, una se queda con la otra, que desaparece.", "Las dos son crecimiento externo."),
  ],
  [d("orden-respuesta", "¿Por qué separar dirección y vía?", "Porque la misma dirección admite cualquier vía. Se puede entrar en otro país comprando una empresa o abriendo una planta.", "Dirección es a dónde; vía es cómo.")],
  [d("conjunta-externo", "¿Una sociedad a medias no es externo?", "Los dos socios siguen existiendo y crean una tercera empresa: es un acuerdo de cooperación.", "Sería externo si una comprara a la otra.")],
];

export const C07_DOUBTS: Pages = [
  [d("las-dos", "¿No se pueden tener las dos cosas?", "Es difícil: ser distinto suele costar más. Quien se queda a medias corre el riesgo de no ser ni barato ni especial.", "Algunas empresas lo consiguen un tiempo gracias a una innovación.")],
  [d("calidad-peor", "¿Liderar en costes es hacerlo peor?", "No. La calidad tiene que ser aceptable y parecida; lo que baja es el coste.", "Si el cliente la ve mala, ni el precio la salva.")],
  [d("siempre-asi", "¿La relación es siempre exacta?", "Es una regla general. Un proceso nuevo también puede mejorar el producto.", "Por eso las preguntas dicen «en general» o «más adecuada».")],
  [d("rebaja", "¿Y si hace rebajas?", "Una rebaja es una acción puntual, no una estrategia. Lidera en costes quien puede mantener el precio bajo sin perder.", "La clave está en el coste.")],
  [d("tornillo-especial", "¿Un tornillo no se puede diferenciar?", "Uno para aviones, sí. Los del reto son corrientes e iguales a los demás.", "La estrategia depende del producto concreto.")],
];
