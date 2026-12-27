"use client";

import { Hoja, T, CAL } from "../../uni-emp/dibujo";
import { CicloFigure } from "../../uni-emp/F04Producto";
import { Mapa, Marca } from "../../uni-emp/tema6-piezas";
import { renglones } from "../../uni-emp/tema6";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";

/**
 * University; Empresa; Tema 6 Marketing: casos cortos, verdadero o falso y cuentas de cuota, segmento, muestra y precio.
 * Los que llevan `source` son del examen final, redactados de nuevo. Dudas en `src/lib/tutor/dudas/uni-emp6.ts`.
 */

const r = String.raw;
const s = (tex: string, say: string): ExerciseStep => ({ tex, say });

const VF = "Verdadero o falso";
const CASOS = "Casos para razonar";
const CUENTAS = "Con cuentas";
const EXAMEN = "Examen final";

export const EXERCISES: ExerciseSpec[] = [
  // ── Verdadero o falso ───────────────────────────────────────────────────
  {
    title: "Marketing, ventas y publicidad",
    level: "basico",
    lesson: 1,
    kind: VF,
    statement: "Verdadero o falso, y por qué: a) marketing y ventas son dos nombres de lo mismo; b) la publicidad forma parte del marketing; c) el marketing empieza cuando el producto ya está fabricado; d) el marketing estratégico va antes que el operativo.",
    steps: [
      s(renglones("ventas: el vendedor", "marketing: el comprador"), "a) Falso: el marketing incluye las ventas, pero empieza antes y acaba después."),
      s(renglones("mix: producto; precio; distribución; comunicación", "comunicación: publicidad y otras"), "b) Verdadero: es una herramienta de una de las cuatro políticas."),
      s(renglones("necesidad; producto; venta; posventa"), "c) Falso: empieza al averiguar qué necesita el cliente."),
      s(renglones("analizar; después decidir"), "d) Verdadero: sin conocer el mercado no se puede elegir bien el mix."),
    ],
    answer: "a) F; b) V; c) F; d) V",
  },
  {
    title: "Cuatro frases sobre comunicación",
    level: "medio",
    lesson: 7,
    kind: VF,
    source: EXAMEN,
    statement: "Verdadero o falso, y por qué: a) la publicidad es bilateral y se nota en las ventas al momento; b) las relaciones públicas son unilaterales; c) la promoción es bilateral, pero sus efectos tardan mucho; d) la fuerza de ventas es bilateral y busca la venta inmediata informando directamente al cliente.",
    steps: [
      s(renglones("publicidad: un sentido; largo plazo"), "a) Falso en las dos cosas: el público no contesta, y lo que cambia es su actitud, poco a poco."),
      s(renglones("relaciones públicas: dos sentidos"), "b) Falso: buscan comprensión y confianza mutuas, y para eso hace falta diálogo."),
      s(renglones("promoción: un sentido; corto plazo"), "c) Falso, otra vez en las dos: el incentivo caduca para que se compre ya."),
      s(renglones("fuerza de ventas: dos sentidos; corto plazo"), "d) Verdadero: el vendedor escucha, responde y trata de cerrar la venta."),
    ],
    answer: "a) F; b) F; c) F; d) V",
  },
  // ── Casos ───────────────────────────────────────────────────────────────
  {
    title: "El lanzamiento de un patinete",
    level: "basico",
    lesson: 1,
    kind: CASOS,
    statement: "Una empresa prepara un patinete eléctrico. Di si cada tarea es de marketing estratégico u operativo, y en ese caso de qué política del mix: a) estudiar qué ofrecen los rivales; b) decidir que se pagará a plazos; c) elegir como clientes a quienes van a trabajar en patinete; d) venderlo en tiendas de bicicletas; e) patrocinar una carrera.",
    steps: [
      s(renglones("a) análisis: estratégico"), "Se estudia el mercado: aún no se decide nada del producto."),
      s(renglones("b) operativo: precio"), "La forma de cobro, al contado o a plazos, es parte de la política de precios."),
      s(renglones("c) elegir segmento: estratégico"), "Se decide a quién dirigirse, y de ahí saldrá el mix."),
      s(renglones("d) operativo: distribución"), "Es la forma de hacer llegar el producto."),
      s(renglones("e) operativo: comunicación"), "Un patrocinio es una acción de relaciones públicas."),
    ],
    answer: "Estratégico: a y c; operativo: b (precio), d (distribución) y e (comunicación)",
  },
  {
    title: "¿Es una fuente primaria?",
    level: "basico",
    lesson: 2,
    kind: CASOS,
    source: EXAMEN,
    statement: "Para un estudio de mercado se usan cuatro cosas: un artículo de una revista especializada, una encuesta a posibles clientes, una entrevista en profundidad a una experta y la observación directa en una tienda. ¿Cuál no es una fuente primaria?",
    steps: [
      s(renglones("primaria: se crea para el estudio", "secundaria: ya existía"), "Escribimos la diferencia: no es la importancia, sino quién genera el dato y para qué."),
      s(renglones("encuesta; entrevista; observación"), "Estas tres se hacen a propósito para este estudio: son primarias."),
      s(renglones("artículo: ya publicado"), "El artículo lo escribió otra persona con otro fin: es una fuente secundaria externa."),
    ],
    answer: "El artículo de la revista",
  },
  {
    title: "Entender o contar",
    level: "medio",
    lesson: 2,
    kind: CASOS,
    statement: "Un gimnasio pierde socios. Primero no sabe por qué. Después, con las razones en la mano, quiere saber qué porcentaje se va por cada una. ¿Qué estudio hace en cada momento y con qué técnica?",
    steps: [
      s(renglones("duda 1: ¿por qué?", "duda 2: ¿cuántos?"), "Separamos las dos preguntas, porque piden estudios distintos."),
      s(renglones("¿por qué?: cualitativo", "entrevista o grupo"), "Para descubrir razones que no se conocen, se escucha a pocas personas con detalle."),
      s(renglones("¿cuántos?: cuantitativo", "encuesta a una muestra"), "Para dar un porcentaje de todos los socios hace falta una muestra representativa."),
    ],
    answer: "Primero cualitativo (entrevistas o grupo); después cuantitativo (encuesta)",
  },
  {
    title: "Una encuesta mal hecha",
    level: "reto",
    lesson: 2,
    kind: CASOS,
    statement: "Un cine quiere saber por qué la gente de su ciudad va poco al cine. Pregunta un sábado a 200 personas a la salida de una sesión: «¿Verdad que nuestras salas son cómodas?». El 95 % dice que sí, y el cine concluye que a la ciudad le gustan sus salas. Busca los tres errores.",
    steps: [
      s(renglones("población: quienes van poco", "muestra: quienes ya van"), "Primer error: se ha preguntado justo a quienes no interesan. No se delimitó la población."),
      s(renglones("salida de una sesión: conveniencia"), "Segundo error: el muestreo es no probabilístico. Aunque fueran 2000 personas, no representarían a la ciudad."),
      s(renglones("¿Verdad que...?: sugiere el sí"), "Tercer error: la pregunta empuja a una respuesta. Mejor: «¿Cómo valoras las salas, de 1 a 5?»."),
    ],
    answer: "Población equivocada, muestra de conveniencia y pregunta que sugiere la respuesta",
  },
  {
    title: "Tres formas de atender el mercado",
    level: "basico",
    lesson: 3,
    kind: CASOS,
    statement: "Di qué estrategia de segmentación sigue cada empresa: a) vende la misma sal de mesa a todo el mundo; b) un banco tiene cuentas distintas para jóvenes, familias y empresas; c) una marca fabrica solo ropa de trabajo para cirujanos.",
    steps: [
      s(renglones("a) una oferta, todo el mercado"), "Indiferenciada: casi nadie nota diferencias entre sales, y separarlas costaría dinero."),
      s(renglones("b) una oferta por segmento"), "Diferenciada: atiende a varios grupos y adapta la oferta a cada uno."),
      s(renglones("c) un solo segmento"), "Concentrada: renuncia al resto para conocer muy bien a uno."),
    ],
    answer: "a) Indiferenciada; b) diferenciada; c) concentrada",
  },
  {
    title: "Una pizzería en el mapa",
    level: "medio",
    lesson: 3,
    kind: CASOS,
    datos: true,
    statement: "En un barrio hay tres pizzerías. A es barata y de poca calidad; B, cara y muy buena; C, cara y mala. Quieres abrir la cuarta. ¿Qué sitios quedan libres, cuál elegirías y qué comprobarías antes?",
    steps: [
      s(renglones("libre: calidad alta, precio medio o bajo"), "Buscamos cuadrantes sin marca: queda el de buena calidad a precio contenido."),
      s(renglones("C: precio alto, calidad baja"), "Pegarse a C no interesa: por el mismo dinero, el cliente se va a B."),
      { tex: renglones("D: precio 4, calidad 7"), say: "Nos colocamos en el hueco, lejos de A y de B.", fig: { from: 0 } },
      s(renglones("¿hay clientes?; ¿cubre el coste?"), "Falta comprobar dos cosas: que haya gente que lo quiera y que a ese precio se gane dinero."),
    ],
    answer: "Buena calidad a precio medio, si hay clientes y el precio cubre el coste",
  },
  {
    title: "¿En qué fase está?",
    level: "medio",
    lesson: 4,
    kind: CASOS,
    statement: "Un reproductor de música ha tenido estos resultados, en miles de euros. Año 1: ventas 20, beneficio −15. Año 3: ventas 140, beneficio 30. Año 6: ventas 310, beneficio 62. Año 7: ventas 312, beneficio 60. Año 10: ventas 120, beneficio 8. ¿En qué fase estaba en cada año?",
    steps: [
      s(renglones("año 1: 20; -15"), "Vende poco y pierde dinero: introducción."),
      s(r`\frac{140}{20} = 7`, "En dos años las ventas se multiplican por 7 y ya hay beneficio: crecimiento."),
      s(r`312 - 310 = 2`, "Entre los años 6 y 7 las ventas casi no cambian y el beneficio deja de subir: madurez."),
      { tex: r`120 < 312`, say: "Las ventas han caído a menos de la mitad y el beneficio casi desaparece: declive.", fig: { from: 0 } },
    ],
    answer: "1: introducción; 3: crecimiento; 6 y 7: madurez; 10: declive",
  },
  {
    title: "Seis precios, seis estrategias",
    level: "basico",
    lesson: 5,
    kind: CASOS,
    statement: "Pon nombre a cada estrategia de precios: a) una consola nueva sale a 700 € y al año baja a 450 €; b) una red de gimnasios abre a 10 € al mes para llenarse; c) la cafetera cuesta poco y sus cápsulas, mucho; d) el pollo asado, casi a precio de coste, está al fondo del supermercado; e) hamburguesa, patatas y bebida cuestan menos juntas; f) el tren es más barato a las 6 de la mañana.",
    steps: [
      s(renglones("a) alto y después baja", "b) bajo para entrar"), "Son productos nuevos: descremación el primero y penetración el segundo."),
      s(renglones("c) complemento necesario y caro"), "Precio cautivo: comprada la cafetera, hay que seguir comprando cápsulas."),
      s(renglones("d) gancho: compras más cosas"), "Líder en pérdidas: por el camino se llena el carro."),
      s(renglones("e) todo junto, más barato"), "Precio paquete."),
      s(renglones("f) distinto según el momento"), "Discriminación de precios: el mismo viaje, a otra hora y a otro precio."),
    ],
    answer: "a) Descremación; b) penetración; c) cautivo; d) líder en pérdidas; e) paquete; f) discriminación",
  },
  {
    title: "Recargar el móvil en cualquier sitio",
    level: "basico",
    lesson: 6,
    kind: CASOS,
    source: EXAMEN,
    statement: "Una operadora permite recargar sus móviles de prepago en muchísimos puntos de venta: tiendas propias, quioscos, supermercados… a) ¿Qué estrategia de distribución sigue? b) ¿El canal es directo o indirecto?",
    steps: [
      s(renglones("todos; algunos; uno por zona"), "a) Recordamos las tres coberturas: lo que las separa es el número de puntos de venta."),
      s(renglones("todos los posibles: intensiva"), "Aquí se busca estar en todas partes, porque quien se queda sin saldo recarga en el sitio más cercano."),
      s(renglones("tienda propia: directo", "quiosco; supermercado: indirecto"), "b) Usa los dos a la vez: es una cosa distinta de la cobertura."),
    ],
    answer: "a) Intensiva; b) los dos: directo en sus tiendas e indirecto en las demás",
  },
  {
    title: "Un refresco y una prensa hidráulica",
    level: "reto",
    lesson: 7,
    kind: CASOS,
    statement: "Compara cómo se comercializan un refresco, que compran millones de personas, y una prensa hidráulica de 200 000 €, que compran unas pocas fábricas. Elige para cada uno el canal y la herramienta principal de comunicación.",
    steps: [
      s(renglones("refresco: muchos y repartidos", "prensa: pocos y concentrados"), "Miramos a los clientes: uno es un mercado de consumo y el otro, industrial."),
      s(renglones("refresco: compra sencilla", "prensa: compra compleja"), "La prensa se estudia durante meses, y la deciden varias personas."),
      s(renglones("refresco: canal largo", "prensa: canal directo"), "Para llegar a miles de bares hacen falta mayoristas. A diez fábricas se va en persona."),
      s(renglones("refresco: publicidad masiva", "prensa: fuerza de ventas"), "Quien gasta 200 000 € quiere preguntar. Un comercial con conocimientos técnicos responde y ofrece montaje y garantía."),
    ],
    answer: "Refresco: canal largo y publicidad; prensa: canal directo y fuerza de ventas",
  },
  // ── Con cuentas ─────────────────────────────────────────────────────────
  {
    title: "Una muestra estratificada",
    level: "medio",
    lesson: 2,
    kind: CUENTAS,
    statement: "Un campus tiene 2000 estudiantes: 1200 de grado, 600 de máster y 200 de doctorado. Se va a encuestar a 100 con un muestreo estratificado proporcional. ¿Cuántos se eligen de cada grupo?",
    steps: [
      s(r`f = \frac{n}{N} = \frac{100}{2000} = 0{,}05`, "Calculamos qué parte de la población entra en la muestra: el 5 %."),
      s(r`n_1 = N_1 \cdot f = 1200 \cdot 0{,}05 = 60`, "Aplicamos esa parte a los de grado."),
      s(r`n_2 = N_2 \cdot f = 600 \cdot 0{,}05 = 30`, "Lo mismo con los de máster."),
      s(r`n_3 = N_3 \cdot f = 200 \cdot 0{,}05 = 10`, "Y con los de doctorado."),
      s(r`60 + 30 + 10 = 100`, "Comprobamos que suman la muestra. Dentro de cada grupo se elige por sorteo."),
    ],
    answer: "60 de grado, 30 de máster y 10 de doctorado",
  },
  {
    title: "¿Cuánto vale un segmento?",
    level: "medio",
    lesson: 3,
    kind: CUENTAS,
    statement: "Una ciudad tiene 240 000 habitantes. El 35 % tiene entre 18 y 40 años, y de ellos el 20 % va en bici a diario. Cada uno gasta 90 € al año en accesorios. a) ¿Cuántas personas forman el segmento? b) ¿Cuánto vale al año? c) Si una tienda espera el 5 % de cuota, ¿cuánto venderá?",
    steps: [
      s(r`J = N \cdot 0{,}35 = 240\,000 \cdot 0{,}35 = 84\,000`, "a) Aplicamos el primer filtro, la edad."),
      s(r`S = J \cdot 0{,}20 = 84\,000 \cdot 0{,}20 = 16\,800`, "Aplicamos el segundo filtro sobre el resultado, no sobre toda la ciudad."),
      s(r`M = S \cdot g = 16\,800 \cdot 90 = 1\,512\,000 \text{ €}`, "b) Multiplicamos por el gasto medio de cada persona."),
      s(r`V = M \cdot 0{,}05 = 1\,512\,000 \cdot 0{,}05 = 75\,600 \text{ €}`, "c) Tomamos el 5 % del mercado."),
    ],
    answer: "a) 16 800 personas; b) 1 512 000 €; c) 75 600 €",
  },
  {
    title: "Vender más y perder cuota",
    level: "medio",
    lesson: 3,
    kind: CUENTAS,
    statement: "Una marca de zapatillas vendió 450 000 € en un mercado de 3 000 000 €. Al año siguiente vende 495 000 €, y el mercado sube a 3 600 000 €. a) Calcula su cuota de cada año. b) ¿Le va mejor o peor?",
    steps: [
      s(r`c_1 = \frac{V_1}{M_1} \cdot 100 = \frac{450\,000}{3\,000\,000} \cdot 100 = 15\,\%`, "a) Dividimos las ventas de la empresa entre las de todo el mercado."),
      s(r`c_2 = \frac{V_2}{M_2} \cdot 100 = \frac{495\,000}{3\,600\,000} \cdot 100 = 13{,}75\,\%`, "Repetimos con los datos del segundo año."),
      s(r`\frac{V_2 - V_1}{V_1} \cdot 100 = \frac{45\,000}{450\,000} \cdot 100 = 10\,\%`, "b) Calculamos cuánto han crecido sus ventas."),
      s(r`\frac{M_2 - M_1}{M_1} \cdot 100 = \frac{600\,000}{3\,000\,000} \cdot 100 = 20\,\%`, "El mercado ha crecido el doble: los rivales se han llevado más parte."),
    ],
    answer: "a) 15 % y 13,75 %; b) vende más, pero pierde posición frente a sus rivales",
  },
  {
    title: "Amplitud y profundidad de una gama",
    level: "basico",
    lesson: 4,
    kind: CUENTAS,
    statement: "Una empresa de limpieza vende 4 detergentes, 2 suavizantes y 3 lavavajillas. a) ¿Qué amplitud tiene su gama? b) ¿Qué profundidad tiene cada línea y cuál es la media? c) Si lanza un limpiacristales, ¿qué cambia?",
    steps: [
      s(renglones("detergentes; suavizantes; lavavajillas"), "a) Contamos las líneas: son 3, y esa es la amplitud."),
      s(r`4;\quad 2;\quad 3`, "b) La profundidad se mira línea por línea: es el número de productos de cada una."),
      s(r`\frac{4 + 2 + 3}{3} = \frac{9}{3} = 3`, "Dividimos el total de productos entre las líneas."),
      s(renglones("línea nueva: limpiacristales"), "c) No encaja en ninguna línea: abre otra, y la amplitud pasa de 3 a 4."),
    ],
    answer: "a) 3 líneas; b) 4, 2 y 3; media, 3; c) la amplitud pasa a 4",
  },
  {
    title: "El precio desde el coste",
    level: "medio",
    lesson: 5,
    kind: CUENTAS,
    statement: "Fabricar lámparas tiene 60 000 € de costes fijos y 8 € de coste variable por unidad. Se harán 10 000. a) Calcula el coste unitario. b) ¿Qué precio da un margen del 25 % sobre el coste? c) ¿Qué porcentaje del precio es esa ganancia? d) La competencia vende a 18 € y el cliente no pasa de 20 €. ¿Vale el precio?",
    steps: [
      s(r`C_u = \frac{CF}{Q} + CV_u = \frac{60\,000}{10\,000} + 8 = 14 \text{ €}`, "a) Repartimos los costes fijos y sumamos el variable."),
      s(r`P = C_u \cdot (1 + m) = 14 \cdot 1{,}25 = 17{,}50 \text{ €}`, "b) Añadimos el margen sobre el coste."),
      s(r`\frac{P - C_u}{P} \cdot 100 = \frac{3{,}50}{17{,}50} \cdot 100 = 20\,\%`, "c) Ahora dividimos la ganancia entre el precio."),
      s(r`14 < 17{,}50 < 18 < 20`, "d) Está por encima del coste, por debajo de la competencia y por debajo de lo que acepta el cliente."),
    ],
    answer: "a) 14 €; b) 17,50 €; c) el 20 %; d) sí",
  },
  {
    title: "La impresora que se vende perdiendo",
    level: "medio",
    lesson: 5,
    kind: CUENTAS,
    statement: "Una impresora cuesta 50 € de fabricar y se vende a 40 €. Cada cartucho cuesta 5 € y se vende a 25 €. Un cliente medio compra 6 cartuchos. a) ¿Cuánto se gana con cada cliente? b) ¿Con cuántos cartuchos se empieza a ganar? c) ¿Qué estrategia es?",
    steps: [
      s(r`B_i = P_i - C_i = 40 - 50 = -10 \text{ €}`, "a) Con la impresora se pierde dinero."),
      s(r`B_c = P_c - C_c = 25 - 5 = 20 \text{ €}`, "Con cada cartucho se gana."),
      s(r`B = B_i + 6 \cdot B_c = -10 + 6 \cdot 20 = 110 \text{ €}`, "Sumamos la impresora y los seis cartuchos."),
      s(r`-10 + 20 = 10 > 0`, "b) Con el primer cartucho ya se recupera la pérdida."),
      s(renglones("principal barato; complemento caro"), "c) Es un precio cautivo: sin cartuchos, la impresora no sirve."),
    ],
    answer: "a) 110 €; b) con el primero; c) precio cautivo",
  },
  {
    title: "Lo que añade cada intermediario",
    level: "reto",
    lesson: 6,
    kind: CUENTAS,
    statement: "Un fabricante vende cada taza a 10 € a un mayorista. Este le suma un 20 % y se la vende a la tienda, que suma un 50 %. a) ¿Cuánto paga el cliente? b) El fabricante piensa venderla en su web a 16 €, con 3 € de envío a su cargo. ¿Quién sale ganando? c) ¿Qué riesgo tiene?",
    steps: [
      s(r`P_m = P_f \cdot 1{,}20 = 10 \cdot 1{,}20 = 12 \text{ €}`, "a) Calculamos lo que paga la tienda al mayorista."),
      s(r`P_t = P_m \cdot 1{,}50 = 12 \cdot 1{,}50 = 18 \text{ €}`, "El 50 % se aplica a lo que ha pagado la tienda, 12 €, no a los 10 € iniciales."),
      s(r`I = P_w - E = 16 - 3 = 13 \text{ €}`, "b) En la web, al fabricante le quedan 13 € en vez de 10 €."),
      s(r`18 - 16 = 2 \text{ €}`, "Y el cliente se ahorra 2 €. Ganan los dos."),
      s(renglones("almacén; pagos; devoluciones; tiendas enfadadas"), "c) El trabajo de los intermediarios no desaparece: lo hace el fabricante. Además, las tiendas pueden dejar de vender su marca."),
    ],
    answer: "a) 18 €; b) el fabricante gana 3 € más y el cliente ahorra 2 €; c) asume tareas nuevas y compite con sus tiendas",
  },
];

/** Las tres pizzerías del mapa y, al resolver, la cuarta en su hueco. */
function PizzeriasFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Mapa de precio y calidad con las pizzerías A, B y C">
      <Mapa rivales={[{ n: "A", p: 2, c: 2 }, { n: "B", p: 8, c: 8 }, { n: "C", p: 8, c: 3 }]}>
        {beat >= 3 && <Marca n="D" p={4} c={7} color={CAL.ok} />}
        {beat >= 3 && <T x={178} y={76} size={19} bold color={CAL.ok}>hueco</T>}
      </Mapa>
    </Hoja>
  );
}

const FaseFigure: ExerciseFigure = () => <CicloFigure beat={2} />;

export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => (e.title === "Una pizzería en el mapa" ? PizzeriasFigure : e.title === "¿En qué fase está?" ? FaseFigure : null));

export default function MarketingEjercicios() {
  return <ExerciseNotebook id="emp6-ejercicios" title="Marketing" level="Empresa; Tema 6" exercises={EXERCISES} figures={FIGURES} />;
}
