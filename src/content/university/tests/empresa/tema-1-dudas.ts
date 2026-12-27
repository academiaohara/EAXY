import { renglones } from "@/components/lesson/notebook/uni-emp/tema1";
import type { DoubtSection } from "@/lib/tutor/doubts";
import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;
const en = (at: number, id: string, question: string, pasos: [string, string][], result: string): DoubtSection => ({
  at,
  doubts: [duda(id, question, pasos.map(([say, tex]) => ({ say, tex })), result)],
});

/** Tema 1. Organización de la actividad económica: «¿por qué?» de los pasos, por id de pregunta. */
export const DUDAS_TEMA_1: TestDoubts = {
  "e1-escasez": [en(1, "e1-es-rico", "¿Un país rico también tiene escasez?", [["Tiene más recursos, pero los seguimos contando con un límite.", renglones("suelo; horas; personas")], ["Y siempre encontramos algo más que hacer con ellos.", renglones("más sanidad; más vivienda; más ocio")]], "Sí: tiene más, pero no para todo.")],
  "e1-oportunidad": [en(2, "e1-op-suya", "¿Y si la nave ya está pagada?", [["Lo que costó ya no lo recuperamos elijamos lo que elijamos.", renglones("compra: igual en los tres casos")], ["Comparamos solo lo que nos daría a partir de ahora.", r`900\ \text{€ al mes}`]], "Da igual: el alquiler que se deja de cobrar sigue siendo un coste.")],
  "e1-decisiones": [en(1, "e1-de-utilidad", "¿Qué es la utilidad?", [["Llamamos así a la satisfacción que da consumir algo.", renglones("un café a primera hora: mucha")], ["No la medimos en euros, y cambia de una persona a otra.", renglones("para quien no toma café: ninguna")]], "El bienestar que le da a cada uno lo que compra.")],
  "e1-flujo": [en(1, "e1-fl-capital", "¿Las familias tienen el capital?", [["Las empresas son de alguien: buscamos a los dueños.", renglones("socios; ahorradores")], ["Por prestar su dinero cobramos una renta.", renglones("beneficios; intereses")]], "Sí, al final los dueños son personas.")],
  "e1-mixta": [en(2, "e1-mi-pura", "¿Existe la economía de mercado pura?", [["Necesitaríamos un Estado que no interviniera en nada.", renglones("sin impuestos; sin normas")], ["En la práctica siempre encontramos algo de intervención.", renglones("leyes; policía; carreteras")]], "Casi no: los países se colocan entre los dos extremos.")],
  "e1-curva": [en(1, "e1-cu-porque", "¿Qué pasa si cambia la renta?", [["Volvemos a la función y sustituimos otra vez.", r`R = 40 \Rightarrow 2 \cdot 40 + 20 = 100`], ["Nos sale otra recta, paralela a la primera.", r`Q_d = 100 - 4P`]], "La curva se desplaza a la derecha.")],
  "e1-equilibrio": [en(1, "e1-eq-despejar", "¿De dónde sale el 90?", [["Pasamos el 20 a la izquierda, sumando.", r`70 + 20 = 90`], ["Y los precios los juntamos a la derecha.", r`P + 2P = 3P`]], "Es la suma de los dos números sueltos.")],
  "e1-precio-fijado": [en(2, "e1-pf-venden", "¿Cuántas unidades se venden?", [["Aunque pidamos 20, solo hay 5 a la venta.", r`Q_o = 5`], ["Al resto de compradores los dejamos sin producto.", r`20 - 5 = 15`]], "Se venden 5: manda la cantidad menor.")],
  "e1-excedente": [en(2, "e1-ex-hasta", "¿Hasta dónde baja?", [["Al bajar, vendemos más y ofrecemos menos.", renglones("la diferencia se reduce")], ["Paramos cuando ya no sobra nada.", r`Q_o = Q_d`]], "Hasta el precio de equilibrio.")],
  "e1-sustitutivo": [en(2, "e1-su-pan", "¿Y si subiera el pan, que se come con ella?", [["Pan y margarina los usamos juntos: son complementarios.", renglones("menos pan; menos margarina")], ["Moveríamos la demanda al otro lado.", renglones("demanda: a la izquierda")]], "La demanda de margarina iría a la izquierda.")],
  "e1-movimiento": [en(2, "e1-mo-renta", "¿Cuándo se movería la curva?", [["Buscamos un cambio que no sea el precio del pan.", renglones("renta; gustos; otros precios")], ["Entonces, al mismo precio, compraríamos otra cantidad.", renglones("P igual; Q distinta")]], "Cuando cambia cualquier cosa menos su propio precio.")],
  "e1-costes": [en(2, "e1-co-demanda", "¿Los clientes no compran menos?", [["Sí, compran menos juguetes, pero porque los pagamos más caros.", renglones("P sube; cantidad demandada baja")], ["La curva de demanda la dejamos quieta.", renglones("solo se mueve la oferta")]], "Baja la cantidad, no la demanda.")],
  "e1-monopolio": [en(2, "e1-mn-barrera", "¿Por qué no entra otra empresa?", [["Buscamos lo que se lo impide.", renglones("patente; concesión; red muy cara")], ["Lo llamamos barrera de entrada.", renglones("sin barrera, el monopolio no dura")]], "Porque hay una barrera de entrada.")],
  "e1-monopolistica": [en(2, "e1-ml-precio", "¿Puede subir el precio sin perder a nadie?", [["Si subimos un poco, los clientes fieles se quedan.", renglones("algo de poder de mercado")], ["Si subimos mucho, se van a la de al lado.", renglones("hay cuarenta y nueve más")]], "Puede subirlo algo, pero pierde a parte de sus clientes.")],
  "e1-pib": [en(2, "e1-pi-suyo", "¿En qué PNB cuenta entonces?", [["Miramos el país de la empresa.", renglones("PNB del país de la empresa")], ["Así no la contamos dos veces como nacional.", renglones("una empresa: un solo PNB")]], "En el del país del que es la empresa.")],
  "e1-pnn": [en(2, "e1-pn-pin", "¿Y cuánto valdría el PIN?", [["Sumamos lo producido en el país.", r`\text{PIB} = 40 + 30 = 70`], ["Restamos la depreciación en el país.", r`\text{PIN} = 70 - (5 + 4) = 61`]], "61, que es otra de las opciones.")],
  "e1-paro": [en(1, "e1-pa-resto", "¿Qué pasa con los otros 10 millones?", [["Los sacamos restando.", r`30 - 20 = 10`], ["Ni trabajan ni buscan trabajo, así que los llamamos inactivos.", renglones("estudiantes; jubilados; otros")]], "Son inactivos y no entran en la tasa de paro.")],
  "e1-inflacion": [en(1, "e1-in-base", "¿Por qué no se divide entre 100?", [["Dividiríamos la subida entre un año que no toca.", r`\dfrac{3{,}24}{100} \cdot 100 = 3{,}24\,\%`], ["Comparamos siempre con el año justo anterior.", r`\dfrac{3{,}24}{108} \cdot 100 = 3\,\%`]], "La base es el IPC del año anterior.")],
  "e1-deficit": [en(2, "e1-df-malo", "¿Es siempre malo?", [["Pensamos en un país que compra máquinas fuera.", renglones("importa hoy; produce más mañana")], ["Si dura muchos años, tenemos que financiarlo con deuda.", renglones("déficit seguido: deuda con el exterior")]], "Depende de en qué se gaste y de cuánto dure.")],
};
