/** Química; Tema 9: dudas de cada hoja de las lecciones. */
import type { NotebookDoubt } from "../tutor";

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const I01_DOUBTS: Pages = [
  [d("real", "¿Es una carga de verdad?", "No siempre: es la carga que tendría el átomo si los electrones de cada enlace se los llevara el más electronegativo.", "En los iones de un solo átomo sí coincide con la carga.")],
  [d("nombres", "¿Quién es el oxidante?", "El que se reduce: gana los electrones y por eso oxida al otro.", "El reductor es el que se oxida y entrega los electrones.")],
  [d("acidobase", "¿Todas las reacciones son redox?", "No. En las de ácido y base o de precipitación ningún número cambia.", "Basta con que un solo elemento cambie para que sea redox.")],
  [d("peroxido", "¿El oxígeno es siempre −2?", "Casi siempre. En los peróxidos, como H₂O₂, es −1.", "Y el hidrógeno es −1 en los hidruros metálicos, como NaH.")],
];

export const I02_DOUBTS: Pages = [
  [d("espectador", "¿Dónde han ido el K y el Cl?", "No cambian de número de oxidación: son espectadores.", "Vuelven al final, al escribir la ecuación molecular.")],
  [d("orden", "¿Por qué primero el oxígeno?", "Porque el agua que añadimos trae hidrógenos, que se ajustan después.", "La carga se deja para el final: los H⁺ la cambian.")],
  [d("electrones", "¿Pueden quedar electrones en la global?", "Nunca. Los que cede uno los gana el otro.", "Si quedan, está mal multiplicada alguna semirreacción.")],
  [d("basico", "¿Y en medio básico?", "Se ajusta igual y al final se suman tantos OH⁻ como H⁺ haya, en los dos lados.", "Cada H⁺ con su OH⁻ forma una molécula de agua.")],
  [d("pista", "Dame una pista", "Busca el mínimo común múltiplo de los electrones de las dos semirreacciones.", "Cada multiplicador es ese número dividido entre los electrones de su semirreacción.")],
];

export const I03_DOUBTS: Pages = [
  [d("puente", "¿Para qué sirve el puente salino?", "Deja pasar iones para que las dos disoluciones sigan neutras.", "Sin él se acumula carga y la pila se para.")],
  [d("platino", "¿Cuándo hace falta platino?", "Cuando en esa semirreacción no hay ningún metal sólido que haga de electrodo.", "El platino solo conduce los electrones: no reacciona.")],
  [d("barras", "¿Qué significan las barras?", "Una barra separa dos fases; la doble barra es el puente salino.", "Dentro de una misma disolución las especies se separan con coma.")],
  [d("signo", "¿Por qué el ánodo es el negativo?", "En la pila, el ánodo suelta electrones al hilo: queda como polo negativo.", "En la electrólisis el signo cambia, pero en el ánodo se sigue oxidando.")],
  [d("pista", "Dame una pista", "Compara los potenciales: el menor es el que se oxida.", "Magnesio: −2,37 V; plata: +0,80 V.")],
];

export const I04_DOUBTS: Pages = [
  [d("tabla", "¿La tabla da oxidación o reducción?", "Siempre reducción. Por eso al ánodo no se le cambia el signo dentro de la resta.", "La resta ya tiene en cuenta que allí ocurre al revés.")],
  [d("coef", "¿Y si multiplico la semirreacción?", "E° no cambia: es un potencial por electrón.", "Lo que sí cambia con n es ΔG°.")],
  [d("julios", "¿En qué unidades sale ΔG°?", "En julios: culombios por voltios.", "Para darlo en kJ se divide entre 1000.")],
  [d("n", "¿Cómo sé cuánto vale n?", "Es el número de electrones que se cancelan al sumar las dos semirreacciones.", "No es el de una sola semirreacción sin multiplicar.")],
];

export const I05_DOUBTS: Pages = [
  [d("solidos", "¿Qué no entra en Q?", "Ni los sólidos ni el agua. Los gases entran con su presión en atm.", "Las disoluciones, con su concentración en mol/L.")],
  [d("invertir", "¿Qué significa que E salga negativo?", "Que la reacción va al revés de como se ha escrito.", "El ánodo y el cátodo se intercambian y el potencial vale lo mismo en positivo.")],
  [d("h", "¿Por qué el H⁺ va elevado?", "En Q cada concentración se eleva a su coeficiente.", "Por eso el pH influye tanto en pilas con muchos H⁺.")],
  [d("logs", "¿De dónde sale 0,0592?", "De RT ln 10 entre F, a 298 K.", "A otra temperatura no vale y hay que usar la fórmula completa.")],
  [d("pista", "Dame una pista", "Los potenciales están muy juntos: basta con cambiar bastante las concentraciones.", "Piensa cuál de los dos tiene que bajar y cuál subir.")],
];

export const I06_DOUBTS: Pages = [
  [d("polos", "¿Por qué ahora el ánodo es positivo?", "Porque lo conecta así la fuente: le quita electrones.", "Ánodo sigue significando lo mismo: donde se oxida.")],
  [d("sodio", "¿Por qué no sale sodio?", "Reducir el agua cuesta mucho menos que reducir Na⁺.", "El sodio metálico solo se obtiene con la sal fundida, sin agua.")],
  [d("noble", "¿Y si cubro el hierro con cobre?", "Protege mientras la capa esté entera.", "Si se raya, el hierro queda junto a un metal más noble y se oxida más deprisa.")],
  [d("carga", "¿Cómo sé cuánto metal se deposita?", "Con la carga: Q = I · t, y entre F salen los moles de electrones.", "Se divide entre los electrones de cada ion.")],
  [d("pista", "Dame una pista", "Hace falta un metal que prefiera oxidarse antes que el hierro.", "Compara cada E° con −0,44 V.")],
];
