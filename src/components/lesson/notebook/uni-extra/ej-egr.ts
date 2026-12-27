import type { EjExtra } from "./ejercicios";

const r = String.raw;
const e = (set: string, lesson: number, level: EjExtra["level"], kind: string, title: string, statement: string, steps: EjExtra["steps"], answer: string, answerTex: string): EjExtra => ({ set, lesson, level, kind, title, statement, steps, answer, answerTex });

export const EJ_EGR: EjExtra[] = [
  e("egr1-ejercicios", 6, "basico", "Trazas", "Identificar un plano", "Un plano tiene traza vertical inclinada y traza horizontal perpendicular a la línea de tierra. Di qué plano es y cómo se ve su alzado.", [
    [r`\alpha \perp LT`, "Miramos la traza horizontal.", "¿Qué indica?", "Vemos que el plano es perpendicular al vertical.", "Es de canto."],
    [r`\text{plano de canto}`, "Lo clasificamos.", "¿Y el alzado?", "Vemos todo el plano sobre su traza α′.", "Como una recta."],
  ], "Plano de canto; en alzado es una recta", r`\text{de canto}`),
  e("egr1-ejercicios", 7, "basico", "Diedros", "Situar un punto", "Un punto tiene cota $-20$ y alejamiento $35$. Di su diedro y dónde quedan sus proyecciones.", [
    [r`\text{cota} < 0, \ \text{alejamiento} > 0`, "Leemos los signos.", "¿Qué diedro?", "Buscamos en la tabla: el cuarto.", "Cota negativa."],
    [r`\text{las dos bajo LT}`, "Colocamos las proyecciones.", "¿A qué distancia?", "Ponemos a′ a 20 y a a 35.", "Las dos debajo."],
  ], "4.º diedro; las dos bajo la línea de tierra", r`4^\circ \ \text{diedro}`),
  e("egr1-ejercicios", 8, "medio", "Sólidos", "Dos tubos iguales", "Dos cilindros de $40$ mm de diámetro se cortan a $90^\\circ$ con ejes en el mismo plano. ¿Qué se dibuja en el alzado?", [
    [r`D_1 = D_2`, "Comprobamos los diámetros.", "¿Qué implica?", "Recordamos que la intersección son dos elipses.", "Planas."],
    [r`\text{dos rectas a } 45^\circ`, "Se ven de canto.", "¿Por qué 45°?", "Unimos los cruces de los contornos.", "Forman un cuadrado de 40."],
  ], "Dos rectas a 45° que se cruzan", r`45^\circ`),
  e("egr4-ejercicios", 6, "basico", "Cónica", "Cuántas fugas", "Se dibuja una caja girada $30^\\circ$ respecto del cuadro, con el ojo por encima. Di cuántos puntos de fuga hay y qué caras se ven.", [
    [r`2 \ \text{puntos de fuga}`, "Miramos la orientación.", "¿Por qué dos?", "Vemos que ninguna cara es paralela al cuadro.", "Hay dos direcciones horizontales que fugan."],
    [r`\text{dos laterales y la superior}`, "Miramos la altura del ojo.", "¿Cuál falta?", "No vemos la de abajo.", "El ojo está arriba."],
  ], "Dos fugas; dos caras laterales y la superior", r`F_1, \ F_2`),
  e("egr4-ejercicios", 7, "medio", "Tangencias", "Enlace entre circunferencias", "Un arco de radio $20$ es tangente exterior a dos circunferencias de radios $15$ y $25$. ¿A qué distancia de cada centro está su centro?", [
    [r`d_1 = 20 + 15 = 35`, "Primera tangencia exterior.", "¿Sumo o resto?", "Sumamos porque es exterior.", "Los radios van seguidos."],
    [r`d_2 = 20 + 25 = 45`, "Segunda tangencia.", "¿Cómo hallo el centro?", "Trazamos dos arcos con esos radios y los cortamos.", "Desde cada centro."],
  ], "35 y 45", r`35 \ \text{y} \ 45`),
  e("egr6-ejercicios", 5, "basico", "Norma", "Escala de un plano", "En un plano a escala $1:5$ un eje mide $36$ mm sobre el papel. ¿Cuánto mide y qué cota lleva?", [
    [r`36 \cdot 5 = 180`, "Deshacemos la escala.", "¿Multiplico o divido?", "Multiplicamos porque el dibujo está reducido.", "1:5."],
    [r`\text{cota} = 180`, "La cota es la real.", "¿Y la escala?", "La indicamos en el cajetín.", "No en la cota."],
  ], "180 mm", r`180`),
  e("egr7-ejercicios", 8, "medio", "Esquemas", "Leer un circuito de agua", "Un esquema muestra depósito, bomba, retención y válvula en serie. Explica qué hace cada elemento.", [
    [r`\text{bomba}`, "Impulsa el agua desde el depósito.", "¿Hacia dónde?", "Seguimos la punta del triángulo.", "Es la impulsión."],
    [r`\text{retención}`, "Impide que el agua vuelva.", "¿Cuándo actúa?", "La vemos cerrar al parar la bomba.", "Protege la bomba."],
    [r`\text{válvula}`, "Permite cerrar o regular.", "¿Por qué al final?", "La usamos para controlar el caudal.", "Y para aislar."],
  ], "La bomba impulsa, la retención evita el retroceso y la válvula regula", r`\text{bomba} \rightarrow \text{retención} \rightarrow \text{válvula}`),
];
