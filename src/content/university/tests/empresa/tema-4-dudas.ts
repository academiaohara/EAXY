import { renglones } from "@/components/lesson/notebook/uni-emp/tema4";
import type { DoubtSection } from "@/lib/tutor/doubts";
import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;
const en = (at: number, id: string, question: string, pasos: [string, string][], result: string): DoubtSection => ({
  at,
  doubts: [duda(id, question, pasos.map(([say, tex]) => ({ say, tex })), result)],
});

/** Tema 4. Decisiones de inversión y financiación: «¿por qué?» de los pasos, por id de pregunta. */
export const DUDAS_TEMA_4: TestDoubts = {
  "e4-clientes": [en(1, "e4-cl-deuda", "¿No es una deuda?", [["Sí, pero nos la debe el cliente: no es de la empresa.", renglones("clientes: nos deben")], ["Si debemos nosotros, hablamos de proveedores.", renglones("proveedores: debemos")]], "Es deuda de otro: para la empresa, un derecho.")],
  "e4-reservas": [en(2, "e4-re-donde", "¿Y dónde está ese dinero?", [["Lo buscamos en el activo, convertido en otras cosas.", renglones("máquinas; existencias; caja")], ["En las reservas solo decimos de dónde salió.", renglones("origen: beneficios")]], "Puede estar en cualquier parte del activo.")],
  "e4-diferencia": [en(2, "e4-di-reservas", "¿Las reservas no las pusieron los socios?", [["Son suyas, pero las ganamos con el negocio.", renglones("reservas: beneficios antiguos")], ["En el capital contamos solo lo que aportaron.", renglones("capital: aportaciones")]], "Son de los socios, pero no son capital.")],
  "e4-fondo": [en(2, "e4-fo-perdidas", "¿No significa que tiene pérdidas?", [["Las pérdidas las vemos en la cuenta de resultados.", renglones("ingresos menos gastos")], ["Aquí comparamos plazos de cobro y de pago.", renglones("AC frente a PC")]], "No: una empresa con beneficios también puede estar así.")],
  "e4-nomina": [en(1, "e4-no-siguiente", "¿Y si paga el día 5 del mes siguiente?", [["El gasto lo dejamos en el mes trabajado.", renglones("mes 1: gasto")], ["El pago lo apuntamos cuando sale el dinero.", renglones("mes 2: pago")]], "Serían dos momentos distintos.")],
  "e4-amortizacion": [en(1, "e4-am-prestamo", "¿Por qué no el préstamo?", [["Al devolverlo sale dinero: tenemos un pago.", renglones("caja baja")], ["También nos baja la deuda, así que no hay gasto.", renglones("deuda baja")]], "Es justo lo contrario: pago sin gasto.")],
  "e4-beneficio": [en(1, "e4-be-iniciales", "¿Por qué se suman las iniciales?", [["Ya las teníamos y también se podían vender.", r`2000 + 2000 = 4000\ \text{disponibles}`], ["Restamos lo que no se vendió.", r`4000 - 3000 = 1000`]], "El consumo es lo que había, más lo comprado, menos lo que queda.")],
  "e4-neto": [en(2, "e4-ne-orden", "¿Por qué no se quita antes el impuesto?", [["Los intereses los contamos como gasto, y rebajan el impuesto.", r`0{,}25 \cdot 40\,000 = 10\,000`], ["Al revés pagaríamos de más.", r`0{,}25 \cdot 50\,000 = 12\,500`]], "El impuesto va sobre el BAT.")],
  "e4-economica": [en(1, "e4-ec-intereses", "¿Y el 10 % de los recursos ajenos?", [["Lo usamos para la financiera, no para esta.", r`0{,}1 \cdot 2000 = 200\ \text{€}`], ["En el BAIT todavía no restamos intereses.", r`BAIT = 1000\ \text{€}`]], "Es un dato que aquí sobra.")],
  "e4-rotacion": [en(2, "e4-ro-directo", "¿Se puede hacer sin la rotación?", [["Calculamos el BAIT.", r`0{,}05 \cdot 400\,000 = 20\,000\ \text{€}`], ["Lo dividimos entre el activo.", r`\dfrac{20\,000}{100\,000} = 20\ \%`]], "Sí, y sale lo mismo.")],
  "e4-financiera": [en(2, "e4-fi-formula", "¿Sale igual con la fórmula del apalancamiento?", [["Calculamos la económica.", r`R_e = \dfrac{1000}{4000} = 25\ \%`], ["Le sumamos el efecto de la deuda.", r`25 + (25 - 10) \cdot 1 = 40\ \%`]], "Sí: 40 %.")],
  "e4-apalancamiento": [en(1, "e4-ap-cociente", "¿Por qué no se usa 0,2?", [["Con 0,2 comparamos la deuda con el activo.", r`\dfrac{FA}{A} = 0{,}2`], ["En la fórmula necesitamos compararla con lo propio.", r`\dfrac{FA}{FP} = 0{,}25`]], "Son dos cocientes distintos.")],
  "e4-credito": [en(2, "e4-cr-comision", "¿Lo que no usa es gratis?", [["A veces pagamos una pequeña comisión por tenerlo disponible.", renglones("comisión de disponibilidad")], ["Los intereses los calculamos aparte.", renglones("intereses: solo de lo usado")]], "Puede haber comisión, pero no intereses.")],
  "e4-factoring": [en(2, "e4-fa-coste", "¿Por qué alguien querría ese riesgo?", [["Nos paga menos de lo que valen las facturas.", r`\text{factura } 1000 \Rightarrow \text{recibimos } 950`], ["Con esa diferencia pagamos el adelanto y el riesgo.", r`1000 - 950 = 50\ \text{€}`]], "Porque cobra por ello.")],
  "e4-actualizar": [en(2, "e4-ac-restar", "¿Por qué no se resta un 20 %?", [["Restando tendríamos 968 €.", r`0{,}8 \cdot 1210 = 968`], ["Los invertimos dos años y no llegamos.", r`968 \cdot 1{,}21 \approx 1171 < 1210`]], "Hay que deshacer una multiplicación, y eso es dividir.")],
  "e4-flujo": [en(2, "e4-fl-maquina", "¿Entonces la máquina no cuenta?", [["Sí: la contamos entera al comprarla.", r`-A\ \text{en el momento 0}`], ["Si restamos la amortización, la contamos dos veces.", r`A + 2000 + 2000 + \cdots`]], "Ya está en el desembolso inicial.")],
  "e4-van": [en(1, "e4-va-exponente", "¿Por qué un 3 y no un 2?", [["Esperamos tres años para cobrar los 15 000 €.", r`1{,}05 \cdot 1{,}05 \cdot 1{,}05 = 1{,}05^3`], ["El año sin flujo también lo contamos.", r`\dfrac{0}{1{,}05^2} = 0`]], "El exponente cuenta años, no cobros.")],
  "e4-elegir-van": [en(2, "e4-el-tir", "¿No es mejor ganar un 82 %?", [["El porcentaje lo aplicamos sobre lo invertido, que puede ser poco.", r`82\ \% \text{ de poco} < 72\ \% \text{ de mucho}`], ["Con el VAN comparamos euros.", r`124\,000 > 84\,000`]], "Al elegir uno solo, cuentan los euros que deja.")],
  "e4-tir": [en(2, "e4-ti-cero", "¿Qué significa una TIR de 0 %?", [["Cobramos lo mismo que pagamos.", r`60\,000 + 15\,000 = 75\,000`], ["No sacamos nada por haber esperado.", r`75\,000 - 75\,000 = 0`]], "Devuelve el dinero y nada más.")],
  "e4-plazo": [en(1, "e4-pl-simple", "¿Y sin actualizar?", [["Sumamos los flujos tal cual.", r`60\,000 + 0 + 15\,000 = 75\,000`], ["Llegaríamos justo al final del tercer año.", r`75\,000 = 75\,000`]], "Se recuperaría en 3 años; actualizando, no.")],
};
