import { renglones } from "@/components/lesson/notebook/uni-emp/tema7";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Empresa: dudas de alumno de cada ejercicio del cuaderno `emp7-ejercicios` (Tema 7, la dirección de la
 * empresa; `ejercicios/uni-emp/DireccionEjercicios.tsx`). Una duda por paso, en orden: la primera va al paso 1.
 * Cómo se escriben: `docs/tutor-dudas.md`.
 */

const COURSE = "Ingeniería; Empresa";
const r = String.raw;

/** [pregunta, pasos de la explicación (frase y cuenta), conclusión] */
type D = [string, [string, string?][], string];

const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uemp7-${slug}`,
  setId: "emp7-ejercicios",
  index,
  course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const doubt: Doubt = {
      id: `uemp7-${slug}-${k + 1}`,
      question,
      steps: pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) })),
      result: { say: result },
    };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_EMP7: ExerciseDoubts[] = [
  ejercicio(0, "criterios", [
    ["¿No es más ordenado usar un solo criterio?", [["Lo sería, pero lo adaptamos a cada parte de la empresa.", renglones("Finanzas: igual en todas partes")], ["Vender lo separamos por zonas, porque cambia de una a otra.", renglones("Norte: esquís; Sur: sombrillas")]], "Se combinan cuando unas partes son comunes y otras no."],
    ["¿Y si el dueño consulta antes de decidir?", [["Miramos quién tiene la última palabra, no a quién escucha.", renglones("opinan: muchos", "decide: uno")]], "Sigue siendo centralizada."],
    ["¿Por qué no se dibuja también la informal?", [["Con el organigrama enseñamos quién manda y de qué responde.", renglones("Ana: depende de Compras")], ["Las amistades cambian y no las decide la empresa, así que no las ponemos.", renglones("Ana y Leo: comen juntos")]], "Porque nadie la ha diseñado y cambia sola."],
  ]),
  ejercicio(1, "perfil", [
    ["¿Y si ya tenemos a una persona muy buena?", [["Primero escribimos qué hace falta en el puesto.", renglones("tarea: negociar en inglés")], ["Después comprobamos si esa persona lo cumple.", renglones("Marta: inglés, sí")]], "La persona se compara con el perfil; no lo define."],
    ["¿Cuándo conviene formar fuera?", [["Pensamos en un curso de seguridad para dos personas.", renglones("montarlo dentro: muy caro")], ["Lo contratamos a un centro que ya lo tiene preparado.", renglones("curso externo")]], "Cuando la empresa no sabe darlo o son muy pocos."],
    ["¿Por qué va antes el puesto que la persona?", [["Partimos de lo que la empresa quiere conseguir.", renglones("objetivo: vender en Francia")], ["De ahí sacamos el puesto, y solo entonces buscamos a alguien.", renglones("puesto: ventas en Francia")]], "Porque el organigrama sirve a los objetivos, no a quien está ahora."],
  ]),
  ejercicio(2, "cuatro-frases", [
    ["¿Por qué más partes piden más coordinación?", [["Si una persona hace todo, no tenemos que ponernos de acuerdo con nadie.", renglones("1 persona: 0 enlaces")], ["En una cadena de cuatro encontramos tres pasos de mano en mano.", renglones("4 personas: 3 enlaces")]], "Cada paso entre puestos puede fallar."],
    ["¿De dónde salen 15 y 5?", [["Dividimos los operarios entre el ámbito y repetimos.", r`8 + 4 + 2 + 1 = 15`], ["Con ámbito 4 llegamos antes a uno.", r`4 + 1 = 5`]], "Son los jefes de todos los niveles."],
    ["¿No sabe más quien está arriba?", [["Arriba tenemos la visión de conjunto.", renglones("sede: todas las tiendas")], ["Pero el caso concreto lo conocemos mejor desde abajo.", renglones("tienda: este cliente, este abrigo")]], "Sabe más del conjunto, no de cada caso."],
    ["¿Y en la mixta cuántos jefes hay?", [["En la mixta seguimos una sola línea hacia arriba.", renglones("ventas; Norte; dirección")], ["En la matricial encontramos dos líneas que salen de la misma persona.", renglones("Lucía: Taller y proyecto")]], "En la mixta, uno; en la matricial, dos."],
  ]),
  ejercicio(3, "comedor", [
    ["¿No es planificar algo de años?", [["La alta dirección planifica a largo plazo; aquí lo hacemos para unos días.", renglones("sede: 5 años", "cocina: 1 semana")]], "Planificar es decidir por adelantado, sea para un año o para una semana."],
    ["¿Organizar no era hacer departamentos?", [["Agrupar puestos es una parte; también repartimos tareas y medios.", renglones("cortar; cocinar; servir")]], "En un equipo pequeño, organizar es decidir quién hace qué."],
    ["¿Medir lo que se tira es controlar?", [["Comparamos lo que ha pasado con lo que queríamos.", renglones("previsto: 2 kg", "tirado: 6 kg")], ["Y corregimos la cantidad de la semana siguiente.", renglones("menos arroz el martes")]], "Sí: medir, comparar y corregir."],
    ["¿Entonces todos los trabajadores dirigen?", [["Buscamos quién coordina el trabajo de otras personas.", renglones("encargada: 8 voluntarios")], ["Un voluntario que solo cocina no lo contamos.", renglones("voluntario: 0 personas")]], "Dirigen quienes coordinan a otros, en cualquier nivel."],
  ]),
  ejercicio(4, "tres-anos", [
    ["¿Importa que los dos primeros años fallara?", [["Solo nos preguntan por el último año.", renglones("año 1: no", "año 2: no", "año 3: sí")]], "No: la eficacia se mira para cada periodo."],
    ["¿Por qué no «excelente»?", [["Quizá se habían fijado un objetivo muy fácil; no lo sabemos.", renglones("objetivo: vender 10 unidades")], ["Con el dato que tenemos solo afirmamos que lo ha cumplido.", renglones("vendidas: 10")]], "Excelente es una opinión; eficaz es un hecho que dice el enunciado."],
    ["¿Qué dato haría falta para la eficiencia?", [["Necesitamos los recursos usados y algo con lo que comparar.", renglones("año 3: 40 000 h", "año 2: 38 000 h")]], "Las horas, el dinero o los materiales gastados."],
  ]),
  ejercicio(5, "criterio", [
    ["¿Y si el fabricante crece?", [["Si añadimos productos muy distintos, las funciones se saturan.", renglones("grifos; duchas; calderas")], ["Entonces pasamos a divisiones por producto.", renglones("división calderas")]], "La estructura cambia con la empresa."],
    ["¿No sería más barato compartir la fábrica?", [["Compartiríamos la fábrica si los productos se parecieran.", renglones("helado de fresa y de limón")], ["Con pinturas y helados no podemos usar las mismas máquinas.", renglones("pintura: disolventes")]], "Compartir solo ahorra cuando hay algo que compartir."],
    ["¿Por qué no por producto, si vende limpieza?", [["Vendemos un solo servicio: limpiar.", renglones("producto: 1")], ["Lo que vemos cambiar es quién lo compra y qué exige.", renglones("cliente: 3 tipos")]], "Se agrupa por lo que cambia."],
    ["¿Puede haber funciones comunes también aquí?", [["Podemos dejar la publicidad y las finanzas en la sede.", renglones("sede: finanzas; publicidad")], ["Y mantenemos una división por cordillera.", renglones("3 divisiones")]], "Sí, y entonces la estructura es mixta."],
  ]),
  ejercicio(6, "llamadas", [
    ["¿Por qué al principio iba mejor?", [["Repetir lo mismo nos hace rápidos en pocos días.", renglones("día 1: 8 min", "día 10: 5 min")], ["El cansancio lo notamos más tarde.", renglones("mes 6: bajas")]], "La destreza llega antes que el aburrimiento."],
    ["¿Rotar no hace perder destreza?", [["Perdemos un poco cada vez que cambiamos.", renglones("primer día: más lento")], ["Lo compensamos con menos bajas y gente que sabe hacer de todo.", renglones("falta uno: otro lo cubre")]], "Un poco, pero suele salir a cuenta."],
    ["¿En qué se distingue de rotar?", [["Al rotar cambiamos de puesto por turnos.", renglones("lunes A; martes B")], ["Al ampliar cambiamos el propio puesto.", renglones("cada día: A y B")]], "Rotar mueve a la persona; ampliar agranda el puesto."],
    ["¿No es peligroso dar autonomía?", [["Ponemos un límite claro.", renglones("hasta 30 €: decide")], ["Lo que pase de ahí lo consultamos.", renglones("más de 30 €: encargada")]], "Con un límite, el riesgo es pequeño."],
  ]),
  ejercicio(7, "fruta", [
    ["¿La sede no puede mirar los datos?", [["Podemos mandar las ventas a la sede al momento.", renglones("vendido: 40 kg")], ["Pero el color de los plátanos no lo vemos en ningún dato.", renglones("maduro: hay que verlo")]], "Hay información que solo se tiene en la tienda."],
    ["¿Qué gana la empresa si se rebaja?", [["Comparamos tirar la caja con venderla más barata.", renglones("tirar: 0 €", "rebajar: 6 €")]], "Recupera algo de lo que iba a la basura."],
    ["¿Por qué comprar desde la sede?", [["Juntamos los pedidos de todas las tiendas.", renglones("1 tienda: 50 kg", "80 tiendas: 4000 kg")], ["Con más cantidad negociamos mejor precio.", renglones("economía de escala")]], "Comprar juntos sale más barato."],
    ["¿El límite no es volver a centralizar?", [["Decidimos en la sede el margen, y en la tienda, cada caso.", renglones("sede: hasta 40 %", "tienda: hoy, 25 %")]], "Es un punto medio: la centralización es cuestión de grado."],
  ]),
  ejercicio(8, "programadora", [
    ["¿7,5 y 7,8 no son distintos?", [["Miramos si la diferencia cambia la decisión.", r`7{,}8 - 7{,}5 = 0{,}3`], ["En la charla la diferencia la vemos enorme.", r`8 - 4 = 4`]], "Fiable no es idéntico: es parecido cada vez."],
    ["¿Y si las buenas programadoras fueran altas?", [["Tendríamos que comprobarlo con quienes ya trabajan.", renglones("nota en el trabajo; estatura")], ["Si no vemos relación, la medida no predice nada.", renglones("sin relación: no válida")]], "La validez se comprueba con datos del trabajo real."],
    ["¿La charla no puede ser válida?", [["Si una vez da un 8 y otra un 4, no sabemos con cuál quedarnos.", renglones("¿8 o 4?")], ["Con un guion y una plantilla la haríamos más fiable.", renglones("mismas preguntas a todos")]], "Sin fiabilidad no hay validez; una entrevista con guion mejora las dos."],
  ]),
  ejercicio(9, "paquetes", [
    ["¿Objetiva quiere decir justa?", [["Quiere decir que la contamos sin opinar.", renglones("62 paquetes")], ["Pero podemos contar algo que no sea lo importante.", renglones("rotos: no se cuentan")]], "No: solo dice que no depende de una opinión."],
    ["¿La culpa es de los repartidores?", [["Hacemos lo que nos premian.", renglones("premio: cantidad")], ["Para que cambie la conducta, cambiamos la medida.", renglones("premio: cantidad y cuidado")]], "El fallo está en el sistema, no en las personas."],
    ["¿No basta con ese indicador?", [["Con él recogemos los paquetes rotos.", renglones("reclamación: se cuenta")], ["Pero no vemos si alguien ayuda a un compañero.", renglones("ayuda: no se cuenta")]], "Mejora mucho, pero siempre queda algo sin contar."],
    ["¿Y si la jefa tiene favoritos?", [["Es el riesgo de una medida subjetiva, y lo reducimos.", renglones("dos evaluadores; mismas preguntas")]], "Por eso se combina con las objetivas."],
  ]),
  ejercicio(10, "mixta", [
    ["¿No van los accionistas por encima?", [["Dibujamos la estructura que trabaja cada día.", renglones("dirección; mandos; operarios")], ["La junta de accionistas la situamos en la propiedad.", renglones("junta; consejo")]], "Los dueños están por encima, pero en otra estructura."],
    ["¿Pueden estar al mismo nivel cosas tan distintas?", [["El nivel nos dice de quién dependen, no lo grandes que son.", renglones("I+D: 5 personas", "Norte: 200 personas")]], "Sí: los cuatro dependen de la dirección general."],
    ["¿Por qué se repiten taller y ventas?", [["Damos a cada división lo que necesita para trabajar sola.", renglones("Norte: decide y vende")], ["A cambio, duplicamos puestos.", renglones("2 talleres; 2 ventas")]], "Es el precio de la rapidez."],
    ["¿Mixta no es lo mismo que matricial?", [["Contamos los jefes del taller Norte.", renglones("taller Norte: Norte")], ["Tenemos uno, así que no hay cruce.", renglones("1 jefe: mixta")]], "No: en la matricial tendría dos."],
  ]),
  ejercicio(11, "lucia", [
    ["¿Cómo sé que es matricial?", [["Contamos de quién recibe órdenes.", renglones("Taller; proyecto del tren")], ["Vemos dos jefes a la vez, de dos criterios distintos.", renglones("función + proyecto")]], "Por los dos jefes."],
    ["¿Y qué pasa cuando acaba el tren?", [["Lucía vuelve al Taller y la pasamos a otro proyecto.", renglones("tren; después, barco")]], "Conserva su departamento y cambia de proyecto."],
    ["¿No manda siempre el proyecto?", [["Solo si lo hemos acordado antes.", renglones("sin acuerdo: choque")], ["En unas empresas damos más peso al proyecto; en otras, a la función.", renglones("se decide por escrito")]], "Depende de cada empresa, y tiene que estar escrito."],
    ["¿Qué haría Lucía ese día?", [["Aplicamos el reparto: el plazo lo marca el proyecto.", renglones("hoy: la pieza")], ["La formación la cambiamos de día con el jefe de Taller.", renglones("mañana: el curso")]], "Acaba la pieza, y la formación se mueve."],
  ]),
  ejercicio(12, "talleres", [
    ["¿Pasarse del objetivo también es eficaz?", [["Comprobamos que llega, y le sobra.", r`520 \geq 500`]], "Sí: se ha alcanzado."],
    ["¿Por qué piezas entre horas y no al revés?", [["Con piezas entre horas buscamos el número mayor.", r`\dfrac{500}{250} = 2`], ["Al revés tendríamos horas por pieza, y el menor sería el mejor.", r`\dfrac{250}{500} = 0{,}5`]], "Las dos valen si se leen bien."],
    ["¿Cuántas horas habría gastado B al ritmo de A?", [["Dividimos sus piezas entre 2 por hora.", r`\dfrac{520}{2} = 260`], ["Comparamos con las que ha usado.", r`325 - 260 = 65`]], "Le han sobrado 65 horas."],
    ["¿Entonces C es el mejor?", [["Vemos que es el más productivo, pero le faltan piezas.", r`500 - 450 = 50`], ["A su ritmo las habríamos tenido en poco tiempo más.", r`\dfrac{50}{2{,}5} = 20 \text{ h}`]], "Tiene el mejor ritmo, pero no ha sido eficaz."],
  ]),
  ejercicio(13, "semana", [
    ["¿Por qué se divide entre 100?", [["Un 30 % lo leemos como 30 de cada 100.", r`\dfrac{30}{100} = 0{,}30`]], "Para pasar el tanto por ciento a tanto por uno."],
    ["¿Cómo compruebo que está bien?", [["Sumamos las cuatro partes.", r`12 + 14 + 8 + 6 = 40`]], "Tiene que salir la semana entera."],
    ["¿Todos los encargados son así?", [["Usamos los datos de este ejercicio, que son orientativos.", renglones("otro encargado: 15 %; 20 %; 30 %; 35 %")]], "No, pero la tendencia se repite."],
    ["¿Por qué juntar las funciones de dos en dos?", [["Separamos las que preparan el trabajo de las que lo siguen de cerca.", renglones("antes: planificar; organizar", "durante: personas; control")]], "Así se ve en dos números la diferencia entre niveles."],
  ]),
  ejercicio(14, "bicicletas", [
    ["¿Por qué son cuatro cambios y no tres?", [["Contamos los que hay dentro de una bicicleta.", renglones("ruedas; frenos; pintura; embalaje: 3")], ["Y sumamos el de volver a las ruedas para la siguiente.", r`3 + 1 = 4`]], "Porque también se cambia al empezar otra bicicleta."],
    ["¿Se puede hacer con todas las tareas juntas?", [["Sumamos los minutos de las cuatro personas.", r`4 \cdot 480 = 1920`], ["Los dividimos entre los de una bicicleta.", r`\dfrac{1920}{60} = 32`]], "Sí, y sale lo mismo."],
    ["¿Aquí no se multiplica por cuatro?", [["Vemos que las cuatro personas pasan por la misma bicicleta, una detrás de otra.", renglones("1 bicicleta: 4 personas")], ["Así que contamos las que salen por el final.", r`\dfrac{480}{10} = 48`]], "No: entre las cuatro forman una sola cadena."],
    ["¿Por qué se divide entre 32?", [["Nos preguntan cuánto mejora respecto a lo de antes.", r`\dfrac{16}{32} = 0{,}5`]], "Porque el punto de partida es la producción sin especializar."],
  ]),
  ejercicio(15, "equilibrar", [
    ["¿Qué es el cuello de botella?", [["Buscamos el puesto que más tarda.", renglones("12; 7; 5: el primero")], ["Los demás tenemos que esperarlo.", r`12 - 7 = 5 \text{ min}`]], "El puesto que limita a toda la cadena."],
    ["¿Y si el tercero fuera más rápido?", [["Bajamos el tercero de 5 a 2 minutos.", renglones("12; 7; 2")], ["Vemos que el máximo no cambia, así que la producción tampoco.", r`\dfrac{480}{12} = 40`]], "No serviría de nada: solo cuenta el más lento."],
    ["¿Siempre se puede llegar al ideal?", [["Aquí tenemos suerte: las tareas encajan.", r`8;\ 8;\ 8`], ["Con tareas de 7, 7 y 10 minutos no podríamos partir la de 10.", r`\dfrac{24}{3} = 8 < 10`]], "No: el reparto real nunca baja de la tarea más larga."],
    ["¿Podría cambiar el orden de las tareas?", [["El enunciado nos lo prohíbe.", renglones("primero cortar, después pintar")]], "No: solo se decide por dónde se corta la lista."],
    ["¿Cuánto mejora?", [["Comparamos con las 40 de antes.", r`\dfrac{60 - 40}{40} \cdot 100 = 50\,\%`]], "Un 50 % más, con las mismas personas."],
  ]),
  ejercicio(16, "piramide", [
    ["¿Los jefes no trabajan también en la fábrica?", [["Los contamos aparte: su trabajo es dirigir a los 5.", r`125 + 25 = 150`]], "Sí, pero no entran en los 125 operarios."],
    ["¿Por qué se vuelve a dividir?", [["A los 25 jefes también tenemos que ponerles quien los coordine.", r`\dfrac{25}{5} = 5`]], "Porque el ámbito vale para todos los niveles."],
    ["¿La dirección cuenta como jefe?", [["Sí, la contamos: dirige a los 5 mandos intermedios.", r`25 + 5 + 1 = 31`]], "Cuenta, y es el 1 final."],
    ["¿Hay un atajo para los niveles?", [["Escribimos 125 como potencia del ámbito.", r`125 = 5^3`], ["El exponente nos da los niveles de jefes.", r`3 + 1 = 4`]], "Sí, cuando la división sale exacta."],
  ]),
  ejercicio(17, "aplanar", [
    ["¿De dónde salen los 21?", [["Sumamos los jefes de cada nivel.", r`16 + 4 + 1 = 21`]], "De las tres divisiones."],
    ["¿Doblar el ámbito quita la mitad de jefes?", [["Comparamos los dos totales.", r`\dfrac{9}{21} \approx 0{,}43`], ["Quitamos algo más de la mitad, porque además desaparece un nivel.", r`4 - 3 = 1`]], "Un poco más de la mitad."],
    ["¿Qué pasa con esos 12 jefes?", [["No tenemos por qué despedirlos: pueden cambiar de trabajo.", renglones("jubilaciones; proyectos; ventas")]], "Se reduce el número de puestos, no necesariamente el de personas."],
    ["¿Es un ahorro seguro?", [["Restamos lo que cuesta formar a los que se quedan.", renglones("cursos; programas; errores")]], "Es el ahorro en puestos; el cambio también tiene sus costes."],
    ["¿Cómo sé si conviene?", [["Preguntamos cuántas consultas recibe cada jefe.", renglones("pocas: ámbito 8", "muchas: ámbito 4")]], "Depende de lo que cada persona necesite a su jefe."],
  ]),
  ejercicio(18, "contratar", [
    ["¿Y si saliera 30,4?", [["Con 30 personas nos faltarían horas.", r`30 \cdot 1760 = 52\,800`], ["Redondeamos hacia arriba, o cubrimos el resto con horas extra.", r`30{,}4 \rightarrow 31`]], "Se redondea hacia arriba: 31."],
    ["¿Por qué restar a quien asciende?", [["La seguimos teniendo en la empresa, pero ya no hace el trabajo de operario.", renglones("operarios: uno menos", "encargados: uno más")]], "Porque deja libre un puesto de operario."],
    ["¿Se puede comprobar?", [["Sumamos los que siguen y los nuevos.", r`24 + 6 = 30`]], "Sí: vuelven a salir los necesarios."],
    ["¿No falta el sueldo?", [["Solo nos piden lo que cuesta incorporarlas.", renglones("selección; formación")], ["El sueldo lo pagaríamos después, cada mes.", renglones("salario: aparte")]], "Es un coste distinto, de todos los meses."],
  ]),
  ejercicio(19, "ofertas", [
    ["¿La comisión es sobre las ventas o el beneficio?", [["Leemos el enunciado: «de lo que venda».", r`c \cdot V`]], "Sobre las ventas."],
    ["¿Por qué 0,03 y no 3?", [["Un 3 % lo escribimos como 3 entre 100.", r`\dfrac{3}{100} = 0{,}03`], ["Con 3 cobraríamos el triple de lo vendido.", r`3 \cdot 10\,000 = 30\,000`]], "Porque la fórmula pide el tanto por uno."],
    ["¿Cómo sé que se cruzan entre medias?", [["Con 10 000 € vemos que va por delante B.", r`1800 > 1700`], ["Con 20 000 € vemos que va por delante A.", r`2000 > 1900`]], "Porque cambia cuál paga más."],
    ["¿De dónde sale esa fórmula?", [["Igualamos los dos salarios.", r`1400 + 0{,}03 \cdot V = 1700 + 0{,}01 \cdot V`], ["Pasamos las V a un lado y los fijos al otro.", r`0{,}02 \cdot V = 300`]], "De despejar V al igualar los salarios."],
    ["¿Entonces cuál elijo?", [["Pensamos cuánto vende normalmente.", renglones("más de 15 000 €: A", "menos: B")], ["Y miramos el riesgo: con la B aseguramos 300 € más en un mes malo.", r`1700 - 1400 = 300`]], "La A si vende mucho; la B si prefiere seguridad."],
  ]),
];
