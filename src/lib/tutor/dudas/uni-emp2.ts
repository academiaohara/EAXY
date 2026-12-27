import { renglones } from "@/components/lesson/notebook/uni-emp/tema2";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Empresa: dudas de alumno de cada ejercicio del cuaderno `emp2-ejercicios` (Tema 2, la empresa y sus
 * tipos; `ejercicios/uni-emp/TiposEmpresaEjercicios.tsx`). Una duda por paso, en orden: la primera va al paso 1.
 * Cómo se escriben: `docs/tutor-dudas.md`.
 */

const COURSE = "Ingeniería; Empresa";
const r = String.raw;

/** [pregunta, pasos de la explicación (frase y cuenta), conclusión] */
type D = [string, [string, string?][], string];

const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uemp2-${slug}`,
  setId: "emp2-ejercicios",
  index,
  course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const doubt: Doubt = {
      id: `uemp2-${slug}-${k + 1}`,
      question,
      steps: pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) })),
      result: { say: result },
    };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_EMP2: ExerciseDoubts[] = [
  ejercicio(0, "sistema", [
    ["¿Un servicio cuenta como producto?", [["Miramos qué entra: horas de profesores, aulas y libros.", renglones("factores")], ["Vemos que sale algo distinto y útil, por lo que se paga.", renglones("clase: servicio")]], "Sí: se producen bienes o servicios."],
    ["¿Qué información intercambia?", [["Recibimos pedidos, precios de la competencia o leyes nuevas.", renglones("entra información")], ["Mandamos publicidad, facturas y cuentas anuales.", renglones("sale información")]], "Es el tercer flujo, además del real y el financiero."],
    ["¿Y si tienen material guardado?", [["Con existencias aguantamos unos días.", renglones("colchón: unos días")], ["Cuando se acaban, paramos igual.", renglones("almacén; producción; ventas")]], "Solo retrasa el efecto: las partes siguen conectadas."],
    ["¿Y si es él quien trabaja en la empresa?", [["Separamos los dos papeles que hace.", renglones("trabajador: sueldo", "empresario: beneficio")], ["El sueldo lo contamos como gasto y el beneficio es lo que queda.", renglones("ingresos − gastos")]], "Cobra dos cosas distintas, y la segunda no está asegurada."],
  ]),
  ejercicio(1, "grupos", [
    ["¿Los propietarios son internos?", [["Pensamos en quién forma parte de la empresa.", renglones("dueños; directivos; empleados")], ["Los tres los ponemos dentro, aunque el dueño no trabaje en ella.", renglones("internos")]], "Sí, junto a directivos y empleados."],
    ["¿Un proveedor no es una empresa aparte?", [["Sí, pero nos fijamos en si le afecta lo que hacemos.", renglones("sin pedidos: pierde ventas")], ["Y también nosotros dependemos de él.", renglones("sin material: paramos")]], "Es un grupo de interés externo."],
    ["¿Qué opción se marca si las tres fallan?", [["En el examen encontramos una cuarta opción.", renglones("ninguna de las anteriores")], ["La elegimos porque la palabra «únicamente» estropea las otras tres.", renglones("únicamente: falso")]], "La que dice que ninguna, por separado, es correcta."],
  ]),
  ejercicio(2, "rasgos-sl", [
    ["¿Qué diferencia hay entre acción y participación?", [["Las dos las usamos para decir qué parte del capital tiene cada uno.", renglones("parte del capital")], ["La acción la podemos vender casi siempre sin permiso; la participación, no.", renglones("acción: libre", "participación: con permiso")]], "La facilidad para venderla."],
    ["¿Limitada quiere decir que la SL no paga todo?", [["De la sociedad sí podemos cobrar con todos sus bienes.", renglones("SL: responde con todo lo suyo")], ["Lo que limitamos es lo que pierde el socio.", renglones("socio: lo que aportó")]], "El límite es para los socios, no para la sociedad."],
    ["¿Para qué montar una sociedad yo solo?", [["Así separamos lo personal de lo del negocio.", renglones("socio; sociedad")], ["Si va mal, conservamos nuestros bienes.", renglones("casa: a salvo")]], "Para no arriesgar los bienes personales."],
    ["¿No eran 3000 €?", [["Lo eran hasta 2022, y así lo vemos en muchos apuntes.", renglones("antes: 3000 €")], ["Con la ley vigente partimos de 1 €.", renglones("ahora: 1 €")]], "Ha cambiado la ley; en ningún caso son 60 000 €."],
  ]),
  ejercicio(3, "sa-dentro", [
    ["¿Entonces para qué sirve la junta?", [["En ella damos el visto bueno a las cuentas y elegimos a los consejeros.", renglones("cuentas; consejeros")], ["También decidimos los cambios grandes.", renglones("capital; fusión")]], "Para lo que afecta a los dueños."],
    ["¿Y si alguien tiene una sola acción?", [["Contamos sus votos igual que los demás.", renglones("1 acción: 1 voto")], ["Los comparamos con el total de la sociedad.", renglones("1 entre millones")]], "Puede votar, pero apenas pesa."],
    ["¿Por qué aquí no cuentan las acciones?", [["En el consejo no nos sentamos como dueños, sino como elegidos.", renglones("consejero: elegido por la junta")], ["Por eso damos a cada uno el mismo voto.", renglones("mayoría de consejeros")]], "Porque los consejeros son personas elegidas, no paquetes de acciones."],
    ["¿Qué es un consejero dominical?", [["Lo proponemos en nombre de un gran accionista.", renglones("dominical: gran accionista")], ["Es externo, pero no lo llamamos independiente.", renglones("externo: dominical o independiente")]], "Un externo que representa a un accionista importante."],
  ]),
  ejercicio(4, "tareas", [
    ["¿El diseño no es una decisión?", [["Pensamos en lo que produce: una pieza nueva del producto.", renglones("I+D: producto")], ["Eso lo ponemos con las operaciones.", renglones("real")]], "I+D es parte del subsistema real."],
    ["¿Invertir no es decidir?", [["Es una decisión, pero la tomamos sobre el dinero.", renglones("inversión: colocar fondos")], ["Las dos caras del dinero las guardamos juntas.", renglones("financiación; inversión")]], "Decidir dónde se coloca el dinero es del financiero."],
    ["¿Vender más no es del comercial?", [["Si se tratara de vender, la pondríamos en operaciones.", renglones("vender: real")], ["Aquí todavía no vendemos: ponemos la meta.", renglones("planificar: directivo")]], "Fijar el objetivo es directivo; cumplirlo, real."],
  ]),
  ejercicio(5, "sector-propiedad", [
    ["¿Una mina no es una industria?", [["Miramos si transforma o si extrae.", renglones("extrae cobre")], ["Fundirlo después lo contaríamos aparte.", renglones("fundición: secundario")]], "La mina extrae: sector primario."],
    ["¿Un servicio público es siempre de una empresa pública?", [["Distinguimos el servicio de quién es el dueño.", renglones("servicio; capital")], ["Un ayuntamiento también puede encargarlo a una empresa privada: lo llamamos concesión.", renglones("concesión: empresa privada")]], "No: se mira de quién es el capital."],
    ["¿Construir una casa no es un servicio?", [["Partimos de ladrillos y cemento, y acabamos con un bien nuevo.", renglones("materiales: edificio")], ["Vender esa casa ya sería otra actividad, y la ponemos en el terciario.", renglones("inmobiliaria: terciario")]], "Construir es transformar: sector secundario."],
    ["¿Con un 20 % ya es mixta?", [["Buscamos si hay capital de los dos tipos.", renglones("20 % + 80 %")], ["No pedimos ningún reparto concreto.", renglones("público y privado: mixta")]], "Sí, aunque el Estado no la controle."],
  ]),
  ejercicio(6, "tamano", [
    ["¿Facturar más de 2 millones no la saca de micro?", [["De facturación y balance pedimos solo uno.", renglones("facturación o balance")], ["Tiene 1,8 de balance, así que cumplimos.", r`1{,}8 \le 2`]], "No, porque el balance sigue dentro."],
    ["¿Por qué no es micro, si el balance es pequeño?", [["Empezamos siempre por la plantilla.", r`40 \ge 10`], ["Ese límite no lo podemos compensar con nada.", renglones("empleados: siempre")]], "Los 40 empleados la sacan de micro."],
    ["¿Dos empresas de 40 empleados con distinto tamaño?", [["Comparamos solo lo que cambia.", renglones("balance: 9 o 11")], ["Con 11 perdemos el último límite que la mantenía.", r`11 > 10`]], "Sí: la plantilla es igual, pero el dinero no."],
    ["¿Puede ser mediana con menos de 50 empleados?", [["Leemos el límite: menos de 250.", r`40 < 250`], ["No pedimos un mínimo de empleados.", renglones("mediana: la primera que cumple")]], "Sí, si no ha cabido en las anteriores."],
    ["¿Y si factura muy poco?", [["Volvemos a la regla: la plantilla se cumple siempre.", r`260 \ge 250`], ["Ya no miramos lo demás.", renglones("grande")]], "Sigue siendo grande."],
  ]),
  ejercicio(7, "espanolas", [
    ["¿Un autónomo cuenta como empresa?", [["En las estadísticas contamos cada negocio, aunque no tenga empleados.", renglones("persona física: empresa")], ["Por eso vemos tantas empresas sin asalariados.", renglones("más de la mitad")]], "Sí, y por eso son la forma más numerosa."],
    ["¿Y los hospitales y colegios públicos?", [["Muchos dependen de una Administración, y no los contamos como empresas.", renglones("Administración: aparte")], ["Aun sumando las empresas públicas, nos salen muy pocas.", renglones("privadas: casi todas")]], "Aunque se vean mucho, las empresas públicas son pocas."],
    ["¿Con tanta agricultura no ganaría el primario?", [["Comparamos el número de empresas de cada sector.", renglones("comercio; bares; transporte…")], ["Las de servicios las encontramos en cualquier calle.", renglones("terciario: mayoría")]], "No: los servicios ganan con mucha diferencia."],
    ["¿Entonces las grandes no importan?", [["En número las contamos como menos del 1 %.", renglones("menos del 1 %")], ["Pero si miramos empleo y ventas, pesan mucho más.", renglones("pocas; muy grandes")]], "Son muy pocas, pero cada una da mucho empleo."],
  ]),
  ejercicio(8, "cierre", [
    ["¿Quién cobra primero?", [["Vendemos los bienes del negocio y repartimos.", renglones("50 000 €")], ["La ley nos marca un orden: algunos sueldos van antes que otras deudas.", renglones("orden legal")]], "Hay un orden, pero lo que falta en total no cambia."],
    ["¿Le pueden quitar todo lo suyo?", [["Solo cobramos lo que se debe.", renglones("40 000 €")], ["Además, dejamos fuera una parte del sueldo y lo imprescindible, por ley.", renglones("mínimo inembargable")]], "No todo: hasta cubrir la deuda y con algunos límites."],
    ["¿Por qué peligra la casa si paga 40 000?", [["Restamos primero los ahorros.", r`40\,000 - 15\,000 = 25\,000\ \text{€}`], ["Para el resto solo nos queda la casa.", renglones("casa: 120 000 €")]], "Porque los ahorros no cubren lo que falta."],
    ["¿Ella no pierde nada?", [["Contamos lo que puso al empezar.", renglones("capital: 10 000 €")], ["Ese dinero lo damos por perdido con la sociedad.", renglones("casa y ahorros: a salvo")]], "Pierde su aportación, pero nada más."],
  ]),
  ejercicio(9, "sl-pequena", [
    ["¿No era responsabilidad limitada?", [["Lo sigue siendo, porque ponemos un tope.", renglones("tope: 1800 €")], ["Es la condición que aceptamos por empezar con tan poco capital.", renglones("capital menor que 3000 €")]], "Sí, pero el límite es de 3000 € en total, y no de 1200 €."],
    ["¿Cuánto pone cada uno de los dos?", [["El acreedor puede pedir los 1000 € a cualquiera: respondemos solidariamente.", renglones("uno paga; el otro le debe")], ["Después nos ajustamos entre los socios, según su parte.", renglones("mitades: 500 € y 500 €")]], "Hacia fuera, cualquiera responde de todo; luego lo reparten."],
    ["¿Por qué el capital no se resta?", [["El capital ya lo gastamos en bienes del negocio.", renglones("1200 €: dentro de los 8500 €")], ["Si lo restamos otra vez, lo contaríamos dos veces.", renglones("D − A: basta")]], "Porque ya está dentro del valor de los bienes."],
    ["¿Qué pasa con lo que no se paga?", [["Restamos lo que ponen los socios.", r`5500 - 1800 = 3700\ \text{€}`], ["Esa parte no se la podemos pedir a nadie.", renglones("la pierden los acreedores")]], "Los acreedores pierden 3700 €."],
  ]),
  ejercicio(10, "reserva", [
    ["¿Y el otro 80 %?", [["Restamos lo guardado.", r`4000 - 800 = 3200\ \text{€}`], ["Con eso podemos repartir dividendos o invertir.", renglones("lo deciden los socios")]], "Los socios deciden qué hacer con él."],
    ["¿La reserva es capital?", [["No la ponemos nosotros: sale del beneficio.", renglones("capital: aportado", "reserva: ganado")], ["Para llegar a 3000 € las sumamos.", renglones("capital + reserva")]], "No, pero las dos cuentan para llegar a 3000 €."],
    ["¿De dónde sale 2800?", [["Partimos de lo que había tras el primer año.", r`1800\ \text{€}`], ["Le sumamos la reserva del segundo.", r`1800 + 1000 = 2800\ \text{€}`]], "Es capital más las dos reservas."],
    ["¿Puede guardar los 600 €?", [["Podemos guardar más de lo que exige la ley.", renglones("mínimo: 200 €")], ["Aquí nos piden lo mínimo.", r`3000 - 2800 = 200\ \text{€}`]], "Puede, pero solo está obligada a 200 €."],
  ]),
  ejercicio(11, "sa-90", [
    ["¿Y si fuera una empresa pequeña?", [["El mínimo lo miramos en la forma jurídica, no en el tamaño.", renglones("SA: 60 000 €")], ["Con menos dinero elegimos una limitada.", renglones("SL: 1 €")]], "Toda SA necesita al menos 60 000 €."],
    ["¿El nominal puede ser cualquiera?", [["Lo elegimos al decidir cuántas acciones hay.", r`90\,000 / 90\,000 = 1\ \text{€}`], ["Con menos acciones nos sale un nominal mayor.", r`90\,000 / 900 = 100\ \text{€}`]], "Sí: depende de en cuántas partes se divida el capital."],
    ["¿Es el 25 % del mínimo o del capital?", [["Aplicamos el porcentaje al capital de esta sociedad.", r`0{,}25 \cdot 90\,000`], ["Los 60 000 € solo los usamos para comprobar el paso 1.", renglones("60 000 €: mínimo legal")]], "Del capital que se haya fijado, aquí 90 000 €."],
    ["¿Se puede pagar entera una acción y otra no?", [["El 25 % lo pedimos en cada acción.", r`0{,}25 \cdot 30 = 7{,}50\ \text{€}`], ["A partir de ahí, podemos pagar más si queremos.", renglones("de 7,50 € a 30 €")]], "Se puede pagar más, pero ninguna baja del 25 %."],
    ["¿Cuándo se pagan los 67 500 €?", [["Lo leemos en los estatutos de la sociedad.", renglones("plazo: estatutos")], ["Hasta entonces los apuntamos como deuda de los socios.", renglones("pendiente de desembolso")]], "En el plazo que digan los estatutos."],
  ]),
  ejercicio(12, "votos", [
    ["¿Todas las acciones dan un voto?", [["Aquí suponemos que son todas iguales.", renglones("1 acción = 1 voto")], ["La ley permite algunas sin voto, a cambio de más dividendo, pero no las usamos.", renglones("caso especial")]], "Lo normal es que sí."],
    ["¿Cómo compruebo los porcentajes?", [["Sumamos los tres.", r`45 + 30 + 25 = 100`], ["También comprobamos que las acciones cuadran.", r`4500 + 3000 + 2500 = 10\,000`]], "Tienen que sumar 100."],
    ["¿Con el 45 % no controla nada?", [["Vemos que le basta con que otro la apoye.", r`45 + 25 = 70\,\%`], ["Y si muchos socios faltan a la junta, contamos solo a los presentes.", renglones("votos presentes")]], "Pesa mucho, pero aquí necesita a otro socio."],
    ["¿Da igual lo que haya puesto cada uno?", [["Para votar, sí: contamos personas.", renglones("3 socios: 3 votos")], ["Lo que gana la cooperativa lo repartimos según lo que cada uno hace con ella.", renglones("retorno: según actividad")]], "En la cooperativa, el capital no da más votos."],
  ]),
  ejercicio(13, "ampliar", [
    ["¿Para qué amplía capital una sociedad?", [["Necesitamos dinero sin pedir un préstamo.", renglones("capital: no se devuelve")], ["Lo conseguimos vendiendo acciones nuevas.", renglones("500 acciones")]], "Para conseguir dinero de los socios o de socios nuevos."],
    ["¿Está obligado a comprarlas?", [["Es un derecho: podemos usarlo o no.", renglones("comprar; no comprar")], ["Si no lo usamos, normalmente podemos vender ese derecho.", renglones("vender el derecho")]], "No, es una preferencia."],
    ["¿Por qué se suma también abajo?", [["Añadimos las acciones nuevas al total.", r`2000 + 500 = 2500`], ["Y las suyas las sumamos a las que tenía.", r`300 + 75 = 375`]], "Porque cambian sus acciones y también el total."],
    ["¿Pierde dinero si no compra?", [["Seguimos teniendo 300 acciones.", renglones("300 acciones")], ["Pero nos toca una parte menor de los votos y del beneficio.", r`15\,\% \to 12\,\%`]], "Pierde peso; por eso existe el derecho preferente."],
  ]),
  ejercicio(14, "sin-minimo", [
    ["¿Unipersonal no es más barata?", [["Solo decimos cuántos socios hay.", renglones("unipersonal: 1 socio")], ["El capital mínimo lo dejamos igual.", renglones("SAU: 60 000 €")]], "No: cambia el número de socios, no el capital."],
    ["¿Y si la pregunta es de antes de 2022?", [["Entonces encontramos 3000 € para las limitadas.", renglones("antes: 3000 €")], ["Llegamos a la misma respuesta.", renglones("individual: nada")]], "La respuesta no cambia: la individual es la única sin mínimo."],
    ["¿Empieza sin gastar nada?", [["Quitamos solo el capital legal.", renglones("capital mínimo: 0 €")], ["Seguimos pagando el local, el material y la cuota de autónomos.", renglones("gastos: sí")]], "No tiene mínimo legal, pero sí gastos."],
  ]),
  ejercicio(15, "proyectos", [
    ["¿No pueden ser una cooperativa?", [["Contamos socias: son dos.", r`2 < 3`], ["Una cooperativa la formamos con tres como mínimo.", renglones("cooperativa: 3 socios")]], "No: les falta una socia."],
    ["¿Una cooperativa puede vender a quien no es socio?", [["Partimos de su fin: cubrir lo que necesitan los socios.", renglones("consumo: comprar juntas")], ["Con terceros podemos trabajar dentro de unos límites.", renglones("terceros: con límites")]], "Sí, con límites, pero está hecha para sus socios."],
    ["¿Una SL no puede reunir millones?", [["Podemos poner en ella todo el capital que queramos.", renglones("SL: sin máximo")], ["Pero sus participaciones no las podemos vender en bolsa.", renglones("bolsa: solo acciones")]], "Puede, pero no captar a miles de inversores en bolsa."],
    ["¿Y si le va muy bien?", [["Más adelante podemos crear una SL y pasarle el negocio.", renglones("individual; después SL")], ["Lo hacemos cuando crecen el riesgo o los beneficios.", renglones("más riesgo: SL")]], "Puede cambiar de forma jurídica más tarde."],
  ]),
  ejercicio(16, "laboral", [
    ["¿Se exige algo más?", [["También limitamos las horas de los fijos que no son socios.", r`\le 49\,\%\ \text{de las horas de los socios}`], ["Aquí no tenemos datos de horas, y miramos solo el capital.", renglones("capital: dos condiciones")]], "Sí, un tope de horas, pero el enunciado solo pide el capital."],
    ["¿El inversor puede ser socio?", [["Buscamos si trabaja en ella: no.", renglones("socio de capital")], ["Lo admitimos mientras no pase de un tercio y los trabajadores tengan la mayoría.", r`20 < 33{,}3`]], "Sí, dentro de esos límites."],
    ["¿Y por seis décimas no puede?", [["Comparamos con el tercio exacto.", r`34 - 33{,}3 = 0{,}7`], ["La ley la aplicamos sin redondear.", renglones("34 % > 1/3")]], "No puede, aunque sea por poco."],
    ["¿Cómo se arregla?", [["Hacemos que un inversor venda una pequeña parte a un trabajador.", r`25 - 1 = 24\,\%`], ["Con eso los trabajadores pasamos de la mitad.", r`50 + 1 = 51\,\%`]], "Basta con que un 1 % pase a los trabajadores."],
  ]),
  ejercicio(17, "quien-decide", [
    ["¿Quién prepara las cuentas?", [["Las preparamos desde la administración de la empresa.", renglones("administradores: preparan")], ["En la junta solo las aprobamos o las rechazamos.", renglones("junta: aprueba")]], "Los administradores las hacen y la junta las aprueba."],
    ["¿El director puede ser consejero?", [["Sí: entonces lo llamamos consejero interno.", renglones("interno: directivo")], ["Por eso queremos que haya más externos.", renglones("externos > internos")]], "Puede, y por eso hacen falta consejeros de fuera."],
    ["¿Un pequeño accionista puede despedir a un directivo?", [["Como dueños votamos en la junta.", renglones("junta: elige al consejo")], ["Después dejamos que el consejo nombre o cese a los directivos.", renglones("consejo: cesa")]], "No directamente: lo hace a través del consejo."],
  ]),
];
