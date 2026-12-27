import { renglones } from "@/components/lesson/notebook/uni-emp/tema2";
import type { DoubtSection } from "@/lib/tutor/doubts";
import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;
const en = (at: number, id: string, question: string, pasos: [string, string][], result: string): DoubtSection => ({
  at,
  doubts: [duda(id, question, pasos.map(([say, tex]) => ({ say, tex })), result)],
});

/** Tema 2. La empresa y sus tipos: «¿por qué?» de los pasos, por id de pregunta. */
export const DUDAS_TEMA_2: TestDoubts = {
  "e2-abierto": [en(2, "e2-ab-finalista", "¿Y qué es finalista?", [["Miramos si el sistema persigue algo.", renglones("objetivo: beneficio; valor")], ["La empresa lo hace, así que la llamamos también finalista.", renglones("abierto y finalista")]], "Que tiene un fin. Es otra propiedad, distinta de ser abierto.")],
  "e2-subsistema": [en(1, "e2-su-director", "¿Y si lo negocia el director?", [["No miramos quién lo hace, sino qué mueve.", renglones("préstamo: dinero")], ["El puesto de esa persona no nos cambia la tarea.", renglones("financiero")]], "Sigue siendo del financiero.")],
  "e2-flujo-real": [en(1, "e2-fr-servicio", "¿Un servicio es un flujo real?", [["En el flujo real contamos todo lo que no es dinero ni información.", renglones("bienes; servicios")], ["Un viaje en taxi lo ponemos aquí.", renglones("taxi: servicio que sale")]], "Sí: reales son los bienes y los servicios.")],
  "e2-valor": [en(2, "e2-va-reparto", "¿Todos reciben lo mismo?", [["Primero hacemos crecer el total.", renglones("más riqueza que repartir")], ["Después lo repartimos, y ahí cada grupo negocia su parte.", renglones("sueldos; precios; dividendos")]], "No: se maximiza el total, y el reparto es otra discusión.")],
  "e2-stakeholders": [en(2, "e2-st-relevante", "¿Todos pesan lo mismo?", [["No les damos la misma importancia en cada decisión.", renglones("ruido: vecinos", "sueldos: plantilla")], ["Pero no descartamos a ninguno de entrada.", renglones("internos y externos")]], "No, pero todos cuentan.")],
  "e2-rsc": [en(1, "e2-rs-ley", "¿Cumplir la ley no es ser responsable?", [["Es el punto de partida, y lo exigimos a todas las empresas.", renglones("ley: mínimo común")], ["Con la RSC vamos un paso más allá.", renglones("ley + compromiso")]], "Es necesario, pero no basta para hablar de RSC.")],
  "e2-pymes": [en(2, "e2-py-incluye", "¿Las micro también son pymes?", [["Leemos las siglas: pequeña y mediana empresa.", renglones("pyme")], ["Dentro contamos tres tamaños.", renglones("micro; pequeña; mediana")]], "Sí, y son la mayor parte.")],
  "e2-mediana": [en(2, "e2-me-balance", "¿Qué es el balance?", [["Sumamos todo lo que tiene la empresa.", renglones("naves; máquinas; dinero…")], ["Al total lo llamamos balance o activo total.", renglones("30 millones")]], "El valor de todo lo que posee. Se ve en el Tema 4.")],
  "e2-construccion": [en(2, "e2-co-agencia", "¿Y una agencia que vende pisos?", [["No transforma nada: ponemos en contacto a dos personas.", renglones("vendedor; comprador")], ["Eso lo contamos como servicio.", renglones("terciario")]], "Sería del sector terciario.")],
  "e2-mixta": [en(2, "e2-mi-control", "¿Quién manda entonces?", [["Contamos votos según el capital.", r`70\,\% > 50\,\%`], ["Los particulares pueden decidir si nos ponemos de acuerdo.", renglones("control: privado")]], "Los particulares, si votan juntos; pero la empresa es mixta.")],
  "e2-sin-minimo": [en(2, "e2-sm-antes", "¿No eran 3000 €?", [["Hasta 2022 usábamos esa cifra.", renglones("antes: 3000 €")], ["La ley la bajó, y hoy partimos de 1 €.", renglones("ahora: 1 €")]], "Era el mínimo antiguo. La respuesta es la misma con las dos leyes.")],
  "e2-sl": [en(1, "e2-sl-vender", "¿Se pueden vender las participaciones?", [["Entre socios las vendemos sin problema, salvo que los estatutos digan otra cosa.", renglones("a un socio: libre")], ["A alguien de fuera necesitamos el permiso de la sociedad.", renglones("a un extraño: con permiso")]], "Sí, pero no con la libertad de una acción.")],
  "e2-deudas": [en(2, "e2-de-evitar", "¿Cómo podría haberlo evitado?", [["Creando una sociedad separamos los dos patrimonios.", renglones("SL: responsabilidad limitada")], ["Entonces arriesgamos solo lo aportado.", renglones("casa y ahorros: a salvo")]], "Con una sociedad, si no firma avales.")],
  "e2-reserva": [en(1, "e2-re-hasta", "¿Hasta cuándo se guarda el 20 %?", [["Sumamos capital y reserva cada año.", r`1000 + 400 = 1400\ \text{€}`], ["Paramos al llegar a la cifra de la ley.", r`3000\ \text{€}`]], "Hasta que capital y reserva sumen 3000 €.")],
  "e2-desembolso": [en(2, "e2-ds-sl", "¿En la limitada también se paga una parte?", [["No: las participaciones las pagamos enteras desde el principio.", renglones("SL: 100 %")], ["Solo en la anónima podemos dejar una parte para después.", renglones("SA: 25 % como mínimo")]], "No, en la limitada se paga todo al constituirla.")],
  "e2-junta": [en(2, "e2-ju-letras", "¿Qué son n y N?", [["Con la minúscula contamos las acciones del socio.", renglones("n: las suyas")], ["Con la mayúscula contamos todas.", renglones("N: el total")]], "Las acciones del socio y las de toda la sociedad.")],
  "e2-consejo": [en(1, "e2-cn-interes", "¿Los directivos no quieren lo mismo que los dueños?", [["Como dueños queremos beneficio y que suba la acción.", renglones("dueños: dividendos")], ["Como directivos podemos preferir más sueldo o más poder.", renglones("directivos: sueldo; poder")]], "No siempre, y a eso se le llama conflicto de intereses.")],
  "e2-laboral": [en(1, "e2-la-votos", "¿Se vota como en una cooperativa?", [["En la laboral contamos el capital de cada uno.", renglones("más acciones: más votos")], ["En la cooperativa contamos personas.", renglones("un socio: un voto")]], "No: en la laboral el voto depende del capital.")],
  "e2-cooperativa": [en(2, "e2-cp-regla", "¿Por qué dice «por regla general»?", [["En algunas cooperativas admitimos que un socio tenga algún voto más.", renglones("voto plural: excepciones")], ["Aun así, le ponemos un límite.", renglones("como mucho, un tercio")]], "Porque la ley permite excepciones con límite.")],
};
