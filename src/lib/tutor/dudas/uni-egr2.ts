import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

const COURSE = "Ingeniería; Expresión Gráfica";
const r = String.raw;
/** [pregunta, [frase, cuenta?][], conclusión] */
type D = [string, [string, string?][], string];
const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uegr2-${slug}`, setId: "egr2-ejercicios", index, course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const steps = pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) }));
    const doubt: Doubt = { id: `uegr2-${slug}-${k + 1}`, question, steps, result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_EGR2: ExerciseDoubts[] = [
  ejercicio(0, "vientos", [
    ["¿Por qué el eje pasa por M?", [["M es común a los dos vientos: si el eje pasa por él, nos ahorramos moverlo."]], "Un solo eje sirve para las dos rectas."],
    ["¿De dónde sale el 25?", [["Restamos las coordenadas de M y P en planta.", r`40 - 20 = 20, \quad 45 - 30 = 15`]], "Es la diagonal en planta, el radio del giro."],
    ["¿Por qué los puntos no suben?", [["Giramos alrededor de una vertical: nos movemos siempre a la misma altura."]], "La cota se conserva."],
    ["¿Puedo medir en la planta?", [["En planta solo vemos la parte horizontal y nos falta la altura."]], "Se mide en el alzado, después del giro."],
    ["¿Por qué P tiene más ángulo?", [["Los dos suben 60, pero en P avanzamos menos en horizontal."]], "Menos avance y la misma subida: más empinado."],
  ]),
  ejercicio(1, "ramal", [
    ["¿Por qué no trazo la perpendicular en alzado?", [["Solo vemos recto el ángulo en la vista paralela a la tubería, que aquí es la planta."]], "En el alzado el ángulo no es de 90°."],
    ["¿Cómo sé la cota de Q?", [["Q está en AB y toda la tubería la tenemos a cota 30."]], "La cota de Q es 30."],
    ["¿Qué estamos girando?", [["Giramos solo el ramal PQ, con Q quieto."]], "Así el ramal queda frontal."],
    ["¿De dónde sale el 16?", [["Restamos las cotas de P y de Q.", r`46 - 30 = 16`]], "Es el cateto vertical del triángulo."],
  ]),
  ejercicio(2, "rampa", [
    ["¿A qué distancia pongo la línea nueva?", [["Donde tengamos sitio: la distancia no cambia la medida."]], "Basta con que sea paralela."],
    ["¿Qué medida copiamos?", [["Copiamos las cotas, porque no hemos cambiado el plano horizontal."]], "Cotas 10 y 40 desde la línea nueva."],
    ["¿Por qué ese ángulo es con el suelo?", [["En la vista nueva seguimos teniendo el suelo en la línea de tierra."]], "Es la pendiente de la rampa."],
    ["¿De dónde sale el 15?", [["Medimos la distancia de A′ a la primera línea nueva, igual que la de B′."]], "Al ser iguales, los dos puntos coinciden."],
  ]),
  ejercicio(3, "placa", [
    ["¿Cómo reconozco una horizontal?", [["Miramos las cotas: si dos puntos tienen la misma, la recta es horizontal."]], "En alzado se ve paralela a la línea de tierra."],
    ["¿Por qué perpendicular a A′B′?", [["La máxima pendiente la encontramos a 90° de las horizontales, y se ve así en planta."]], "Cualquier otra recta tiene menos pendiente."],
    ["¿Y si giro hacia la derecha?", [["Nos saldría el mismo triángulo, reflejado."]], "Valen los dos sentidos."],
    ["¿De dónde sale el 40?", [["Restamos las cotas de B y de F.", r`50 - 10 = 40`]], "Es lo que sube la placa en 30 de avance."],
  ]),
  ejercicio(4, "codo", [
    ["¿Para qué necesito H?", [["Nos da una recta horizontal dentro del plano, que hará de bisagra."]], "Sin horizontal no hay charnela sobre la que abatir así."],
    ["¿Por qué no se mueve H?", [["Está en la charnela, y lo que está en el eje de giro nos queda quieto."]], "A y H no cambian."],
    ["¿Por qué el radio no es 24?", [["El 24 es lo que vemos en planta; B está además 32 más alto."]], "El radio real es 40."],
    ["¿Cómo hallo (C) sin otro triángulo?", [["La recta BH abatida pasa por (B) y por H′, así que bajamos C′ en perpendicular hasta ella."]], "Se llama afinidad y ahorra trabajo."],
    ["¿No es 180 menos ese ángulo?", [["Nos piden el ángulo entre los tramos BA y BC, el que forman en B."]], "El desvío del codo sería el suplementario."],
  ]),
  ejercicio(5, "cara", [
    ["¿Podría usar CD como charnela?", [["Sí: también es horizontal y obtendríamos la misma forma."]], "Elegimos la que deja el dibujo libre."],
    ["¿De dónde salen 24 y 32?", [["Restamos alejamientos y cotas entre C y AB.", r`50 - 26 = 24, \quad 42 - 10 = 32`]], "Son los catetos del triángulo."],
    ["¿Por qué (D) no necesita triángulo?", [["CD es paralela a la charnela: nos queda a la misma distancia."]], "Basta una paralela."],
    ["¿Es un rectángulo?", [["Vemos que C está desplazado 12 respecto a A a lo largo de la charnela."]], "No: es un paralelogramo."],
  ]),
  ejercicio(6, "pliegue", [
    ["¿Por qué basta un cambio?", [["La arista ya es horizontal y en planta la tenemos en verdadera magnitud."]], "Solo falta ponerla de punta."],
    ["¿Por qué coinciden A y B?", [["Miramos a lo largo de la arista y los dos tienen cota 20."]], "La arista se ve como un punto."],
    ["¿Y el resto de cada cara?", [["Todos sus puntos nos caen sobre la misma línea."]], "Con un punto por cara basta."],
    ["¿Por qué restamos a 180?", [["Vemos que cada cara sube desde la horizontal hacia un lado distinto."]], "Entre las dos queda lo que falta hasta 180°."],
    ["¿Cuál de los dos pongo?", [["Escribimos los dos diciendo cuál es cuál."]], "104,25° es el ángulo de la pieza; 75,75° lo que se dobla."],
  ]),
  ejercicio(7, "agujero", [
    ["¿Por qué 60 y no 120?", [["La inclinación la medimos con el suelo, que es el suplementario del ángulo interior."]], "La cara sube a 60°."],
    ["¿Por qué no se acorta ese diámetro?", [["Es paralelo al pliegue, que es horizontal: nos sale entero en planta."]], "Es el eje mayor."],
    ["¿Por qué coseno?", [["Proyectamos sobre el suelo un segmento inclinado 60°.", r`28 \cos 60^\circ = 14`]], "Queda la mitad."],
    ["¿Qué se hace con el ángulo de cada punto?", [["Lo usamos en el círculo abatido; en planta solo se acorta una dirección."]], "La otra coordenada no cambia."],
    ["¿Puedo trazar la elipse con dos arcos?", [["Si usamos arcos, los 8 puntos dejan de cumplirse."]], "Une los puntos a mano o con plantilla."],
  ]),
  ejercicio(8, "conducto", [
    ["¿Importa dónde corto?", [["No: cualquier corte perpendicular nos da el mismo contorno."]], "Solo cambia cuánto queda a cada lado."],
    ["¿En qué orden van 24 y 36?", [["Recorremos el contorno desde la arista 1 sin saltarnos ninguna."]], "24, 36, 24 y 36."],
    ["¿De dónde sale el 64?", [["Vemos que las aristas de arriba acaban 16 antes que las de abajo en cada extremo.", r`80 - 16 = 64`]], "Ahí terminan por la derecha."],
    ["¿Y el 16?", [["Repartimos la diferencia en los dos extremos.", r`\dfrac{80 - 48}{2} = 16`]], "Cada inglete retrasa 16."],
    ["¿Para qué el área?", [["Nos sirve de control y para saber cuánta chapa hace falta."]], "Longitud media por perímetro."],
  ]),
  ejercicio(9, "cono", [
    ["¿Por qué la generatriz no es 24?", [["El 24 es solo la del tronco; necesitamos la distancia hasta el vértice."]], "La del cono completo es 72."],
    ["¿Por qué r entre g?", [["Igualamos el arco del sector con la circunferencia de la base.", r`72 \cdot \dfrac{\pi}{2} = 2\pi \cdot 18`]], "De ahí sale el ángulo."],
    ["¿Cuadra el arco pequeño?", [["Lo comprobamos con el diámetro menor.", r`48 \cdot \dfrac{\pi}{2} = 2\pi \cdot 12`]], "Sí cuadra."],
    ["¿Para qué la cuerda?", [["En papel nos ayuda a abrir los 90° sin transportador."]], "Es la diagonal de un cuadrado de lado 72."],
  ]),
];
