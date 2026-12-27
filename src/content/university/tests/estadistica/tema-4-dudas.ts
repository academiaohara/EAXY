import type { DoubtSection } from "@/lib/tutor/doubts";
import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;
const en = (at: number, id: string, question: string, pasos: [string, string][], result: string): DoubtSection => ({
  at, doubts: [duda(id, question, pasos.map(([say, tex]) => ({ say, tex })), result)],
});

export const DUDAS_TEMA_4: TestDoubts = {
  "est4-insesgado": [en(2, "est4-insesgado-d", "¿Puede fallar un estimador insesgado?", [["En una muestra concreta, sí:", r`\bar x \ne \mu`], ["En promedio, no:", r`E(\bar X) = \mu`]], "Acierta de media, no cada vez.")],
  "est4-media-vale-5": [en(2, "est4-media-vale-5-d", "¿Cómo de cerca?", [["Lo mide el error típico:", r`\dfrac{\sigma}{\sqrt n}`], ["Con más datos es menor.", r`n \uparrow`]], "Depende de la dispersión y del tamaño.")],
  "est4-mejores-notas": [en(2, "est4-mejores-notas-d", "¿Y si fueran 200 de los mejores?", [["Seguiría sesgada:", r`\bar x > \mu`], ["El tamaño no corrige la selección.", r`n = 200`]], "Más datos sesgados no ayudan.")],
  "est4-error-tipico": [en(2, "est4-error-tipico-d", "¿Y la varianza de la media?", [["Es la varianza entre n:", r`\dfrac{144}{36} = 4`], ["Su raíz es la desviación:", r`\sqrt 4 = 2`]], "La varianza es 4 y la desviación, 2.")],
  "est4-z-o-t": [en(2, "est4-z-o-t-d", "¿Por qué se pierde un grado?", [["S usa la media de la muestra:", r`\sum (x_i - \bar x) = 0`], ["Solo quedan libres:", r`n - 1`]], "Por eso son 11.")],
  "est4-significado": [en(2, "est4-significado-d", "¿Y mi intervalo concreto?", [["Ya está calculado:", r`[a;\ b]`], ["Contiene la media o no la contiene.", r`\mu \in [a;\ b]`]], "La confianza describe el método.")],
  "est4-sube-confianza": [en(2, "est4-sube-confianza-d", "¿Qué se gana y qué se pierde?", [["Ganamos seguridad:", r`0{,}99 > 0{,}90`], ["Perdemos precisión:", r`E \uparrow`]], "Más seguro, pero menos preciso.")],
  "est4-sube-alfa": [en(2, "est4-sube-alfa-d", "¿Qué valores de α son habituales?", [["Los pequeños:", r`\alpha = 0{,}05`], ["Con ellos la confianza es alta:", r`1 - 0{,}05 = 0{,}95`]], "0,01; 0,05 o 0,1.")],
  "est4-sube-n": [en(2, "est4-sube-n-d", "¿Y para dividir entre 10?", [["Hace falta el cuadrado:", r`10^2 = 100`], ["Es decir, multiplicar n por:", r`100`]], "Cien veces más muestra.")],
  "est4-dos-extremos": [en(2, "est4-dos-extremos-d", "¿Por qué comparten centro?", [["Los dos salen de la misma media:", r`\bar x \pm E`], ["Solo cambia el error.", r`E`]], "El centro no depende de la confianza.")],
  "est4-veinte-encuestados": [en(2, "est4-veinte-encuestados-d", "¿Qué haríamos para poder calcularlo?", [["Ampliar la muestra:", r`n \ge 30`], ["Que además sea aleatoria.", r`X_1, \ldots, X_n`]], "Encuestar al menos a 30 personas.")],
  "est4-juntar-muestras": [en(2, "est4-juntar-muestras-d", "¿Cuándo valdría promediar?", [["Si los tamaños fueran iguales:", r`n_1 = n_2`], ["Entonces las dos pesan lo mismo.", r`\dfrac{\hat p_1 + \hat p_2}{2}`]], "Solo con muestras del mismo tamaño.")],
  "est4-caso-peor": [en(2, "est4-caso-peor-d", "¿Sobran datos?", [["Si p es distinta, el producto es menor:", r`0{,}9 \cdot 0{,}1 = 0{,}09`], ["El error real queda por debajo.", r`0{,}09 < 0{,}25`]], "Puede sobrar muestra, nunca faltar.")],
  "est4-redondeo": [en(2, "est4-redondeo-d", "¿Y si saliera 96 exacto?", [["Entonces 96 cumple justo:", r`E = E_{max}`], ["No hace falta subir.", r`n = 96`]], "Con un entero exacto se toma tal cual.")],
};
