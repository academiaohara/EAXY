import { dudasExtra } from "@/components/lesson/notebook/uni-extra/ejercicios";
import { EJ_OYE } from "@/components/lesson/notebook/uni-extra/ej-oye";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

const COURSE = "Ingeniería; Ondas y Electromagnetismo";
const r = String.raw;
/** [pregunta, [frase, cuenta?][], conclusión] */
type D = [string, [string, string?][], string];
const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uoye1-${slug}`,
  setId: "oye1-ejercicios",
  index,
  course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const steps = pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) }));
    const doubt: Doubt = { id: `uoye1-${slug}-${k + 1}`, question, steps, result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_OYE1: ExerciseDoubts[] = [
  ejercicio(0, "tercera", [
    ["¿Por qué apunta a la izquierda?", [["Ponemos en el origen una carga de prueba positiva."], ["La carga negativa de la izquierda nos la atrae."]], "Su campo va del origen hacia ella."],
    ["¿Por qué va hacia arriba?", [["La carga positiva está debajo y nos empuja lejos de ella."]], "Alejarse de una carga que está debajo es subir."],
    ["¿Por qué se le cambia el signo?", [["Queremos que las tres sumen cero.", r`\vec E_1 + \vec E_2 + \vec E_3 = 0`]], "El tercero deshace lo que hacen los otros dos."],
    ["¿De dónde sale la raíz de 2?", [["Medimos la diagonal del cuadrado de lado d.", r`r_3 = \sqrt{d^2 + d^2} = \sqrt{2}\,d`], ["Sumamos dos componentes iguales.", r`|\vec E_3| = \sqrt{2}\,k\,\dfrac{q}{d^2}`]], "Una sale de la distancia y otra del módulo."],
    ["¿Cómo sabemos el signo sin cuentas?", [["Miramos hacia dónde apunta el campo que necesitamos: abajo y a la derecha."]], "Va hacia donde está la carga, así que la carga atrae: es negativa."],
  ]),
  ejercicio(1, "triangulo", [
    ["¿Por qué la distancia es l?", [["En un triángulo equilátero vemos que los tres lados miden igual."]], "C está a un lado de cada carga."],
    ["¿Por qué coseno de 30?", [["Tenemos entre cada lado y la altura la mitad de 60 grados."]], "El coseno nos da la parte vertical."],
    ["¿Puede ser Q negativa?", [["Si fuera negativa nos atraería en C hacia abajo."], ["Sumaríamos dos campos en el mismo sentido."]], "No se anularían nunca."],
    ["¿Qué es a?", [["Usamos como incógnita la distancia que entra en Coulomb.", r`a = QC`]], "Es más cómodo que despejar d directamente."],
    ["¿Qué pasa si Q es muy grande?", [["Pedimos que a no pase de la altura.", r`a \le \dfrac{\sqrt{3}}{2}\,l`]], "Con Q mayor, el punto quedaría por debajo de la base, fuera del segmento."],
  ]),
  ejercicio(2, "eje", [
    ["¿Por qué va hacia +x?", [["La carga está a la derecha y es negativa: nos atrae."]], "El campo apunta hacia ella."],
    ["¿Por qué sale negativo E₂?", [["Contamos positivo hacia la derecha.", r`100 + E_2 = 50`]], "El signo dice que E₂ va hacia la izquierda."],
    ["¿Por qué q₂ es negativa si E₂ es negativo?", [["Vemos que q₂ está a la izquierda del origen."], ["Vemos que el campo apunta a la izquierda, hacia ella."]], "Una carga que atrae es negativa."],
    ["¿Por qué no elevamos las distancias al cuadrado?", [["Usamos el potencial, que va con 1/r.", r`V = k\,\dfrac{q}{r}`]], "El cuadrado es solo del campo."],
  ]),
  ejercicio(3, "sector", [
    ["¿Por qué no integramos el arco?", [["Tenemos todos sus puntos a la misma distancia R."]], "La distancia sale fuera de la integral."],
    ["¿Por qué valen igual los dos arcos?", [["El grande nos da doble carga y doble distancia."]], "Los dos factores se compensan."],
    ["¿De dónde sale el logaritmo?", [["Integramos 1/r entre R y 2R.", r`\ln 2R - \ln R = \ln 2`]], "La distancia cambia a lo largo del tramo."],
    ["¿No se anulan los dos tramos rectos?", [["El potencial no tiene dirección: sumamos números."]], "Con cargas del mismo signo se suman siempre."],
  ]),
  ejercicio(4, "cuadrante", [
    ["¿Por qué πR/2?", [["Tomamos la cuarta parte de la circunferencia.", r`\dfrac{2\pi R}{4} = \dfrac{\pi R}{2}`]], "Es la longitud que lleva la carga."],
    ["¿Por qué hay un signo menos?", [["Tenemos los trozos arriba y a la derecha."], ["Nos empujan hacia abajo y a la izquierda."]], "Las dos componentes salen negativas."],
    ["¿Por qué V/m y no N/C?", [["Podemos usar cualquiera de las dos."]], "Son la misma unidad."],
    ["¿Por qué E_y es igual sin integrar?", [["Al doblar por la diagonal vemos que el arco coincide consigo mismo."]], "El campo va por la diagonal."],
  ]),
  ejercicio(5, "hueca", [
    ["¿Por qué pasa la esfera por P?", [["Queremos E en P y que valga igual en toda la superficie."]], "Así sale de la integral."],
    ["¿De dónde sale 19/8?", [["Elevamos al cubo y restamos.", r`\left(\tfrac{3}{2}\right)^3 - 1 = \tfrac{27}{8} - 1 = \tfrac{19}{8}`]], "Es la corona que queda encerrada."],
    ["¿Qué pasa con la carga de fuera de r?", [["La dejamos fuera: por simetría no crea campo dentro de su radio."]], "Solo manda la carga encerrada."],
    ["¿Cómo se simplifica?", [["Dividimos las fracciones.", r`\dfrac{19/8}{27/4} = \dfrac{19}{54}`]], "Sobra una R, como debe ser en un campo."],
  ]),
  ejercicio(6, "coraza", [
    ["¿Por qué no multiplicamos ρ por el volumen?", [["Vemos que ρ no vale lo mismo en todas partes."]], "Hay que sumar capa a capa."],
    ["¿Por qué 0,15?", [["Ponemos el radio en metros.", r`15\ \text{cm} = 0{,}15\ \text{m}`]], "Más allá ya no hay carga de la esfera."],
    ["¿No influye la capa conductora?", [["Dejamos su carga fuera de la superficie."]], "A 25 cm solo cuenta la esfera."],
    ["¿Por qué es cero si hay carga?", [["Sabemos que un conductor en equilibrio no tiene campo dentro."]], "Su cara interior se carga hasta anularlo."],
    ["¿Y las cargas de cada cara?", [["Las sumamos y da la carga neta de la capa."]], "Por fuera solo importa la suma total."],
  ]),
  ejercicio(7, "barra", [
    ["¿Por qué podemos decir que es infinita?", [["Comparamos 200 m de largo con unos centímetros de radio."]], "Los extremos no se notan."],
    ["¿Por qué aparece R al cuadrado?", [["Encerramos una parte de la sección.", r`\lambda(r) = \lambda_1\,\dfrac{r^2}{R^2}`]], "La carga crece con el área."],
    ["¿No cuenta la corteza a 8 cm?", [["Tomamos una superficie menor que la corteza."]], "Lo de fuera no se encierra."],
    ["¿Cómo sabemos el sentido?", [["Sumamos las cargas encerradas.", r`2 - 4 = -2\ \text{nC}`]], "Negativa: el campo apunta hacia dentro."],
    ["¿Por qué no está todo fuera?", [["Ponemos un Gauss dentro del metal, donde E = 0."], ["Entonces encerramos carga total nula."]], "La cara interior lleva lo opuesto a la barra."],
  ]),
  ejercicio(8, "lamina", [
    ["¿Por qué hay un 2?", [["Vemos que el campo atraviesa las dos tapas."]], "Cada tapa aporta E por S."],
    ["¿Por qué 2d?", [["Medimos de una tapa a la otra, simétricas respecto a O."]], "Solo encerramos esa rebanada."],
    ["¿Por qué 3e/2?", [["Sumamos media lámina y la distancia a la cara.", r`\dfrac{e}{2} + e = \dfrac{3e}{2}`]], "Las distancias las medimos desde O."],
    ["¿Sale positivo por qué?", [["Avanzamos de O a A a favor del campo."]], "Así el potencial baja y O está más alto."],
  ]),
  ejercicio(9, "cilindro", [
    ["¿Por qué R² y no r²?", [["Fuera encerramos el cilindro entero, de radio R."]], "La r queda solo en el área lateral."],
    ["¿Por qué de A a B?", [["Queremos V_A menos V_B."]], "El límite de abajo es A."],
    ["¿Por qué no usamos V = 0 en el infinito?", [["Si integramos 1/r hasta el infinito, no converge."]], "Solo podemos hablar de diferencias."],
  ]),
  ejercicio(10, "dos", [
    ["¿Por qué con la fórmula de fuera?", [["Comparamos: A está a 4R de O y el radio es 2R."]], "Está fuera y la esfera actúa como puntual."],
    ["¿Por qué hacia +y si la carga es negativa?", [["La carga negativa nos atrae hacia su centro."]], "O′ está encima de A."],
    ["¿Se puede simplificar más?", [["Dejamos las dos componentes por separado."]], "Es un vector: no sumamos x con y."],
    ["¿Por qué aquí no hay cuadrados?", [["El potencial de fuera lo calculamos con 1/r."]], "El cuadrado es del campo."],
    ["¿Por qué cambia la fórmula en B?", [["Vemos que B está a R de O, dentro de la esfera de radio 2R."]], "Dentro, E crece con la distancia al centro."],
    ["¿De dónde salen 0,8 y 0,6?", [["Dividimos las coordenadas de O′ entre su distancia a O.", r`\left(\dfrac{4R}{5R},\ \dfrac{3R}{5R}\right)`]], "Es el vector unitario de la recta OO′."],
    ["¿Por qué 2R desde O′?", [["Restamos a la distancia entre centros.", r`5R - 3R = 2R`]], "Sigue fuera de la esfera pequeña."],
    ["¿Qué significa que sea negativo?", [["Vemos que C está a más potencial que A."]], "El campo frena: hay que empujar la carga desde fuera."],
  ]),
  ejercicio(11, "carcasa", [
    ["¿Por qué cero?", [["Dentro de la esfera que tomamos no hay nada."]], "Sin carga encerrada, con simetría, no hay campo."],
    ["¿Qué indica el signo menos?", [["Tenemos una densidad negativa."]], "El campo apunta hacia el centro."],
    ["¿Vale también más allá de R_3?", [["Sumamos la carcasa, que está descargada."]], "Sí: fuera de la carcasa se encierra lo mismo."],
    ["¿Por qué +Q dentro?", [["Ponemos un Gauss en el metal y la carga total debe ser cero."]], "La cara interior compensa la carga −Q."],
    ["¿Por qué solo R_3?", [["Integramos desde el infinito hasta la carcasa."], ["En el metal no cambiamos de potencial."]], "Todo el conductor vale lo que su cara exterior."],
    ["¿Cambia la cara interior?", [["Ahora encerramos q − Q y la cara interior pasa a Q − q."]], "La exterior queda con q − Q."],
  ]),
  ...dudasExtra(EJ_OYE, "oye1-ejercicios", 12, "Ingeniería; Ondas y Electromagnetismo"),
];
