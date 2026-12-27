import type { DoubtSection } from "@/lib/tutor/doubts";

import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;
const en = (at: number, id: string, question: string, pasos: [string, string?][], result: string): DoubtSection => ({
  at, doubts: [duda(id, question, pasos.map(([say, tex]) => ({ say, ...(tex ? { tex } : {}) })), result)],
});

export const DUDAS_TEMA_7: TestDoubts = {
  "qca7-depende": [en(1, "qca7-t-dep", "¿No sale más producto si añado reactivo?", [["Sí sale más producto, pero también queda más reactivo."], ["Comprobamos que el cociente vuelve a valer lo mismo."]], "Cambia la composición, no la constante.")],
  "qca7-solidos": [en(1, "qca7-t-sol", "¿Los sólidos no cuentan?", [["Su concentración no cambia, así que no los escribimos."], ["Tampoco los contamos al restar moles.", r`\Delta n = n_{gas,p} - n_{gas,r}`]], "En Δn solo entran los gases.")],
  "qca7-negativa": [en(1, "qca7-t-neg", "¿Y un logaritmo de K negativo?", [["Ese sí lo podemos tener: significa K menor que 1."], ["Ejemplificamos con un décimo.", r`\ln 0{,}1 \approx -2{,}3`]], "Negativo puede ser ln K, no K.")],
  "qca7-q-mayor": [en(1, "qca7-t-mayor", "¿Cómo recuerdo el sentido?", [["Imaginamos Q como la cantidad de producto que ya hay."], ["Si sobra respecto de K, lo gastamos."]], "La mezcla mueve Q hacia K.")],
  "qca7-calculo-q": [en(1, "qca7-t-calc", "¿Por qué no sale Q = 2?", [["Leemos el coeficiente como un exponente, no como un factor."], ["Elevamos la concentración.", r`[\text{HI}]^2 = 1^2`]], "Elevamos al cuadrado; no multiplicamos por 2.")],
  "qca7-tabla": [en(1, "qca7-t-tabla", "¿Siempre es negativo el reactivo?", [["Lo es si la reacción avanza hacia la derecha."], ["Si calculamos Q y supera a K, cambiamos todos los signos."]], "El signo depende del sentido.")],
  "qca7-n2o4": [en(1, "qca7-t-n2o4", "¿De dónde sale 8,08?", [["Nos sale si multiplicamos en vez de dividir.", r`0{,}32 \cdot 0{,}082 \cdot 308 \approx 8{,}08`], ["Comprobamos el despeje.", r`K_p = K_c (RT)^1`]], "Para pasar a Kc dividimos entre RT cuando Δn = 1.")],
  "qca7-presion": [en(2, "qca7-t-pres", "¿Cambia K al comprimir?", [["Mantenemos la temperatura, así que K es la misma."], ["Cambiamos solo las presiones, y con ellas Q."]], "Se mueve la composición, no la constante.")],
  "qca7-nitrato": [en(3, "qca7-t-nitr", "¿Por qué van tres moles de gas?", [["Sumamos uno de N₂O y dos de agua.", r`1 + 2 = 3`], ["Contamos cero moles de gas en el sólido."]], "El sólido no suma nada.")],
  "qca7-catalizador": [en(2, "qca7-t-cat", "¿Para qué se pone entonces?", [["Con él llegamos antes al equilibrio."], ["Obtenemos la misma composición, pero en menos tiempo."]], "Gana tiempo, no rendimiento.")],
  "qca7-inerte": [en(2, "qca7-t-iner", "¿Y a presión constante?", [["Entonces aumentamos el volumen y las parciales bajan."], ["Vemos que Q cambia si hay distinto número de moles de gas."]], "Iría hacia el lado con más moles de gas.")],
  "qca7-signo-g": [en(1, "qca7-t-signo", "¿No se forma nada de producto?", [["Sí formamos algo: K es pequeña, pero no nula."], ["Ponemos un ejemplo.", r`e^{-2} \approx 0{,}14`]], "En el equilibrio dominan los reactivos.")],
  "qca7-hoff": [en(2, "qca7-t-hoff", "¿Cómo sale el signo positivo?", [["Al subir T, el paréntesis nos queda negativo.", r`\dfrac{1}{T_2} - \dfrac{1}{T_1} < 0`], ["Lo multiplicamos por un número negativo."]], "Menos por menos: positivo.")],
  "qca7-solido-masa": [en(2, "qca7-t-masa", "¿Por qué no 0,60 al cuadrado?", [["Recordamos que la total suma los dos gases."], ["Repartimos antes entre los dos.", r`2p = 0{,}60`]], "En Kp van las presiones parciales.")],
};
