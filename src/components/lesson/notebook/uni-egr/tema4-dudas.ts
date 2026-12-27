import type { NotebookDoubt } from "../tutor";

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const D01_DOUBTS: Pages = [
  [d("cuantas", "¿Siempre tres vistas?", "No: las necesarias para definir la pieza.", "Una placa puede quedar clara con una vista y el espesor; aquí piden las tres para practicar la correspondencia.")],
  [d("diedro", "¿Qué es el primer diedro?", "El sistema europeo de colocar las vistas.", "La pieza queda entre tú y el plano de dibujo. En el tercer diedro, usado en Estados Unidos, la planta va arriba.")],
  [d("cuarenta", "¿Por qué a 45°?", "Porque así un fondo sigue midiendo lo mismo al girar.", "La recta convierte una horizontal en una vertical sin cambiar la distancia. También vale el compás.")],
  [d("alzado", "¿Cómo elijo el alzado?", "La cara que más dice de la forma.", "Entre dos parecidas, la que deje menos líneas ocultas en las otras vistas.")],
  [d("pista-sitio", "No sé cuál es cada vista", "Busca primero la que tiene el mismo ancho que el alzado.", "Las que van encima y debajo comparten anchos; las de los lados comparten alturas.")],
];
export const D02_DOUBTS: Pages = [
  [d("cotas-iso", "¿Tengo que medir exacto?", "En un croquis, respeta proporciones.", "Usa las cotas para repartir el espacio: si algo mide la mitad que otra cosa, que se note.")],
  [d("orden-bloques", "¿Por dónde empiezo?", "Por el volumen mayor.", "Sobre él se apoyan los demás y luego se vacían los agujeros. Así no olvidas ninguno.")],
  [d("cuando-oculta", "¿Cuándo una línea es oculta?", "Cuando hay material entre tú y ella.", "Ponte en la dirección de cada vista: lo que no asoma por el hueco o el contorno va a trazos.")],
  [d("inclinada", "¿Cómo sale una cara inclinada?", "De canto en una vista y deformada en las otras.", "Donde se ve de canto es una línea inclinada; en las demás ves un rectángulo más estrecho.")],
  [d("pista-planta", "¿Qué no puedo olvidar?", "La ranura está por debajo.", "Desde arriba no se ve, pero tiene dos paredes: ¿con qué tipo de línea van?")],
  [d("papel-orden", "¿Dibujo una vista entera y luego otra?", "Mejor a la vez.", "Cada elemento se pone en las tres vistas antes de pasar al siguiente.")],
];
export const D03_DOUBTS: Pages = [
  [d("imaginar", "No me imagino la pieza", "No hace falta al principio.", "Con las guías salen los vértices; al unirlos, la forma aparece.")],
  [d("sentido", "¿Hacia qué lado cae la recta?", "Baja hacia la derecha.", "La parte delantera está abajo en la planta y debe quedar a la derecha del perfil.")],
  [d("coinciden", "Dos aristas caen en la misma línea", "Se dibuja una sola.", "Si una es vista y otra oculta, gana la vista.")],
  [d("comprobar", "¿Cómo compruebo el perfil?", "Por las medidas totales.", "Su alto es el del alzado y su ancho es el fondo de la planta.")],
  [d("pista-perfil", "¿Qué contorno tiene?", "El de la sección con rampa.", "Fíjate en la planta: qué fondos tienen las aristas, y en el alzado, sus alturas.")],
  [d("papel-45", "¿Cómo trazo la recta a 45°?", "Con la escuadra, que tiene dos ángulos de 45°.", "Apoya uno de sus lados cortos en una horizontal y traza por el lado largo.")],
];
export const D04_DOUBTS: Pages = [
  [d("favorable", "¿Qué es la posición favorable?", "La que enseña más y deforma menos lo redondo.", "En caballera, los círculos de frente; en isométrica, que ningún detalle quede tapado.")],
  [d("reduccion", "¿Qué es el coeficiente de reducción?", "Un factor para los fondos.", "Sin él la caballera parece demasiado larga. En isométrica real sería 0,816, y suele ignorarse.")],
  [d("elipse", "¿Cómo dibujo la elipse?", "Dentro de un rombo.", "Dibuja el cuadrado que rodea al círculo en esa cara: la elipse toca el centro de sus cuatro lados.")],
  [d("fondo-agujero", "¿Se ve el círculo de detrás?", "Solo la parte que asoma por el agujero.", "Si el espesor es pequeño frente al diámetro, se ve un arco.")],
  [d("pista-iso", "¿Por qué no me salen las aristas?", "Todas van paralelas a un eje.", "Empieza por el vértice de abajo, delante y a la izquierda, y sigue las medidas: 10 mm es un paso de la trama.")],
];
export const D05_DOUBTS: Pages = [
  [d("angulos", "¿Cambian los ángulos con la escala?", "No.", "Solo cambian las longitudes; la forma es la misma.")],
  [d("grosor", "¿Cómo distingo en lápiz?", "Con dos durezas o dos puntas.", "Lo importante es que la gruesa destaque claramente de las finas.")],
  [d("cajetin", "¿El cajetín puntúa?", "Se pide que la lámina diga la escala.", "Escríbela siempre, aunque el cajetín venga impreso.")],
  [d("medir", "¿Y si la cota es vertical?", "Se mide igual, en vertical.", "Vale cualquier cota; la más larga da menos error.")],
  [d("pista-escala", "No sé cuál elegir", "Multiplica los dos lados por cada factor.", "Deben caber el ancho y el alto a la vez.")],
];
