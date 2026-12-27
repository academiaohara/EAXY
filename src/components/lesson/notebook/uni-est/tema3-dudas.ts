import type { NotebookDoubt } from "../tutor";

/** Estadística; Tema 3: dudas de las lecciones, una lista por hoja. */
type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const C01_DOUBTS: Pages = [
  [d("contar", "¿Cómo sé si es discreta?", "Mira si los valores se pueden enumerar uno a uno.", "Un número de averías, sí. Un tiempo o una longitud admiten cualquier decimal: son continuas.")],
  [
    d("media-rara", "¿Cómo va a haber 1,6 averías?", "Ningún día hay 1,6. Es el promedio de muchos días.", "En 100 días se esperan unas 160 averías. Al repartirlas, tocan 1,6 por día."),
    d("cuadrado", "¿E(X²) es lo mismo que la media al cuadrado?", "No. En E(X²) se eleva cada valor y luego se promedia.", "Aquí E(X²) vale 3,4 y la media al cuadrado, 2,56. Su diferencia es justo la varianza."),
  ],
  [d("f-intermedio", "¿Cuánto vale F(1,5)?", "Lo mismo que F(1), porque entre 1 y 2 no hay valores.", "F acumula lo que hay hasta 1,5: las probabilidades de 0 y de 1. Vale 0,5.")],
  [d("negativa", "¿Y si la varianza sale negativa?", "Hay un error de cuentas.", "La varianza es un promedio de cuadrados: no puede ser negativa. Revisa si has restado la media sin elevarla.")],
];

export const C02_DOUBTS: Pages = [
  [
    d("cero", "Si cada valor tiene probabilidad 0, ¿cómo sale alguno?", "Cada punto no tiene anchura, pero un tramo sí.", "La probabilidad está repartida entre infinitos valores. Solo se junta algo cuando se toma un intervalo."),
    d("mayor-uno", "¿Puede f(x) valer más de 1?", "Sí. Lo que no pasa de 1 es el área.", "Una densidad de altura 2 en un tramo de anchura 0,5 tiene área 1. Es válida."),
  ],
  [d("intervalo", "¿Por qué se integra solo entre 0 y 2?", "Porque fuera de ahí la densidad vale 0.", "Los tramos con densidad 0 no aportan área. Los límites de la integral son los del intervalo del enunciado.")],
  [d("t-x", "¿Por qué aparece una t en la integral?", "Porque la x ya se usa como límite.", "La t recorre los valores desde 0 hasta x. Es solo un nombre y desaparece al integrar.")],
  [d("orden", "¿Hallo siempre la constante primero?", "Sí. Sin ella no puedes calcular nada más.", "Todas las probabilidades y la media dependen de la densidad completa.")],
  [d("pista", "¿Qué figura tengo que medir?", "Lo sombreado es un trapecio.", "Su base mide 2 y sus dos alturas son 0,25 y la que tú elijas. Piensa cuánto debe valer toda el área.")],
];

export const C03_DOUBTS: Pages = [
  [
    d("exito", "¿Por qué se llama éxito a un defecto?", "Éxito es solo lo que se cuenta.", "Si cuentas piezas defectuosas, el éxito es que salga una defectuosa, aunque sea malo."),
    d("reemplazo", "¿Y si saco piezas sin devolverlas?", "Entonces p cambia en cada extracción y no es binomial.", "Si el lote es muy grande, el cambio es mínimo y la binomial sirve como aproximación."),
  ],
  [d("exponente", "¿Por qué el exponente es n − k?", "Porque lo que no es éxito es fracaso.", "Si de 5 pruebas 2 salen bien, las otras 3 salen mal. Los exponentes siempre suman n.")],
  [d("frases", "¿«Más de 2» es lo mismo que «al menos 2»?", "No. «Más de 2» empieza en el 3.", "«Al menos 2» incluye el 2. En una discreta, ese valor cambia el resultado.")],
  [d("combinatorio", "¿Cómo calculo rápido el combinatorio?", "Simplifica los factoriales antes de multiplicar.", "Con k = 2, basta con n por n − 1, partido por 2.")],
  [d("pista", "¿Incluyo los extremos?", "Lee cada frase por separado.", "Pregúntate por cada límite: si salen exactamente esos fallos, ¿se cumple la frase?")],
];

export const C04_DOUBTS: Pages = [
  [d("igual", "¿Importa que ponga menor o menor o igual?", "No. La normal es continua.", "Un valor exacto tiene probabilidad 0, así que incluirlo no cambia el área.")],
  [d("negativo", "¿Puede salir z negativo?", "Sí, cuando el valor está por debajo de la media.", "El signo indica el lado y el número, la distancia en desviaciones.")],
  [
    d("dibujo", "¿Cómo sé si tengo que restar a 1?", "Compara lo que piden con lo que te dan.", "Si el dato es la cola izquierda y piden la derecha, resta. Un área mayor que la mitad de la campana debe pasar de 0,5."),
    d("sobra", "¿Y si el enunciado da valores que no uso?", "Es normal: sobran a propósito.", "Tipifica primero y busca después el dato que corresponde a tu z."),
  ],
  [d("sin-dato", "¿Y si mi z no aparece en los datos?", "Mira si aparece con el signo contrario.", "Por simetría sirve igual. Si tampoco está, revisa la resta y la desviación.")],
  [d("pista", "¿Cómo paso de z a milímetros?", "Haz la cuenta de tipificar al revés.", "z cuenta desviaciones desde la media. Piensa cuántos milímetros son dos desviaciones.")],
];

export const C05_DOUBTS: Pages = [
  [d("b", "¿Por qué sumar b no cambia la desviación?", "Todos los valores se mueven lo mismo.", "Si a todos los sueldos se les suman 100 euros, la distancia entre ellos es la misma.")],
  [d("resta", "¿Por qué en una resta se suman las varianzas?", "Porque restar algo variable también añade variación.", "La varianza de la variable cambiada de signo es la misma, así que cuenta igual.")],
  [
    d("treinta", "¿Por qué 30?", "Es una regla práctica que se admite en el examen.", "Si las variables ya son normales, la suma es normal con cualquier número de sumandos."),
    d("discretas", "¿Vale también con variables discretas?", "Sí. Los dados lo son.", "La única condición sobre la variable de partida es que su varianza sea finita."),
  ],
  [d("total-media", "¿Cómo distingo el total de la media?", "Mira qué cantidad se compara.", "Si es la suma de todos, usa la desviación por la raíz de n. Si es el promedio por persona, divídela entre la raíz de n.")],
];

export const C06_DOUBTS: Pages = [
  [d("parametro", "¿Y si me dan λ en lugar de la media?", "Entonces úsala tal cual.", "Fíjate en la palabra: «de media 5» obliga a invertir; «de parámetro 0,5» no.")],
  [d("signo", "¿Por qué va antes la exponencial de a?", "Porque a es menor y deja más área a su derecha.", "Si las restas al revés, la probabilidad sale negativa.")],
  [d("memoria", "¿De verdad no influye lo que ya he esperado?", "En este modelo, no.", "Por eso sirve para llamadas o averías al azar, pero no para piezas que se desgastan.")],
  [d("logaritmo", "¿Por qué queda un signo menos delante?", "Porque el exponente es negativo.", "El logaritmo de un número menor que 1 también es negativo. Los dos signos se compensan y t sale positivo.")],
  [d("pista", "¿Tengo que usar la calculadora?", "No. Compara exponentes.", "La cola es e elevado a menos t partido por la media. Iguala ese exponente al del dato.")],
];

export const C07_DOUBTS: Pages = [
  [d("distinguir", "¿Cómo sé cuál toca?", "Mira qué se mide.", "Si la respuesta es un tiempo, exponencial. Si es un número entero de sucesos, Poisson.")],
  [d("binomial", "¿En qué se diferencia de la binomial?", "En la Poisson no hay un máximo.", "La binomial cuenta éxitos en n pruebas fijas. La Poisson cuenta sucesos en un tiempo o una superficie, sin tope.")],
  [d("lambda", "¿Es la misma λ de la exponencial?", "Solo si el intervalo dura una unidad de tiempo.", "La λ de la exponencial es el ritmo por minuto. La de Poisson es ese ritmo por los minutos del intervalo.")],
  [d("cero", "¿Cuánto vale con k = 0?", "Queda solo la exponencial.", "Un número elevado a 0 vale 1 y el factorial de 0 también vale 1.")],
  [d("pista", "¿Por dónde empiezo?", "Por la media: cuenta avisos esperados.", "Después escribe qué valores no cumplen «al menos 3». Esos son los que se restan.")],
];

export const C08_DOUBTS: Pages = [
  [d("escala", "¿λ es la media?", "Solo con k = 1.", "En general es la escala: al llegar a ese tiempo ya ha fallado el 63 % de las piezas, sea cual sea k.")],
  [d("parentesis", "¿Qué fallo hay al teclearlo?", "Elevar solo t, sin dividir antes.", "Escribe el cociente entre paréntesis, eleva y cambia el signo al final.")],
  [d("probabilidad", "¿La tasa de fallo es una probabilidad?", "No. Es un riesgo por unidad de tiempo.", "Puede pasar de 1 si se cambia la unidad. Lo que importa aquí es si sube o baja.")],
  [d("solo-k", "¿Hace falta calcular h para saber si se desgasta?", "No. Basta con k.", "Si el enunciado pide justificarlo, di que el exponente k − 1 es positivo y por eso h crece.")],
];
