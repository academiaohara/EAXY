import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 8 lecciones del Tema 6 de Mecánica y Termodinámica (gases ideales y primer principio), una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];

const d = (id: string, label: string, message: string, detail?: string[]): NotebookDoubt => ({ id, label, message, ...(detail ? { detail } : {}) });

export const F01_DOUBTS: Pages = [
  [
    d("frontera", "¿La frontera es siempre una pared?", "No. Es lo que tú eliges para separar el sistema del resto. Con un gas en un cilindro, coincide con las paredes y el pistón."),
    d("cerrado-aislado", "¿Cerrado y aislado es lo mismo?", "No. Cerrado: no pasa materia, pero sí calor y trabajo. Aislado: no pasa nada."),
  ],
  [
    d("que-ideal", "¿Cuándo es ideal un gas?", "Cuando está poco comprimido y lejos de licuarse: las moléculas casi no se atraen y ocupan muy poco. En estos problemas se supone siempre."),
    d("unidades-r", "¿Qué unidades uso con R = 8,314?", "Pascales, metros cúbicos y kelvin. Con R = 0,082 van atmósferas y litros."),
  ],
  [
    d("litros-si", "¿Puedo dejar los litros?", "En el cociente p·V/T sí, si usas la misma unidad en los dos estados. La temperatura tiene que ir en kelvin."),
    d("cambia-n", "¿Y si se escapa gas?", "Entonces cambia n y los dos cocientes ya no son iguales. Se escribe pV = nRT en cada estado."),
  ],
  [
    d("atm-pa", "¿Cuánto es 1 atm en pascales?", "1,013·10⁵ Pa. Un bar son 10⁵ Pa justos."),
    d("litro-m3", "¿Cómo paso litros a m³?", "Divide entre 1000: 1 L = 10⁻³ m³."),
  ],
  [d("reto-dos", "¿Por dónde empiezo?", "Calcula p·V/T en el primer cilindro. En el segundo ya conoces p y T.")],
];

export const F02_DOUBTS: Pages = [
  [
    d("signo-w", "¿Por qué el trabajo de expansión es positivo?", "Es el convenio de aquí: W es el trabajo que hace el gas. Al expandirse empuja el pistón y lo da."),
    d("otro-convenio", "En otros libros pone ΔU = Q + W", "Ahí W es el trabajo que recibe el gas. Es la misma física con el signo de W cambiado."),
  ],
  [
    d("area-negativa", "¿Un área puede ser negativa?", "El área no, pero el trabajo lleva signo: positivo si se recorre hacia la derecha y negativo hacia la izquierda."),
    d("cuasi", "¿Qué es un proceso cuasiestático?", "Uno tan lento que el gas está siempre en equilibrio. Solo así se puede dibujar como una línea en el diagrama."),
  ],
  [
    d("funcion-estado", "¿p, V y T también dependen del camino?", "No. Son funciones de estado: solo dependen del punto. El trabajo y el calor sí dependen del camino."),
    d("vuelta", "¿Y si vuelvo al punto de partida?", "El trabajo total es el área encerrada, que solo es cero si vuelves por el mismo camino."),
  ],
  [
    d("bar-litro", "¿Cuántos julios es 1 bar·L?", "10⁵ Pa · 10⁻³ m³ = 100 J. Y 1 atm·L son 101,3 J."),
    d("trapecio", "¿Y si el proceso es una recta inclinada?", "El área es un trapecio: la media de las dos presiones por la variación de volumen."),
  ],
  [d("reto-area", "¿Por dónde empiezo?", "1000 J son 10 bar·L. Separa el área en dos rectángulos y mira cuánto mide cada uno.")],
];

export const F03_DOUBTS: Pages = [
  [
    d("interna", "¿Qué es la energía interna?", "La energía de todas las moléculas del gas: la de moverse, girar… En un gas ideal no hay energía de atracción entre ellas."),
    d("calor-dentro", "¿El calor se guarda en el gas?", "No. El calor es energía que está pasando. Una vez dentro, es energía interna."),
  ],
  [
    d("solo-t", "¿Por qué U no depende del volumen?", "En un gas ideal las moléculas no se atraen: separarlas no cuesta energía. Solo cuenta lo deprisa que se mueven, es decir, T."),
    d("cv-siempre", "¿Vale esa fórmula si el volumen cambia?", "Para ΔU, sí. Como U solo depende de T, ΔU = n $c_V$ ΔT vale en cualquier proceso."),
  ],
  [
    d("como-se", "¿Cómo sé si es monoatómico?", "Los gases nobles (He, Ne, Ar) lo son. El aire, el N₂, el O₂ y el H₂ son diatómicos. En el examen suele decirse."),
    d("cinco-medios", "¿De dónde sale 5/2?", "Cada forma de moverse aporta R/2: tres de traslación y, en una molécula diatómica, dos de giro."),
  ],
  [
    d("signos-tabla", "¿Cómo no me equivoco con los signos?", "Q positivo si entra en el gas; W positivo si sale de él. Pon el signo al leer el enunciado, antes de sustituir."),
    d("kelvin-dif", "¿ΔT en kelvin o en grados?", "Da igual: una diferencia vale lo mismo en las dos escalas."),
  ],
  [d("reto-signos", "¿Por dónde empiezo?", "Escribe ΔU = Q − W con los dos datos, cada uno con su signo, y despeja W.")],
];

export const F04_DOUBTS: Pages = [
  [
    d("por-que-mas", "¿Por qué hace falta más calor a presión constante?", "Porque el gas se expande y parte del calor sale como trabajo. A volumen constante todo se queda dentro."),
    d("molar-masico", "¿Es el mismo calor específico del tema anterior?", "La idea es la misma, pero aquí es por mol y no por kilo, y hay dos valores según el proceso."),
  ],
  [
    d("mayer-demuestra", "¿De dónde sale la relación de Mayer?", "A presión constante W = p ΔV = n R ΔT. Sustituye en Q = ΔU + W y divide entre n ΔT."),
    d("solo-ideal", "¿Vale para líquidos y sólidos?", "No. Apenas se expanden y su $c_p$ y su $c_V$ son casi iguales."),
  ],
  [
    d("dan-gamma", "¿Y si solo me dan γ?", "Con Mayer: $c_V$ = R/(γ − 1) y $c_p$ = γR/(γ − 1)."),
    d("gamma-mayor", "¿γ puede ser menor que 1?", "No. $c_p$ siempre es mayor que $c_V$, así que γ > 1."),
  ],
  [
    d("cual-uso", "¿Qué calor molar uso en cada caso?", "Para ΔU, siempre $c_V$. Para Q, $c_V$ a volumen constante y $c_p$ a presión constante."),
    d("dejar-r", "¿Sustituyo R al principio?", "Mejor al final. Escribe $c_V$ = 5R/2 y muchas veces se simplifica."),
  ],
  [d("reto-partes", "¿Por dónde empiezo?", "Es diatómico: $c_V$ = 5R/2 y $c_p$ = 7R/2. Piensa el calor en siete partes.")],
];

export const F05_DOUBTS: Pages = [
  [
    d("w-cero", "¿Por qué no hay trabajo si la presión sube?", "El trabajo necesita que el pistón se mueva. Sin cambio de volumen no hay área debajo de la línea."),
    d("isocora", "¿Isócoro, isocórico e isométrico?", "Son tres nombres para lo mismo: volumen constante."),
  ],
  [
    d("q-mayor", "¿El calor es el área?", "No. El área es solo el trabajo. El calor es mayor: también sube la energía interna."),
    d("comprueba", "¿Cómo compruebo los tres valores?", "Q tiene que ser igual a ΔU + W."),
  ],
  [
    d("temperatura-diagrama", "¿Cómo veo la temperatura en el diagrama?", "Con el producto p·V: cuanto más arriba y a la derecha, más temperatura."),
    d("sumar", "¿Puedo sumar los calores de dos procesos?", "Sí, cada uno con su signo. También los trabajos y las variaciones de energía interna."),
  ],
  [
    d("falta-n", "¿Y si no me dan los moles?", "Usa n R ΔT = Δ(p·V). Por ejemplo, ΔU = ($c_V$/R)·Δ(p·V)."),
    d("celsius-cociente", "¿Puedo usar grados Celsius en V/T?", "No. En un cociente hacen falta kelvin."),
  ],
  [d("reto-b", "¿Por dónde empiezo?", "Coloca primero B: a presión constante, V/T no cambia.")],
];

export const F06_DOUBTS: Pages = [
  [
    d("calor-sin-t", "Si recibe calor, ¿por qué no se calienta?", "Porque da la misma energía en forma de trabajo. Lo que entra sale."),
    d("log", "¿Por qué aparece un logaritmo?", "La presión baja mientras crece el volumen, p = nRT/V, y la integral de 1/V es el logaritmo."),
  ],
  [
    d("cortan", "¿Dos isotermas se pueden cortar?", "No. En el punto de corte el gas tendría dos temperaturas a la vez."),
    d("hiperbola", "¿Qué curva es?", "Una hipérbola: p·V = constante."),
  ],
  [
    d("como-t-cte", "¿Cómo se mantiene la temperatura?", "Con un foco: un cuerpo muy grande a esa temperatura, y un proceso lento."),
    d("signo-log", "¿Tengo que poner yo el signo?", "No. Si V₂ es menor que V₁ el logaritmo ya sale negativo."),
  ],
  [
    d("p-o-v", "¿V₂/V₁ o p₁/p₂?", "Los dos cocientes son iguales en una isoterma. Usa el que tengas."),
    d("ln-log", "¿ln o log?", "Logaritmo neperiano, la tecla ln."),
  ],
  [d("reto-prod", "¿Por dónde empiezo?", "Calcula p·V en A. Tiene que valer lo mismo en B.")],
];

export const F07_DOUBTS: Pages = [
  [
    d("frio-sin-calor", "¿Cómo se enfría si no cede calor?", "Da trabajo y no recibe nada a cambio: lo paga con su energía interna, y la temperatura baja."),
    d("rapido", "¿Un proceso rápido es adiabático?", "Casi. No da tiempo a que pase calor, como al inflar una rueda deprisa."),
  ],
  [
    d("mas-pendiente", "¿Por qué baja más que la isoterma?", "Al expandirse, además de ocupar más, el gas se enfría. Las dos cosas bajan la presión."),
    d("pasar-de", "¿Vale pV = nRT en una adiabática?", "Sí, en todos los estados. La ley con γ es otra condición más."),
  ],
  [
    d("cual-ley", "¿Cuál de las tres leyes uso?", "La que tenga los dos datos que conoces y el que buscas: p y V, T y V, o T y p."),
    d("exponente-p", "El exponente de p sale negativo", "Es (1 − γ)/γ. Si lo prefieres: T₂/T₁ = (p₂/p₁) elevado a (γ − 1)/γ."),
  ],
  [
    d("w-sin-gamma", "¿Necesito γ para el trabajo?", "No, si conoces las temperaturas: W = −n $c_V$ ΔT."),
    d("cv-gamma", "Solo me dan γ", "$c_V$ = R/(γ − 1). Con γ = 1,4 sale 5R/2."),
  ],
  [d("reto-gamma", "¿Por dónde empiezo?", "Calcula primero la presión de la isoterma, 2 bar. La adiabática queda por debajo.")],
];

export const F08_DOUBTS: Pages = [
  [
    d("horario", "¿Qué indica el sentido del ciclo?", "Horario: se expande a más presión de la que se comprime, y W > 0. Antihorario: al revés, y hay que darle trabajo."),
    d("du-cero", "¿Por qué ΔU = 0 en el ciclo?", "Vuelve al mismo estado y U solo depende del estado."),
  ],
  [
    d("orden-tabla", "¿Por qué estado empiezo?", "Por el que tenga dos datos. Con pV = nRT sale el tercero, y de ahí se pasa al siguiente con la ley del proceso."),
    d("dos-leyes", "Me faltan dos datos de un estado", "Usa los dos procesos que llegan a él. Cada uno da una ecuación."),
  ],
  [
    d("abs-solo", "¿Sumo todos los calores?", "Para el rendimiento, solo los positivos: lo que se absorbe. La suma de todos es el trabajo."),
    d("rend-uno", "¿Puede salir 1 o más?", "No. Siempre se cede algo de calor. Si sale mayor que 1, hay un signo mal."),
  ],
  [
    d("comprueba-ciclo", "¿Cómo sé que está bien?", "Suma las columnas: la de ΔU tiene que dar 0 y las de Q y W, lo mismo."),
    d("redondeo-ciclo", "Las sumas no coinciden exactamente", "Una diferencia pequeña viene de redondear. Guarda cuatro cifras en las temperaturas."),
  ],
  [d("reto-ciclo", "¿Por dónde empiezo?", "$T_C$ es cuatro veces $T_A$, así que p·V en C es cuatro veces el de A. Prueba los puntos que lo cumplen.")],
];
