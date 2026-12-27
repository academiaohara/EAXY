import { renglones } from "@/components/lesson/notebook/uni-inf/tema4";
import type { DoubtSection } from "@/lib/tutor/doubts";
import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;
const en = (at: number, id: string, question: string, pasos: [string, string][], result: string): DoubtSection => ({
  at,
  doubts: [duda(id, question, pasos.map(([say, tex]) => ({ say, tex })), result)],
});

/** Tema 3. Entorno y estrategia: «¿por qué?» de los pasos, por id de pregunta. */
export const DUDAS_TEMA_3: TestDoubts = {
  "e3-planta": [en(1, "e3-pl-municipal", "¿No es específica, si solo vale en ese municipio?", [["Miramos a qué empresas obliga.", renglones("bar; taller; fábrica")], ["Vemos que no distingue por sector.", renglones("todas: general")]], "Cuenta a quién afecta, no el tamaño de la zona.")],
  "e3-factor": [en(1, "e3-fa-ventas", "¿No es económico, si bajan las ventas?", [["Separamos la causa y el efecto.", renglones("causa: más gente mayor", "efecto: menos ventas")], ["Clasificamos por la causa.", renglones("demografía")]], "Casi todo acaba afectando a las ventas; decide el origen.")],
  "e3-sustitutivo": [en(2, "e3-su-lujo", "¿Y para un reloj de lujo?", [["Pensamos por qué se compra: por adorno, no por la hora.", renglones("necesidad: lucirlo")], ["Entonces buscamos otro producto para eso.", renglones("una pulsera; una joya")]], "Cambia la necesidad y cambia el sustitutivo.")],
  "e3-poder": [en(1, "e3-po-proveedor", "¿Vale lo mismo para los proveedores?", [["Damos la vuelta al razonamiento.", renglones("pocos proveedores: mandan ellos")], ["Si además nos cuesta cambiar, mandan más.", renglones("coste de cambio alto")]], "Sí: gana poder el lado que tiene menos participantes y más grandes.")],
  "e3-rivalidad": [en(2, "e3-ri-crece", "¿Por qué pelean menos si crece?", [["Encontramos clientes nuevos cada año.", renglones("más clientes para todas")], ["Crecemos sin quitárselos a nadie.", renglones("menos guerra de precios")]], "Hay sitio para todas.")],
  "e3-concesion": [en(1, "e3-co-fin", "¿Y cuando acabe la concesión?", [["La Administración la saca otra vez a concurso.", renglones("fin del plazo: nuevo concurso")], ["Entonces nos podemos presentar también las demás.", renglones("la barrera se abre")]], "La barrera dura lo que dura la concesión.")],
  "e3-especifico": [en(2, "e3-es-salida", "¿Qué tiene que ver con salir del sector?", [["Al cerrar, vendemos las máquinas.", renglones("horno: casi nadie lo compra")], ["Si recuperamos muy poco, preferimos seguir.", renglones("barrera de salida")]], "Los activos específicos atan a la empresa a su sector.")],
  "e3-escala": [en(1, "e3-ec-fijos", "¿Por qué no se dividen los 6 €?", [["Ese dato ya lo tenemos por unidad.", r`C_{vu} = 6\ \text{€}`], ["Solo repartimos lo que se paga una vez al año.", r`\dfrac{C_f}{Q}`]], "Se reparten los costes fijos; el variable se suma tal cual.")],
  "e3-dafo": [en(2, "e3-da-fortaleza", "¿Cuándo sería una fortaleza?", [["Cuando depende de nosotros.", renglones("panel propio más eficiente")], ["La ayuda la tenemos nosotros y también las rivales.", renglones("igual para todas: externa")]], "Una fortaleza es algo que la empresa hace o tiene.")],
  "e3-interno": [en(1, "e3-in-corregir", "¿Para qué sirve separar lo interno?", [["Lo interno lo podemos cambiar.", renglones("debilidad: se corrige")], ["A lo externo solo nos adaptamos.", renglones("amenaza: protegerse")]], "Porque se actúa de forma distinta con cada cosa.")],
  "e3-nivel": [en(2, "e3-ni-competitiva", "¿Cuál sería una decisión competitiva?", [["Tomamos uno de los negocios, los hoteles.", renglones("¿cómo ganamos a otros hoteles?")], ["Elegimos entre precio y algo distinto.", renglones("costes o diferenciación")]], "Decidir cómo compiten los hoteles, una vez dentro.")],
  "e3-valor": [en(2, "e3-va-hornear", "¿Y formar a los panaderos no es producir?", [["Al formar, no tocamos ninguna galleta.", renglones("formación: personas")], ["También formamos a los repartidores y a los comerciales.", renglones("sirve a toda la empresa")]], "Es de apoyo: mejora todas las actividades primarias.")],
  "e3-atras": [en(1, "e3-at-arriba", "¿Por qué se dice aguas arriba?", [["Imaginamos la cadena como un río.", renglones("nace: materia prima", "acaba: cliente")], ["Subimos el río al ir hacia el proveedor.", renglones("arriba: hacia atrás")]], "Arriba está la materia prima.")],
  "e3-adelante": [en(2, "e3-ad-gana", "¿Qué gana con tiendas propias?", [["Nos quedamos con el margen del vendedor.", renglones("sin intermediario")], ["Y tratamos directamente con el cliente.", renglones("imagen; servicio; datos")]], "Margen y control de la venta, a cambio de más inversión.")],
  "e3-subcontratar": [en(1, "e3-sb-perder", "¿Y qué se pierde?", [["Dejamos la calidad y el plazo en otras manos.", renglones("menos control")], ["Pagamos también el beneficio de la otra.", renglones("precio = su coste + su margen")]], "Control y, a veces, parte del margen.")],
  "e3-diversificar": [en(2, "e3-di-ahorro", "¿Qué se ahorra al compartir técnica?", [["Usamos los mismos ingenieros y las mismas máquinas.", renglones("I+D; taller; proveedores")], ["Repartimos esos costes entre dos productos.", renglones("menos coste por unidad")]], "Se reparten costes que habría que pagar igual.")],
  "e3-conjunta": [en(2, "e3-cj-absorcion", "¿En qué se diferencia de una absorción?", [["En la absorción, una de las dos desaparece.", renglones("A + B: queda A")], ["Aquí contamos tres empresas al final.", renglones("A; B; C")]], "En la empresa conjunta nadie deja de existir.")],
  "e3-innovacion": [en(1, "e3-no-ejemplo", "¿Cómo distingo una de otra?", [["Preguntamos si el cliente nota el cambio.", renglones("sí: producto", "no: proceso")], ["Lo probamos con un robot que pinta coches.", renglones("mismo coche; menos coste")]], "Si solo cambia la fábrica, es de proceso.")],
  "e3-riesgo": [en(2, "e3-rg-defensa", "¿Cómo se defiende la empresa?", [["Protegemos el invento y la marca.", renglones("patente; marca registrada")], ["Y seguimos innovando antes de que nos copien.", renglones("producto nuevo cada poco")]], "Con protección legal e innovación continua.")],
};
