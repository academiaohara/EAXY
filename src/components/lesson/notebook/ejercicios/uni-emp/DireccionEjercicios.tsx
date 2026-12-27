"use client";

import { CAL, Hoja, T } from "../../uni-emp/dibujo";
import { NivelesFigure } from "../../uni-emp/G01Funciones";
import { TiempoFigure } from "../../uni-emp/G02Puestos";
import { MatricialFigure, MixtaFigure } from "../../uni-emp/G03Departamentos";
import { DianasFigure } from "../../uni-emp/G05Seleccion";
import { EjesSalario, PuntoSalario, RectaSalario } from "../../uni-emp/G06Personas";
import { renglones } from "../../uni-emp/tema7";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";

/**
 * University; Empresa; Tema 7 La dirección de la empresa: ejercicios agrupados por tipo. Los que llevan `source` salen
 * del examen. Dudas en `src/lib/tutor/dudas/uni-emp7.ts`.
 */

const r = String.raw;
const s = (tex: string, say: string): ExerciseStep => ({ tex, say });

const VF = "Verdadero o falso, con motivo";
const CASOS = "Casos para razonar";
const ORGANIZAR = "Organigramas";
const CUENTAS = "Cuentas de organización";
const PERSONAS = "Cuentas de personal y salarios";
const EXAMEN = "Examen final";

export const EXERCISES: ExerciseSpec[] = [
  // ── Verdadero o falso ───────────────────────────────────────────────────
  {
    title: "Criterios, centralización y organigrama",
    level: "basico",
    lesson: 4,
    kind: VF,
    source: EXAMEN,
    statement: "Verdadero o falso, y por qué: a) una empresa puede combinar la agrupación por funciones y la geográfica; b) si el poder de decisión recae en una o muy pocas personas, la empresa está centralizada; c) el organigrama refleja tanto la organización formal como la informal.",
    steps: [
      s(renglones("Finanzas; Norte; Sur"), "a) Verdadera: es una estructura mixta. Un departamento por función y dos por zona cuelgan de la misma dirección."),
      s(renglones("pocos deciden: centralizada", "muchos deciden: descentralizada"), "b) Verdadera: la centralización mide cuántos tienen autoridad para decidir."),
      s(renglones("organigrama: formal", "amistades y costumbres: informal"), "c) Falsa: el organigrama dibuja lo que la dirección ha diseñado. La organización informal no suele aparecer."),
    ],
    answer: "a) V; b) V; c) F",
  },
  {
    title: "Perfil, formación y organigrama",
    level: "basico",
    lesson: 5,
    kind: VF,
    source: EXAMEN,
    statement: "Verdadero o falso, y por qué: a) el perfil de un puesto se construye a partir de la descripción de sus tareas; b) la formación que necesita cada puesto la tiene que dar siempre la propia empresa; c) el organigrama se construye a partir de los perfiles de los trabajadores.",
    steps: [
      s(renglones("tareas: ¿qué se hace?", "perfil: ¿qué hace falta para hacerlo?"), "a) Verdadera: sin saber las tareas no se puede saber qué pedir."),
      s(renglones("interna: la da la empresa", "externa: la da un centro de fuera"), "b) Falsa por la palabra «siempre»: a menudo sale mejor un curso de fuera."),
      s(renglones("objetivos; puestos; organigrama; personas"), "c) Falsa: primero se diseñan los puestos y después se busca a las personas."),
    ],
    answer: "a) V; b) F; c) F",
  },
  {
    title: "Cuatro frases sobre especialización y mando",
    level: "medio",
    lesson: 4,
    kind: VF,
    statement: "Verdadero o falso, y por qué: a) cuanto más se especializan los puestos, menos coordinación hace falta; b) con los mismos operarios, un ámbito de control mayor da menos niveles; c) descentralizar acerca la decisión a quien conoce el problema; d) en una estructura matricial cada persona tiene un solo jefe.",
    steps: [
      s(renglones("más partes, más enlaces"), "a) Falsa: al dividir el trabajo, cada puesto depende de los demás y hay que coordinarlos."),
      s(renglones("16 operarios; ámbito 2: 15 jefes", "16 operarios; ámbito 4: 5 jefes"), "b) Verdadera: cada jefe cubre a más personas y la pirámide se aplana."),
      s(renglones("decide la tienda, no la sede"), "c) Verdadera: es su principal ventaja, junto con la rapidez y la motivación."),
      s(renglones("jefe de función + jefe de proyecto"), "d) Falsa: tiene dos, y de ahí vienen sus conflictos."),
    ],
    answer: "a) F; b) V; c) V; d) F",
  },
  // ── Casos ───────────────────────────────────────────────────────────────
  {
    title: "¿Dirige la encargada de un comedor solidario?",
    level: "basico",
    lesson: 1,
    kind: CASOS,
    source: EXAMEN,
    statement: "Un comedor solidario no tiene ánimo de lucro. Su encargada de cocina, la jefa de menor nivel, decide los menús de la semana, reparte las tareas entre ocho voluntarios, enseña a los nuevos y revisa cuánta comida se tira. ¿Está haciendo funciones directivas, si no es una empresa ni está en la cúspide?",
    steps: [
      s(renglones("menús de la semana: planificar"), "Buscamos cada función. Decide por adelantado qué se va a hacer."),
      s(renglones("reparto de tareas: organizar"), "Asigna el trabajo a cada persona."),
      s(renglones("enseñar a los nuevos: dirigir personas", "medir lo que se tira: controlar"), "Forma a los voluntarios y compara el resultado con lo que esperaba."),
      s(renglones("cualquier organización", "cualquier nivel"), "Aparecen las cuatro, en una organización que no es una empresa y en el nivel más bajo de mando."),
    ],
    answer: "Sí: las cuatro funciones se dan en cualquier organización y nivel",
  },
  {
    title: "Tres años y, por fin, los objetivos",
    level: "basico",
    lesson: 1,
    kind: CASOS,
    source: EXAMEN,
    statement: "Una empresa lleva tres años funcionando, y en el último ha alcanzado por primera vez los objetivos que se había fijado. ¿Se puede decir que ese año ha sido eficaz? ¿Y eficiente?",
    steps: [
      s(renglones("objetivo fijado; objetivo alcanzado"), "Miramos primero si ha llegado a donde quería. El enunciado dice que sí."),
      s(renglones("alcanza el objetivo: eficaz"), "Con eso basta para decir que ha sido eficaz."),
      s(r`\text{eficiencia} \Rightarrow \dfrac{\text{resultado}}{\text{recursos}}`, "Para la eficiencia hace falta saber cuánto gastó, y no se dice."),
    ],
    answer: "Eficaz, sí; de la eficiencia no se puede decir nada",
  },
  {
    title: "¿Qué criterio de departamentos?",
    level: "medio",
    lesson: 3,
    kind: CASOS,
    statement: "Elige cómo agrupar los puestos: a) un fabricante de un solo modelo de grifo que vende en un país; b) un grupo que hace helados, pinturas y juguetes; c) una empresa de limpieza que trabaja para hospitales, colegios y particulares; d) una red de estaciones de esquí en tres cordilleras.",
    steps: [
      s(renglones("a) un producto, un mercado: funciones"), "Nada cambia de un pedido a otro. Conviene juntar a los especialistas de cada función."),
      s(renglones("b) productos muy distintos: producto"), "Un helado y una pintura no comparten fábrica, normas ni tiendas."),
      s(renglones("c) necesidades distintas: cliente"), "Limpiar un quirófano exige métodos que una casa no necesita."),
      s(renglones("d) lugares distintos: zona"), "La nieve, los accesos y las normas dependen de la cordillera."),
    ],
    answer: "a) funciones; b) producto; c) cliente; d) zona",
  },
  {
    title: "El centro de llamadas del que todos se van",
    level: "medio",
    lesson: 2,
    kind: CASOS,
    statement: "En un centro de atención telefónica cada persona contesta solo un tipo de llamada y sigue un guion. Al principio se atendían más llamadas, pero ahora hay bajas, retrasos y la mitad de la plantilla se va cada año. ¿Qué ha pasado y qué tres cambios propondrías?",
    steps: [
      s(renglones("una tarea: más rápido", "una tarea, siempre: desmotiva"), "Reconocemos los dos efectos de la especialización: primero gana la destreza y después pesa la monotonía."),
      s(renglones("rotar: un tipo de llamada cada semana"), "Primer cambio: rotar entre puestos del mismo nivel."),
      s(renglones("ampliar: dos o tres tipos por persona"), "Segundo: dar a cada puesto más tareas parecidas."),
      s(renglones("enriquecer: resolver sin pedir permiso"), "Tercero: dar autonomía, por ejemplo para devolver hasta cierta cantidad."),
    ],
    answer: "Exceso de especialización; rotar, ampliar y enriquecer los puestos",
  },
  {
    title: "¿Quién decide el precio de la fruta?",
    level: "medio",
    lesson: 4,
    kind: CASOS,
    statement: "Una cadena de fruterías fija todos los precios desde la sede. A última hora, cada tienda tira cajas de fruta madura porque no tiene permiso para rebajarla. A la vez, la sede quiere mantener la misma imagen en todas partes. ¿Qué centralizarías y qué no?",
    steps: [
      s(renglones("sede: no ve la fruta", "tienda: la ve cada hora"), "Miramos quién tiene la información para decidir bien, y a tiempo."),
      s(renglones("rebaja de última hora: tienda"), "Descentralizamos esa decisión: es urgente y depende de lo que hay en cada caja."),
      s(renglones("marca; proveedores; precio base: sede"), "Mantenemos centralizado lo que tiene que ser igual en todas, o sale mejor comprando a lo grande."),
      s(renglones("límite: hasta un 40 % de rebaja"), "Ponemos un límite para que no haya grandes diferencias entre tiendas. Así se reduce el problema de coordinación."),
    ],
    answer: "La rebaja la decide la tienda, con un límite; marca, compras y precio base, la sede",
  },
  {
    title: "Tres pruebas para elegir programadora",
    level: "medio",
    lesson: 5,
    kind: CASOS,
    statement: "Para contratar a una programadora se proponen tres pruebas, y cada una se hace dos veces a la misma persona. A) Medir su estatura: 168 cm y 168 cm. B) Una charla sin guion con quien esté libre: un 8 y un 4. C) Resolver un error real con una plantilla de corrección: un 7,5 y un 7,8. ¿Cuál es fiable? ¿Y válida?",
    steps: [
      s(renglones("A) 168; 168", "B) 8; 4", "C) 7,5; 7,8"), "Comparamos las dos veces. Si salen parecidas, la prueba es fiable: lo son A y C."),
      s(renglones("A) no tiene que ver con programar", "C) es una tarea del puesto"), "Miramos la relación con el puesto. La estatura no predice cómo programa; el error real, sí."),
      { tex: renglones("A: fiable, no válida", "B: ni una ni otra", "C: fiable y válida"), say: "Lo juntamos. Son las tres dianas, en este orden.", fig: { from: 0 } },
    ],
    answer: "Fiables, A y C; válida, solo C",
  },
  {
    title: "Premiar solo los paquetes",
    level: "medio",
    lesson: 6,
    kind: CASOS,
    statement: "Una empresa de reparto evalúa a su plantilla solo por el número de paquetes entregados al día. En tres meses suben las entregas un 15 %, pero se doblan las reclamaciones por paquetes rotos. ¿Qué tipo de medida usa, qué ha fallado y cómo lo corregirías?",
    steps: [
      s(renglones("paquetes al día: medida objetiva"), "Clasificamos la medida: es un indicador que se cuenta, sin opiniones."),
      s(renglones("se mide: cantidad", "no se mide: cuidado"), "Vemos el fallo: cada uno mejora lo que se le mide y descuida lo demás."),
      s(renglones("paquetes entregados y sin reclamación"), "Añadimos otro indicador objetivo que recoja la calidad."),
      s(renglones("opinión de clientes y de la jefa: subjetiva"), "Y una medida subjetiva para el trato, que no sale en ningún contador."),
    ],
    answer: "Objetiva, pero incompleta: hay que añadir la calidad y una valoración de la conducta",
  },
  // ── Organigramas ────────────────────────────────────────────────────────
  {
    title: "Dibuja una estructura mixta",
    level: "basico",
    lesson: 3,
    kind: ORGANIZAR,
    statement: "Una empresa de ventanas tiene Finanzas e I+D para toda la organización, y dos divisiones, Norte y Sur, cada una con su taller y sus ventas. Dibuja el organigrama y di qué criterios usa.",
    steps: [
      s(renglones("arriba: dirección general"), "Empezamos por quien no tiene jefe."),
      s(renglones("segundo nivel: Finanzas; I+D; Norte; Sur"), "Colgamos de la dirección los departamentos comunes y las divisiones."),
      { tex: renglones("Norte: taller; ventas", "Sur: taller; ventas"), say: "Colgamos de cada división sus propios puestos. Así queda el dibujo.", fig: { from: 0 } },
      s(renglones("Finanzas e I+D: función", "Norte y Sur: zona"), "Nombramos los criterios: hay dos, y cada puesto tiene un solo jefe."),
    ],
    answer: "Estructura mixta: funcional y geográfica",
  },
  {
    title: "La ingeniera con dos jefes",
    level: "medio",
    lesson: 3,
    kind: ORGANIZAR,
    statement: "En una empresa de ingeniería, Lucía pertenece al departamento de Taller y trabaja en el proyecto del tren. El jefe de Taller le pide que forme a dos compañeros; la jefa del proyecto, que acabe una pieza ese mismo día. ¿Qué estructura es? ¿Por qué se usa, si crea estos choques? ¿Cómo se evitan?",
    steps: [
      { tex: renglones("columna: Taller", "fila: proyecto del tren"), say: "Situamos a Lucía: está en el cruce de una función y un proyecto. Es una estructura matricial.", fig: { from: 0 } },
      s(renglones("ventaja: los especialistas cambian de proyecto"), "Vemos para qué sirve: la empresa mueve a su gente de un proyecto a otro sin rehacer los departamentos."),
      s(renglones("inconveniente: dos jefes"), "Vemos el precio: nadie ha dicho cuál de las dos órdenes va primero."),
      s(renglones("proyecto: qué y cuándo", "función: cómo y con qué formación"), "Lo arreglamos repartiendo por escrito qué decide cada jefe."),
    ],
    answer: "Matricial; da flexibilidad, y hay que acordar qué decide cada jefe",
  },
  // ── Cuentas de organización ─────────────────────────────────────────────
  {
    title: "Tres talleres y un objetivo",
    level: "basico",
    lesson: 1,
    kind: CUENTAS,
    statement: "Tres talleres tenían que fabricar 500 piezas cada uno. El A hace 500 en 250 horas; el B, 520 en 325 horas, y el C, 450 en 180 horas. ¿Cuáles han sido eficaces? De ellos, ¿cuál ha sido más eficiente?",
    steps: [
      s(renglones("A: 500 ≥ 500", "B: 520 ≥ 500", "C: 450 < 500"), "Comparamos cada resultado con el objetivo. A y B llegan; C, no."),
      s(r`p = \dfrac{\text{piezas}}{\text{horas}}`, "Para la eficiencia calculamos las piezas por hora."),
      s(r`p_A = \dfrac{500}{250} = 2 \qquad p_B = \dfrac{520}{325} = 1{,}6`, "Entre los eficaces, A saca más de cada hora."),
      s(r`p_C = \dfrac{450}{180} = 2{,}5`, "C es el que más produce por hora, pero no ha alcanzado el objetivo."),
    ],
    answer: "Eficaces, A y B; el más eficiente, A, con 2 piezas por hora",
  },
  {
    title: "La semana de dos directivos",
    level: "basico",
    lesson: 1,
    kind: CUENTAS,
    statement: "Una directora general reparte su tiempo así: planificar, 30 %; organizar, 35 %; dirigir personas, 20 %, y controlar, 15 %. Un encargado de almacén: 10 %, 20 %, 35 % y 35 %. Los dos trabajan 40 horas. ¿Cuántas horas dedica cada uno a cada función? ¿Qué se ve al compararlos?",
    steps: [
      s(r`h = 40 \cdot \dfrac{\%}{100}`, "Escribimos la cuenta: el tanto por ciento de 40 horas."),
      s(r`12 \text{ h};\ 14 \text{ h};\ 8 \text{ h};\ 6 \text{ h}`, "Para la directora: 0,30; 0,35; 0,20 y 0,15 por 40. Suman 40."),
      s(r`4 \text{ h};\ 8 \text{ h};\ 14 \text{ h};\ 14 \text{ h}`, "Para el encargado: 0,10; 0,20; 0,35 y 0,35 por 40. También suman 40."),
      { tex: r`26 \text{ h} > 12 \text{ h} \qquad 14 \text{ h} < 28 \text{ h}`, say: "Agrupamos. Planificar y organizar ocupan 26 horas arriba y 12 abajo; dirigir personas y controlar, 14 y 28.", fig: { from: 0 } },
    ],
    answer: "12, 14, 8 y 6 h; 4, 8, 14 y 14 h: los dos hacen las cuatro, en distinta proporción",
  },
  {
    title: "Cuatro personas y ocho horas",
    level: "medio",
    lesson: 2,
    kind: CUENTAS,
    statement: "Montar una bicicleta tiene cuatro tareas de 10 minutos, y cambiar de tarea cuesta 5 minutos, también al empezar la siguiente bicicleta. Cuatro personas trabajan 480 minutos al día. ¿Cuántas bicicletas hacen si cada una las monta enteras? ¿Y si cada una se especializa en una tarea, con la cadena ya en marcha? ¿Cuánto mejora la producción?",
    steps: [
      s(r`t_u = 4 \cdot 10 + 4 \cdot 5 = 60 \text{ min}`, "Sin especializar, sumamos las cuatro tareas y los cuatro cambios de una bicicleta."),
      s(r`Q_1 = n \cdot \dfrac{J}{t_u} = 4 \cdot \dfrac{480}{60} = 32`, "Cada persona hace 8 al día, y son cuatro."),
      { tex: r`Q_2 = \dfrac{J}{t_{\text{máx}}} = \dfrac{480}{10} = 48`, say: "En cadena no hay cambios y sale una bicicleta cada 10 minutos, lo que dura el puesto más lento.", fig: { from: 0 } },
      s(r`\dfrac{Q_2 - Q_1}{Q_1} \cdot 100 = \dfrac{48 - 32}{32} \cdot 100 = 50\,\%`, "Comparamos con la producción de partida."),
    ],
    answer: "32 y 48 bicicletas al día; un 50 % más",
  },
  {
    title: "Equilibrar una cadena",
    level: "reto",
    lesson: 2,
    kind: CUENTAS,
    statement: "Un producto pasa por seis tareas, en este orden: 6, 2, 4, 4, 3 y 5 minutos. Ahora hay tres puestos: el primero hace las tres primeras tareas; el segundo, las dos siguientes, y el tercero, la última. La jornada es de 480 minutos. ¿Cuántas unidades salen al día? Reparte mejor las tareas, sin cambiar el orden ni añadir personas, y di cuántas saldrían.",
    steps: [
      s(r`6 + 2 + 4 = 12 \qquad 4 + 3 = 7 \qquad 5`, "Sumamos los minutos de cada puesto. El primero es el cuello de botella."),
      s(r`Q = \dfrac{J}{t_{\text{máx}}} = \dfrac{480}{12} = 40`, "Sale una unidad cada 12 minutos, aunque los otros dos puestos estén esperando."),
      s(r`\dfrac{6 + 2 + 4 + 4 + 3 + 5}{3} = \dfrac{24}{3} = 8`, "Calculamos el reparto ideal: 8 minutos por puesto."),
      s(r`6 + 2 = 8 \qquad 4 + 4 = 8 \qquad 3 + 5 = 8`, "Cortamos la lista en orden para llegar a 8 en cada puesto. Sale exacto."),
      s(r`Q = \dfrac{480}{8} = 60`, "Volvemos a dividir la jornada entre el puesto más lento, que ahora tarda 8."),
    ],
    answer: "Antes, 40 unidades; después, 60 al día",
  },
  {
    title: "Una pirámide de 125 operarios",
    level: "medio",
    lesson: 4,
    kind: CUENTAS,
    statement: "Una fábrica tiene 125 operarios y cada jefe dirige a 5 personas, en todos los niveles. ¿Cuántos jefes hacen falta y cuántos niveles tiene la empresa, contando el de los operarios?",
    steps: [
      s(r`J_1 = \dfrac{N}{a} = \dfrac{125}{5} = 25`, "Los jefes de primera línea: uno por cada 5 operarios."),
      s(r`J_2 = \dfrac{J_1}{a} = \dfrac{25}{5} = 5 \qquad J_3 = \dfrac{5}{5} = 1`, "Repetimos la división hasta llegar a una sola persona, la dirección."),
      s(r`J = 25 + 5 + 1 = 31`, "Sumamos los tres niveles de jefes."),
      s(r`\text{niveles} = 3 + 1 = 4`, "Añadimos el nivel de los operarios."),
    ],
    answer: "31 jefes y 4 niveles",
  },
  {
    title: "Aplanar la estructura",
    level: "reto",
    lesson: 4,
    kind: CUENTAS,
    statement: "Una empresa con 64 operarios tiene un ámbito de control de 4, y estudia pasar a 8. Cada jefe cuesta 42 000 € al año. ¿Cuántos jefes y niveles hay en cada caso? ¿Cuánto se ahorraría? ¿Qué se arriesga?",
    steps: [
      s(r`\dfrac{64}{4} = 16 \qquad \dfrac{16}{4} = 4 \qquad \dfrac{4}{4} = 1`, "Con ámbito 4 dividimos tres veces: 21 jefes y 4 niveles, con el de los operarios."),
      s(r`\dfrac{64}{8} = 8 \qquad \dfrac{8}{8} = 1`, "Con ámbito 8, dos veces: 9 jefes y 3 niveles."),
      s(r`21 - 9 = 12`, "Restamos: hay 12 puestos de jefe menos."),
      s(r`12 \cdot 42\,000 = 504\,000 \text{ €}`, "Multiplicamos por lo que cuesta cada uno al año."),
      s(renglones("cada jefe: de 4 a 8 personas"), "Miramos la otra cara: cada jefe tiene la mitad de tiempo para cada persona. Solo conviene si el trabajo es sencillo o el equipo sabe trabajar solo."),
    ],
    answer: "De 21 jefes y 4 niveles a 9 y 3; ahorro de 504 000 € al año, con menos atención a cada persona",
  },
  // ── Personal y salarios ─────────────────────────────────────────────────
  {
    title: "¿A cuántas personas hay que contratar?",
    level: "medio",
    lesson: 5,
    kind: PERSONAS,
    statement: "Una planta prevé 52 800 horas de trabajo para el año que viene, y cada persona trabaja 1760 horas al año. Hoy hay 28 operarios: 3 se jubilan y 1 asciende a encargado. Cada incorporación cuesta 2500 € de selección y 1200 € de formación inicial. ¿Cuántas hacen falta y cuánto cuestan?",
    steps: [
      s(r`N = \dfrac{H}{h} = \dfrac{52\,800}{1760} = 30`, "Calculamos los operarios necesarios: horas de trabajo entre horas por persona."),
      s(r`D = P - B = 28 - (3 + 1) = 24`, "Restamos las bajas de la plantilla. Quien asciende también deja libre su puesto."),
      s(r`C = N - D = 30 - 24 = 6`, "Lo que falta es lo que hay que contratar."),
      s(r`C \cdot (c_r + c_f) = 6 \cdot (2500 + 1200) = 22\,200 \text{ €}`, "Multiplicamos por la selección y la formación de cada una."),
    ],
    answer: "6 personas; 22 200 €",
  },
  {
    title: "Dos ofertas de trabajo",
    level: "reto",
    lesson: 6,
    kind: PERSONAS,
    statement: "Una comercial tiene dos ofertas. A: 1400 € fijos al mes y un 3 % de lo que venda. B: 1700 € fijos y un 1 %. ¿Cuánto cobraría en cada una si vende 10 000 €? ¿Y si vende 20 000 €? ¿Con qué ventas da lo mismo?",
    steps: [
      s(r`S = F + c \cdot V`, "Escribimos el salario: fijo más comisión por ventas."),
      s(r`S_A = 1400 + 0{,}03 \cdot 10\,000 = 1700 \text{ €} \qquad S_B = 1700 + 0{,}01 \cdot 10\,000 = 1800 \text{ €}`, "Con 10 000 € de ventas gana la oferta B."),
      s(r`S_A = 1400 + 0{,}03 \cdot 20\,000 = 2000 \text{ €} \qquad S_B = 1700 + 0{,}01 \cdot 20\,000 = 1900 \text{ €}`, "Con 20 000 €, la A. En algún punto intermedio se cruzan."),
      s(r`V = \dfrac{F_B - F_A}{c_A - c_B} = \dfrac{1700 - 1400}{0{,}03 - 0{,}01} = \dfrac{300}{0{,}02} = 15\,000 \text{ €}`, "Igualamos los dos salarios y despejamos las ventas."),
      { tex: r`S = 1400 + 0{,}03 \cdot 15\,000 = 1850 \text{ €}`, say: "Comprobamos: con esas ventas las dos pagan lo mismo. En la gráfica es el corte de las dos rectas.", fig: { from: 0 } },
    ],
    answer: "1700 y 1800 €; 2000 y 1900 €; da lo mismo con 15 000 € de ventas",
  },
];

/** Las dos ofertas del último ejercicio, con su corte. */
const Ofertas: ExerciseFigure = function Ofertas() {
  return (
    <Hoja label="Dos rectas de salario que se cortan en 15 000 € de ventas y 1850 €">
      <EjesSalario />
      <RectaSalario f={1400} c={3} color={CAL.f} />
      <RectaSalario f={1700} c={1} color={CAL.g} />
      <PuntoSalario v={15} s={1850} color={CAL.p} />
      <T x={380} y={80} size={20} bold color={CAL.f}>A</T>
      <T x={440} y={140} size={20} bold color={CAL.g}>B</T>
      <T x={240} y={292} size={19} bold color={CAL.p}>corte: 15 000 € de ventas; 1850 €</T>
    </Hoja>
  );
};
const Tiempo: ExerciseFigure = function Tiempo() {
  return <NivelesFigure beat={1} />;
};
const Cadena: ExerciseFigure = function Cadena() {
  return <TiempoFigure beat={1} />;
};
const Dianas: ExerciseFigure = function Dianas() {
  return <DianasFigure beat={2} />;
};

const POR_TITULO: Record<string, ExerciseFigure> = {
  "La semana de dos directivos": Tiempo,
  "Cuatro personas y ocho horas": Cadena,
  "Tres pruebas para elegir programadora": Dianas,
  "Dibuja una estructura mixta": MixtaFigure,
  "La ingeniera con dos jefes": MatricialFigure,
  "Dos ofertas de trabajo": Ofertas,
};

export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => POR_TITULO[e.title] ?? null);

export default function DireccionEjercicios() {
  return <ExerciseNotebook id="emp7-ejercicios" title="La dirección de la empresa" level="Empresa; Tema 7" exercises={EXERCISES} figures={FIGURES} />;
}
