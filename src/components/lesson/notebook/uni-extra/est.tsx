"use client";

import { CAL } from "../uni-calc/dibujo";
import { T } from "../uni-myt/dibujo";
import { Cajas, G, Libre, Tabla } from "./kit";
import type { LeccionExtra } from "./tipos";

/** Estadística: lo que el plan inicial dejaba fuera. */

const r = String.raw;
const L = "Estadística; Tema ";
const normal = (m: number, s: number) => (x: number) => Math.exp(-((x - m) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));

const Barras = ({ h, etiquetas, label }: { h: number[]; etiquetas: string[]; label: string }) => {
  const max = Math.max(...h, 1);
  return (
    <Libre label={label}>
      {h.map((v, i) => (
        <g key={i}>
          <rect x={70 + i * 85} y={260 - (v / max) * 200} width={85} height={(v / max) * 200} fill={CAL.fTint} stroke={CAL.f} strokeWidth={2.5} />
          <T x={112 + i * 85} y={250 - (v / max) * 200} size={16} bold>{String(v)}</T>
          <T x={112 + i * 85} y={285} size={14}>{etiquetas[i]!}</T>
        </g>
      ))}
      <line x1={50} y1={260} x2={430} y2={260} stroke={CAL.ink} strokeWidth={2.5} />
    </Libre>
  );
};

const Dos = ({ beat }: { beat: number }) => (
  <G label="Distribución bajo H0 y bajo la alternativa, separadas por el valor crítico" vista={{ xMin: -4, xMax: 7, yMin: -0.05, yMax: 0.5 }} x="estadístico" y="f"
    f={[normal(0, 1), normal(3, 1)].slice(0, beat >= 1 ? 2 : 1)} segs={[[1.645, 0, 1.645, 0.45]]} pts={[[1.645, 0.45, "crítico"]]} />
);

export const EST: Record<string, LeccionExtra> = {
  "est1-07": {
    id: "est1-07", title: "Intervalos e histograma", level: L + "1",
    hojas: [
      { titulo: "Agrupar los datos", eyebrow: "clases", textos: [["Con muchos datos distintos se agrupan en intervalos."], ["Un número orientativo de clases:", r`k \approx \sqrt{n}`], ["Todos los intervalos son del tipo [a, b), para que cada dato caiga en uno."]], fig: (b) => <Tabla label="Tabla de frecuencias por intervalos" cabecera={["intervalo", "n", "marca"]} filas={[["[0, 10)", "4", "5"], ["[10, 20)", "9", "15"], ["[20, 30)", "5", "25"]]} beat={b} /> },
      { titulo: "El histograma", eyebrow: "rectángulos", textos: [["Las barras se tocan porque la variable es continua."], ["Si las clases tienen el mismo ancho, la altura es la frecuencia."], ["Si no, manda el área, y la altura es la densidad:", r`h_i = \dfrac{f_i}{a_i}`]], fig: (b) => <Barras label="Histograma de tres clases" h={[4, 9, 5].map((v, i) => (i <= b ? v : 0))} etiquetas={["0–10", "10–20", "20–30"]} /> },
      { titulo: "Calcular con marcas", eyebrow: "aproximar", textos: [["Cada clase se representa por su punto medio."], ["La media aproximada:", r`\bar{x} = \dfrac{\sum n_i c_i}{n}`], ["Es una aproximación: dentro de cada clase se pierde el detalle."]], fig: (b) => <Tabla label="Cálculo de la media" cabecera={["marca", "n", "n·marca"]} filas={[["5", "4", "20"], ["15", "9", "135"], ["25", "5", "125"]]} beat={b} /> },
    ],
    calculo: { titulo: "Cómo se calcula: tabla por intervalos", lead: "Te dan los datos sueltos.", caption: "Se cuenta cada dato una sola vez.", steps: [[r`R = x_{max} - x_{min}`, "Recorrido."], [r`k \approx \sqrt{n}`, "Número de clases."], [r`a \approx R / k`, "Ancho, redondeado hacia arriba."], [r`h_i = f_i / a_i`, "Altura de cada barra."]] },
    reto: { tipo: "valor", titulo: "Reto: la altura justa", lead: "La clase [20; 40) tiene 12 datos y las demás miden 10. Fija su altura en la escala de ancho 10.", min: 0, max: 14, paso: 1, inicial: 12, objetivo: 6, texto: (v) => `altura = ${v}`, fig: (v) => <Barras label="La última clase es el doble de ancha" h={[5, 8, v, v]} etiquetas={["0–10", "10–20", "20–30", "30–40"]} />, bien: "Eso es: 12 datos en el doble de ancho dan altura 6.", bajo: "El área de la barra debe representar 12 datos.", alto: "Así el área sería el doble de la que toca." },
    dudas: [["¿Cuántas clases pongo?", "Entre 5 y 15 suele ir bien.", "La raíz de n orienta."], ["¿Dónde cae el 10?", "En [10, 20).", "El extremo izquierdo entra."], ["¿Qué diferencia hay con un diagrama de barras?", "Aquí las barras se tocan.", "El eje es continuo."], ["¿Qué es la marca?", "El punto medio de la clase.", "Representa a sus datos."], ["Dame una pista", "Ancho doble, ¿qué altura?", "Piensa en el área."]],
  },
  "est2-05": {
    id: "est2-05", title: "Combinatoria", level: L + "2",
    hojas: [
      { titulo: "Multiplicar opciones", eyebrow: "regla del producto", textos: [["Si una elección tiene m opciones y otra n, hay m · n."], ["3 camisas y 2 pantalones dan 6 conjuntos."], ["Se encadenan tantas como haga falta."]], fig: (b) => <Cajas label="Árbol de elecciones" items={["3 camisas", "× 2 pantalones", "= 6 conjuntos"]} beat={b} /> },
      { titulo: "Importa el orden", eyebrow: "variaciones y permutaciones", textos: [["Permutar n objetos:", r`P_n = n!`], ["Elegir y ordenar k de n:", r`V_{n,k} = \dfrac{n!}{(n-k)!}`], ["Con repetición son:", r`n^k`]], fig: (b) => <Tabla label="Ejemplos con orden" cabecera={["caso", "cuenta", "total"]} filas={[["ordenar 4 libros", "4!", "24"], ["podio de 8", "8·7·6", "336"], ["PIN de 4 cifras", "10⁴", "10000"]]} beat={b} /> },
      { titulo: "No importa el orden", eyebrow: "combinaciones", textos: [["Elegir un grupo, sin puestos."], ["Se divide por las ordenaciones del grupo:", r`C_{n,k} = \binom{n}{k} = \dfrac{n!}{k!\,(n-k)!}`], ["Es el número que aparece en la binomial."]], fig: (b) => <Tabla label="Comisiones de 2 entre 4 personas" cabecera={["", "", ""]} filas={[["AB", "AC", "AD"], ["BC", "BD", "CD"]]} beat={b} /> },
    ],
    calculo: { titulo: "Cómo se decide", lead: "Dos preguntas.", caption: "Después se aplica la fórmula.", steps: [[r`\text{¿entran todos?}`, "Si solo se ordenan todos, factorial."], [r`\text{¿importa el orden?}`, "Sí: variaciones. No: combinaciones."], [r`\text{¿se repite?}`, "Con repetición y orden, n elevado a k."]] },
    reto: { tipo: "elegir", titulo: "Reto: qué se usa", lead: "Elige el recuento de cada situación.", opciones: ["permutación", "variación", "combinación"], filas: [["Ordenar 5 carpetas", 0, "Entran todas y se ordenan."], ["Presidente y secretaria entre 10", 1, "Los dos puestos son distintos."], ["3 piezas para inspeccionar de 20", 2, "Da igual el orden."]], bien: "Eso es: entran todos, hay puestos o es un grupo." },
    dudas: [["¿Cuánto es 0!?", "Vale 1.", "Hay una forma de no ordenar nada."], ["¿Por qué divido por k!?", "Cada grupo se ha contado k! veces.", "Una por cada orden."], ["¿Cómo sé si importa?", "Intercambia dos elegidos.", "Si cambia el resultado, importa."], ["¿Y con letras repetidas?", "Se divide por el factorial de cada grupo repetido.", "Son iguales entre sí."], ["Dame una pista", "Mira si hay cargos distintos.", "O si entran todos."]],
  },
  "est2-06": {
    id: "est2-06", title: "Axiomas y regla de Laplace", level: L + "2",
    hojas: [
      { titulo: "Las tres reglas", eyebrow: "axiomas", textos: [["La probabilidad nunca es negativa."], ["El suceso seguro vale 1."], ["Si A y B no pueden ocurrir a la vez:", r`P(A \cup B) = P(A) + P(B)`]], fig: (b) => <Cajas label="Los tres axiomas" items={["P(A) ≥ 0", "P(Ω) = 1", "disjuntos: se suman"]} beat={b} /> },
      { titulo: "Lo que se deduce", eyebrow: "consecuencias", textos: [["El complementario:", r`P(\bar{A}) = 1 - P(A)`], ["El imposible vale 0."], ["En general, se resta lo contado dos veces:", r`P(A \cup B) = P(A) + P(B) - P(A \cap B)`]], fig: (b) => <Libre label="Dos sucesos que se solapan"><circle cx={190} cy={160} r={90} fill={b >= 0 ? CAL.fTint : "none"} stroke={CAL.f} strokeWidth={3} /><circle cx={290} cy={160} r={90} fill="none" stroke={CAL.g} strokeWidth={3} /><T x={150} y={165} size={22} bold>A</T><T x={330} y={165} size={22} bold>B</T>{b >= 2 && <T x={240} y={165} size={15} bold>A∩B</T>}</Libre> },
      { titulo: "Laplace", eyebrow: "casos igualmente probables", textos: [["Si todos los resultados son equiprobables:", r`P(A) = \dfrac{\text{favorables}}{\text{posibles}}`], ["Se cuentan con combinatoria."], ["No vale si unos resultados son más probables que otros."]], fig: (b) => <Tabla label="Suma de dos dados" cabecera={["suma", "casos", "P"]} filas={[["2", "1", "1/36"], ["7", "6", "6/36"], ["12", "1", "1/36"]]} beat={b} /> },
    ],
    calculo: { titulo: "Cómo se calcula: con Laplace", lead: "Experimento con casos equiprobables.", caption: "Cuenta arriba y abajo del mismo modo.", steps: [[r`N = |\Omega|`, "Casos posibles."], [r`N_A = |A|`, "Casos favorables."], [r`P(A) = \dfrac{N_A}{N}`, "Cociente."]] },
    reto: { tipo: "valor", titulo: "Reto: suma 7", lead: "Se tiran dos dados. ¿Cuántos casos de 36 suman 7?", min: 1, max: 12, paso: 1, inicial: 1, objetivo: 6, texto: (v) => `${v} casos`, fig: (v) => <Libre label="Los casos marcados entre los 36">{Array.from({ length: 36 }, (_, i) => <rect key={i} x={140 + (i % 6) * 34} y={55 + Math.floor(i / 6) * 34} width={30} height={30} fill={(i % 6) + Math.floor(i / 6) === 5 && i % 6 < v ? CAL.badTint : "none"} stroke={CAL.ink} strokeWidth={1.5} />)}<T x={240} y={290} size={18} bold>{v} de 36</T></Libre>, bien: "Eso es: seis casos, P = 1/6.", bajo: "Faltan parejas.", alto: "No hay tantas parejas que sumen 7." },
    dudas: [["¿Los sucesos disjuntos son independientes?", "No: si ocurre uno, el otro no.", "Son cosas distintas."], ["¿Puede una probabilidad pasar de 1?", "Nunca.", "Si sale, hay un error."], ["¿Por qué 36 y no 21?", "Los dados son distinguibles.", "Así los casos son equiprobables."], ["¿Cuándo uso el complementario?", "Con «al menos uno».", "Es más corto."], ["Dame una pista", "Empieza por (1, 6).", "Y avanza."]],
  },
  "est3-09": {
    id: "est3-09", title: "Gamma, reproductividad y demostraciones", level: L + "3",
    hojas: [
      { titulo: "La distribución gamma", eyebrow: "esperar varios sucesos", textos: [["Es el tiempo hasta el suceso número k."], ["Con tasa λ:", r`E(T) = \dfrac{k}{\lambda}; \quad V(T) = \dfrac{k}{\lambda^2}`], ["Con k = 1 es la exponencial."]], fig: (b) => <G label="Gamma con k igual a 1, 2 y 3" vista={{ xMin: -0.5, xMax: 9, yMin: -0.1, yMax: 1.1 }} x="t" y="f" f={[(t: number) => (t < 0 ? 0 : Math.exp(-t)), (t: number) => (t < 0 ? 0 : t * Math.exp(-t)), (t: number) => (t < 0 ? 0 : (t * t * Math.exp(-t)) / 2)].slice(0, b + 1).map((g) => [g, 0, 9] as [(t: number) => number, number, number])} /> },
      { titulo: "Reproductividad", eyebrow: "sumar independientes", textos: [["Algunas familias no cambian al sumar variables independientes."], ["Poisson suma sus medias:", r`X + Y \sim P(\lambda_1 + \lambda_2)`], ["La normal suma medias y varianzas."]], fig: (b) => <Tabla label="Familias reproductivas" cabecera={["familia", "suma"]} filas={[["binomial (mismo p)", "B(n₁+n₂, p)"], ["Poisson", "P(λ₁+λ₂)"], ["normal", "N(μ₁+μ₂, …)"]]} beat={b} /> },
      { titulo: "Una demostración típica", eyebrow: "media y varianza", textos: [["Para Y = aX + b se usa la linealidad:", r`E(aX + b) = a E(X) + b`], ["La varianza mide desviaciones, así que b desaparece:", r`V(aX + b) = a^2 V(X)`], ["Y para la media muestral:", r`V(\bar{X}) = \dfrac{1}{n^2} \sum V(X_i) = \dfrac{\sigma^2}{n}`]], fig: (b) => <Cajas label="Pasos de la demostración de la media muestral" items={["sacar 1/n²", "sumar n varianzas iguales", "queda σ²/n"]} beat={b} /> },
    ],
    calculo: { titulo: "Cómo se calcula: gamma", lead: "Te dan k y λ.", caption: "Con k entero es la suma de k exponenciales.", steps: [[r`E = k / \lambda`, "Media."], [r`V = k / \lambda^2`, "Varianza."], [r`P(T > t) = P(N_t < k)`, "Se pasa a una Poisson de media λt."]] },
    reto: { tipo: "elegir", titulo: "Reto: qué sale al sumar", lead: "X e Y son independientes. Elige la familia de X + Y.", opciones: ["Poisson", "normal", "gamma"], filas: [["Dos Poisson", 0, "Se suman las medias."], ["Dos normales", 1, "Se suman medias y varianzas."], ["Dos exponenciales de igual λ", 2, "Es esperar dos sucesos."]], bien: "Eso es: la suma de exponenciales es una gamma." },
    dudas: [["¿La exponencial es reproductiva?", "No: la suma es gamma.", "Deja de ser exponencial."], ["¿Las varianzas siempre se suman?", "Con independencia.", "Si no, hay covarianza."], ["¿Y X − Y?", "Restan las medias y suman las varianzas.", "El signo se eleva al cuadrado."], ["¿Qué es λt?", "El número medio de sucesos en t.", "Sirve para la Poisson."], ["Dame una pista", "Mira la tabla de familias.", "La tercera es la de esperas."]],
  },
  "est4-07": {
    id: "est4-07", title: "Intervalo para la varianza", level: L + "4",
    hojas: [
      { titulo: "La ji al cuadrado", eyebrow: "estadístico", textos: [["Con población normal:", r`\dfrac{(n-1) s^2}{\sigma^2} \sim \chi^2_{n-1}`], ["La distribución no es simétrica."], ["Por eso se necesitan dos valores distintos de tabla."]], fig: (b) => <G label="Densidad ji cuadrado con los dos valores críticos" vista={{ xMin: -1, xMax: 24, yMin: -0.01, yMax: 0.13 }} x="χ²" y="f" f={[[(x) => (x ** 3 * Math.exp(-x / 2)) / 96, 0, 24]]} segs={b >= 2 ? [[2.73, 0, 2.73, 0.12], [15.5, 0, 15.5, 0.12]] : []} /> },
      { titulo: "Despejar σ²", eyebrow: "el intervalo", textos: [["Se acota el estadístico entre los dos valores."], ["Al despejar se invierten:", r`\dfrac{(n-1) s^2}{\chi^2_{der}} \le \sigma^2 \le \dfrac{(n-1) s^2}{\chi^2_{izq}}`], ["Para σ se toman las raíces."]], fig: (b) => <Cajas label="Qué valor va en cada extremo" items={["extremo inferior: valor grande", "extremo superior: valor pequeño", "σ: raíz de ambos"]} beat={b} /> },
      { titulo: "Ojo con la normalidad", eyebrow: "condición", textos: [["Este intervalo es muy sensible a que la población no sea normal."], ["Se comprueba antes, por ejemplo con Shapiro-Wilk."], ["El intervalo no es simétrico respecto de s²."]], fig: (b) => <Tabla label="Ejemplo con n = 9 y s² = 4" cabecera={["", "χ²", "σ²"]} filas={[["inferior", "17,53", "1,83"], ["superior", "2,18", "14,68"]]} beat={b} /> },
    ],
    calculo: { titulo: "Cómo se calcula: IC de σ²", lead: "Te dan n, s² y la tabla.", caption: "Los grados de libertad son n − 1.", steps: [[r`g = n - 1`, "Grados de libertad."], [r`\chi^2_{1-\alpha/2}; \ \chi^2_{\alpha/2}`, "Los dos valores."], [r`\left( \dfrac{g s^2}{\chi^2_{1-\alpha/2}}, \ \dfrac{g s^2}{\chi^2_{\alpha/2}} \right)`, "Intervalo."]] },
    reto: { tipo: "valor", titulo: "Reto: el extremo inferior", lead: "n = 11, s² = 8 y valor grande 20. Fija el extremo inferior.", min: 1, max: 10, paso: 1, inicial: 8, objetivo: 4, texto: (v) => `inferior = ${v}`, fig: (v) => <G label="Intervalo sobre la recta" vista={{ xMin: 0, xMax: 26, yMin: -1, yMax: 1 }} x="σ²" y="" segs={[[v, 0, 24, 0]]} pts={[[v, 0, "inf"], [8, 0, "s²"], [24, 0, "sup"]]} />, bien: "Eso es: 10 · 8 / 20 = 4.", bajo: "Divide (n − 1) s² entre el valor grande.", alto: "Falta dividir entre el valor de la tabla." },
    dudas: [["¿Por qué el valor grande abajo?", "Dividir entre más da menos.", "Por eso se invierten."], ["¿Es simétrico?", "No.", "La ji no lo es."], ["¿Qué pasa con μ?", "No hace falta conocerla.", "Se usa la media muestral."], ["¿Y para σ?", "Raíz de cada extremo.", "El orden se mantiene."], ["Dame una pista", "Los grados son 10.", "Multiplica por 8."]],
  },
  "est4-08": {
    id: "est4-08", title: "Propiedades de los estimadores", level: L + "4",
    hojas: [
      { titulo: "Insesgado", eyebrow: "apunta bien", textos: [["Un estimador es insesgado si acierta en promedio:", r`E(\hat{\theta}) = \theta`], ["La media muestral lo es."], ["La varianza con n − 1 también; con n no."]], fig: (b) => <Tabla label="Estimadores y sesgo" cabecera={["estimador", "¿insesgado?"]} filas={[["media muestral", "sí"], ["varianza con n−1", "sí"], ["varianza con n", "no"]]} beat={b} /> },
      { titulo: "Eficiente", eyebrow: "poca dispersión", textos: [["Entre insesgados, es mejor el de menor varianza."], ["La eficiencia relativa es el cociente de varianzas."], ["El error cuadrático medio junta las dos cosas:", r`ECM = V(\hat{\theta}) + \text{sesgo}^2`]], fig: (b) => <G label="Dos estimadores centrados con distinta dispersión" vista={{ xMin: -4, xMax: 4, yMin: -0.05, yMax: 0.9 }} x="estimación" y="f" f={[normal(0, 1.4), normal(0, 0.5)].slice(0, b >= 1 ? 2 : 1)} /> },
      { titulo: "Consistente", eyebrow: "más datos", textos: [["Al crecer n se acerca al valor verdadero."], ["Basta que el sesgo y la varianza tiendan a 0."], ["La media cumple:", r`V(\bar{X}) = \dfrac{\sigma^2}{n} \to 0`]], fig: (b) => <G label="La distribución de la media se estrecha al crecer n" vista={{ xMin: -3, xMax: 3, yMin: -0.1, yMax: 1.7 }} x="media" y="f" f={[normal(0, 1), normal(0, 0.5), normal(0, 0.25)].slice(0, b + 1)} /> },
    ],
    calculo: { titulo: "Cómo se comprueba", lead: "Te dan un estimador.", caption: "Se usa la linealidad de E.", steps: [[r`E(\hat{\theta})`, "Se calcula la esperanza."], [r`b = E(\hat{\theta}) - \theta`, "Sesgo."], [r`V(\hat{\theta})`, "Varianza."], [r`ECM = V + b^2`, "Para comparar."]] },
    reto: { tipo: "elegir", titulo: "Reto: cuál es la propiedad", lead: "Elige lo que describe cada frase.", opciones: ["insesgado", "eficiente", "consistente"], filas: [["En promedio da el valor real", 0, "Habla de la esperanza."], ["Es el que menos varía", 1, "Habla de la varianza."], ["Mejora al tomar más datos", 2, "Habla de n grande."]], bien: "Eso es: centro, dispersión y límite." },
    dudas: [["¿Por qué n − 1?", "La media muestral ya usa los datos.", "Con n se queda corta."], ["¿Un sesgado puede ser mejor?", "Sí, si su ECM es menor.", "Compensa con poca varianza."], ["¿X₁ sola es insesgada?", "Sí, pero no consistente.", "No mejora con n."], ["¿Qué es un parámetro?", "El valor de la población.", "El estimador lo aproxima."], ["Dame una pista", "Busca palabras: promedio, varía, más datos.", "Cada una señala una."]],
  },
  "est5-09": {
    id: "est5-09", title: "Potencia de un contraste", level: L + "5",
    hojas: [
      { titulo: "Los dos errores", eyebrow: "α y β", textos: [["Tipo I: rechazar H₀ cierta. Su probabilidad es α."], ["Tipo II: no rechazar H₀ falsa. Su probabilidad es β."], ["La potencia es detectar lo que de verdad pasa:", r`\pi = 1 - \beta`]], fig: (b) => <Dos beat={b} /> },
      { titulo: "Calcularla", eyebrow: "cola derecha", textos: [["Primero se halla dónde empieza el rechazo:", r`x_c = \mu_0 + z_{\alpha} \dfrac{\sigma}{\sqrt{n}}`], ["Luego la probabilidad de superarlo con la media real:", r`\pi = P \left( Z > \dfrac{x_c - \mu_1}{\sigma / \sqrt{n}} \right)`], ["Si se conoce solo σ, se usa la normal."]], fig: () => <Dos beat={1} /> },
      { titulo: "Qué la aumenta", eyebrow: "diseño", textos: [["Más tamaño de muestra."], ["Una diferencia real más grande."], ["Un α mayor, a cambio de más errores de tipo I."]], fig: (b) => <Tabla label="Cómo cambia la potencia" cabecera={["cambio", "potencia"]} filas={[["sube n", "sube"], ["sube |μ₁ − μ₀|", "sube"], ["baja α", "baja"]]} beat={b} /> },
    ],
    calculo: { titulo: "Cómo se calcula: potencia", lead: "Te dan μ₀, μ₁, σ, n y α.", caption: "Para cola izquierda se invierten las desigualdades.", steps: [[r`x_c = \mu_0 + z_{\alpha} \sigma / \sqrt{n}`, "Frontera de rechazo."], [r`z = \dfrac{x_c - \mu_1}{\sigma / \sqrt{n}}`, "Se tipifica con μ₁."], [r`\pi = P(Z > z)`, "Potencia; β = 1 − π."]] },
    reto: { tipo: "elegir", titulo: "Reto: sube o baja", lead: "Di qué le pasa a la potencia.", opciones: ["sube", "baja", "igual"], filas: [["Más muestra", 0, "La campana se estrecha."], ["α de 0,05 a 0,01", 1, "La frontera se aleja."], ["Más dispersión σ", 1, "Las campanas se solapan más."]], bien: "Eso es: todo lo que separa las campanas ayuda." },
    dudas: [["¿Qué potencia es buena?", "Se suele pedir 0,8.", "Detecta 4 de cada 5 veces."], ["¿α + β = 1?", "No.", "Se calculan con distribuciones distintas."], ["¿Puedo bajar los dos?", "Aumentando n.", "Es la única forma."], ["¿Por qué uso μ₁?", "La potencia supone que H₀ es falsa.", "Hay que decir cuánto."], ["Dame una pista", "Imagina las dos campanas.", "¿Se separan o se solapan?"]],
  },
  "est5-10": {
    id: "est5-10", title: "Varianza de una población y ajustes", level: L + "5",
    hojas: [
      { titulo: "Contrastar σ²", eyebrow: "ji cuadrado", textos: [["Para H₀: σ² = σ₀² en población normal:", r`\chi^2 = \dfrac{(n-1) s^2}{\sigma_0^2}`], ["Tiene n − 1 grados de libertad."], ["Con H₁: σ² > σ₀² se rechaza en la cola derecha."]], fig: (b) => <G label="Región de rechazo en la cola derecha" vista={{ xMin: -1, xMax: 24, yMin: -0.01, yMax: 0.13 }} x="χ²" y="f" f={[[(x) => (x ** 3 * Math.exp(-x / 2)) / 96, 0, 24]]} segs={b >= 1 ? [[15.5, 0, 15.5, 0.12]] : []} /> },
      { titulo: "Bondad de ajuste", eyebrow: "otras distribuciones", textos: [["Se comparan frecuencias observadas y esperadas:", r`\chi^2 = \sum \dfrac{(O_i - E_i)^2}{E_i}`], ["Sirve para Poisson, binomial o uniforme."], ["Grados de libertad: clases menos 1 menos parámetros estimados."]], fig: (b) => <Tabla label="Un dado lanzado 60 veces" cabecera={["cara", "O", "E"]} filas={[["1", "14", "10"], ["2", "8", "10"], ["3 a 6", "38", "40"]]} beat={b} /> },
      { titulo: "Condiciones", eyebrow: "cuidado", textos: [["Las esperadas deben ser al menos 5."], ["Si no, se unen clases vecinas."], ["Para una distribución continua se usa también Kolmogorov-Smirnov."]], fig: (b) => <Cajas label="Pasos del ajuste" items={["calcular esperadas", "unir las menores de 5", "comparar con la tabla"]} beat={b} /> },
    ],
    calculo: { titulo: "Cómo se calcula: ajuste", lead: "Te dan las observadas y el modelo.", caption: "Siempre cola derecha.", steps: [[r`E_i = n p_i`, "Esperadas."], [r`\chi^2 = \sum (O_i - E_i)^2 / E_i`, "Estadístico."], [r`g = k - 1 - m`, "m parámetros estimados."], [r`\chi^2 > \chi^2_{g, 1-\alpha}`, "Se rechaza el modelo."]] },
    reto: { tipo: "valor", titulo: "Reto: grados de libertad", lead: "Ajuste a Poisson con 6 clases y λ estimada con los datos.", min: 1, max: 8, paso: 1, inicial: 6, objetivo: 4, texto: (v) => `g = ${v}`, fig: (v) => <Tabla label="Cuenta de grados de libertad" cabecera={["clases", "menos 1", "menos m", "g"]} filas={[["6", "5", "4", String(v)]]} beat={0} />, bien: "Eso es: 6 − 1 − 1 = 4.", bajo: "Solo se estima un parámetro.", alto: "Resta 1 y además el parámetro estimado." },
    dudas: [["¿Por qué cola derecha?", "Solo un χ² grande indica mal ajuste.", "Cero es ajuste perfecto."], ["¿Si me dan λ?", "No se resta por ella.", "g = k − 1."], ["¿No rechazar prueba el modelo?", "No: solo que no lo contradice.", "Faltan evidencias en contra."], ["¿El contraste de σ² exige normalidad?", "Sí, y es sensible.", "Compruébala antes."], ["Dame una pista", "Cuenta clases, resta uno.", "Y el parámetro estimado."]],
  },
  "est6-08": {
    id: "est6-08", title: "Regresión múltiple y no lineal", level: L + "6",
    hojas: [
      { titulo: "Varias explicativas", eyebrow: "plano", textos: [["El modelo es:", r`y = \beta_0 + \beta_1 x_1 + \beta_2 x_2 + \varepsilon`], ["Cada β es el efecto de su variable dejando fijas las demás."], ["Los coeficientes salen de:", r`X^T X \hat{\beta} = X^T y`]], fig: (b) => <Tabla label="Salida de un ajuste con dos variables" cabecera={["término", "estimación", "p-valor"]} filas={[["β₀", "3,1", "0,02"], ["x₁", "2,0", "<0,001"], ["x₂", "0,1", "0,41"]]} beat={b} /> },
      { titulo: "R² ajustado", eyebrow: "no engañarse", textos: [["R² sube siempre al añadir variables."], ["El ajustado penaliza las que sobran:", r`R^2_{aj} = 1 - (1 - R^2) \dfrac{n-1}{n-p-1}`], ["Dos explicativas muy correlacionadas confunden los coeficientes."]], fig: (b) => <Tabla label="Añadir variables inútiles" cabecera={["variables", "R²", "R² aj"]} filas={[["1", "0,80", "0,79"], ["2", "0,81", "0,78"], ["3", "0,82", "0,77"]]} beat={b} /> },
      { titulo: "Curvas que se linealizan", eyebrow: "cambio de variable", textos: [["Exponencial: se toma logaritmo de y."], ["Potencial: logaritmo de x y de y.", r`y = a x^b \Rightarrow \ln y = \ln a + b \ln x`], ["Polinómica: x² es otra explicativa."]], fig: (b) => <G label="Datos con forma exponencial y su curva" vista={{ xMin: -0.3, xMax: 4.3, yMin: -2, yMax: 18 }} pts={[[0, 1], [1, 2.1], [2, 3.9], [3, 8.2], [4, 15.8]]} f={b >= 1 ? [[(x) => 2 ** x, 0, 4]] : []} /> },
    ],
    calculo: { titulo: "Cómo se calcula: linealizar", lead: "Te dan el tipo de curva.", caption: "El ajuste lineal se hace con las variables nuevas.", steps: [[r`Y = \ln y`, "Exponencial: y = a e^{bx}."], [r`Y = A + b x`, "Recta en las nuevas variables."], [r`a = e^{A}`, "Se deshace el cambio."]] },
    reto: { tipo: "elegir", titulo: "Reto: qué cambio hago", lead: "Elige el cambio para cada modelo.", opciones: ["ln y", "ln x y ln y", "añadir x²"], filas: [["y = a·e^(bx)", 0, "El exponente queda suelto."], ["y = a·x^b", 1, "Se necesita logaritmo en los dos."], ["y = a + bx + cx²", 2, "Es lineal en los coeficientes."]], bien: "Eso es: lineal significa lineal en los coeficientes." },
    dudas: [["¿Qué significa β₁?", "Cuánto cambia y por unidad de x₁, con x₂ fija.", "No es la pendiente simple."], ["¿Quito x₂ si p = 0,41?", "Es razonable probarlo.", "No aporta evidencia."], ["¿Los errores también cambian?", "Sí: el logaritmo cambia su escala.", "Hay que mirar los residuos."], ["¿Qué es colinealidad?", "Explicativas que se mueven juntas.", "Los errores estándar crecen."], ["Dame una pista", "Toma logaritmos y mira qué queda lineal.", "Prueba con cada uno."]],
  },
  "est6-09": {
    id: "est6-09", title: "ANOVA de un factor", level: L + "6",
    hojas: [
      { titulo: "Comparar varias medias", eyebrow: "la hipótesis", textos: [["H₀: todas las medias de los grupos son iguales."], ["H₁: alguna es distinta."], ["Hacer muchas t por parejas inflaría el error de tipo I."]], fig: (b) => <G label="Datos de tres grupos" vista={{ xMin: 0, xMax: 4, yMin: 0, yMax: 12 }} x="grupo" y="y" pts={([[1, 3], [1, 4], [1, 5], [2, 5], [2, 6], [2, 7], [3, 8], [3, 9], [3, 10]] as [number, number][]).slice(0, (b + 1) * 3)} /> },
      { titulo: "Partir la variación", eyebrow: "entre y dentro", textos: [["La variación total se divide en dos:", r`SCT = SCE + SCD`], ["Entre grupos: distancia de cada media a la global."], ["Dentro: dispersión alrededor de la media del grupo."]], fig: (b) => <Tabla label="Sumas de cuadrados del ejemplo" cabecera={["fuente", "SC", "gl"]} filas={[["entre", "38", "2"], ["dentro", "6", "6"], ["total", "44", "8"]]} beat={b} /> },
      { titulo: "El estadístico F", eyebrow: "decidir", textos: [["Se comparan los cuadrados medios:", r`F = \dfrac{SCE / (k-1)}{SCD / (n-k)}`], ["Con F grande se rechaza H₀."], ["Requiere normalidad, independencia y varianzas parecidas."]], fig: (b) => <Cajas label="Del cuadro a la decisión" items={["CM entre = 19", "CM dentro = 1", "F = 19: se rechaza"]} beat={b} /> },
    ],
    calculo: { titulo: "Cómo se calcula: la tabla ANOVA", lead: "Te dan los datos por grupos.", caption: "k grupos y n datos en total.", steps: [[r`SCE = \sum n_j (\bar{y}_j - \bar{y})^2`, "Entre grupos."], [r`SCD = \sum (y_{ij} - \bar{y}_j)^2`, "Dentro."], [r`F = \dfrac{CM_E}{CM_D}`, "Se compara con F de k − 1 y n − k."]] },
    reto: { tipo: "valor", titulo: "Reto: calcula F", lead: "SCE = 24, SCD = 18, 3 grupos y 12 datos. Fija F.", min: 1, max: 12, paso: 1, inicial: 1, objetivo: 6, texto: (v) => `F = ${v}`, fig: (v) => <Tabla label="Cuadro incompleto" cabecera={["fuente", "SC", "gl", "F"]} filas={[["entre", "24", "2", String(v)], ["dentro", "18", "9", ""]]} beat={1} />, bien: "Eso es: 12 entre 2 da 6.", bajo: "Calcula primero los cuadrados medios.", alto: "Divide cada suma entre sus grados de libertad." },
    dudas: [["¿Cuál es distinta?", "ANOVA no lo dice.", "Hacen falta comparaciones por parejas."], ["¿Y si no hay normalidad?", "Se usa Kruskal-Wallis.", "No paramétrico."], ["¿Por qué F?", "Es un cociente de varianzas.", "Vale cerca de 1 si H₀ es cierta."], ["¿Los grados suman?", "Sí: 2 más 9 son 11.", "n − 1."], ["Dame una pista", "24/2 y 18/9.", "Luego divide."]],
  },
  "est6-10": {
    id: "est6-10", title: "Intervalos de predicción", level: L + "6",
    hojas: [
      { titulo: "Dos preguntas distintas", eyebrow: "media o individuo", textos: [["¿Cuánto vale la media de y cuando x = x₀? Intervalo de confianza."], ["¿Cuánto valdrá el próximo dato? Intervalo de predicción."], ["El segundo es siempre más ancho."]], fig: (b) => <G label="Recta con la banda de confianza y la de predicción" vista={{ xMin: -0.5, xMax: 8.5, yMin: -2, yMax: 14 }} f={[(x: number) => 2 + x, (x: number) => 2 + x + 1 + 0.04 * (x - 4) ** 2, (x: number) => 2 + x - 1 - 0.04 * (x - 4) ** 2, (x: number) => 2 + x + 3, (x: number) => 2 + x - 3].slice(0, b === 0 ? 1 : b === 1 ? 3 : 5)} /> },
      { titulo: "Las fórmulas", eyebrow: "el 1 de más", textos: [["Para la media:", r`\hat{y} \pm t\, s \sqrt{\dfrac{1}{n} + \dfrac{(x_0 - \bar{x})^2}{S_{xx}}}`], ["Para un dato nuevo se suma 1 dentro:", r`\hat{y} \pm t\, s \sqrt{1 + \dfrac{1}{n} + \dfrac{(x_0 - \bar{x})^2}{S_{xx}}}`], ["La t tiene n − 2 grados de libertad."]], fig: (b) => <Tabla label="Qué entra en la raíz" cabecera={["término", "media", "dato"]} filas={[["1", "no", "sí"], ["1/n", "sí", "sí"], ["distancia a x̄", "sí", "sí"]]} beat={b} /> },
      { titulo: "Lejos es peor", eyebrow: "extrapolar", textos: [["Las bandas son más estrechas en la media de x."], ["Se abren al alejarse."], ["Fuera del rango de los datos la fórmula no garantiza nada."]], fig: () => <G label="Las bandas se abren en los extremos" vista={{ xMin: -0.5, xMax: 8.5, yMin: -2, yMax: 14 }} f={[(x) => 2 + x, (x) => 2 + x + 1 + 0.1 * (x - 4) ** 2, (x) => 2 + x - 1 - 0.1 * (x - 4) ** 2]} /> },
    ],
    calculo: { titulo: "Cómo se calcula: predicción", lead: "Te dan la recta, s, n, x̄ y Sxx.", caption: "s es la desviación residual.", steps: [[r`\hat{y} = b_0 + b_1 x_0`, "Valor puntual."], [r`e = s \sqrt{1 + 1/n + (x_0 - \bar{x})^2 / S_{xx}}`, "Error de predicción."], [r`\hat{y} \pm t_{n-2} e`, "Intervalo."]] },
    reto: { tipo: "elegir", titulo: "Reto: cuál usar", lead: "Elige el intervalo que responde cada pregunta.", opciones: ["de confianza", "de predicción"], filas: [["Consumo medio de los coches de 1200 kg", 0, "Habla de la media."], ["Consumo de mi coche de 1200 kg", 1, "Es un individuo."], ["Resistencia de la próxima probeta", 1, "Es un dato nuevo."]], bien: "Eso es: media frente a un caso concreto." },
    dudas: [["¿Por qué es más ancho?", "Suma la variación de un dato suelto.", "No solo la de la recta."], ["¿Con mucha n desaparece?", "El de confianza tiende a 0; el otro no.", "Queda el 1."], ["¿Qué es Sxx?", "La suma de cuadrados de x.", "Mide cuánto se repartió x."], ["¿Puedo predecir lejos?", "Es arriesgado.", "No se sabe si sigue lineal."], ["Dame una pista", "Fíjate en si habla de la media.", "O de uno solo."]],
  },
  "est7-07": {
    id: "est7-07", title: "Tablas de verdad y tasa media de fallo", level: L + "7",
    hojas: [
      { titulo: "Todos los estados", eyebrow: "tabla de verdad", textos: [["Cada componente funciona (1) o falla (0)."], ["Con n componentes hay 2ⁿ estados."], ["Se suman las probabilidades de los estados en que el sistema funciona."]], fig: (b) => <Tabla label="Tabla de un sistema en paralelo de dos" cabecera={["A", "B", "sistema", "probabilidad"]} filas={[["1", "1", "1", "0,72"], ["1", "0", "1", "0,18"], ["0", "1", "1", "0,08"], ["0", "0", "0", "0,02"]]} beat={b === 2 ? 3 : b} /> },
      { titulo: "Cuando es útil", eyebrow: "no serie ni paralelo", textos: [["Un puente no se reduce a bloques."], ["La tabla siempre funciona, aunque crece rápido."], ["Otra vía: condicionar a un componente clave."]], fig: (b) => <Tabla label="Tamaño de la tabla" cabecera={["componentes", "estados"]} filas={[["2", "4"], ["5", "32"], ["10", "1024"]]} beat={b} /> },
      { titulo: "Tasa media de fallo", eyebrow: "en un intervalo", textos: [["Entre t₁ y t₂:", r`\bar{h} = \dfrac{\ln R(t_1) - \ln R(t_2)}{t_2 - t_1}`], ["Es la media de h(t) en ese tramo."], ["Con tasa constante coincide con λ."]], fig: (b) => <G label="Fiabilidad decreciente entre dos instantes" vista={{ xMin: -0.3, xMax: 5, yMin: -0.1, yMax: 1.2 }} x="t" y="R" f={[[(t) => Math.exp(-0.4 * t), 0, 5]]} pts={b >= 1 ? [[1, Math.exp(-0.4), "t₁"], [3, Math.exp(-1.2), "t₂"]] : []} /> },
    ],
    calculo: { titulo: "Cómo se calcula", lead: "Te dan las fiabilidades o R(t).", caption: "Las probabilidades de la tabla suman 1.", steps: [[r`2^n`, "Número de estados."], [r`P_{estado} = \prod p_i \ \text{o} \ (1 - p_i)`, "Con independencia."], [r`R = \sum_{\text{funciona}} P_{estado}`, "Fiabilidad."], [r`\bar{h} = \dfrac{\ln R_1 - \ln R_2}{t_2 - t_1}`, "Tasa media."]] },
    reto: { tipo: "elegir", titulo: "Reto: completa la tabla", lead: "Sistema A en serie con (B o C). Di si funciona en cada estado.", opciones: ["funciona", "falla"], filas: [["A=1, B=0, C=1", 0, "Hay camino por C."], ["A=0, B=1, C=1", 1, "A está en serie."], ["A=1, B=0, C=0", 1, "Las dos ramas fallan."]], bien: "Eso es: hace falta A y alguna de las otras." },
    dudas: [["¿Cuándo uso la tabla?", "Si no es serie ni paralelo.", "O para comprobar."], ["¿Qué es ln R?", "La tasa acumulada con signo contrario.", "H(t) = −ln R(t)."], ["¿h media es f/R?", "No: es un promedio en el intervalo.", "f/R es instantánea."], ["¿Si R es exponencial?", "h media vale λ.", "En cualquier tramo."], ["Dame una pista", "Busca un camino de entrada a salida.", "A es obligatorio."]],
  },
};
