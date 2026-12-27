"use client";

import { TamanoFigure } from "../../uni-emp/B03Clasificar";
import { renglones } from "../../uni-emp/tema2";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";

/**
 * University; Empresa; Tema 2 La empresa y sus tipos: ejercicios agrupados por tipo de pregunta. Los que llevan `source`
 * salen de un examen, sin decir de dónde. Las cifras legales son las vigentes (`uni-emp/tema2.ts`). Dudas en
 * `src/lib/tutor/dudas/uni-emp2.ts`.
 */

const r = String.raw;
const s = (tex: string, say: string): ExerciseStep => ({ tex, say });

const VF = "Verdadero o falso, con el porqué";
const CLASIFICAR = "Clasificar empresas y tareas";
const CAPITAL = "Capital, deudas y votos";
const ELEGIR = "Elegir la forma jurídica";
const EXAMEN = "Examen final";

export const EXERCISES: ExerciseSpec[] = [
  // ── Verdadero o falso ───────────────────────────────────────────────────
  {
    title: "Cuatro frases sobre el sistema empresa",
    level: "basico",
    lesson: 1,
    kind: VF,
    statement: "Verdadero o falso: a) una academia de idiomas no es una empresa, porque no transforma nada; b) la empresa es un sistema abierto; c) si falla el almacén, solo lo nota el almacén; d) el empresario cobra lo que queda después de pagar a todos los demás.",
    steps: [
      s(renglones("profesores + aulas: clases"), "a) Falsa: transforma factores en un servicio, y eso también es producir."),
      s(renglones("entran factores; salen productos", "entran cobros; salen pagos"), "b) Verdadera: intercambia bienes, dinero e información con su entorno."),
      s(renglones("sin material: producción parada", "sin producto: ventas parada"), "c) Falsa: en un sistema, cada parte influye en las demás."),
      s(renglones("beneficio = ingresos − gastos"), "d) Verdadera: por eso se dice que asume el riesgo. Si no queda nada, no cobra."),
    ],
    answer: "a) F; b) V; c) F; d) V",
  },
  {
    title: "¿Qué grupos importan a una empresa responsable?",
    level: "basico",
    lesson: 2,
    kind: VF,
    source: EXAMEN,
    statement: "Una empresa socialmente responsable considera que ÚNICAMENTE son grupos de interés relevantes: a) los empleados, los directivos y los propietarios; b) los clientes y los proveedores; c) las administraciones públicas y las comunidades locales donde trabaja. Di si cada frase es verdadera o falsa y por qué.",
    steps: [
      s(renglones("internos: sí", "externos: faltan"), "a) Falsa: son grupos de interés, pero se olvida a todos los de fuera."),
      s(renglones("mercado: sí", "plantilla; vecinos: faltan"), "b) Falsa: solo cuenta a quienes compran y venden."),
      s(renglones("entorno: sí", "dueños; clientes: faltan"), "c) Falsa: olvida a los de dentro y al mercado."),
    ],
    answer: "Las tres son falsas: «únicamente» deja fuera a otros grupos relevantes",
  },
  {
    title: "Rasgos de la sociedad limitada",
    level: "basico",
    lesson: 4,
    kind: VF,
    source: EXAMEN,
    statement: "Verdadero o falso, para una sociedad de responsabilidad limitada: a) su capital está dividido en acciones; b) sus socios tienen responsabilidad ilimitada; c) puede tener un solo socio; d) necesita un capital mínimo de 60 000 €.",
    steps: [
      s(renglones("SL: participaciones", "SA: acciones"), "a) Falsa: las acciones son de la sociedad anónima."),
      s(renglones("socio: arriesga lo aportado"), "b) Falsa: lo dice su nombre. Ilimitada es la del empresario individual."),
      s(renglones("1 socio: SLU"), "c) Verdadera: con uno basta, y entonces se llama unipersonal."),
      s(renglones("SL: 1 €", "SA: 60 000 €"), "d) Falsa: esa cifra es la de la anónima. En la limitada, la ley vigente pide 1 €."),
    ],
    answer: "a) F; b) F; c) V; d) F",
  },
  {
    title: "La sociedad anónima por dentro",
    level: "medio",
    lesson: 5,
    kind: VF,
    statement: "Verdadero o falso: a) la junta general de accionistas dirige el día a día de la sociedad; b) en la junta, cada socio tiene un voto; c) en el consejo de administración, cada consejero tiene un voto; d) un consejero independiente es un directivo de la propia empresa.",
    steps: [
      s(renglones("junta: cuentas; capital; fusiones"), "a) Falsa: decide lo importante una vez al año o cuando se convoca. El día a día es de los directivos."),
      s(renglones("junta: 1 acción = 1 voto"), "b) Falsa: pesa más quien tiene más acciones. Un voto por socio es de la cooperativa."),
      s(renglones("consejo: 1 consejero = 1 voto"), "c) Verdadera: el consejo decide por mayoría de sus miembros."),
      s(renglones("interno: directivo", "externo: dominical o independiente"), "d) Falsa: es externo, y por eso puede vigilar a los directivos."),
    ],
    answer: "a) F; b) F; c) V; d) F",
  },
  // ── Clasificar ──────────────────────────────────────────────────────────
  {
    title: "Una tarea, un subsistema",
    level: "basico",
    lesson: 1,
    kind: CLASIFICAR,
    statement: "En una fábrica de bicicletas, di a qué subsistema pertenece cada tarea: a) comprar tubos de aluminio; b) negociar un préstamo; c) fijar como objetivo vender un 10 % más; d) diseñar un freno nuevo; e) decidir si el dinero sobrante se coloca en una nave o en otra empresa.",
    steps: [
      s(renglones("tubos; frenos: bienes", "a) y d): real"), "Buscamos las tareas que tratan del producto: aprovisionar e I+D."),
      s(renglones("préstamo: conseguir dinero", "sobrante: colocar dinero", "b) y e): financiero"), "Buscamos las que mueven dinero: una es financiación y la otra, inversión."),
      s(renglones("objetivo: planificar", "c): directivo"), "La que queda no mueve bienes ni dinero: fija una meta."),
    ],
    answer: "Real: a) y d); financiero: b) y e); directivo: c)",
  },
  {
    title: "Sector y propiedad de cuatro empresas",
    level: "basico",
    lesson: 3,
    kind: CLASIFICAR,
    statement: "Clasifica por sector y por propiedad: a) una mina de cobre de un grupo de inversores; b) la empresa de autobuses de un ayuntamiento, suya al 100 %; c) una constructora familiar; d) una eléctrica con un 20 % de capital del Estado y el resto en bolsa, que produce y vende energía.",
    steps: [
      s(renglones("extraer: primario", "inversores: privada"), "a) Saca un recurso de la naturaleza, y su capital es de particulares."),
      s(renglones("transportar: terciario", "ayuntamiento: pública"), "b) No fabrica nada, presta un servicio. El dueño es una Administración."),
      s(renglones("construir: secundario", "familia: privada"), "c) La construcción va con la industria, porque transforma materiales."),
      s(renglones("producir energía: secundario", "20 % público + 80 % privado: mixta"), "d) Su actividad principal es producir, y hay capital de los dos tipos."),
    ],
    answer: "a) Primario, privada; b) terciario, pública; c) secundario, privada; d) secundario, mixta",
  },
  {
    title: "¿Micro, pequeña, mediana o grande?",
    level: "medio",
    lesson: 3,
    kind: CLASIFICAR,
    statement: "Di el tamaño de cada empresa (facturación y balance en millones de euros): a) 8 empleados, factura 2,5 y balance de 1,8; b) 40 empleados, factura 12 y balance de 9; c) 40 empleados, factura 12 y balance de 11; d) 260 empleados, factura 20 y balance de 15.",
    steps: [
      { tex: r`8 < 10;\quad 2{,}5 > 2;\quad 1{,}8 \le 2`, say: "a) Cumple la plantilla y falla la facturación, pero basta con el balance: es micro.", fig: { from: 0 } },
      s(r`40 < 50;\quad 12 > 10;\quad 9 \le 10`, "b) Con 40 empleados no es micro. Probamos con pequeña: la salva el balance."),
      s(r`12 > 10;\quad 11 > 10\ \Rightarrow\ \text{no es pequeña}`, "c) Misma plantilla, pero ahora fallan los dos límites de dinero."),
      s(r`40 < 250;\quad 12 \le 50\ \Rightarrow\ \text{mediana}`, "Subimos una categoría y volvemos a probar: cumple."),
      s(r`260 \ge 250\ \Rightarrow\ \text{grande}`, "d) La plantilla ya no cabe en mediana, así que no hace falta mirar el dinero."),
    ],
    answer: "a) Micro; b) pequeña; c) mediana; d) grande",
  },
  {
    title: "¿Cómo son casi todas las empresas españolas?",
    level: "basico",
    lesson: 3,
    kind: CLASIFICAR,
    source: EXAMEN,
    statement: "Un compañero afirma que la mayoría de las empresas españolas son sociedades anónimas, públicas y del sector primario. Corrige la frase en cada criterio y di qué tamaño tienen casi todas.",
    steps: [
      s(renglones("más frecuente: individual", "después: SL"), "Forma jurídica: las más numerosas son las individuales, seguidas de las limitadas. Las anónimas son pocas."),
      s(renglones("públicas: muy pocas"), "Propiedad: casi todas son privadas."),
      s(renglones("terciario: comercio y servicios"), "Sector: la mayoría presta servicios."),
      s(renglones("micro + pequeñas + medianas > 99 %"), "Tamaño: casi todas son pymes, y sobre todo micro."),
    ],
    answer: "Casi todas son micro, pequeñas y medianas; privadas y de servicios",
  },
  // ── Capital, deudas y votos ─────────────────────────────────────────────
  {
    title: "El mismo cierre con dos formas jurídicas",
    level: "basico",
    lesson: 4,
    kind: CAPITAL,
    statement: "Un negocio cierra con 90 000 € de deudas, y sus bienes valen 50 000 €. La dueña tiene además una casa de 120 000 € y 15 000 € ahorrados. ¿Cuánto paga de lo suyo si es empresaria individual? ¿Y si el negocio es una SL con 10 000 € de capital y ella no ha firmado avales?",
    steps: [
      s(r`\text{falta} = D - A = 90\,000 - 50\,000 = 40\,000\ \text{€}`, "Primero pagan los bienes del negocio. Restamos para ver qué queda sin cubrir."),
      s(r`\text{suyo} = 120\,000 + 15\,000 = 135\,000\ \text{€}`, "Sumamos sus bienes personales, que en la empresa individual también responden."),
      s(r`40\,000 < 135\,000\ \Rightarrow\ \text{paga } 40\,000\ \text{€}`, "Como llegan de sobra, tiene que pagarlo todo. Con los ahorros no basta: peligra la casa."),
      s(r`C = 10\,000 \ge 3000\ \Rightarrow\ \text{paga } 0\ \text{€}`, "En la SL la responsabilidad es limitada: pierde el capital que puso, y nada más."),
    ],
    answer: "Individual: 40 000 €; SL: 0 €, y los acreedores dejan de cobrar 40 000 €",
  },
  {
    title: "Una SL con 1200 € de capital se liquida",
    level: "reto",
    lesson: 4,
    kind: CAPITAL,
    statement: "Dos socios constituyeron una SL con 1200 € de capital y no llegaron a formar reserva. Al liquidarla, sus bienes valen 8500 €. ¿Cuánto tienen que poner los socios si las deudas son de 9500 €? ¿Y si son de 14 000 €?",
    steps: [
      s(r`\text{tope} = 3000 - C = 3000 - 1200 = 1800\ \text{€}`, "Como el capital no llega a 3000 €, los socios responden de la diferencia. Es lo máximo que pueden perder además del capital."),
      s(r`\text{falta} = D - A = 9500 - 8500 = 1000\ \text{€}`, "Primer caso: lo que falta cabe en el tope, así que ponen los 1000 €."),
      s(r`\text{falta} = 14\,000 - 8500 = 5500\ \text{€}`, "Segundo caso: ahora falta más de lo que marca el tope."),
      s(r`5500 > 1800\ \Rightarrow\ \text{ponen } 1800\ \text{€}`, "Los socios solo llegan hasta el tope. El resto se queda sin pagar."),
    ],
    answer: "Con 9500 € de deudas ponen 1000 €; con 14 000 €, ponen 1800 €",
  },
  {
    title: "De 1000 € de capital a los 3000 €",
    level: "medio",
    lesson: 4,
    kind: CAPITAL,
    statement: "Una SL nace con 1000 € de capital. Sus beneficios son 4000 € el primer año, 5000 € el segundo y 3000 € el tercero. Guarda en la reserva legal lo mínimo que exige la ley por no llegar a 3000 €. ¿Cuánto guarda cada año?",
    steps: [
      s(r`R_{1} = 0{,}20 \cdot B_{1} = 0{,}20 \cdot 4000 = 800\ \text{€}`, "Guardamos el 20 % del primer beneficio."),
      s(r`C + R = 1000 + 800 = 1800\ \text{€}`, "Sumamos capital y reserva: todavía no llega a 3000 €, así que seguimos."),
      s(r`R_{2} = 0{,}20 \cdot 5000 = 1000\ \text{€}`, "Repetimos el segundo año. Capital y reserva suman ya 2800 €."),
      s(r`3000 - 2800 = 200\ \text{€} < 0{,}20 \cdot 3000 = 600\ \text{€}`, "El tercer año solo faltan 200 €: esta obligación acaba al llegar a 3000 €."),
    ],
    answer: "800 €, 1000 € y 200 €",
  },
  {
    title: "Constituir una SA de 90 000 €",
    level: "medio",
    lesson: 5,
    kind: CAPITAL,
    statement: "Una SA se constituye con 90 000 € de capital, dividido en 3000 acciones iguales. ¿Cuál es el valor nominal de cada una? ¿Cuánto hay que pagar como mínimo al constituirla, en total y por acción? ¿Cuánto queda pendiente?",
    steps: [
      s(r`90\,000\ \text{€} \ge 60\,000\ \text{€}`, "Comprobamos que el capital llega al mínimo legal."),
      s(r`V = \dfrac{C}{N} = \dfrac{90\,000}{3000} = 30\ \text{€}`, "Dividimos el capital entre el número de acciones."),
      s(r`D_{\text{mín}} = 0{,}25 \cdot C = 0{,}25 \cdot 90\,000 = 22\,500\ \text{€}`, "Calculamos la cuarta parte del capital."),
      s(r`0{,}25 \cdot V = 0{,}25 \cdot 30 = 7{,}50\ \text{€}`, "Por acción también se paga la cuarta parte de su valor."),
      s(r`C - D = 90\,000 - 22\,500 = 67\,500\ \text{€}`, "El resto lo deben los socios a la sociedad."),
    ],
    answer: "30 € por acción; 22 500 € en total, 7,50 € por acción; quedan 67 500 €",
  },
  {
    title: "¿Quién manda en la junta?",
    level: "medio",
    lesson: 5,
    kind: CAPITAL,
    statement: "Una SA tiene 10 000 acciones: 4500 son de Marta, 3000 de Iván y 2500 de Rosa. ¿Qué porcentaje de votos tiene cada uno? ¿Puede alguno decidir solo por mayoría? ¿Qué cambiaría si fuera una cooperativa con esos tres socios?",
    steps: [
      s(r`\dfrac{n}{N} \cdot 100 = \dfrac{4500}{10\,000} \cdot 100 = 45\,\%`, "Calculamos los votos de Marta con su parte de las acciones."),
      s(r`\dfrac{3000}{10\,000} = 30\,\%;\quad \dfrac{2500}{10\,000} = 25\,\%`, "Hacemos lo mismo con Iván y Rosa. Entre los tres suman el 100 %."),
      s(r`45\,\% < 50\,\%;\quad 30 + 25 = 55\,\% > 50\,\%`, "Marta es la que más tiene, pero no llega a la mayoría. Iván y Rosa, juntos, sí."),
      s(r`\text{cooperativa: } \dfrac{1}{3} = 33{,}3\,\%`, "En la cooperativa cada socio tiene un voto: los tres pesarían igual."),
    ],
    answer: "45 %, 30 % y 25 %; nadie decide solo; en la cooperativa, un voto cada uno",
  },
  {
    title: "Ampliar capital sin perder peso",
    level: "reto",
    lesson: 5,
    kind: CAPITAL,
    statement: "Una SA tiene 2000 acciones, y un socio posee 300. La sociedad emite 500 acciones nuevas. ¿Cuántas puede comprar ese socio con su derecho preferente? ¿Qué porcentaje tendrá si las compra? ¿Y si no compra ninguna?",
    steps: [
      s(r`\dfrac{n}{N} = \dfrac{300}{2000} = 0{,}15 = 15\,\%`, "Calculamos su porcentaje antes de la ampliación."),
      s(r`0{,}15 \cdot 500 = 75\ \text{acciones}`, "Le corresponde ese mismo porcentaje de las nuevas."),
      s(r`\dfrac{300 + 75}{2000 + 500} = \dfrac{375}{2500} = 15\,\%`, "Si las compra, conserva su peso."),
      s(r`\dfrac{300}{2500} = 12\,\%`, "Si no compra, tiene las mismas acciones de un total mayor, y pierde peso."),
    ],
    answer: "75 acciones; si las compra, el 15 %; si no, el 12 %",
  },
  // ── Elegir ──────────────────────────────────────────────────────────────
  {
    title: "¿Cuál no pide capital mínimo?",
    level: "basico",
    lesson: 4,
    kind: ELEGIR,
    source: EXAMEN,
    statement: "¿Cuál de estas formas no exige ningún capital mínimo legal, ni siquiera simbólico: sociedad limitada laboral, empresario individual, sociedad anónima unipersonal o sociedad limitada?",
    steps: [
      s(renglones("SA unipersonal: 60 000 €"), "Que tenga un solo socio no cambia el mínimo de la anónima."),
      s(renglones("SL y SL laboral: 1 €"), "Las limitadas piden hoy 1 €. Es una cifra simbólica, pero es un mínimo. Antes eran 3000 €."),
      s(renglones("empresario individual: 0 €"), "No crea ninguna sociedad, así que no hay capital social que aportar."),
    ],
    answer: "El empresario individual",
  },
  {
    title: "Cuatro proyectos, cuatro formas",
    level: "medio",
    lesson: 6,
    kind: ELEGIR,
    statement: "Recomienda una forma jurídica: a) dos ingenieras con 4000 € montan un estudio y no quieren arriesgar su casa; b) treinta familias quieren comprar comida juntas y decidir con un voto cada una; c) una empresa de energía necesita millones de euros de miles de inversores; d) un profesor da clases particulares y quiere empezar mañana.",
    steps: [
      s(renglones("4000 € < 60 000 €", "responsabilidad limitada: SL"), "a) No llegan para una anónima, y descartamos las formas que responden con todo."),
      s(renglones("un socio, un voto: cooperativa"), "b) La pista es el voto. Es una cooperativa de consumo."),
      s(renglones("miles de socios; bolsa: SA"), "c) Necesita acciones que se compren y vendan con facilidad."),
      s(renglones("una persona; pocos trámites: individual"), "d) Va solo, casi no invierte y tiene poco riesgo de deudas."),
    ],
    answer: "a) SL; b) cooperativa; c) SA; d) empresario individual",
  },
  {
    title: "¿Puede ser sociedad laboral?",
    level: "reto",
    lesson: 6,
    kind: ELEGIR,
    statement: "Mira solo el reparto del capital. ¿Puede ser laboral una sociedad con a) cuatro trabajadores fijos con un 20 % cada uno y un inversor con el 20 %; b) tres trabajadores fijos con un 22 % cada uno y un inversor con el 34 %; c) cinco trabajadores fijos con un 10 % cada uno y dos inversores con un 25 % cada uno?",
    steps: [
      s(r`\text{fijos} > 50\,\%;\quad \text{cada socio} \le \dfrac{1}{3} = 33{,}3\,\%`, "Escribimos las dos condiciones del capital. Hay que cumplir las dos."),
      s(r`4 \cdot 20 = 80\,\% > 50\,\%;\quad 20 < 33{,}3`, "a) Cumple las dos: puede ser laboral."),
      s(r`3 \cdot 22 = 66\,\% > 50\,\%;\quad 34 > 33{,}3`, "b) Los trabajadores tienen la mayoría, pero el inversor pasa del tercio: no puede."),
      s(r`5 \cdot 10 = 50\,\%\ \text{no es más de la mitad}`, "c) Nadie pasa del tercio, pero la mitad justa no es mayoría: no puede."),
    ],
    answer: "a) Sí; b) no, un socio pasa de un tercio; c) no, no hay mayoría de los trabajadores",
  },
  {
    title: "¿Junta, consejo o directivos?",
    level: "medio",
    lesson: 5,
    kind: ELEGIR,
    statement: "En una SA grande, di quién se ocupa de cada asunto: a) aprobar las cuentas del año; b) contratar a un comercial; c) vigilar al director general y fijar su sueldo; d) fusionarse con otra empresa; e) nombrar a los consejeros.",
    steps: [
      s(renglones("a); d); e): junta general"), "Buscamos lo que afecta a la propiedad: cuentas, fusiones y elegir a quien los representa."),
      s(renglones("c): consejo de administración"), "Vigilar a los directivos es la razón de ser del consejo."),
      s(renglones("b): directivos"), "Lo que queda es gestión diaria, y ahí no entran ni la junta ni el consejo."),
    ],
    answer: "Junta: a), d) y e); consejo: c); directivos: b)",
  },
];

export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => (e.steps.some((p) => p.fig) ? TamanoFigure : null));

export default function TiposEmpresaEjercicios() {
  return <ExerciseNotebook id="emp2-ejercicios" title="La empresa y sus tipos" level="Empresa; Tema 2" exercises={EXERCISES} figures={FIGURES} />;
}
