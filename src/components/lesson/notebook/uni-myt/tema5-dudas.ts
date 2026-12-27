import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 8 lecciones del Tema 5 de Mecánica y Termodinámica (termometría y calorimetría), una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];

const d = (id: string, label: string, message: string, detail?: string[]): NotebookDoubt => ({ id, label, message, ...(detail ? { detail } : {}) });

export const E01_DOUBTS: Pages = [
  [
    d("tacto", "¿Por qué el metal parece más frío que la madera?", "Están a la misma temperatura, pero el metal se lleva el calor de la mano más deprisa. El tacto no es un termómetro."),
    d("tarda", "¿Cuánto tarda en llegar al equilibrio?", "Depende de los cuerpos y del contacto. En estos problemas solo se pide el estado final."),
  ],
  [
    d("otra-magnitud", "¿Tiene que ser una longitud?", "No. Sirve cualquier magnitud que cambie con la temperatura: una presión, una resistencia eléctrica…"),
    d("fuera", "¿Vale por debajo de 0 °C o por encima de 100?", "Sí, mientras la magnitud siga variando en línea recta."),
  ],
  [
    d("kelvin-o-celsius", "¿Cuándo tengo que usar kelvin?", "Siempre que aparezca T sola, como en los gases. En una diferencia da igual: un kelvin y un grado Celsius miden lo mismo."),
    d("15", "¿273 o 273,15?", "El valor exacto es 273,15. En los problemas se usa 273 casi siempre."),
  ],
  [
    d("orden-restas", "¿Importa el orden de las restas?", "Usa el mismo arriba y abajo: siempre menos el valor del punto frío."),
    d("incremento-f", "¿Cómo paso un incremento a °F?", "Solo se multiplica por 9/5. El 32 no cuenta, porque al restar desaparece."),
  ],
  [d("reto-regla", "¿Por dónde empiezo?", "Mira cuántos centímetros hay entre las dos marcas y repártelos entre 100 grados.")],
];

export const E02_DOUBTS: Pages = [
  [
    d("unidades-alfa", "¿En qué unidades va α?", "En °C⁻¹ o en K⁻¹, que es lo mismo, porque multiplica a una diferencia de temperaturas."),
    d("enfriar", "¿Y si se enfría?", "La misma fórmula: ΔT es negativo y el cuerpo se acorta."),
  ],
  [
    d("por-que-dos", "¿Por qué β = 2α?", "Los dos lados crecen: (1 + αΔT)² = 1 + 2αΔT + (αΔT)². El último término es tan pequeño que se desprecia."),
    d("vacio-crece", "¿El hueco no se cierra al calentar?", "No. Imagina el trozo que falta: crecería con la placa, y el hueco crece igual que él."),
  ],
  [
    d("los-dos", "¿Y si se calientan las dos piezas?", "Se escribe el diámetro final de cada una con su α y se igualan."),
    d("media-junta", "Cada raíl crece por los dos extremos, ¿no?", "Sí: la mitad por cada lado. Pero en cada junta se suman las mitades de dos raíles, y sale lo que crece uno."),
  ],
  [
    d("longitud-inicial", "¿Qué longitud pongo, la inicial o la final?", "La inicial. Con la final cambiaría una parte por cien mil, así que el resultado sería casi igual."),
    d("redondeo", "Me sale 1,0006, ¿redondeo?", "No: en esas cifras está toda la dilatación. Mejor calcula aparte ΔL."),
  ],
  [d("reto-grados", "¿Cuántos grados se calienta el raíl?", "De los 10 °C a los que se colocó hasta 60 °C.")],
];

export const E03_DOUBTS: Pages = [
  [
    d("resta-exacta", "¿La resta de coeficientes es exacta?", "Es una aproximación muy buena, porque los dos coeficientes son pequeños."),
    d("agua-rara", "¿El agua se dilata como los demás?", "Entre 0 y 4 °C, no: al calentarse se contrae. Por eso el hielo se forma en la superficie de los lagos."),
  ],
  [
    d("tubo-fino", "¿Por qué el tubo es tan fino?", "El líquido crece muy poco volumen. En una sección pequeña, ese volumen ocupa una longitud que se puede ver."),
    d("mas-sensible", "¿Más depósito siempre es mejor?", "Mide cambios más pequeños, pero tarda más en calentarse y roba más calor a lo que mide."),
  ],
  [
    d("cero-absoluto", "¿Se puede llegar a 0 K?", "No. Es el límite al que apunta la recta; antes, cualquier gas real se ha licuado."),
    d("por-que-gas", "¿Qué ventaja tiene el de gas?", "Casi no depende del gas que se use, y por eso sirve de patrón para los demás."),
  ],
  [
    d("que-gamma", "¿Uso la γ del líquido o la aparente?", "Si el recipiente también se calienta, la aparente. Si te dicen que no se dilata, la del líquido."),
    d("alfa-vidrio", "Del vidrio solo me dan α", "El volumen interior crece con γ = 3α."),
  ],
  [d("reto-pasos", "¿Qué calculo primero?", "El volumen que tiene que entrar en el tubo por cada grado: sección por 2 mm.")],
];

export const E04_DOUBTS: Pages = [
  [
    d("calor-energia", "¿El calor se guarda en el cuerpo?", "No: es energía que pasa de un cuerpo a otro. Lo que el cuerpo guarda es energía interna."),
    d("signo-q", "¿Qué signo tiene Q?", "Positivo si el cuerpo lo recibe y negativo si lo cede. Sale solo al poner final menos inicial."),
  ],
  [
    d("especifico-capacidad", "¿Calor específico o capacidad calorífica?", "El específico es por kilo y depende del material. La capacidad es la del cuerpo entero: C = m c."),
    d("caloria", "¿Cuánto es una caloría?", "Unos 4,18 J: lo que hace falta para subir 1 °C un gramo de agua."),
  ],
  [
    d("rendimiento", "¿Y si se pierde parte del calor?", "Se multiplica la energía suministrada por el rendimiento, y eso es lo que llega al cuerpo."),
    d("mecanico", "¿Puede venir de un trabajo?", "Sí. La energía que disipa el rozamiento también calienta: se iguala a m c ΔT."),
  ],
  [
    d("mezclar-unidades", "¿Puedo mezclar kcal y julios?", "No en la misma ecuación. Pasa todo a una sola unidad antes de sumar."),
    d("delta-kelvin", "¿Paso las temperaturas a kelvin?", "No hace falta: solo se usa la diferencia, y es la misma."),
  ],
  [d("reto-orden", "¿Qué calculo primero?", "El calor: potencia por tiempo, con el tiempo en segundos.")],
];

export const E05_DOUBTS: Pages = [
  [
    d("aislado", "¿Y si el recipiente no está aislado?", "Parte del calor sale fuera y la suma ya no es cero: habría que añadir lo que se pierde."),
    d("valor-absoluto", "¿Puedo escribir «cedido = ganado»?", "Sí, con los dos en positivo. Con ΣQ = 0 no tienes que decidir quién cede: lo dicen los signos."),
  ],
  [
    d("media-normal", "¿Cuándo es la media de las dos?", "Cuando m c vale lo mismo en los dos cuerpos."),
    d("fuera-intervalo", "Me sale una temperatura fuera de las dos", "Hay un error, casi siempre de signo. El equilibrio está siempre entre la mayor y la menor."),
  ],
  [
    d("orden-mezcla", "¿Importa en qué orden los mezclo?", "No: el estado final es el mismo."),
    d("quien-cede", "¿Cómo sé si el tercero gana o cede?", "Compara su temperatura con la final. En la ecuación no hace falta saberlo."),
  ],
  [
    d("comprobar-fase", "¿Vale siempre esta ecuación?", "Solo si nada cambia de fase. Si hay agua y el resultado cae por debajo de 0 °C o por encima de 100, hay que rehacerla."),
    d("litros", "Me dan litros de agua", "Un litro de agua es 1 kg. Para otro líquido, usa su densidad."),
  ],
  [d("reto-saltos", "¿Hay un camino corto?", "Mira los saltos: la fría sube 20 °C y la caliente baja 40. Las masas van al revés.")],
];

export const E06_DOUBTS: Pages = [
  [
    d("vaso-temperatura", "¿A qué temperatura está el vaso?", "A la misma que el agua que contiene, al principio y al final."),
    d("aislante-cuenta", "¿El aislante también se calienta?", "Se desprecia, y los enunciados suelen decirlo."),
  ],
  [
    d("masa-real", "¿El equivalente en agua es una masa real?", "No hay más agua. Es la masa de agua que necesitaría el mismo calor que el calorímetro."),
    d("en-gramos", "¿En qué unidades va A?", "En las mismas que la masa de agua, porque se suman."),
  ],
  [
    d("rapido", "¿Por qué hay que meter el metal deprisa?", "Porque pierde calor en el aire. Entraría a menos temperatura de la que has apuntado."),
    d("c-pequena", "¿Qué pasa si no cuento el calorímetro?", "Olvidas un calor que el metal sí ha cedido, y su calor específico sale menor que el real."),
  ],
  [
    d("medir-a", "¿Cómo se mide A?", "Mezclando en él dos masas de agua a temperaturas distintas. La única incógnita es A."),
    d("a-negativo", "Me sale A negativo", "Revisa quién estaba dentro del calorímetro: el agua que ya estaba en él comparte su temperatura."),
  ],
  [d("reto-suma", "¿Cómo meto el calorímetro en la cuenta?", "Como si hubiera 150 + 50 = 200 g de agua a 20 °C.")],
];

export const E07_DOUBTS: Pages = [
  [
    d("evaporar", "¿Evaporar y hervir es lo mismo?", "Las dos son vaporización. Evaporarse ocurre en la superficie a cualquier temperatura; hervir, en todo el líquido y a una temperatura fija."),
    d("misma-t", "¿Se funde y se solidifica a la misma temperatura?", "Sí. A 0 °C y presión atmosférica, el sentido depende de si recibe o cede calor."),
  ],
  [
    d("a-donde", "¿Adónde va el calor si la temperatura no sube?", "A separar las moléculas, que en el sólido están más ligadas que en el líquido."),
    d("menos", "¿Cuándo lleva signo menos?", "Al solidificar y al condensar: el cuerpo cede el calor."),
  ],
  [
    d("pendientes", "¿Por qué unos tramos son más inclinados?", "La inclinación es 1/(m c). El hielo tiene la mitad de calor específico que el agua, así que sube el doble de rápido."),
    d("vapor-largo", "¿Por qué hervir tarda tanto?", "Porque vaporizar un kilo de agua pide casi siete veces más calor que fundirlo."),
  ],
  [
    d("tramo-vacio", "¿Tengo que pasar por todos los tramos?", "Solo por los que haya entre el estado inicial y el final."),
    d("por-tiempo", "¿Y si me piden el tiempo?", "Suma todos los calores y divide entre la potencia."),
  ],
  [d("reto-acumulado", "¿Qué marca cada punto?", "El calor total dado hasta ese momento. Cada tramo empieza donde acaba el anterior.")],
];

export const E08_DOUBTS: Pages = [
  [
    d("hipotesis", "¿Y si no sé en qué caso estoy?", "Calcula las dos cantidades antes de escribir la ecuación. La comparación te lo dice."),
    d("t-negativa", "Me sale una temperatura negativa", "Has supuesto que el hielo se fundía todo, y no llega el calor. El equilibrio está a 0 °C."),
  ],
  [
    d("queda-hielo", "Si queda hielo, ¿a qué temperatura está?", "A 0 °C, igual que el agua que lo rodea."),
    d("hielo-congela", "¿Puede congelarse el agua?", "Sí, si hay mucho hielo muy frío: el agua llega a 0 °C y cede además su calor latente."),
  ],
  [
    d("vapor-100", "¿El vapor condensa y ya está?", "No: después es agua a 100 °C y sigue cediendo calor hasta el equilibrio."),
    d("quema", "¿Por qué quema más el vapor que el agua a 100 °C?", "Porque al condensar en la piel cede su calor latente, y luego se enfría como el agua."),
  ],
  [
    d("masa-fundida", "¿Cuento la masa fundida dos veces?", "No. Primero gana m·L a 0 °C y después, ya como agua, m·c·T."),
    d("comprobar", "¿Cómo compruebo el resultado?", "La masa fundida no puede pasar de la que había, y la temperatura no puede salir del intervalo inicial."),
  ],
  [d("reto-por-kilo", "¿Cuánto pide cada kilo de hielo?", "10 kcal para subir de −20 a 0 °C y 80 para fundirse.")],
];
