import type { LessonStep } from "@/lib/lesson/types";
import type { TopicPracticeGroup } from "@/data/lessons/topic-practices";
import { benchTask } from "@/data/lessons/tec1-helpers";

/**
 * Ejercicios del tema 12 (sistema diédrico). Cada uno sale en su lección (con `ejercicioDiedrico`) y también suelto,
 * independiente, desde la página del tema (`…/tema/sistema-diedrico/practica/<id>`), para practicar sin repasar la teoría.
 */

const PREGUNTA_POSICION = "B es otro punto cualquiera de la recta: tú eliges dónde, siempre que la recta que pasa por A y B tenga la posición pedida. Arrastra B'' y B'; tienen que estar en la misma perpendicular a la L.T. A la izquierda ves la misma recta en el espacio.";

/** Un ejercicio por posición: la mesa de dibujo elige el caso con `params.a` (orden de `CASOS_POSICION`). */
const ejercicio = (
  caso: number,
  id: string,
  title: string,
  nota: { title: string; text: string; fact?: string },
  hint: string,
  explanation: string,
): LessonStep => benchTask(id, title, "recta-posicion-practica", [nota], { question: PREGUNTA_POSICION, hint, explanation, params: { a: caso } });

export const diedricoPracticas: TopicPracticeGroup[] = [
  {
    title: "El punto en los diedros",
    lessonSlug: "punto-diedrico-cuadrantes-ii-dt1",
    steps: [
      benchTask(
        "punto-cuatro-diedros-practica",
        "Coloca las proyecciones de los cuatro puntos",
        "punto-diedros-practica",
        [
          { title: "Punto A", text: "Mira A en el espacio y cambia a la vista de perfil con el botón de la hoja: los planos se ven como líneas. A queda sobre el plano horizontal y delante del vertical." },
          { title: "Punto B", text: "B está detrás del plano vertical y sobre el horizontal. Fíjate en de qué lado de cada plano queda antes de colocar B'' y B'." },
          { title: "Punto C", text: "C queda detrás del vertical y bajo el horizontal: las dos distancias son negativas y las proyecciones salen invertidas.", fact: "En el tercer diedro la horizontal queda encima de la L.T." },
          { title: "Punto D", text: "D está delante del vertical y bajo el horizontal. Con él se completa la épura de los cuatro diedros." },
        ],
        {
          question: "Mira cada punto de perfil y arrastra su proyección vertical (con dos comillas) y su proyección horizontal (con una) a la línea de referencia de la épura.",
          hint: "La cota se mide desde el plano horizontal y va en la proyección vertical. El alejamiento se mide desde el plano vertical y va en la proyección horizontal. Positivo: cota arriba de la L.T., alejamiento abajo.",
          explanation: "La proyección vertical está a la altura de la cota (arriba si es positiva) y la horizontal a la distancia del alejamiento (abajo si es positivo, porque al abatir el plano horizontal lo de delante queda debajo de la L.T.).",
        },
      ),
      benchTask(
        "puntos-especiales-practica",
        "Coloca las proyecciones de los puntos especiales",
        "punto-especiales-practica",
        [
          { title: "Punto E", text: "Mira E de perfil: está sobre el plano horizontal, así que su cota es cero. Piensa dónde cae entonces E''." },
          { title: "Punto F", text: "F está sobre el plano vertical: su alejamiento es cero. Decide dónde queda F' y dónde F''." },
          { title: "Punto G", text: "G está sobre el primer bisector: equidista de los dos planos y del mismo lado. Sus proyecciones quedan simétricas respecto de la L.T.", fact: "Primer bisector: cota = alejamiento." },
          { title: "Punto H", text: "H está sobre el segundo bisector: equidista de los planos, pero con signos contrarios. Sus dos proyecciones caen en el mismo sitio.", fact: "Segundo bisector: H' = H''." },
          { title: "Punto I", text: "I está en la línea de tierra, la arista entre los dos planos. Con las dos distancias nulas, ¿dónde van I' e I''?" },
        ],
        {
          question: "Mira cada punto de perfil, con los planos como líneas y los dos bisectores a 45°, y arrastra su proyección vertical y su proyección horizontal a la línea de referencia.",
          hint: "Cota 0: la proyección vertical está en la L.T. Alejamiento 0: la horizontal está en la L.T. En el segundo bisector las dos proyecciones coinciden.",
          explanation: "Un punto en un plano de proyección tiene una proyección sobre la L.T.; uno en la L.T. tiene las dos. En el primer bisector las proyecciones son simétricas respecto de la L.T. y en el segundo coinciden.",
        },
      ),
      benchTask(
        "puntos-octantes-practica",
        "Coloca las proyecciones en los cuatro octantes",
        "punto-octantes-practica",
        [
          { title: "Punto B", text: "Los bisectores (a 45° de los planos) parten cada diedro en dos octantes. B queda en el primer diedro, en la mitad más cercana al plano horizontal: más alejamiento que cota.", fact: "Primer octante: alejamiento > cota." },
          { title: "Punto D", text: "D está en el segundo diedro (detrás del vertical, sobre el horizontal), en la mitad que queda sobre el segundo bisector: más cota que alejamiento en valor absoluto. Fíjate en los signos." },
          { title: "Punto F", text: "F está en el tercer diedro, con cota y alejamiento negativos. Tiene más cota que alejamiento: su proyección vertical queda más lejos de la L.T." },
          { title: "Punto H", text: "H está en el cuarto diedro: cota negativa y alejamiento positivo, este último mayor. Las dos proyecciones quedan bajo la L.T." },
        ],
        {
          question: "Mira cada punto de perfil, con los bisectores a 45°, y arrastra su proyección vertical y su proyección horizontal a la línea de referencia de la épura.",
          hint: "Cota: distancia al plano horizontal, va en la proyección vertical (arriba de la L.T. si es positiva). Alejamiento: distancia al plano vertical, va en la proyección horizontal (abajo si es positivo).",
          explanation: "El octante depende de qué distancia es mayor en valor absoluto y de sus signos. En la épura se nota porque la proyección con la distancia mayor queda más lejos de la L.T.",
        },
      ),
    ],
  },
  {
    title: "Trazas de una recta",
    lessonSlug: "recta-diedrico-trazas-dt1",
    steps: [
      benchTask(
        "recta-trazas-practica",
        "Coloca las trazas de la recta r",
        "recta-trazas-practica",
        [
          { title: "Primer paso: en la L.T.", text: "La recta ya está dibujada con sus dos proyecciones. La traza horizontal H está en el plano horizontal (cota nula) y la vertical V en el plano vertical (alejamiento nulo). Empieza por los dos puntos que caen en la L.T.: H'' donde r'' la corta y V' donde la corta r'.", fact: "H'' y V' están siempre en la L.T." },
          { title: "Segundo paso: a partir de ellos", text: "Ahora las otras dos proyecciones de cada traza: H' está sobre r' y V'' sobre r'', cada una en la misma perpendicular a la L.T. que su pareja." },
        ],
        {
          question: "Arrastra H'' y V' a la L.T. donde la cortan las proyecciones de la recta; después H' y V''.",
          hint: "H'' es donde r'' corta a la L.T.; H' está sobre r' en la misma perpendicular. V' es donde r' corta a la L.T.; V'' está sobre r'' en la misma perpendicular.",
          explanation: "La traza horizontal tiene cota nula: su proyección vertical está en la L.T. y la horizontal sobre r'. La traza vertical tiene alejamiento nulo: su proyección horizontal está en la L.T. y la vertical sobre r''.",
        },
      ),
      benchTask(
        "recta-trazas-2-practica",
        "Coloca las trazas de la recta s",
        "recta-trazas-2-practica",
        [
          { title: "Primer paso: en la L.T.", text: "Esta recta pasa por el segundo diedro. Empieza por los dos puntos que caen en la L.T.: H'' donde s'' la corta y V' donde la corta s'.", fact: "H'' y V' están siempre en la L.T." },
          { title: "Segundo paso: a partir de ellos", text: "Ahora H' sobre s' y V'' sobre s'', en la perpendicular de su pareja. Fíjate en que aquí caen los dos sobre la L.T. (alejamiento negativo y cota positiva)." },
        ],
        {
          question: "Arrastra H'' y V' a la L.T. donde la cortan las proyecciones de la recta; después H' y V''.",
          hint: "H'' es donde s'' corta a la L.T.; H' está sobre s' en la misma perpendicular. V' es donde s' corta a la L.T.; V'' está sobre s'' en la misma perpendicular.",
          explanation: "Las trazas están donde la recta corta a los planos de proyección: H en el horizontal (H'' en la L.T.) y V en el vertical (V' en la L.T.).",
        },
      ),
    ],
  },
  {
    title: "Rectas que se cortan o se cruzan",
    lessonSlug: "recta-diedrico-trazas-dt1",
    steps: [
      benchTask(
        "rectas-cortan-practica",
        "Rectas que se cortan",
        "rectas-cortan-practica",
        [
          { title: "Punto de corte", text: "Las rectas r y s están dibujadas con sus dos proyecciones: las horizontales en naranja, bajo la L.T., y las verticales en azul, sobre ella. Si se cortan, tienen un punto común P. Colócalo: primero P′, donde se cortan r′ y s′, y después P″, donde se cortan r″ y s″.", fact: "Si se cortan: P′ y P″ en una misma perpendicular." },
        ],
        {
          question: "Arrastra P′ al corte de r′ y s′, y P″ al corte de r″ y s″.",
          hint: "P′ es el corte de las proyecciones horizontales; P″ el de las verticales, y los dos están en la misma perpendicular a la L.T.",
          explanation: "Dos rectas que se cortan tienen un punto común, así que los cortes de sus proyecciones están en una misma perpendicular a la L.T.",
        },
      ),
      benchTask(
        "rectas-cruzan-practica",
        "Rectas que se cruzan",
        "rectas-cruzan-practica",
        [
          { title: "Cortes que no coinciden", text: "Las proyecciones de r y m se cortan, pero ¿en puntos de una misma perpendicular? Coloca Q′ en el corte de r′ y m′, y R″ en el corte de r″ y m″, y compáralos.", fact: "Si no coinciden: las rectas se cruzan." },
        ],
        {
          question: "Arrastra Q′ al corte de r′ y m′, y R″ al corte de r″ y m″. ¿Están en una misma perpendicular a la L.T.?",
          hint: "Q′ es el corte de las proyecciones horizontales; R″ el de las verticales. Dibuja mentalmente la perpendicular a la L.T. por cada uno.",
          explanation: "Si los cortes no están en una misma perpendicular, no son las proyecciones de un punto común: las rectas se cruzan.",
        },
      ),
    ],
  },
  {
    title: "Posiciones particulares de la recta",
    lessonSlug: "posiciones-recta-diedrico-dt1",
    steps: [
      ejercicio(
        0,
        "recta-perpendicular-ph-practica",
        "Recta perpendicular al plano horizontal",
        { title: "Recta a", text: "Una recta perpendicular al plano horizontal se ve desde arriba como un punto. Elige otro punto B de la recta: B' cae justo sobre A', y B'' puede ir a la altura que quieras en la perpendicular a la L.T. por A''.", fact: "Perpendicular al PH: a' es un punto." },
        "Todos los puntos de la recta tienen el mismo alejamiento y la misma x: B' cae encima de A'. Solo cambia la cota, y la de B la eliges tú.",
        "Perpendicular al plano horizontal: su proyección horizontal es un punto y la vertical es perpendicular a la L.T. Solo tiene traza horizontal.",
      ),
      ejercicio(
        1,
        "recta-perpendicular-pv-practica",
        "Recta perpendicular al plano vertical",
        { title: "Recta d", text: "Una recta perpendicular al plano vertical se ve de frente como un punto. Elige otro punto B de la recta: B'' cae justo sobre A'', y B' puede ir a la distancia que quieras en la perpendicular a la L.T. por A'.", fact: "Perpendicular al PV: d'' es un punto." },
        "Todos los puntos de la recta tienen la misma cota y la misma x: B'' cae encima de A''. Solo cambia el alejamiento, y el de B lo eliges tú.",
        "Perpendicular al plano vertical: su proyección vertical es un punto y la horizontal es perpendicular a la L.T. Solo tiene traza vertical.",
      ),
      ejercicio(
        2,
        "recta-paralela-lt-practica",
        "Recta paralela a la línea de tierra",
        { title: "Recta r", text: "Paralela a la línea de tierra: todos sus puntos tienen la misma cota y el mismo alejamiento, así que las dos proyecciones son paralelas a la L.T.", fact: "Paralela a la L.T.: no tiene trazas." },
        "B'' a la misma altura que A'' y B' a la misma distancia de la L.T. que A'.",
        "Paralela a la L.T.: las dos proyecciones son paralelas a la L.T. y la recta no corta a ningún plano de proyección.",
      ),
      ejercicio(
        3,
        "recta-horizontal-practica",
        "Recta paralela al plano horizontal",
        { title: "Recta h", text: "Paralela al plano horizontal: todos sus puntos tienen la misma cota, así que h'' es paralela a la L.T. Su proyección horizontal h' es oblicua, y hay infinitas: la inclinación la eliges tú al colocar B'.", fact: "Horizontal: h'' paralela a la L.T." },
        "Misma cota: B'' a la altura de A''. El alejamiento sí cambia: B' más cerca o más lejos de la L.T. que A'.",
        "Paralela al plano horizontal: la proyección vertical es paralela a la L.T. y la horizontal oblicua. Solo tiene traza vertical.",
      ),
      ejercicio(
        4,
        "recta-frontal-practica",
        "Recta frontal",
        { title: "Recta f", text: "Paralela al plano vertical (frontal): todos sus puntos están al mismo alejamiento, así que f' es paralela a la L.T. Su proyección vertical f'' es oblicua, y hay infinitas: la inclinación la eliges tú al colocar B''.", fact: "Frontal: f' paralela a la L.T." },
        "Mismo alejamiento: B' a la misma distancia de la L.T. que A'. La cota sí cambia: B'' más arriba o más abajo que A''.",
        "Frontal: la proyección horizontal es paralela a la L.T. y la vertical oblicua. Solo tiene traza horizontal.",
      ),
      ejercicio(
        5,
        "recta-corta-lt-practica",
        "Recta que corta a la línea de tierra",
        { title: "Recta o", text: "Una recta oblicua que corta a la línea de tierra tiene un punto P con cota y alejamiento nulos: sus dos proyecciones pasan por P. Coloca B' y B'' sobre las rectas que unen A' y A'' con P." },
        "o'' pasa por A'' y por P; o' pasa por A' y por P. B va entre A y P.",
        "Oblicua que corta a la L.T.: las dos proyecciones pasan por el punto de corte, que es a la vez traza horizontal y vertical.",
      ),
      ejercicio(
        6,
        "recta-perfil-practica",
        "Recta de perfil",
        { title: "Recta p", text: "Una recta de perfil está en un plano perpendicular a la L.T.: sus dos proyecciones son perpendiculares a la L.T. y quedan en la misma línea de referencia que A." },
        "B'' y B' en la misma perpendicular a la L.T. que A, con otra cota y otro alejamiento.",
        "De perfil: ambas proyecciones son perpendiculares a la L.T. y están en la misma línea; para ver su inclinación hace falta la vista en el espacio o una tercera proyección.",
      ),
    ],
  },
  {
    title: "Trazas del plano",
    lessonSlug: "plano-diedrico-trazas-dt1",
    steps: [
      benchTask(
        "plano-trazas-practica",
        "Dibuja las trazas de cada plano",
        "plano-trazas-practica",
        [
          { title: "Plano α", text: "Un plano oblicuo corta a la línea de tierra en un punto N, donde se encuentran sus dos trazas. La traza horizontal α₁ va en el plano horizontal (bajo la L.T.) y la vertical α₂ en el vertical (sobre ella). Las dos son oblicuas a la L.T." },
          { title: "Plano β", text: "Un plano proyectante horizontal es perpendicular al plano horizontal: su traza vertical β₂ es perpendicular a la L.T. y la horizontal β₁ es cualquiera.", fact: "Perpendicular al PH: β₂ ⟂ L.T." },
          { title: "Plano γ", text: "Un plano proyectante vertical es perpendicular al plano vertical: su traza horizontal γ₁ es perpendicular a la L.T. y la vertical γ₂ es cualquiera.", fact: "Perpendicular al PV: γ₁ ⟂ L.T." },
        ],
        {
          question: "Arrastra los extremos de las dos trazas: la horizontal por debajo de la L.T. y la vertical por encima, las dos saliendo de N, con la posición que pide cada plano.",
          hint: "Un plano perpendicular a un plano de proyección tiene perpendicular a la L.T. la traza del otro plano. Las demás trazas son oblicuas.",
          explanation: "Plano oblicuo: dos trazas oblicuas que se cortan en la L.T. Proyectante horizontal: la traza vertical es perpendicular a la L.T. Proyectante vertical: la traza horizontal es perpendicular a la L.T.",
        },
      ),
      benchTask(
        "plano-especiales-practica",
        "Dibuja las trazas de cada plano",
        "plano-especiales-practica",
        [
          { title: "Perpendicular al 1.er bisector", text: "Las trazas de un plano perpendicular al primer bisector son simétricas respecto de la L.T. Dada α₁, arrastra un punto de α₂ al lugar simétrico.", fact: "1.er bisector: trazas simétricas." },
          { title: "Perpendicular al 2.º bisector", text: "Si el plano es perpendicular al segundo bisector, las dos trazas coinciden: β₂ es la misma recta que β₁, con su parte sobre la L.T. al otro lado de N.", fact: "2.º bisector: trazas coincidentes." },
          { title: "Paralelo a la L.T.", text: "Las dos trazas de un plano paralelo a la línea de tierra son paralelas a ella. Con un punto de cada traza, lleva el extremo de cada una a la misma distancia de la L.T.", fact: "Paralelo a la L.T.: α₁ ∥ α₂ ∥ L.T." },
        ],
        {
          question: "Arrastra el extremo de la traza que falta para que el plano tenga la posición pedida.",
          hint: "Primer bisector: simétrica respecto de la L.T. Segundo bisector: la misma recta. Paralelo a la L.T.: horizontales a la altura de cada punto dado.",
          explanation: "Las trazas del plano delatan su posición: simétricas (perpendicular al primer bisector), coincidentes (perpendicular al segundo) o paralelas a la L.T. (plano paralelo a la línea de tierra).",
        },
      ),
    ],
  },
  {
    title: "Rectas y puntos de un plano",
    lessonSlug: "pertenencia-punto-recta-plano-dt1",
    steps: [
      benchTask(
        "plano-pertenencia-practica",
        "Recta y punto en un plano",
        "plano-pertenencia-practica",
        [
          { title: "Recta r en α", text: "Se da el plano α por sus trazas y la proyección horizontal r' de una recta del plano. Una recta está en un plano si sus trazas están sobre las trazas del mismo nombre: coloca H' y H'' (sobre α₁) y V' y V'' (sobre α₂).", fact: "H sobre α₁ y V sobre α₂." },
          { title: "Punto P en α", text: "Para hallar P'' a partir de P' se usa una recta del plano que pase por P: su horizontal. h' es paralela a α₁ por P'; su traza vertical V está en α₂ y h'' es paralela a la L.T. por V''." },
        ],
        {
          question: "Coloca las proyecciones que faltan para que la recta o el punto pertenezcan al plano α.",
          hint: "Las trazas de la recta van sobre las del plano. Para el punto: horizontal del plano, con h' paralela a α₁ y h'' paralela a la L.T.",
          explanation: "Una recta pertenece a un plano si sus trazas están sobre las trazas del plano. Un punto pertenece a un plano si está en una recta del plano; con la horizontal se halla la proyección que falta.",
        },
      ),
      benchTask(
        "plano-lineas-practica",
        "Rectas notables de un plano",
        "plano-lineas-practica",
        [
          { title: "Frontal", text: "La frontal del plano α a 60 de alejamiento tiene f' paralela a la L.T. a esa distancia, y f'' paralela a α₂. Coloca H' donde f' corta a α₁, H'' en la L.T. y F'' sobre f''.", fact: "Frontal: f'' paralela a α₂." },
          { title: "Máxima pendiente", text: "La línea de máxima pendiente por Q es perpendicular a las horizontales del plano: en la planta, l' es perpendicular a α₁. Halla H' (el pie de la perpendicular desde Q' a α₁) y H''.", fact: "LMP: l' ⟂ α₁." },
          { title: "Máxima inclinación", text: "La línea de máxima inclinación por Q es perpendicular a las frontales del plano: en el alzado, l'' es perpendicular a α₂. Halla V'' (el pie de la perpendicular desde Q'' a α₂) y V'.", fact: "LMI: l'' ⟂ α₂." },
        ],
        {
          question: "Coloca las proyecciones que faltan para dibujar cada recta notable del plano α.",
          hint: "Frontal: paralela a la L.T. en planta y a α₂ en alzado. Máxima pendiente: perpendicular a α₁ en planta. Máxima inclinación: perpendicular a α₂ en alzado.",
          explanation: "Las rectas notables de un plano se reconocen por su relación con las trazas: la frontal es paralela a α₂, la de máxima pendiente es perpendicular a α₁ y la de máxima inclinación perpendicular a α₂.",
        },
      ),
    ],
  },
  {
    title: "Rectas de perfil y tercera proyección",
    lessonSlug: "rectas-perfil-tercera-proyeccion-dt1",
    steps: [
      benchTask(
        "perfil-tercera-practica",
        "Tercera proyección de un punto y de una recta de perfil",
        "perfil-tercera-practica",
        [
          { title: "Tercera proyección de A", text: "Un plano de perfil β, perpendicular a la L.T., se abate sobre el vertical y éste sobre el horizontal. A₁ tiene la cota de A″ (a esa altura sobre la L.T.) y el alejamiento de A′ (a esa distancia a la derecha de β).", fact: "A₁: cota de A″, alejamiento de A′." },
          { title: "Recta de perfil por sus trazas", text: "Una recta de perfil se da por sus trazas H′ y V″, en una misma perpendicular a la L.T. Su tercera proyección r₁ une V₁ y H₁. Con ella se halla A″ a partir de A′: coloca H₁, V₁, A₁ y A″.", fact: "H₁ en la L.T.; V₁ en la traza β." },
        ],
        {
          question: "Coloca las proyecciones que faltan en el plano de perfil β y, en la segunda recta, también A″.",
          hint: "Alejamiento: a la derecha de β (se lleva con un arco de centro O hasta la L.T.). Cota: a la altura sobre la L.T. (paralela a la L.T.).",
          explanation: "En el plano de perfil las coordenadas de un punto son su alejamiento (hacia la derecha de β) y su cota (hacia arriba). Con la tercera proyección se resuelven problemas de rectas de perfil, que en la épura quedan confundidas.",
        },
      ),
      benchTask(
        "perfil-trazas-practica",
        "Trazas de una recta de perfil",
        "perfil-trazas-practica",
        [
          { title: "Recta r", text: "Una recta de perfil se da por dos puntos A y B, y sus proyecciones se confunden en una perpendicular a la L.T. Ya están las terceras proyecciones A₁ y B₁ y la recta r₁ que las une. Halla H₁ y V₁ y llévalos a la épura como H′ y V″.", fact: "H₁ en la L.T.; V₁ en β." },
          { title: "Recta s", text: "Misma construcción con otra recta, que pasa por el segundo diedro: A tiene alejamiento negativo, así que A₁ queda a la izquierda de β." },
        ],
        {
          question: "Coloca H₁ y V₁ donde r₁ corta a la L.T. y a β, y después H′ y V″ en la perpendicular de la recta.",
          hint: "H₁ está en la L.T. y V₁ en β. H′ queda bajo la L.T. tanto como H₁ está a la derecha de O; V″ está a la altura de V₁.",
          explanation: "En la tercera proyección la recta de perfil se ve como una recta cualquiera: donde corta a la L.T. está la traza horizontal y donde corta a β, la traza vertical. Se refieren a la épura con un arco de centro O y con una paralela a la L.T.",
        },
      ),
    ],
  },
  {
    title: "Figuras planas",
    lessonSlug: "figura-plana-diedrico-dt1",
    steps: [
      benchTask(
        "figura-plana-practica",
        "Proyección horizontal de un triángulo en un plano",
        "figura-plana-practica",
        [
          {
            title: "Triángulo en el plano α",
            text: "Se da el plano α por sus trazas y la proyección vertical 1″2″3″ de un triángulo contenido en él. Por cada vértice se pasa una horizontal del plano: h″ corta a α₂ en V″, V′ está en la L.T. y h′ por V′ es paralela a α₁. El vértice está en h′, en su perpendicular. Para el vértice 1 está ya dibujada la construcción: coloca 1′, y después halla 2′ y 3′ tú.",
            fact: "Horizontal del plano: h′ ∥ α₁, h″ ∥ L.T.",
          },
        ],
        {
          question: "Arrastra 1′, 2′ y 3′ a su sitio para completar la proyección horizontal del triángulo.",
          hint: "Por cada vértice: h″ paralela a la L.T. hasta α₂ (V″), perpendicular hasta la L.T. (V′), h′ paralela a α₁ por V′, y el vértice sobre h′ en la perpendicular de su proyección vertical.",
          explanation: "Una figura contenida en un plano se proyecta vértice a vértice con rectas del plano; la horizontal es la más cómoda porque h″ es paralela a la L.T. y h′ paralela a α₁.",
        },
      ),
    ],
  },
];

const POR_ID = new Map(diedricoPracticas.flatMap((group) => group.steps).map((step) => [step.id, step]));

/** El mismo ejercicio dentro de su lección: así se practica al estudiar la teoría y también suelto desde el tema. */
export function ejercicioDiedrico(id: string): LessonStep {
  const step = POR_ID.get(id);
  if (!step) {
    throw new Error(`Ejercicio de diédrico desconocido: ${id}`);
  }
  return step;
}
