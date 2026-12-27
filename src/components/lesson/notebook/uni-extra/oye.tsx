"use client";

import { CAL } from "../uni-calc/dibujo";
import { T } from "../uni-myt/dibujo";
import { Cajas, G, Libre, Tabla } from "./kit";
import type { LeccionExtra } from "./tipos";

/** Ondas y Electromagnetismo: lo que el plan inicial dejaba fuera. */

const r = String.raw;
const L = "Ondas y Electromagnetismo; Tema ";
const coma = (v: number, d = 1) => v.toFixed(d).replace(".", ",").replace("-", "−");

const Carga = ({ x, y, signo }: { x: number; y: number; signo: "+" | "−" }) => (
  <g>
    <circle cx={x} cy={y} r={18} fill={signo === "+" ? CAL.badTint : CAL.fTint} stroke={signo === "+" ? CAL.bad : CAL.f} strokeWidth={2.5} />
    <T x={x} y={y + 7} size={22} bold>{signo}</T>
  </g>
);
const Flecha = ({ x1, y1, x2, y2, c = CAL.p }: { x1: number; y1: number; x2: number; y2: number; c?: string }) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const p = (d: number) => `${x2 - 10 * Math.cos(a + d)},${y2 - 10 * Math.sin(a + d)}`;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={c} strokeWidth={3} />
      <polygon points={`${x2},${y2} ${p(0.45)} ${p(-0.45)}`} fill={c} />
    </g>
  );
};

const Dipolo = ({ beat }: { beat: number }) => (
  <Libre label="Dipolo: dos cargas opuestas, sus líneas de campo y la equipotencial central">
    {beat >= 1 && [-1, 0, 1].map((k) => <path key={k} d={`M160 160 C200 ${160 + k * 120} 280 ${160 + k * 120} 320 160`} fill="none" stroke={CAL.p} strokeWidth={2.5} />)}
    {beat >= 2 && <line x1={240} y1={30} x2={240} y2={290} stroke={CAL.g} strokeWidth={3} strokeDasharray="8 6" />}
    {beat >= 2 && <T x={250} y={40} size={16} bold color={CAL.g} anchor="start">V = 0</T>}
    <Carga x={160} y={160} signo="+" />
    <Carga x={320} y={160} signo="−" />
  </Libre>
);

const Placas = ({ beat }: { beat: number }) => (
  <Libre label="Condensador con dieléctrico: moléculas orientadas y carga ligada">
    <rect x={60} y={50} width={360} height={16} fill={CAL.bad} />
    <rect x={60} y={254} width={360} height={16} fill={CAL.f} />
    <T x={430} y={66} size={18} bold>+σ</T>
    <T x={430} y={268} size={18} bold>−σ</T>
    {[110, 200, 290, 370].map((x) => (
      <g key={x}>
        <ellipse cx={x} cy={160} rx={17} ry={44} fill="none" stroke={CAL.ink} strokeWidth={2} />
        {beat >= 1 && <T x={x} y={136} size={20} bold color={CAL.f}>−</T>}
        {beat >= 1 && <T x={x} y={198} size={20} bold color={CAL.bad}>+</T>}
      </g>
    ))}
    {beat >= 2 && <Flecha x1={45} y1={80} x2={45} y2={240} c={CAL.p} />}
    {beat >= 2 && <T x={30} y={160} size={18} bold color={CAL.p}>E</T>}
  </Libre>
);

const Cinta = ({ beat }: { beat: number }) => (
  <Libre label="Efecto Hall: los portadores se desvían hacia un borde de la cinta">
    <rect x={60} y={90} width={360} height={140} fill={CAL.fTint} stroke={CAL.f} strokeWidth={2.5} />
    <Flecha x1={70} y1={60} x2={180} y2={60} c={CAL.ink} />
    <T x={195} y={66} size={18} bold anchor="start">I</T>
    <T x={400} y={66} size={18} bold>B ⊙</T>
    {beat >= 1 && [130, 230, 330].map((x) => <Carga key={x} x={x} y={205} signo="−" />)}
    {beat >= 2 && [130, 230, 330].map((x) => <T key={x} x={x} y={120} size={22} bold color={CAL.bad}>+</T>)}
    {beat >= 2 && <T x={240} y={272} size={19} bold color={CAL.p}>aparece la tensión de Hall</T>}
  </Libre>
);

const Ciclo = ({ beat }: { beat: number }) => (
  <Libre label="Ciclotrón: dos cámaras en D y una trayectoria que se abre">
    <path d="M230 40 A120 120 0 0 0 230 280 Z M250 40 A120 120 0 0 1 250 280 Z" fill={CAL.fTint} stroke={CAL.f} strokeWidth={2.5} />
    {beat >= 1 && <path d="M240 160 a20 20 0 0 1 0 40 a40 40 0 0 1 0 -80 a60 60 0 0 1 0 120" fill="none" stroke={CAL.p} strokeWidth={3} />}
    {beat >= 2 && <Flecha x1={240} y1={240} x2={70} y2={262} />}
    <T x={420} y={60} size={18} bold>B ⊙</T>
  </Libre>
);

const Sold = ({ beat }: { beat: number }) => (
  <Libre label="Corriente de conducción que llega a las placas y campo creciente entre ellas">
    <path d="M30 160 H180 M300 160 H450" stroke={CAL.ink} strokeWidth={4} />
    <rect x={180} y={80} width={14} height={160} fill={CAL.bad} />
    <rect x={286} y={80} width={14} height={160} fill={CAL.f} />
    <Flecha x1={50} y1={130} x2={130} y2={130} c={CAL.ink} />
    <T x={90} y={118} size={18} bold>I</T>
    {beat >= 1 && [115, 160, 205].map((y) => <Flecha key={y} x1={200} y1={y} x2={280} y2={y} />)}
    {beat >= 1 && <T x={240} y={72} size={18} bold color={CAL.p}>E crece</T>}
    {beat >= 2 && <T x={240} y={286} size={19} bold>corriente de desplazamiento = I</T>}
  </Libre>
);

const Pendulo = ({ beat }: { beat: number }) => (
  <Libre label="Una barra que oscila colgada de un extremo">
    <line x1={140} y1={40} x2={340} y2={40} stroke={CAL.ink} strokeWidth={4} />
    <line x1={240} y1={40} x2={320} y2={260} stroke={CAL.f} strokeWidth={14} strokeLinecap="round" />
    <line x1={240} y1={40} x2={240} y2={270} stroke={CAL.axis} strokeWidth={1.5} strokeDasharray="6 5" />
    <circle cx={240} cy={40} r={7} fill={CAL.ink} />
    {beat >= 1 && <><circle cx={280} cy={150} r={8} fill={CAL.bad} /><T x={300} y={145} size={18} bold anchor="start">centro de masas, a distancia d</T></>}
    {beat >= 2 && <><Flecha x1={280} y1={150} x2={280} y2={230} c={CAL.bad} /><T x={270} y={240} size={18} bold anchor="end">mg</T></>}
  </Libre>
);

const Rayo = ({ beat }: { beat: number }) => (
  <Libre label="Un rayo pasa del aire al vidrio: se refleja y se refracta">
    <rect x={20} y={160} width={440} height={140} fill={CAL.fTint} />
    <line x1={240} y1={30} x2={240} y2={295} stroke={CAL.axis} strokeDasharray="6 5" strokeWidth={1.5} />
    <Flecha x1={110} y1={50} x2={240} y2={160} c={CAL.ink} />
    {beat >= 1 && <Flecha x1={240} y1={160} x2={370} y2={50} c={CAL.g} />}
    {beat >= 2 && <Flecha x1={240} y1={160} x2={310} y2={285} />}
    <T x={60} y={145} size={18} bold>n₁</T>
    <T x={60} y={190} size={18} bold>n₂</T>
  </Libre>
);

/** Banco óptico: objeto a 60 cm de la lente y la pantalla a `s` cm. */
const Banco = ({ s }: { s: number }) => {
  const x = (cm: number) => 340 + cm * 4.5;
  return (
    <Libre label="Objeto, lente convergente y pantalla sobre el eje óptico">
      <line x1={30} y1={160} x2={465} y2={160} stroke={CAL.axis} strokeWidth={1.5} strokeDasharray="8 5" />
      <ellipse cx={x(0)} cy={160} rx={13} ry={105} fill={CAL.fTint} stroke={CAL.f} strokeWidth={2.5} />
      <Flecha x1={x(-60)} y1={160} x2={x(-60)} y2={85} c={CAL.ink} />
      <path d={`M${x(-60)} 85 H${x(0)} L${x(12)} 175 M${x(-60)} 85 L${x(12)} 175`} fill="none" stroke={CAL.p} strokeWidth={2.5} />
      <line x1={x(s)} y1={60} x2={x(s)} y2={260} stroke={CAL.g} strokeWidth={6} />
      <T x={x(-60)} y={72} size={16} bold>objeto</T>
      <T x={x(0)} y={42} size={16} bold>lente</T>
      <T x={x(s)} y={288} size={16} bold color={CAL.g}>pantalla</T>
    </Libre>
  );
};

export const OYE_X: Record<string, LeccionExtra> = {
  "oye1-09": {
    id: "oye1-09", title: "Dipolo, líneas y equipotenciales", level: L + "1",
    hojas: [
      { titulo: "El dipolo", eyebrow: "dos cargas", textos: [["Dos cargas iguales y opuestas separadas una distancia d."], ["Se describe con su momento dipolar:", r`p = q d`], ["Lejos, el potencial cae más deprisa que el de una carga:", r`V = \dfrac{k p \cos \theta}{r^2}`]], fig: () => <Dipolo beat={0} /> },
      { titulo: "Líneas de campo", eyebrow: "dibujar E", textos: [["Indican la dirección del campo en cada punto."], ["Salen de las cargas positivas y entran en las negativas."], ["Nunca se cruzan, y donde se juntan el campo es más intenso."]], fig: (b) => <Dipolo beat={b >= 1 ? 1 : 0} /> },
      { titulo: "Superficies equipotenciales", eyebrow: "mismo V", textos: [["Unen los puntos con el mismo potencial."], ["Son siempre perpendiculares a las líneas de campo."], ["Moverse por una de ellas no cuesta trabajo."]], fig: (b) => <Dipolo beat={b >= 1 ? 2 : 1} /> },
    ],
    calculo: { titulo: "Cómo se calcula: un dipolo lejano", lead: "Te dan q, d y el punto.", caption: "Vale para r mucho mayor que d.", steps: [[r`p = q d`, "Momento dipolar, de la carga negativa a la positiva."], [r`V = \dfrac{k p \cos \theta}{r^2}`, "Potencial."], [r`\tau = p E \sin \theta`, "Momento que sufre en un campo uniforme."]] },
    reto: { tipo: "elegir", titulo: "Reto: el potencial del dipolo", lead: "Di el signo de V en cada punto.", opciones: ["positivo", "negativo", "cero"], filas: [["Cerca de la carga +", 0, "Domina la carga más próxima."], ["En el plano mediador", 2, "Está a la misma distancia de las dos."], ["Cerca de la carga −", 1, "Manda la carga negativa."]], bien: "Eso es: el plano mediador es la equipotencial cero." },
    dudas: [["¿Hacia dónde apunta p?", "De la carga negativa a la positiva.", "Es el convenio de física."], ["¿Las líneas son trayectorias?", "No en general.", "Indican la fuerza, no la velocidad."], ["¿Por qué perpendiculares?", "Si no, habría campo a lo largo de la superficie.", "Y V cambiaría."], ["¿Por qué r²?", "Las dos cargas casi se compensan.", "Queda un efecto de segundo orden."], ["Dame una pista", "Compara las distancias a cada carga.", "Gana la más cercana."]],
  },
  "oye2-08": {
    id: "oye2-08", title: "Dentro del dieléctrico", level: L + "2",
    hojas: [
      { titulo: "Moléculas que se orientan", eyebrow: "microscópico", textos: [["En un aislante las cargas no viajan, pero se desplazan un poco."], ["Cada molécula se convierte en un dipolo orientado."], ["El campo de las placas los alinea."]], fig: (b) => <Placas beat={b} /> },
      { titulo: "Polarización", eyebrow: "P y carga ligada", textos: [["P es el momento dipolar por unidad de volumen."], ["En un material lineal:", r`P = \varepsilon_0 (\varepsilon_r - 1) E`], ["Aparece carga ligada en las caras, que reduce el campo:", r`\sigma_b = \sigma \left( 1 - \dfrac{1}{\varepsilon_r} \right)`]], fig: (b) => <Placas beat={b >= 1 ? 1 : 0} /> },
      { titulo: "El vector D", eyebrow: "desplazamiento", textos: [["Se define para no tener que contar la carga ligada:", r`D = \varepsilon_0 E + P = \varepsilon E`], ["Su flujo solo depende de la carga libre:", r`\oint D \cdot dS = Q_{libre}`], ["Entre las placas D vale σ, con o sin dieléctrico."]], fig: (b) => <Tabla label="Campos entre las placas con εr = 4" cabecera={["", "vacío", "dieléctrico"]} filas={[["D", "σ", "σ"], ["E", "σ/ε₀", "σ/4ε₀"], ["P", "0", "3σ/4"]]} beat={b} /> },
    ],
    calculo: { titulo: "Cómo se calcula: D, E y P", lead: "Te dan la carga libre y εr.", caption: "Se empieza siempre por D.", steps: [[r`D = \sigma`, "Gauss con la carga libre."], [r`E = \dfrac{D}{\varepsilon_0 \varepsilon_r}`, "Campo."], [r`P = D - \varepsilon_0 E`, "Polarización."], [r`\sigma_b = P`, "Carga ligada en las caras."]] },
    reto: { tipo: "elegir", titulo: "Reto: con la carga fija", lead: "Metes un dieléctrico en un condensador aislado.", opciones: ["igual", "baja", "sube"], filas: [["D", 0, "D solo depende de la carga libre."], ["E", 1, "La carga ligada apantalla."], ["Capacidad", 2, "Misma carga con menos tensión."]], bien: "Eso es: D no cambia, E baja y C sube." },
    dudas: [["¿Hay corriente?", "No: las cargas solo se desplazan dentro de la molécula.", "Es un aislante."], ["¿Qué signo tiene σ ligada?", "El contrario de la placa que tiene al lado.", "Por eso apantalla."], ["¿Cuándo usar D?", "Cuando conoces la carga libre.", "Evitas la ligada."], ["¿Por qué empiezo por D?", "No depende del material.", "De ahí sale todo."], ["Dame una pista", "La placa está aislada: Q no cambia.", "Piensa en C = Q/V."]],
  },
  "oye3-07": {
    id: "oye3-07", title: "Deriva, temperatura y factura", level: L + "3",
    hojas: [
      { titulo: "Los electrones van despacio", eyebrow: "deriva", textos: [["Se mueven al azar muy rápido."], ["El campo les añade un arrastre lento:", r`I = n q v_d S`], ["En un cable de cobre es del orden de décimas de milímetro por segundo, o menos."]], fig: (b) => <Cajas label="De dónde sale la velocidad de deriva" items={["n portadores por m³", "cada uno con carga q", "avanzan v_d en la sección S"]} beat={b} /> },
      { titulo: "La resistencia cambia", eyebrow: "temperatura", textos: [["En un metal, al calentarse hay más choques."], ["La ley aproximada:", r`R = R_0 (1 + \alpha \Delta T)`], ["En un semiconductor ocurre al revés."]], fig: (b) => <G label="Resistencia frente a la temperatura" vista={{ xMin: -10, xMax: 120, yMin: -1, yMax: 16 }} x="ΔT" y="R" f={b >= 1 ? [(t) => 10 * (1 + 0.0039 * t)] : []} pts={[[0, 10, "R₀"]]} /> },
      { titulo: "La factura", eyebrow: "kWh", textos: [["La potencia es energía por segundo."], ["La compañía cobra energía:", r`E = P t`], ["Un kilovatio hora son 3,6 millones de julios."]], fig: (b) => <Tabla label="Coste de tres aparatos durante 3 horas a 0,15 €/kWh" cabecera={["aparato", "kWh", "coste"]} filas={[["2000 W", "6", "0,90 €"], ["100 W", "0,3", "0,05 €"], ["10 W", "0,03", "0,005 €"]]} beat={b} /> },
    ],
    calculo: { titulo: "Cómo se calcula: consumo y calentamiento", lead: "Te dan potencia, tiempo y precio.", caption: "Potencia en kW y tiempo en horas.", steps: [[r`v_d = \dfrac{I}{n q S}`, "Velocidad de deriva."], [r`R = R_0 (1 + \alpha \Delta T)`, "Resistencia en caliente."], [r`E = P t`, "Energía en kWh."], [r`\text{coste} = E \cdot \text{precio}`, "Importe."]] },
    reto: { tipo: "valor", titulo: "Reto: el consumo", lead: "Un radiador de 1500 W funciona 4 horas. Fija la energía en kWh.", min: 0, max: 12, paso: 1, inicial: 1, objetivo: 6, texto: (v) => `E = ${v} kWh`, fig: (v) => <G label="Energía acumulada a lo largo del tiempo" vista={{ xMin: -0.5, xMax: 5, yMin: -1, yMax: 13 }} x="t (h)" y="kWh" f={[[(t) => (v / 4) * t, 0, 4]]} pts={[[4, v]]} />, bien: "Eso es: 1,5 kW · 4 h = 6 kWh.", bajo: "Multiplica la potencia en kW por las horas.", alto: "Recuerda pasar 1500 W a 1,5 kW." },
    dudas: [["¿Por qué se enciende la luz al instante?", "El campo viaja casi a la velocidad de la luz.", "Todos los electrones arrancan a la vez."], ["¿Qué es α?", "El cambio relativo por grado.", "En cobre, 0,0039."], ["¿kW o kWh?", "kW es potencia; kWh, energía.", "Se paga la energía."], ["¿Cuento pérdidas?", "Aquí no.", "Todo se convierte en calor."], ["Dame una pista", "Pasa vatios a kilovatios.", "Y multiplica por horas."]],
  },
  "oye4-06": {
    id: "oye4-06", title: "Efecto Hall", level: L + "4",
    hojas: [
      { titulo: "Cargas empujadas a un lado", eyebrow: "desviación", textos: [["Una cinta con corriente está en un campo magnético perpendicular."], ["La fuerza magnética acumula portadores en un borde."], ["En el otro queda carga de signo contrario."]], fig: (b) => <Cinta beat={b} /> },
      { titulo: "La tensión de Hall", eyebrow: "equilibrio", textos: [["La carga acumulada crea un campo transversal."], ["Deja de acumularse cuando:", r`q E_H = q v_d B`], ["Con ancho w y espesor t:", r`V_H = \dfrac{I B}{n q t}`]], fig: (b) => <Cinta beat={b >= 1 ? 2 : 1} /> },
      { titulo: "Para qué sirve", eyebrow: "medida", textos: [["El signo de la tensión dice el signo de los portadores."], ["Su valor da la densidad n."], ["Con un material conocido, mide campos magnéticos."]], fig: (b) => <Cajas label="Usos del efecto Hall" items={["signo de los portadores", "densidad de portadores", "sonda de campo B"]} beat={b} /> },
    ],
    calculo: { titulo: "Cómo se calcula: tensión de Hall", lead: "Te dan I, B, el espesor y n.", caption: "El espesor es la dimensión paralela a B.", steps: [[r`v_d = \dfrac{I}{n q w t}`, "Deriva."], [r`E_H = v_d B`, "Equilibrio de fuerzas."], [r`V_H = E_H w = \dfrac{I B}{n q t}`, "El ancho se cancela."]] },
    reto: { tipo: "elegir", titulo: "Reto: qué cambia V_H", lead: "Di qué le pasa a la tensión de Hall.", opciones: ["se dobla", "se divide entre 2", "no cambia"], filas: [["Doble de B", 0, "V_H es proporcional a B."], ["Doble de espesor t", 1, "t está en el denominador."], ["Doble de ancho w", 2, "w no aparece en la fórmula."]], bien: "Eso es: el ancho se cancela." },
    dudas: [["¿Los electrones van al revés que I?", "Sí, y aun así la fuerza los lleva al mismo lado.", "Por eso se distingue el signo."], ["¿Cuándo hay equilibrio?", "Cuando fuerza eléctrica y magnética se igualan.", "Es casi inmediato."], ["¿Por qué en semiconductores es mayor?", "Tienen mucha menos densidad n.", "V_H va como 1/n."], ["¿Qué es t?", "El grosor en la dirección de B.", "No el ancho."], ["Dame una pista", "Mira dónde está cada magnitud en la fórmula.", "Arriba o abajo."]],
  },
  "oye4-07": {
    id: "oye4-07", title: "Ciclotrón y hélice", level: L + "4",
    hojas: [
      { titulo: "Velocidad oblicua", eyebrow: "hélice", textos: [["La velocidad se separa en dos componentes."], ["La perpendicular a B hace girar:", r`r = \dfrac{m v_\perp}{|q| B}`], ["La paralela no cambia: el resultado es una hélice de paso:", r`p = v_\parallel T`]], fig: (b) => <G label="Proyección de la hélice" vista={{ xMin: -0.5, xMax: 13, yMin: -1.5, yMax: 1.5 }} x="eje de B" f={b >= 1 ? [(x) => Math.sin(x)] : []} /> },
      { titulo: "El periodo no depende de v", eyebrow: "la clave", textos: [["Una partícula rápida describe un círculo más grande."], ["Tarda lo mismo:", r`T = \dfrac{2 \pi m}{|q| B}`], ["Por eso se puede acelerar con una tensión de frecuencia fija."]], fig: (b) => <Tabla label="Radio y periodo según la velocidad" cabecera={["v", "r", "T"]} filas={[["v", "r", "T"], ["2v", "2r", "T"], ["3v", "3r", "T"]]} beat={b} /> },
      { titulo: "El ciclotrón", eyebrow: "acelerador", textos: [["Dos cámaras en D dentro de un imán."], ["En cada paso por el hueco gana energía y el radio crece."], ["Al llegar al borde R sale con:", r`K = \dfrac{q^2 B^2 R^2}{2 m}`]], fig: (b) => <Ciclo beat={b} /> },
    ],
    calculo: { titulo: "Cómo se calcula: ciclotrón", lead: "Te dan q, m, B y R.", caption: "Vale sin efectos relativistas.", steps: [[r`f = \dfrac{|q| B}{2 \pi m}`, "Frecuencia de la tensión."], [r`v = \dfrac{|q| B R}{m}`, "Velocidad de salida."], [r`K = \dfrac{1}{2} m v^2`, "Energía."]] },
    reto: { tipo: "elegir", titulo: "Reto: doblando B", lead: "Di qué pasa en un ciclotrón al doblar B.", opciones: ["×2", "×4", "÷2"], filas: [["Frecuencia", 0, "f es proporcional a B."], ["Energía de salida", 1, "K va con B al cuadrado."], ["Periodo", 2, "T es el inverso de f."]], bien: "Eso es: f se dobla y K se cuadruplica." },
    dudas: [["¿El campo magnético acelera?", "No hace trabajo: solo curva.", "La energía la da el campo eléctrico del hueco."], ["¿Por qué T es constante?", "Radio y velocidad crecen a la vez.", "Se cancelan."], ["¿Y a velocidades muy altas?", "La masa efectiva crece y se pierde el ritmo.", "Se usa el sincrotrón."], ["¿Qué es v paralela?", "La componente en la dirección de B.", "No sufre fuerza."], ["Dame una pista", "Mira la potencia de B en cada fórmula.", "Una es cuadrática."]],
  },
  "oye4-08": {
    id: "oye4-08", title: "Materiales magnéticos", level: L + "4",
    hojas: [
      { titulo: "Imanes diminutos", eyebrow: "imanación", textos: [["Los átomos se comportan como pequeñas espiras."], ["M es el momento magnético por unidad de volumen."], ["Dentro del material:", r`B = \mu_0 (H + M) = \mu_0 \mu_r H`]], fig: (b) => <Cajas label="Del átomo al campo" items={["espiras atómicas", "se orientan: M", "B cambia"]} beat={b} /> },
      { titulo: "Tres familias", eyebrow: "clasificar", textos: [["Diamagnéticos: se oponen un poco."], ["Paramagnéticos: ayudan un poco."], ["Ferromagnéticos: ayudan muchísimo y conservan imanación."]], fig: (b) => <Tabla label="Tipos de material" cabecera={["tipo", "μr", "ejemplo"]} filas={[["dia", "algo < 1", "cobre"], ["para", "algo > 1", "aluminio"], ["ferro", "≫ 1", "hierro"]]} beat={b} /> },
      { titulo: "Histéresis", eyebrow: "memoria", textos: [["En un ferromagnético B no sigue a H por el mismo camino."], ["Al quitar H queda un campo remanente."], ["El área del ciclo es energía que se pierde en calor."]], fig: (b) => <G label="Ciclo de histéresis" vista={{ xMin: -4, xMax: 4, yMin: -1.4, yMax: 1.4 }} x="H" y="B" f={[(h: number) => Math.tanh(h - 1), (h: number) => Math.tanh(h + 1)].slice(0, b >= 1 ? 2 : 1)} /> },
    ],
    calculo: { titulo: "Cómo se calcula: un núcleo", lead: "Te dan H y μr.", caption: "En un ferromagnético μr depende de H.", steps: [[r`B = \mu_0 \mu_r H`, "Campo en el material."], [r`M = (\mu_r - 1) H`, "Imanación."], [r`\chi = \mu_r - 1`, "Susceptibilidad."]] },
    reto: { tipo: "elegir", titulo: "Reto: clasifica", lead: "Elige el tipo de cada material.", opciones: ["dia", "para", "ferro"], filas: [["μr = 0,99999", 0, "Menor que 1."], ["μr = 1,00002", 1, "Apenas mayor que 1."], ["μr = 5000", 2, "Enorme."]], bien: "Eso es: el signo de μr − 1 y su tamaño deciden." },
    dudas: [["¿Qué es H?", "La excitación debida a las corrientes que controlas.", "B incluye la respuesta del material."], ["¿Todos son algo magnéticos?", "Sí, el diamagnetismo está en todos.", "Los otros efectos lo tapan."], ["¿Para qué sirve la remanencia?", "Para hacer imanes permanentes.", "En un transformador estorba."], ["¿χ puede ser negativa?", "En los diamagnéticos.", "Por eso se oponen."], ["Dame una pista", "Compara cada μr con 1.", "Y mira cuánto se aleja."]],
  },
  "oye6-11": {
    id: "oye6-11", title: "Maxwell y el desplazamiento", level: L + "6",
    hojas: [
      { titulo: "Un hueco en Ampère", eyebrow: "condensador", textos: [["Al cargar un condensador, la corriente no cruza el hueco."], ["Entre las placas crece el campo eléctrico."], ["Ese cambio produce campo magnético igual que una corriente:", r`I_d = \varepsilon_0 \dfrac{d \Phi_E}{dt}`]], fig: (b) => <Sold beat={b} /> },
      { titulo: "Las cuatro ecuaciones", eyebrow: "resumen", textos: [["Gauss: las cargas crean E."], ["No hay monopolos, y Faraday: B variable crea E."], ["Ampère y Maxwell: corrientes y E variable crean B."]], fig: (b) => <Cajas label="Las ecuaciones de Maxwell" items={["Gauss eléctrica y magnética", "Faraday", "Ampère y Maxwell"]} beat={b} /> },
      { titulo: "La luz", eyebrow: "ondas", textos: [["E variable crea B y B variable crea E."], ["La perturbación se propaga sola:", r`c = \dfrac{1}{\sqrt{\mu_0 \varepsilon_0}}`], ["E y B son perpendiculares entre sí y a la dirección de avance."]], fig: (b) => <G label="Campo eléctrico y magnético de una onda, en fase" vista={{ xMin: -0.5, xMax: 13, yMin: -1.5, yMax: 1.5 }} y="E; B" f={[(x: number) => Math.sin(x), (x: number) => 0.6 * Math.sin(x)].slice(0, b >= 2 ? 2 : 1)} /> },
    ],
    calculo: { titulo: "Cómo se calcula: corriente de desplazamiento", lead: "Condensador plano que se carga.", caption: "Entre las placas vale lo mismo que la corriente del cable.", steps: [[r`E = \dfrac{Q}{\varepsilon_0 S}`, "Campo entre las placas."], [r`I_d = \varepsilon_0 S \dfrac{dE}{dt}`, "Desplazamiento."], [r`B (2 \pi r) = \mu_0 I_d \dfrac{r^2}{R^2}`, "B a distancia r del eje, dentro."]] },
    reto: { tipo: "elegir", titulo: "Reto: quién crea qué", lead: "Elige el campo que crea cada causa.", opciones: ["campo E", "campo B"], filas: [["Cargas en reposo", 0, "Es la ley de Gauss."], ["E que cambia", 1, "Es el término de Maxwell."], ["B que cambia", 0, "Es Faraday."]], bien: "Eso es: los campos variables se crean uno a otro." },
    dudas: [["¿Es una corriente de verdad?", "No mueve cargas.", "Pero crea B igual."], ["¿Por qué faltaba?", "Sin él, dos superficies dan resultados distintos.", "Maxwell lo corrigió."], ["¿Necesitan medio las ondas?", "No: viajan en el vacío.", "A velocidad c."], ["¿Por qué r²/R²?", "Solo cuenta la parte encerrada.", "Es proporcional al área."], ["Dame una pista", "Piensa en Gauss, Faraday y Ampère.", "Cada fila es una ley."]],
  },
  "oye7-10": {
    id: "oye7-10", title: "Péndulo físico", level: L + "7",
    hojas: [
      { titulo: "Un sólido que cuelga", eyebrow: "montaje", textos: [["Cualquier cuerpo colgado de un punto puede oscilar."], ["Importa la distancia d del eje al centro de masas."], ["El peso crea el momento que lo devuelve:", r`M = - m g d \sin \theta`]], fig: (b) => <Pendulo beat={b} /> },
      { titulo: "El periodo", eyebrow: "ángulos pequeños", textos: [["Se usa la dinámica de rotación:", r`I \ddot{\theta} = - m g d\, \theta`], ["La frecuencia propia es:", r`\omega = \sqrt{\dfrac{m g d}{I}}`], ["Y el periodo:", r`T = 2 \pi \sqrt{\dfrac{I}{m g d}}`]], fig: () => <Pendulo beat={2} /> },
      { titulo: "Casos típicos", eyebrow: "inercias", textos: [["Péndulo simple: toda la masa a distancia L."], ["Barra por un extremo:", r`I = \dfrac{m L^2}{3}`], ["Si el eje no pasa por el centro, se usa Steiner:", r`I = I_{CM} + m d^2`]], fig: (b) => <Tabla label="Inercia y distancia de tres péndulos" cabecera={["cuerpo", "I", "d"]} filas={[["masa puntual", "mL²", "L"], ["barra", "mL²/3", "L/2"], ["aro", "2mR²", "R"]]} beat={b} /> },
    ],
    calculo: { titulo: "Cómo se calcula: el periodo", lead: "Te dan la forma y el punto de suspensión.", caption: "La masa acaba cancelándose.", steps: [[r`d`, "Distancia del eje al centro de masas."], [r`I = I_{CM} + m d^2`, "Inercia respecto del eje."], [r`T = 2 \pi \sqrt{\dfrac{I}{m g d}}`, "Periodo."]] },
    reto: { tipo: "elegir", titulo: "Reto: compara periodos", lead: "Frente a un péndulo simple de longitud L, ¿cómo oscila cada uno?", opciones: ["más rápido", "igual", "más lento"], filas: [["Barra de longitud L", 0, "Su longitud equivalente es 2L/3."], ["Masa puntual a L", 1, "Es el mismo péndulo."], ["Aro de radio L", 2, "Su longitud equivalente es 2L."]], bien: "Eso es: decide I dividido entre md." },
    dudas: [["¿Por qué d y no L?", "El peso actúa en el centro de masas.", "Ese es el brazo."], ["¿Vale para ángulos grandes?", "No: se usa sen θ ≈ θ.", "Hasta unos 15 grados."], ["¿Qué es I/md?", "La longitud del péndulo simple equivalente.", "Mismo periodo."], ["¿Depende de la masa?", "No, I es proporcional a m.", "Se cancela."], ["Dame una pista", "Calcula I/(md) de cada uno.", "Y compara con L."]],
  },
  "oye7-11": {
    id: "oye7-11", title: "Clasificación de las ondas", level: L + "7",
    hojas: [
      { titulo: "Cómo vibran", eyebrow: "dirección", textos: [["Transversales: vibran perpendicular al avance."], ["Longitudinales: vibran en la dirección del avance."], ["El sonido en el aire es longitudinal."]], fig: (b) => <Tabla label="Transversales y longitudinales" cabecera={["onda", "tipo"]} filas={[["cuerda", "transversal"], ["luz", "transversal"], ["sonido en aire", "longitudinal"]]} beat={b} /> },
      { titulo: "Qué necesitan", eyebrow: "medio", textos: [["Las mecánicas necesitan un material."], ["Las electromagnéticas viajan también en el vacío."], ["Todas transportan energía, no materia."]], fig: (b) => <Cajas label="Según el medio" items={["mecánicas: necesitan medio", "electromagnéticas: no", "en ambas viaja energía"]} beat={b} /> },
      { titulo: "Por su forma", eyebrow: "frentes", textos: [["Un frente de onda une puntos en la misma fase."], ["Planas, cilíndricas o esféricas."], ["En las esféricas la intensidad cae con la distancia:", r`I = \dfrac{P}{4 \pi r^2}`]], fig: (b) => <G label="La intensidad de un foco puntual cae con el cuadrado de la distancia" vista={{ xMin: -0.3, xMax: 5, yMin: -0.1, yMax: 1.2 }} x="r" y="I" f={b >= 2 ? [[(x) => 1 / (x * x), 0.93, 5]] : []} pts={[[1, 1], [2, 0.25]]} /> },
    ],
    calculo: { titulo: "Cómo se decide", lead: "Ante una onda, tres preguntas.", caption: "Son criterios independientes.", steps: [[r`\text{¿vibra a lo largo?}`, "Longitudinal o transversal."], [r`\text{¿necesita medio?}`, "Mecánica o electromagnética."], [r`\text{¿forma del frente?}`, "Plana, cilíndrica o esférica."]] },
    reto: { tipo: "elegir", titulo: "Reto: clasifica", lead: "Elige el tipo de cada onda.", opciones: ["mec. transversal", "mec. longitudinal", "electromagnética"], filas: [["Cuerda de guitarra", 0, "La cuerda se mueve de lado."], ["Sonido en el aire", 1, "Son compresiones."], ["Ondas de radio", 2, "Viajan por el vacío."]], bien: "Eso es: dirección de vibración y medio." },
    dudas: [["¿Las del agua?", "Mezclan los dos movimientos.", "Cada partícula describe un círculo."], ["¿La luz vibra?", "Oscilan los campos, no la materia.", "Es transversal."], ["¿Por qué 4πr²?", "Es el área de la esfera.", "La potencia se reparte en ella."], ["¿Plana existe?", "Es una aproximación lejos del foco.", "Muy útil."], ["Dame una pista", "Pregunta si viaja en el vacío.", "Luego, cómo vibra."]],
  },
  "oye7-12": {
    id: "oye7-12", title: "Óptica: reflexión, refracción y lentes", level: L + "7",
    hojas: [
      { titulo: "En la frontera", eyebrow: "dos rayos", textos: [["Llega un rayo a la separación de dos medios."], ["Parte se refleja con el mismo ángulo."], ["Parte pasa y se desvía:", r`n_1 \sin \theta_1 = n_2 \sin \theta_2`]], fig: (b) => <Rayo beat={b} /> },
      { titulo: "Reflexión total", eyebrow: "ángulo límite", textos: [["Al pasar a un medio de índice menor, el rayo se abre."], ["Hay un ángulo a partir del cual no sale:", r`\sin \theta_L = \dfrac{n_2}{n_1}`], ["Así guía la luz una fibra óptica."]], fig: (b) => <Tabla label="Del vidrio al aire" cabecera={["entra", "sale"]} filas={[["20°", "31°"], ["40°", "75°"], ["45°", "no sale"]]} beat={b} /> },
      { titulo: "Lentes delgadas", eyebrow: "imagen", textos: [["Una lente convergente junta los rayos paralelos en el foco."], ["Con s objeto y s′ imagen, positivas si son reales:", r`\dfrac{1}{s} + \dfrac{1}{s'} = \dfrac{1}{f}`], ["El aumento es:", r`A = - \dfrac{s'}{s}`]], fig: (b) => <Tabla label="Imagen con f = 10 cm" cabecera={["s", "s′", "imagen"]} filas={[["30", "15", "menor"], ["20", "20", "igual"], ["15", "30", "mayor"]]} beat={b} /> },
    ],
    calculo: { titulo: "Cómo se calcula: un rayo y una lente", lead: "Te dan índices y ángulos, o f y s.", caption: "Los ángulos se miden desde la normal.", steps: [[r`n_1 \sin \theta_1 = n_2 \sin \theta_2`, "Refracción."], [r`\theta_L = \arcsin \dfrac{n_2}{n_1}`, "Solo si n₁ > n₂."], [r`s' = \dfrac{s f}{s - f}`, "Posición de la imagen."]] },
    reto: { tipo: "valor", titulo: "Reto: enfoca la pantalla", lead: "f = 10 cm y el objeto está a 60 cm. Coloca la pantalla (en cm).", min: 6, max: 24, paso: 1, inicial: 20, objetivo: 12, texto: (v) => `s′ = ${coma(v, 0)} cm`, fig: (v) => <Banco s={v} />, bien: "Eso es: 1/s′ = 1/10 − 1/60, s′ = 12 cm.", bajo: "La pantalla está antes de donde se cruzan los rayos.", alto: "La pantalla está más allá del cruce." },
    dudas: [["¿Desde dónde se mide el ángulo?", "Desde la normal.", "No desde la superficie."], ["¿Qué es n?", "c dividido entre la velocidad en el medio.", "En el vidrio, unos 1,5."], ["¿s′ negativa?", "Imagen virtual.", "No se puede recoger en pantalla."], ["¿Qué significa A negativo?", "La imagen sale invertida.", "Es lo normal con imagen real."], ["Dame una pista", "Los dos rayos se cruzan en la imagen.", "Pon la pantalla allí."]],
  },
};
