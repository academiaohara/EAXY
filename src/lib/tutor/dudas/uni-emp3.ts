import { renglones } from "@/components/lesson/notebook/uni-inf/tema4";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Empresa: dudas de alumno de cada ejercicio del cuaderno `emp3-ejercicios` (Tema 3, entorno y
 * estrategia; `ejercicios/uni-emp/EstrategiaEjercicios.tsx`). Una duda por paso, en orden: la primera va al paso 1.
 * Cómo se escriben: `docs/tutor-dudas.md`.
 */

const COURSE = "Ingeniería; Empresa";
const r = String.raw;

/** [pregunta, pasos de la explicación (frase y cuenta), conclusión] */
type D = [string, [string, string?][], string];

const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uemp3-${slug}`,
  setId: "emp3-ejercicios",
  index,
  course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const doubt: Doubt = {
      id: `uemp3-${slug}-${k + 1}`,
      question,
      steps: pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) })),
      result: { say: result },
    };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_EMP3: ExerciseDoubts[] = [
  ejercicio(0, "planta-nueva", [
    ["¿No es específica, si es de un solo municipio?", [["Miramos a quién obliga, no lo grande que es la zona.", renglones("municipio: bar; taller; fábrica")], ["Vemos que obliga a empresas de cualquier sector.", renglones("todas: general")]], "El entorno general puede ser de una zona pequeña."],
    ["¿Qué otros factores generales habría?", [["Repasamos los cinco grupos.", renglones("legal; económico; social;", "tecnológico; medioambiental")], ["En esta planta encontramos varios más.", renglones("salarios de la zona; límite de emisiones")]], "Cualquiera que también le importe a una empresa de otro sector."],
    ["¿Y si el competidor está en otro país?", [["Pensamos en sus clientes: pueden comprarle a los dos.", renglones("mismo producto; mismo cliente")]], "Sigue siendo su competidor y, por tanto, entorno específico."],
    ["¿Micro significa cercano?", [["Leemos micro como el entorno más estrecho de la empresa: su actividad.", renglones("micro: sector", "macro: todos")]], "No habla de distancia, sino de a cuántas empresas afecta."],
  ]),
  ejercicio(1, "cafeteria", [
    ["¿No es económico, si habla de dinero?", [["Buscamos de dónde sale el cambio: de una norma.", renglones("salario mínimo: decreto")], ["Después notamos su efecto en los costes.", renglones("más coste de personal")]], "Se clasifica por la causa, que es legal, aunque el efecto sea económico."],
    ["¿Por qué le importa la inflación a una cafetería?", [["Pagamos más por el café y la leche.", renglones("suben los costes")], ["Y vemos que los clientes gastan menos en caprichos.", renglones("bajan las ventas")]], "Le llega por los dos lados: costes y ventas."],
    ["¿Esa costumbre es una oportunidad?", [["Para la cafetería, tenemos más clientes por la mañana.", renglones("externo; a favor")]], "Sí: el mismo hecho, en un DAFO, sería una oportunidad."],
    ["¿Sería tecnológico si lo inventa ella?", [["Entonces lo tendríamos dentro de la empresa.", renglones("interno: fortaleza")]], "No: el entorno solo recoge lo que viene de fuera."],
    ["¿Es legal o medioambiental?", [["Encontramos las dos cosas: una norma sobre residuos.", renglones("norma + ecología")], ["Elegimos la que mejor describe el tema del hecho.", renglones("residuos: medioambiental")]], "Medioambiental; si el enunciado insiste en la norma, coméntalo también."],
  ]),
  ejercicio(2, "aerolinea", [
    ["¿Por qué se pelean por precio?", [["Comparamos los billetes: misma ruta, hora parecida.", renglones("producto casi idéntico")], ["Sin otra diferencia, elegimos el más barato.", renglones("compite el precio")]], "Cuanto más igual es el producto, más manda el precio."],
    ["¿El tren no es un competidor?", [["Compartimos cliente, pero no producto.", renglones("viajar: avión o tren")], ["Lo llamamos competencia indirecta.", renglones("otra tecnología: sustitutivo")]], "Compite, pero desde otro sector: es un sustitutivo."],
    ["¿Cómo aprieta un viajero solo?", [["Uno solo no tiene peso, pero cambiamos de compañía sin coste.", renglones("coste de cambio: casi cero")]], "El poder viene de lo fácil que es irse, no del tamaño."],
    ["¿Entonces nadie gana dinero en el sector?", [["Hablamos de la media del sector.", renglones("margen medio: bajo")], ["Con una buena estrategia podemos ganar más que esa media.", renglones("menos coste o algo distinto")]], "Es difícil, pero una empresa concreta puede ganar bastante."],
  ]),
  ejercicio(3, "poder", [
    ["¿Y si la fábrica se niega a bajar el precio?", [["Vemos que la cadena llena el hueco con otra marca.", renglones("cadena: otra marca")], ["En la fábrica, en cambio, perdemos más de la mitad de las ventas.", r`70\,\%`]], "Puede negarse, pero arriesga mucho más que la cadena."],
    ["¿Qué es un coste de cambio?", [["Sumamos lo que hay que pagar o perder por irse.", renglones("aparato nuevo; formación; tiempo")]], "Lo que cuesta cambiar de proveedor. Si es alto, estás atado."],
    ["¿El poder no lo da el tamaño?", [["La frutería es pequeña, pero tenemos muchos mayoristas iguales.", renglones("40 donde elegir")]], "Ayuda, pero aquí decide que haya muchas alternativas."],
  ]),
  ejercicio(4, "autobus", [
    ["¿Es lo mismo que una patente?", [["Con la patente protegemos un invento.", renglones("patente: invento")], ["Con la concesión prestamos un servicio público.", renglones("concesión: ruta")]], "Las dos dan exclusiva, pero sobre cosas distintas."],
    ["¿No es más rivalidad para las otras?", [["En esa ruta ya no compiten: no las dejamos entrar.", renglones("una sola empresa en la ruta")]], "Al revés: en ese trayecto la rivalidad desaparece."],
    ["¿Y si alguien va en coche o en tren?", [["Seguimos teniendo otras maneras de hacer el viaje.", renglones("coche; tren: sustitutivos")]], "Eso son sustitutivos: la concesión no protege de ellos."],
    ["¿Los autobuses serían un activo específico?", [["Pensamos si sirven para otra cosa.", renglones("otra ruta; excursiones; venta")]], "No mucho: un autobús se usa o se vende con facilidad."],
  ]),
  ejercicio(5, "seis-barreras", [
    ["¿Una licencia impide entrar del todo?", [["Con la licencia permitimos entrar a quien cumple los requisitos.", renglones("sin licencia: no abre")]], "No del todo, pero retrasa y limita: es una barrera."],
    ["¿La marca es una barrera de verdad?", [["Para que nos elijan, tenemos que gastar mucho en publicidad.", renglones("cliente fiel: difícil de convencer")]], "Sí: obliga a invertir más antes de vender lo primero."],
    ["¿La mina no frena también a quien quiere entrar?", [["Sí: invertimos mucho sin poder recuperarlo.", renglones("antes: entrada", "después: salida")]], "Puede ser las dos. El enunciado habla de que no tiene otro uso, y eso apunta a la salida."],
    ["¿Por qué seguir si se gana poco?", [["Comparamos lo que perdemos en cada caso.", renglones("seguir: ganamos poco", "cerrar: pagamos mucho")]], "Porque cerrar sale todavía más caro."],
  ]),
  ejercicio(6, "sillas", [
    ["¿Por qué solo se dividen los costes fijos?", [["Los fijos los pagamos una vez, hagamos las sillas que hagamos.", r`\dfrac{C_f}{Q}`], ["Los 15 € los gastamos en cada silla.", r`C_{vu} = 15\ \text{€}`]], "El coste variable ya está dado por unidad."],
    ["¿Qué son esos 3 €?", [["Repartimos los costes fijos entre todas las sillas.", r`\dfrac{120\,000}{40\,000} = 3\ \text{€}`]], "La parte de nave, máquinas y sueldos fijos que carga cada silla."],
    ["¿La nueva no podría tener menos costes fijos?", [["Podríamos empezar con una nave más pequeña.", renglones("menos costes fijos")], ["Pero trabajaríamos con peores máquinas.", renglones("más coste variable")]], "Sí, pero suele pagarlo en cada unidad."],
    ["¿Por qué no espera a crecer?", [["Mientras crecemos, perdemos dinero en cada silla.", r`39 - 18 = 21\ \text{€}`]], "Puede, si aguanta las pérdidas. Eso es justo la barrera."],
  ]),
  ejercicio(7, "bombillas", [
    ["¿Cómo se despeja la cantidad?", [["Pasamos restando el coste variable.", r`P - C_{vu} = \dfrac{C_f}{Q}`], ["Intercambiamos la cantidad y la diferencia.", r`Q = \dfrac{C_f}{P - C_{vu}}`]], "La cantidad pasa multiplicando y la diferencia, dividiendo."],
    ["¿Cómo lo compruebo?", [["Calculamos el coste por unidad con esa cantidad.", r`\dfrac{90\,000}{30\,000} + 2 = 3 + 2 = 5\ \text{€}`]], "Sale igual que el precio: ni gana ni pierde."],
    ["¿Por qué sube tanto por 1 € menos?", [["Miramos lo que deja cada bombilla.", r`5 - 2 = 3;\quad 4 - 2 = 2`], ["Con un tercio menos, necesitamos la mitad más.", r`\dfrac{3}{2} = 1{,}5`]], "Lo que importa es la diferencia entre precio y coste variable, y ha bajado mucho."],
    ["¿A las instaladas no les perjudica bajar?", [["Ganamos menos ahora en cada bombilla.", renglones("hoy: menos margen")], ["A cambio, evitamos un rival más.", renglones("mañana: menos competencia")]], "Sí, pero lo aceptan para que nadie entre."],
  ]),
  ejercicio(8, "gimnasio", [
    ["¿Los socios no están fuera de la empresa?", [["Los socios, sí. Pero anotamos que están contentos, y eso lo consigue el gimnasio.", renglones("buen servicio: fortaleza")]], "Lo que se clasifica es la satisfacción, que depende de su trabajo."],
    ["¿Una debilidad se puede arreglar?", [["Decidimos nosotros: contratamos o rehacemos la web.", renglones("web lenta: web nueva")]], "Sí: por eso es interna."],
    ["¿El alquiler no lo paga el gimnasio?", [["Lo pagamos, pero no decidimos la subida.", renglones("decide el dueño del local")]], "La subida viene de fuera: es externa."],
    ["¿Que cierre un rival no es una fortaleza?", [["No lo hemos conseguido nosotros: ha pasado fuera.", renglones("externo; a favor: oportunidad")]], "Es una oportunidad: hay clientes que buscan gimnasio."],
  ]),
  ejercicio(9, "niveles", [
    ["¿Salir de un negocio también es estrategia?", [["Decidimos en qué negocios seguimos y en cuáles no.", renglones("entrar; seguir; salir")]], "Sí, y corporativa, igual que entrar."],
    ["¿Fijar el precio no es de marketing?", [["Con «más baratos que nadie» elegimos cómo competir.", renglones("liderar en costes: competitiva")], ["Con el precio de un producto suelto solo aplicamos esa idea.", renglones("precio concreto: funcional")]], "Aquí se decide la manera de competir, no una cifra."],
    ["¿Lo funcional importa menos?", [["Sin turnos ni anuncios no cumplimos lo de arriba.", renglones("corporativa; competitiva; funcional")]], "No: es la que hace realidad las otras dos."],
  ]),
  ejercicio(10, "valor-tienda", [
    ["¿Dónde está la producción, si no fabrica?", [["Buscamos la tarea que convierte lo que entra en lo que se entrega.", renglones("pares sueltos: pedido listo")]], "En una tienda en línea, preparar el pedido hace ese papel."],
    ["¿Las devoluciones añaden valor?", [["Compramos con más confianza si podemos devolver.", renglones("servicio posventa")]], "Sí: el cliente valora poder cambiar de talla."],
    ["¿Las compras no son recibir los pares?", [["Con las compras elegimos proveedor y negociamos el precio.", renglones("compras: apoyo")], ["Con la logística de entrada recibimos y guardamos.", renglones("almacén: primaria")]], "Son dos tareas distintas, y por eso van en sitios distintos."],
  ]),
  ejercicio(11, "atras", [
    ["¿Aguas arriba es hacia el cliente?", [["Imaginamos un río que nace en la materia prima.", renglones("arriba: materia prima", "abajo: cliente")]], "No: arriba es hacia el proveedor."],
    ["¿La universidad no usa medicamentos?", [["Miramos qué vende: enseñanza e investigación.", renglones("medicamento: no es su materia prima")]], "No forman parte de lo que produce: es otra actividad."],
    ["¿Combustible y coches no van juntos?", [["Los usamos a la vez: son complementarios.", renglones("coche + combustible")], ["Pero en la cadena de uno no encontramos al otro.", renglones("petróleo; refinería; gasolinera")]], "Van juntos para el cliente, no en la producción."],
    ["¿Y si abriera tiendas?", [["Nos acercaríamos al cliente.", renglones("ropa, tienda: hacia delante")]], "Sería integración vertical hacia delante."],
  ]),
  ejercicio(12, "bodega", [
    ["¿Cómo sé dónde empieza la cadena?", [["Preguntamos quién le vende a quién, hacia atrás.", renglones("bodega: compra uva", "uva: sale del viñedo")]], "Empieza en la materia prima que da el enunciado."],
    ["¿Qué gana con sus viñedos?", [["Aseguramos la uva y su calidad.", renglones("a favor: suministro")], ["A cambio, asumimos las malas cosechas.", renglones("en contra: riesgo y capital")]], "Seguridad en el suministro, a cambio de dinero y riesgo."],
    ["¿Comprar otra bodega no es integrar?", [["La otra hace lo mismo: no subimos ni bajamos por la cadena.", renglones("vino + vino")]], "Se llama integración horizontal, no vertical."],
    ["¿Y si después compra la embotelladora?", [["Entonces volvemos a meter esa fase dentro.", renglones("embotellar: suya otra vez")]], "Eso sí sería integración vertical."],
    ["¿Y si el hotel estuviera entre sus viñas?", [["Podríamos llevar a los huéspedes a catas y ventas.", renglones("clientes comunes")]], "Habría relación comercial. En la playa no la hay."],
  ]),
  ejercicio(13, "salir-fuera", [
    ["¿Exportar no es estar en otro país?", [["Vendemos allí, pero producimos aquí.", renglones("allí: solo ventas")]], "Es el primer grado de internacionalización."],
    ["¿Quién pone el dinero en la franquicia?", [["Vemos que el dueño local paga el local y una cuota.", renglones("cedemos: marca y método", "recibimos: cuota")]], "El franquiciado. Por eso crece deprisa con poca inversión."],
    ["¿Por qué buscar un socio?", [["Compartimos el gasto y el riesgo.", renglones("dos inversores")], ["Y aprovechamos que conoce el país.", renglones("leyes; proveedores; clientes")]], "Para arriesgar menos y equivocarse menos."],
    ["¿Más control es siempre mejor?", [["Con planta propia decidimos todo.", renglones("control: máximo")], ["Pero, si sale mal, lo perdemos todo.", renglones("riesgo: máximo")]], "No: control e inversión suben a la vez."],
  ]),
  ejercicio(14, "direccion-via", [
    ["¿Por qué es relacionada?", [["Comparamos los dos productos: metal, motor y resistencia.", renglones("técnica parecida")], ["Y los vendemos a la misma gente.", renglones("mismas tiendas y clientes")]], "Comparten técnica y clientes: relación doble."],
    ["¿Por qué hacia delante?", [["Seguimos el camino del libro.", renglones("autor, editorial, librería, lector")]], "La librería está entre la editorial y el lector."],
    ["¿No crean una empresa nueva?", [["Podemos encontrar una sociedad temporal para la obra.", renglones("obra acabada: se disuelve")], ["Las dos constructoras las seguimos viendo separadas.", renglones("dos empresas")]], "Aunque la creen, es cooperación: ninguna desaparece."],
    ["¿Fusionarse es comprar?", [["En la fusión juntamos las dos en una nueva.", renglones("A + B: C")], ["En la compra vemos que una se queda con la otra.", renglones("A + B: A")]], "No es lo mismo, pero las dos vías son externas."],
  ]),
  ejercicio(15, "id", [
    ["¿Un ejemplo de innovación de proceso?", [["Cambiamos el corte a mano por un láser que aprovecha más tela.", renglones("misma camisa; menos tela")]], "El cliente no nota nada; el coste, sí."],
    ["¿Un proceso mejor no mejora el producto?", [["A veces conseguimos las dos cosas.", renglones("láser: corte más fino")], ["Por eso respondemos «en general».", renglones("efecto principal: el coste")]], "Puede, pero su efecto principal suele ser abaratar."],
    ["¿Hace falta un invento enorme?", [["Nos basta con una mejora que el cliente note.", renglones("mochila con cargador")]], "No: basta con que el cliente la valore."],
    ["¿Y si combino las dos innovaciones?", [["Podemos hacerlo, pero el dinero es limitado.", renglones("presupuesto de I+D")], ["Lo ponemos donde más refuerza la estrategia.", renglones("primero, la ventaja propia")]], "Se puede, con una prioridad clara."],
  ]),
  ejercicio(16, "lamparas", [
    ["¿El margen es el beneficio?", [["Aquí restamos solo por lámpara.", r`P - C`], ["Para el beneficio multiplicamos por las que vendemos.", r`(P - C) \cdot Q`]], "Es el beneficio de una unidad, si el coste incluye todo."],
    ["¿Para qué sirve la del mercado?", [["Con ella sabemos qué es caro y qué es barato.", r`P = 40\ \text{€};\quad C = 32\ \text{€}`]], "Es la referencia: las estrategias se comparan con la competencia."],
    ["¿Por qué no vende a 40 € y gana más?", [["A 40 € ganaríamos más por lámpara.", r`40 - 22 = 18\ \text{€}`], ["A 36 € esperamos vender muchas más.", renglones("más ventas; más escala")]], "Podría. Bajar el precio le da más ventas y mantiene lejos a las demás."],
    ["¿Y si nadie paga 70 €?", [["Entonces no la vemos como algo mejor.", renglones("valor para el cliente < precio")]], "Sin clientes que aprecien la diferencia, no hay diferenciación."],
    ["¿C no podría ganar por cantidad?", [["Calculamos cuántas necesita para igualar lo de antes.", r`\dfrac{8}{4} = 2`]], "Tendría que vender el doble para ganar lo mismo, y A puede bajar aún más."],
  ]),
  ejercicio(17, "vf", [
    ["¿Y si la demanda cae?", [["Entonces repartimos menos clientes entre las mismas empresas.", renglones("cada venta se quita a otra")]], "La rivalidad sube."],
    ["¿Un ejemplo claro de sustitutivo?", [["Pensamos en la función: hablar cara a cara con alguien lejano.", renglones("viaje de avión", "videollamada")]], "La videollamada sustituye a muchos viajes de trabajo."],
    ["¿Por qué una furgoneta no lo es?", [["La vendemos a una frutería, a un pintor o a un repartidor.", renglones("muchos usos: conserva valor")]], "Porque sirve en muchos negocios."],
    ["¿Contra una amenaza no se hace nada?", [["No la quitamos, pero nos preparamos.", renglones("sube la luz: ponemos placas solares")]], "Se reduce su efecto, aunque el hecho siga ahí."],
    ["¿Más flexible es siempre mejor?", [["Ganamos flexibilidad, pero perdemos control.", renglones("plazos y calidad: de otra")]], "No: depende de lo importante que sea esa fase."],
    ["¿Qué gana el franquiciado?", [["Abrimos con una marca conocida y un método probado.", renglones("menos riesgo al empezar")]], "Empieza con clientes que ya conocen el nombre."],
  ]),
];
