"use client";

import { CAL } from "../uni-calc/dibujo";
import { T } from "../uni-myt/dibujo";
import { Cajas, G, Libre, Tabla } from "./kit";
import type { LeccionExtra } from "./tipos";

/** Química: lo que el plan inicial dejaba fuera. */

const r = String.raw;
const L = "Química; Tema ";
const coma = (v: number, d = 2) => v.toFixed(d).replace(".", ",").replace("-", "−");

const Atomo = ({ x, y, t, c = CAL.f }: { x: number; y: number; t: string; c?: string }) => (
  <g>
    <circle cx={x} cy={y} r={22} fill={CAL.fTint} stroke={c} strokeWidth={2.5} />
    <T x={x} y={y + 7} size={18} bold>{t}</T>
  </g>
);
const Enlace = ({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) => <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={CAL.ink} strokeWidth={4} />;

const Hibridos = ({ n }: { n: 2 | 3 | 4 }) => {
  const dirs = { 2: [0, 180], 3: [90, 210, 330], 4: [90, 200, 310, 345] }[n];
  return (
    <Libre label={`Geometría de ${n} orbitales híbridos alrededor del átomo central`}>
      {dirs.map((a) => {
        const x = 240 + 110 * Math.cos((a * Math.PI) / 180);
        const y = 160 - 110 * Math.sin((a * Math.PI) / 180);
        return <g key={a}><Enlace x1={240} y1={160} x2={x} y2={y} /><Atomo x={x} y={y} t="H" /></g>;
      })}
      <Atomo x={240} y={160} t="X" c={CAL.bad} />
      <T x={430} y={300} size={18} bold anchor="end">{n === 2 ? "sp; 180°" : n === 3 ? "sp²; 120°" : "sp³; 109,5°"}</T>
    </Libre>
  );
};

/** Diagrama de orbitales moleculares 2p: enlazantes abajo, antienlazantes arriba. */
const Niveles = ({ e }: { e: number }) => {
  const cajas = [[190, 250], [240, 250], [290, 250], [190, 195], [240, 195], [290, 195], [215, 125], [265, 125], [240, 65]];
  const orden = [0, 0, 1, 1, 2, 2, 3, 4, 3, 4, 5, 5, 6, 7, 6, 7, 8, 8];
  const cuenta = cajas.map((_, i) => orden.slice(0, e).filter((k) => k === i).length);
  return (
    <Libre label={`Diagrama de niveles moleculares con ${e} electrones de valencia`}>
      {cajas.map(([x, y], i) => (
        <g key={i}>
          <line x1={x! - 18} y1={y} x2={x! + 18} y2={y} stroke={CAL.ink} strokeWidth={3} />
          <T x={x!} y={y! - 8} size={20} bold color={CAL.f}>{cuenta[i] === 2 ? "↑↓" : cuenta[i] === 1 ? "↑" : ""}</T>
        </g>
      ))}
      <T x={70} y={255} size={15}>enlazantes</T>
      <T x={70} y={100} size={15}>antienlazantes</T>
    </Libre>
  );
};

export const QUI: Record<string, LeccionExtra> = {
  "qca1-07": {
    id: "qca1-07", title: "Separar mezclas", level: L + "1",
    hojas: [
      { titulo: "Sustancias y mezclas", eyebrow: "clasificar", textos: [["Una mezcla se separa por métodos físicos."], ["Un compuesto solo se descompone con una reacción."], ["Homogénea: una sola fase. Heterogénea: varias."]], fig: (b) => <Cajas label="Clasificación de la materia" items={["mezcla heterogénea: arena y agua", "mezcla homogénea: agua salada", "compuesto puro: agua"]} beat={b} /> },
      { titulo: "Qué propiedad se usa", eyebrow: "métodos", textos: [["Filtración: tamaño de las partículas."], ["Decantación: densidad."], ["Destilación: punto de ebullición."]], fig: (b) => <Tabla label="Métodos de separación" cabecera={["método", "sirve para"]} filas={[["filtración", "sólido sin disolver"], ["decantación", "líquidos inmiscibles"], ["destilación", "líquidos miscibles"]]} beat={b} /> },
      { titulo: "Cromatografía", eyebrow: "arrastre", textos: [["Cada sustancia avanza a distinta velocidad sobre un soporte."], ["Se mide con:", r`R_f = \dfrac{d_{sustancia}}{d_{disolvente}}`], ["Vale entre 0 y 1."]], fig: (b) => <Libre label="Placa de cromatografía con dos manchas"><rect x={180} y={30} width={120} height={260} fill="none" stroke={CAL.ink} strokeWidth={3} /><line x1={180} y1={260} x2={300} y2={260} stroke={CAL.axis} strokeDasharray="6 5" strokeWidth={2} /><line x1={180} y1={60} x2={300} y2={60} stroke={CAL.f} strokeWidth={3} />{b >= 1 && <circle cx={215} cy={180} r={11} fill={CAL.bad} />}{b >= 2 && <circle cx={265} cy={110} r={11} fill={CAL.g} />}<T x={310} y={66} size={15} anchor="start">frente</T><T x={310} y={266} size={15} anchor="start">origen</T></Libre> },
    ],
    calculo: { titulo: "Cómo se decide", lead: "Ante una mezcla.", caption: "Se busca en qué se diferencian sus componentes.", steps: [[r`\text{¿se ven las fases?}`, "Si sí: filtrar o decantar."], [r`\text{¿sólido disuelto?}`, "Evaporar o cristalizar."], [r`\text{¿líquidos miscibles?}`, "Destilar."]] },
    reto: { tipo: "elegir", titulo: "Reto: elige el método", lead: "Di cómo separarías cada mezcla.", opciones: ["filtrar", "decantar", "destilar"], filas: [["Arena y agua", 0, "La arena no se disuelve."], ["Aceite y agua", 1, "Dos líquidos que no se mezclan."], ["Etanol y agua", 2, "Se mezclan y hierven a distinta temperatura."]], bien: "Eso es: tamaño, densidad o ebullición." },
    dudas: [["¿Destilar separa todo el etanol?", "No: forma un azeótropo del 96 %.", "Harían falta otros métodos."], ["¿Aire es mezcla?", "Sí, homogénea.", "Sin proporción fija."], ["¿Qué queda al filtrar?", "El sólido es el residuo; el líquido, el filtrado.", "Ambos se pueden recoger."], ["¿Rf depende del disolvente?", "Sí.", "Por eso se indica."], ["Dame una pista", "Piensa si se disuelven.", "Y si tienen distinta densidad."]],
  },
  "qca1-08": {
    id: "qca1-08", title: "Química orgánica básica", level: L + "1",
    hojas: [
      { titulo: "Cadenas de carbono", eyebrow: "hidrocarburos", textos: [["El carbono forma 4 enlaces."], ["Alcanos, solo enlaces simples:", r`C_n H_{2n+2}`], ["Con un doble enlace son alquenos; con uno triple, alquinos."]], fig: (b) => <Tabla label="Primeros alcanos" cabecera={["nombre", "fórmula"]} filas={[["metano", "CH₄"], ["etano", "C₂H₆"], ["propano", "C₃H₈"]]} beat={b} /> },
      { titulo: "Grupos funcionales", eyebrow: "reactividad", textos: [["Un grupo de átomos decide cómo reacciona la molécula."], ["El alcohol lleva OH y el ácido, COOH."], ["El aldehído y la cetona llevan C=O."]], fig: (b) => <Tabla label="Grupos funcionales" cabecera={["familia", "grupo", "ejemplo"]} filas={[["alcohol", "–OH", "etanol"], ["cetona", "C=O", "propanona"], ["ácido", "–COOH", "etanoico"]]} beat={b} /> },
      { titulo: "Combustión", eyebrow: "la reacción típica", textos: [["Con oxígeno suficiente dan dióxido de carbono y agua."], ["Para el propano:", r`C_3 H_8 + 5 O_2 \rightarrow 3 CO_2 + 4 H_2 O`], ["Si falta oxígeno aparece CO."]], fig: (b) => <Cajas label="Cómo se ajusta una combustión" items={["primero el C", "después el H", "por último el O"]} beat={b} /> },
    ],
    calculo: { titulo: "Cómo se calcula: ajustar una combustión", lead: "Hidrocarburo CxHy.", caption: "El oxígeno sale fraccionario a veces.", steps: [[r`x \ CO_2`, "Tantos como carbonos."], [r`\dfrac{y}{2} \ H_2 O`, "La mitad de los hidrógenos."], [r`\left( x + \dfrac{y}{4} \right) O_2`, "El oxígeno que falta."]] },
    reto: { tipo: "valor", titulo: "Reto: el oxígeno", lead: "Ajusta la combustión del butano, C₄H₁₀: ¿cuántos O₂ por cada 2 moléculas?", min: 5, max: 20, paso: 1, inicial: 8, objetivo: 13, texto: (v) => `${v} O₂`, fig: (v) => <Tabla label="Recuento de átomos" cabecera={["", "reactivos", "productos"]} filas={[["C", "8", "8"], ["H", "20", "20"], ["O", String(2 * v), "26"]]} beat={2} />, bien: "Eso es: 2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O.", bajo: "Faltan oxígenos a la izquierda.", alto: "Sobran oxígenos." },
    dudas: [["¿Qué es un isómero?", "Misma fórmula, distinta estructura.", "Butano y metilpropano."], ["¿Cómo se nombra?", "Prefijo por número de carbonos y sufijo por familia.", "Et- son 2; -ol, alcohol."], ["¿Por qué CO es peligroso?", "Se une a la hemoglobina.", "No huele."], ["¿Los alquenos tienen la misma fórmula?", "No: CnH2n.", "Dos H menos."], ["Dame una pista", "Cuenta los oxígenos de los productos.", "Divide entre 2."]],
  },
  "qca2-07": {
    id: "qca2-07", title: "Hibridación", level: L + "2",
    hojas: [
      { titulo: "Mezclar orbitales", eyebrow: "la idea", textos: [["El carbono forma cuatro enlaces iguales en el metano."], ["Sus orbitales s y p se combinan en híbridos."], ["Salen tantos híbridos como orbitales se mezclan."]], fig: (b) => <Cajas label="De orbitales puros a híbridos" items={["1 orbital s + 3 p", "se mezclan", "4 híbridos sp³"]} beat={b} /> },
      { titulo: "Contar direcciones", eyebrow: "cómo saberlo", textos: [["Se cuentan átomos unidos y pares solitarios."], ["4 direcciones: sp³."], ["3 direcciones: sp². 2 direcciones: sp."]], fig: (b) => <Hibridos n={b === 0 ? 4 : b === 1 ? 3 : 2} /> },
      { titulo: "Enlaces σ y π", eyebrow: "dobles y triples", textos: [["El primer enlace entre dos átomos es σ, frontal."], ["Los siguientes son π, laterales, con orbitales p sin hibridar."], ["Un doble enlace es 1 σ y 1 π; uno triple, 1 σ y 2 π."]], fig: (b) => <Tabla label="Carbono en tres moléculas" cabecera={["molécula", "híbrido", "σ y π"]} filas={[["etano", "sp³", "7 σ"], ["eteno", "sp²", "5 σ y 1 π"], ["etino", "sp", "3 σ y 2 π"]]} beat={b} /> },
    ],
    calculo: { titulo: "Cómo se calcula: la hibridación", lead: "Con la estructura de Lewis.", caption: "Un doble o triple enlace cuenta como una sola dirección.", steps: [[r`d = \text{átomos} + \text{pares solitarios}`, "Direcciones del átomo central."], [r`d = 4 \Rightarrow sp^3`, "Tetraédrica."], [r`d = 3 \Rightarrow sp^2`, "Plana."], [r`d = 2 \Rightarrow sp`, "Lineal."]] },
    reto: { tipo: "elegir", titulo: "Reto: qué híbrido", lead: "Elige la hibridación del átomo central.", opciones: ["sp", "sp²", "sp³"], filas: [["N en NH₃", 2, "Tres H y un par solitario."], ["C en CO₂", 0, "Dos átomos y ningún par."], ["B en BF₃", 1, "Tres átomos y ningún par."]], bien: "Eso es: cuentan las direcciones, no los enlaces." },
    dudas: [["¿El par solitario cuenta?", "Sí: ocupa un híbrido.", "En el agua son 4 direcciones."], ["¿Por qué el ángulo del agua es menor?", "Los pares solitarios empujan más.", "104,5°."], ["¿Puede girar un doble enlace?", "No sin romper el π.", "Por eso hay isómeros cis y trans."], ["¿Los híbridos existen?", "Son un modelo matemático útil.", "Explica la geometría."], ["Dame una pista", "Dibuja Lewis primero.", "Luego cuenta direcciones."]],
  },
  "qca2-08": {
    id: "qca2-08", title: "Orbitales moleculares", level: L + "2",
    hojas: [
      { titulo: "Enlazantes y antienlazantes", eyebrow: "dos resultados", textos: [["Al juntar dos orbitales atómicos salen dos moleculares."], ["El enlazante tiene menos energía y une."], ["El antienlazante tiene más y separa."]], fig: (b) => <Niveles e={b * 2} /> },
      { titulo: "Llenar niveles", eyebrow: "reglas", textos: [["De abajo arriba, dos electrones por nivel como máximo."], ["En niveles de igual energía, primero uno en cada uno."], ["El orden de enlace es:", r`OE = \dfrac{N_e - N_a}{2}`]], fig: (b) => <Niveles e={[6, 10, 12][b]!} /> },
      { titulo: "El oxígeno es magnético", eyebrow: "éxito del modelo", textos: [["El O₂ tiene dos electrones desapareados."], ["Por eso es atraído por un imán."], ["Las estructuras de Lewis no lo predicen."]], fig: () => <Niveles e={12} /> },
    ],
    calculo: { titulo: "Cómo se calcula: orden de enlace", lead: "Se cuentan los electrones de valencia.", caption: "Orden 0 significa que la molécula no se forma.", steps: [[r`n = n_1 + n_2`, "Electrones de valencia, con la carga."], [r`N_e, \ N_a`, "Cuántos enlazantes y antienlazantes."], [r`OE = (N_e - N_a) / 2`, "Más orden: enlace más corto y fuerte."]] },
    reto: { tipo: "valor", titulo: "Reto: llena el O₂⁺", lead: "El O₂ tiene 12 electrones en este diagrama. Fija los del ion O₂⁺.", min: 8, max: 16, paso: 1, inicial: 12, objetivo: 11, texto: (v) => `${v} electrones`, fig: (v) => <Niveles e={v} />, bien: "Eso es: pierde uno antienlazante y el orden sube a 2,5.", bajo: "Solo ha perdido un electrón.", alto: "Un catión tiene menos electrones." },
    dudas: [["¿Por qué He₂ no existe?", "Dos enlazantes y dos antienlazantes.", "Orden 0."], ["¿Y el N₂?", "Orden 3.", "Por eso es tan estable."], ["¿Qué es paramagnético?", "Con electrones desapareados.", "Lo atrae un imán."], ["¿Orden fraccionario?", "Es posible.", "Como en O₂⁺."], ["Dame una pista", "El signo más quita un electrón.", "Sale de arriba."]],
  },
  "qca2-09": {
    id: "qca2-09", title: "Ciclo de Born-Haber", level: L + "2",
    hojas: [
      { titulo: "Un camino alternativo", eyebrow: "Hess", textos: [["La energía de red no se mide directamente."], ["Se rodea con pasos que sí se conocen."], ["Por Hess, los dos caminos suman lo mismo."]], fig: (b) => <Cajas label="Camino por átomos e iones gaseosos" items={["elementos en su estado normal", "iones gaseosos", "cristal iónico"]} beat={b} /> },
      { titulo: "Los pasos", eyebrow: "NaCl", textos: [["Sublimar el sodio e ionizarlo."], ["Romper medio mol de Cl₂ y dar el electrón al cloro."], ["Juntar los iones: se libera la energía de red."]], fig: (b) => <Tabla label="Energías en kJ por mol" cabecera={["paso", "ΔH"]} filas={[["sublimar Na", "+108"], ["ionizar Na", "+496"], ["½ Cl₂ y afinidad", "+121 − 349"]]} beat={b} /> },
      { titulo: "Cerrar el ciclo", eyebrow: "despejar", textos: [["La suma de los pasos es la entalpía de formación:", r`\Delta H_f = S + I + \tfrac{1}{2} D + A + U`], ["Se despeja U, que sale muy negativa."], ["Crece con cargas mayores e iones pequeños."]], fig: (b) => <Tabla label="Energías de red" cabecera={["sólido", "U (kJ/mol)"]} filas={[["NaCl", "−787"], ["KCl", "−715"], ["MgO", "−3790"]]} beat={b} /> },
    ],
    calculo: { titulo: "Cómo se calcula: energía de red", lead: "Te dan las demás energías.", caption: "Cuidado con los signos y con el factor un medio.", steps: [[r`\Delta H_f`, "Dato del cristal."], [r`S + I + D/2 + A`, "Suma de pasos gaseosos."], [r`U = \Delta H_f - (S + I + D/2 + A)`, "Energía de red."]] },
    reto: { tipo: "valor", titulo: "Reto: cierra el ciclo", lead: "ΔHf = −400 y los pasos suman +350 kJ/mol. Fija U.", min: -900, max: -100, paso: 50, inicial: -400, objetivo: -750, texto: (v) => `U = ${v < 0 ? "−" + -v : v}`, fig: (v) => <G label="Escalones de energía del ciclo" vista={{ xMin: -0.3, xMax: 3.3, yMin: -600, yMax: 500 }} x="" y="H" segs={[[0, 0, 1, 0], [1, 350, 2, 350], [2, 350 + v, 3, 350 + v]]} pts={[[0.5, 0, "elementos"], [1.5, 350, "gases"], [2.5, 350 + v, "cristal"]]} />, bien: "Eso es: −400 − 350 = −750 kJ/mol.", bajo: "Has bajado demasiado.", alto: "El cristal debe quedar en −400." },
    dudas: [["¿Signo de la afinidad?", "Suele ser negativa: libera energía.", "En el cloro, −349."], ["¿Por qué medio D?", "Solo se necesita un átomo de cloro.", "La molécula tiene dos."], ["¿Si el metal es Mg?", "Se suman las dos ionizaciones.", "Y dos cloros."], ["¿U grande significa?", "Punto de fusión alto y dureza.", "Red muy unida."], ["Dame una pista", "U es lo que falta desde los gases.", "Resta la suma al ΔHf."]],
  },
  "qca3-06": {
    id: "qca3-06", title: "Empaquetamiento y densidad", level: L + "3",
    hojas: [
      { titulo: "Contar átomos", eyebrow: "celdas cúbicas", textos: [["Un vértice aporta 1/8 y una cara, 1/2."], ["Simple: 1 átomo. Centrada en el cuerpo: 2."], ["Centrada en las caras: 4."]], fig: (b) => <Tabla label="Átomos por celda" cabecera={["celda", "átomos", "ocupación"]} filas={[["simple", "1", "52 %"], ["cuerpo", "2", "68 %"], ["caras", "4", "74 %"]]} beat={b} /> },
      { titulo: "Arista y radio", eyebrow: "dónde se tocan", textos: [["Simple, por la arista:", r`a = 2r`], ["Centrada en el cuerpo, por la diagonal del cubo:", r`a = \dfrac{4r}{\sqrt{3}}`], ["Centrada en las caras, por la diagonal de la cara:", r`a = 2 \sqrt{2}\, r`]], fig: (b) => <Libre label="Cara de una celda centrada en las caras: los átomos se tocan en la diagonal"><rect x={130} y={50} width={220} height={220} fill="none" stroke={CAL.ink} strokeWidth={3} />{[[130, 50], [350, 50], [130, 270], [350, 270], [240, 160]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={b >= 1 ? 77 : 30} fill="none" stroke={CAL.f} strokeWidth={2} />)}{b >= 2 && <line x1={130} y1={270} x2={350} y2={50} stroke={CAL.p} strokeWidth={3} />}</Libre> },
      { titulo: "Densidad teórica", eyebrow: "fórmula", textos: [["La celda se repite, así que su densidad es la del cristal:", r`\rho = \dfrac{Z M}{N_A a^3}`], ["Con a en centímetros sale en g/cm³."], ["El cobre, centrado en caras, da 8,96 g/cm³."]], fig: (b) => <Cajas label="Cálculo de la densidad" items={["masa de la celda: Z·M/N_A", "volumen: a³", "densidad: cociente"]} beat={b} /> },
    ],
    calculo: { titulo: "Cómo se calcula: densidad", lead: "Te dan la celda, M y r o a.", caption: "1 pm son 10⁻¹⁰ cm.", steps: [[r`Z`, "Átomos por celda."], [r`a`, "Arista, a partir del radio."], [r`\rho = \dfrac{Z M}{N_A a^3}`, "Densidad."]] },
    reto: { tipo: "elegir", titulo: "Reto: cuántos átomos", lead: "Elige los átomos por celda.", opciones: ["1", "2", "4"], filas: [["Cúbica simple", 0, "Ocho vértices de 1/8."], ["Centrada en el cuerpo", 1, "Los vértices más uno entero."], ["Centrada en las caras", 2, "Los vértices más seis medios."]], bien: "Eso es: 1, 2 y 4." },
    dudas: [["¿Por qué 1/8?", "Un vértice lo comparten 8 celdas.", "Cada una tiene su trozo."], ["¿Qué es la ocupación?", "Volumen de átomos entre volumen de celda.", "El resto son huecos."], ["¿Cuál es más compacta?", "La centrada en caras, junto con la hexagonal.", "74 %."], ["¿Z y M?", "Z átomos, M masa molar.", "ZM/N_A es la masa de la celda."], ["Dame una pista", "Suma fracciones de vértices y caras.", "8 · 1/8 es 1."]],
  },
  "qca3-07": {
    id: "qca3-07", title: "Clausius-Clapeyron", level: L + "3",
    hojas: [
      { titulo: "La presión de vapor crece", eyebrow: "curva", textos: [["Al subir la temperatura escapan más moléculas."], ["El líquido hierve cuando su presión de vapor iguala la exterior."], ["El crecimiento es exponencial."]], fig: (b) => <G label="Presión de vapor del agua frente a la temperatura" vista={{ xMin: 0, xMax: 125, yMin: -0.1, yMax: 2.2 }} x="°C" y="atm" f={b >= 0 ? [[(t) => Math.exp((-40700 / 8.314) * (1 / (t + 273.15) - 1 / 373.15)), 0, 122]] : []} pts={b >= 1 ? [[100, 1, "hierve"]] : []} /> },
      { titulo: "La ecuación", eyebrow: "recta", textos: [["Representando el logaritmo frente a 1/T sale una recta:", r`\ln P = - \dfrac{\Delta H_v}{R} \dfrac{1}{T} + C`], ["Con dos puntos:", r`\ln \dfrac{P_2}{P_1} = - \dfrac{\Delta H_v}{R} \left( \dfrac{1}{T_2} - \dfrac{1}{T_1} \right)`], ["Las temperaturas van en kelvin."]], fig: (b) => <Tabla label="Datos del agua" cabecera={["T (°C)", "P (atm)"]} filas={[["81", "0,5"], ["100", "1"], ["121", "2"]]} beat={b} /> },
      { titulo: "La olla a presión", eyebrow: "aplicación", textos: [["Con más presión el agua hierve a más temperatura."], ["En la montaña ocurre lo contrario."], ["Cocinar más caliente acorta el tiempo."]], fig: (b) => <Cajas label="Presión y punto de ebullición" items={["montaña: menos de 100 °C", "nivel del mar: 100 °C", "olla: unos 120 °C"]} beat={b} /> },
    ],
    calculo: { titulo: "Cómo se calcula: otra temperatura", lead: "Te dan ΔHv y un punto.", caption: "R = 8,314 J/(mol·K) y ΔHv en julios.", steps: [[r`T_1, \ P_1`, "Punto conocido, en kelvin."], [r`\dfrac{1}{T_2} = \dfrac{1}{T_1} - \dfrac{R}{\Delta H_v} \ln \dfrac{P_2}{P_1}`, "Se despeja."], [r`T_2`, "Se invierte."]] },
    reto: { tipo: "elegir", titulo: "Reto: dónde hierve", lead: "Compara con 100 °C el punto de ebullición del agua.", opciones: ["más baja", "igual", "más alta"], filas: [["En una cumbre", 0, "Menos presión exterior."], ["En una olla a presión", 2, "Más presión."], ["Al nivel del mar", 1, "Es 1 atm."]], bien: "Eso es: la temperatura sigue a la presión." },
    dudas: [["¿Puede usarse en °C?", "No, siempre kelvin.", "Aparece 1/T."], ["¿ΔHv es constante?", "Se supone en intervalos pequeños.", "Cambia poco."], ["¿Qué pendiente tiene la recta?", "−ΔHv/R.", "De ella se mide ΔHv."], ["¿Vale para sólidos?", "Sí, con la entalpía de sublimación.", "Misma forma."], ["Dame una pista", "Menos presión, menos temperatura.", "Y al revés."]],
  },
  "qca3-08": {
    id: "qca3-08", title: "Propiedades coligativas", level: L + "3",
    hojas: [
      { titulo: "Solo cuenta el número", eyebrow: "partículas", textos: [["Un soluto no volátil baja la presión de vapor (Raoult):", r`P = x_{disolvente} P^0`], ["El efecto depende de cuántas partículas hay, no de cuáles."], ["La sal da dos iones y cuenta doble."]], fig: (b) => <Tabla label="Partículas por unidad disuelta" cabecera={["soluto", "i ideal"]} filas={[["glucosa", "1"], ["NaCl", "2"], ["CaCl₂", "3"]]} beat={b} /> },
      { titulo: "Ebullición y congelación", eyebrow: "se separan", textos: [["El punto de ebullición sube y el de congelación baja:", r`\Delta T = i\, K\, m`], ["m es la molalidad: moles por kilo de disolvente."], ["Por eso se echa sal en las carreteras."]], fig: (b) => <G label="La disolución congela antes en temperatura y hierve más tarde" vista={{ xMin: -30, xMax: 130, yMin: -0.2, yMax: 1.4 }} x="°C" y="atm" f={[(t: number) => Math.exp((-40700 / 8.314) * (1 / (t + 273.15) - 1 / 373.15)), (t: number) => 0.85 * Math.exp((-40700 / 8.314) * (1 / (t + 273.15) - 1 / 373.15))].slice(0, b >= 1 ? 2 : 1).map((g) => [g, -20, 110] as [(t: number) => number, number, number])} /> },
      { titulo: "Ósmosis", eyebrow: "membrana", textos: [["El disolvente cruza hacia la parte más concentrada."], ["La presión que lo frena es:", r`\Pi = i\, c\, R\, T`], ["Sirve para medir masas molares grandes."]], fig: (b) => <Cajas label="Ósmosis" items={["agua pura", "membrana semipermeable", "disolución: sube su nivel"]} beat={b} /> },
    ],
    calculo: { titulo: "Cómo se calcula: punto de congelación", lead: "Te dan las masas y Kc.", caption: "En agua, Kc = 1,86 y Ke = 0,512 K·kg/mol.", steps: [[r`m = \dfrac{n_{soluto}}{kg_{disolvente}}`, "Molalidad."], [r`\Delta T_c = i K_c m`, "Descenso."], [r`T = T_0 - \Delta T_c`, "Nuevo punto."]] },
    reto: { tipo: "elegir", titulo: "Reto: cuál congela más bajo", lead: "Disoluciones 0,1 m. Di el valor de i de cada una.", opciones: ["i = 1", "i = 2", "i = 3"], filas: [["Sacarosa", 0, "No se disocia."], ["KCl", 1, "Da dos iones."], ["MgCl₂", 2, "Un catión y dos cloruros."]], bien: "Eso es: la de MgCl₂ congela más abajo." },
    dudas: [["¿Molalidad o molaridad?", "Molalidad: no cambia con la temperatura.", "Para Π se usa molaridad."], ["¿i es siempre entero?", "En la práctica es algo menor.", "Los iones se asocian."], ["¿Sirve cualquier soluto?", "La fórmula supone que no es volátil.", "Y disolución diluida."], ["¿Para qué el anticongelante?", "Baja la congelación y sube la ebullición.", "Protege el motor."], ["Dame una pista", "Cuenta los iones que salen.", "Uno por cada átomo de la fórmula."]],
  },
  "qca3-09": {
    id: "qca3-09", title: "Diagramas de aleaciones", level: L + "3",
    hojas: [
      { titulo: "Temperatura y composición", eyebrow: "el plano", textos: [["El eje horizontal es el porcentaje de un metal."], ["La línea de líquidus separa la zona toda líquida."], ["La de sólidus, la zona toda sólida."]], fig: (b) => <G label="Diagrama de solubilidad total: líquidus y sólidus" vista={{ xMin: -8, xMax: 108, yMin: 1000, yMax: 1520 }} x="% Ni" y="°C" f={[(c: number) => 1085 + 3.7 * c - 0.00 * c * c + 0.0004 * c * (100 - c) * 10, (c: number) => 1085 + 3.7 * c - 0.0004 * c * (100 - c) * 10].slice(0, b + 1).map((g) => [g, 0, 100] as [(c: number) => number, number, number])} /> },
      { titulo: "La regla de la palanca", eyebrow: "cuánto de cada fase", textos: [["Entre las dos líneas coexisten líquido y sólido."], ["Sus composiciones se leen en los extremos de la horizontal."], ["La fracción de líquido es:", r`W_L = \dfrac{C_S - C_0}{C_S - C_L}`]], fig: (b) => <G label="Horizontal de reparto a una temperatura" vista={{ xMin: 20, xMax: 55, yMin: -1, yMax: 1 }} x="% Ni" y="" segs={[[32, 0, 43, 0]]} pts={([[32, 0, "C_L"], [35, 0, "C₀"], [43, 0, "C_S"]] as [number, number, string][]).slice(0, b + 1)} /> },
      { titulo: "El eutéctico", eyebrow: "punto especial", textos: [["Con solubilidad parcial las dos líquidus bajan hasta un punto."], ["Ahí el líquido solidifica a una sola temperatura."], ["El estaño de soldar se acerca a él."]], fig: (b) => <G label="Diagrama con eutéctico" vista={{ xMin: -8, xMax: 108, yMin: 100, yMax: 360 }} x="% Sn" y="°C" segs={([[0, 327, 62, 183], [62, 183, 100, 232], [19, 183, 97, 183]] as [number, number, number, number][]).slice(0, b + 1)} /> },
    ],
    calculo: { titulo: "Cómo se calcula: la palanca", lead: "Te dan la temperatura y C0.", caption: "Cada fase usa el brazo contrario.", steps: [[r`C_L, \ C_S`, "Se leen en la horizontal."], [r`W_L = \dfrac{C_S - C_0}{C_S - C_L}`, "Líquido."], [r`W_S = 1 - W_L`, "Sólido."]] },
    reto: { tipo: "valor", titulo: "Reto: cuánto líquido", lead: "C_L = 30, C_S = 50 y C₀ = 35. Fija el porcentaje de líquido.", min: 0, max: 100, paso: 5, inicial: 50, objetivo: 75, texto: (v) => `líquido = ${v} %`, fig: (v) => <G label="Palanca con los dos extremos" vista={{ xMin: 24, xMax: 56, yMin: -1, yMax: 1 }} x="% B" y="" segs={[[30, 0, 50, 0]]} pts={[[30, 0, "C_L"], [50 - v / 5, 0, "C₀"], [50, 0, "C_S"]]} />, bien: "Eso es: (50 − 35)/20 = 75 %.", bajo: "C₀ está cerca del líquido: hay más líquido.", alto: "Has puesto demasiado líquido." },
    dudas: [["¿Por qué brazo contrario?", "Como en una balanza.", "La fase más cercana pesa más."], ["¿Qué es una fase?", "Parte homogénea con sus propiedades.", "Líquido, α, β."], ["¿Fuera de la zona mixta?", "Solo hay una fase.", "Composición C₀."], ["¿En el eutéctico?", "Salen dos sólidos a la vez.", "En láminas finas."], ["Dame una pista", "Mide la distancia al sólido.", "Divide entre la total."]],
  },
  "qca4-06": {
    id: "qca4-06", title: "Ley de Henry", level: L + "4",
    hojas: [
      { titulo: "Gas que se disuelve", eyebrow: "equilibrio", textos: [["Las moléculas del gas entran y salen del líquido."], ["Con más presión entran más."], ["Se llega a un equilibrio."]], fig: (b) => <Libre label="Gas sobre un líquido; al subir la presión se disuelve más"><rect x={150} y={40} width={180} height={250} fill="none" stroke={CAL.ink} strokeWidth={3} /><rect x={150} y={170} width={180} height={120} fill={CAL.fTint} />{Array.from({ length: 4 + b * 4 }, (_, i) => <circle key={i} cx={170 + (i % 6) * 28} cy={70 + Math.floor(i / 6) * 40} r={7} fill={CAL.g} />)}{Array.from({ length: 2 + b * 2 }, (_, i) => <circle key={i} cx={185 + (i % 4) * 36} cy={205 + Math.floor(i / 4) * 35} r={7} fill={CAL.g} />)}</Libre> },
      { titulo: "La ley", eyebrow: "proporcional", textos: [["La concentración disuelta es proporcional a la presión parcial:", r`c = k_H\, p`], ["k_H depende del gas y de la temperatura."], ["Vale para gases poco solubles que no reaccionan."]], fig: (b) => <G label="Concentración frente a la presión parcial" vista={{ xMin: -0.3, xMax: 4.5, yMin: -0.01, yMax: 0.16 }} x="p (atm)" y="c (M)" f={[[(p) => 0.034 * p, 0, 4.2]]} pts={([[1, 0.034], [2, 0.068], [3, 0.102]] as [number, number][]).slice(0, b + 1)} /> },
      { titulo: "La botella de refresco", eyebrow: "ejemplo", textos: [["Se embotella con CO₂ a presión."], ["Al abrir, la presión parcial cae y el gas sale."], ["En caliente se disuelve menos."]], fig: (b) => <Cajas label="Al abrir una botella" items={["cerrada: mucho CO₂ disuelto", "abrir: baja p", "salen burbujas"]} beat={b} /> },
    ],
    calculo: { titulo: "Cómo se calcula: gas disuelto", lead: "Te dan k_H, la presión y la fracción molar.", caption: "La presión es la parcial del gas.", steps: [[r`p_i = x_i P`, "Dalton."], [r`c = k_H p_i`, "Henry."], [r`n = c V`, "Moles disueltos."]] },
    reto: { tipo: "valor", titulo: "Reto: la presión", lead: "k_H = 0,03 M/atm. ¿Qué presión de CO₂ da 0,12 M?", min: 0, max: 8, paso: 1, inicial: 1, objetivo: 4, texto: (v) => `p = ${v} atm`, fig: (v) => <G label="Recta de Henry y el punto elegido" vista={{ xMin: -0.5, xMax: 8.5, yMin: -0.02, yMax: 0.27 }} x="p" y="c" f={[[(p) => 0.03 * p, 0, 8.3]]} pts={[[v, 0.03 * v, coma(0.03 * v)]]} />, bien: "Eso es: 0,12 / 0,03 = 4 atm.", bajo: "La concentración aún no llega a 0,12.", alto: "Te has pasado de concentración." },
    dudas: [["¿Vale para el amoníaco?", "Mal: reacciona con el agua.", "Henry es para gases poco solubles."], ["¿Qué pasa al calentar?", "k_H baja.", "Sale el gas."], ["¿Buceo?", "A más profundidad se disuelve más N₂.", "Hay que subir despacio."], ["¿Unidades de k_H?", "Aquí mol/(L·atm).", "Hay otras formas."], ["Dame una pista", "Despeja p = c/k_H.", "Divide."]],
  },
  "qca6-06": {
    id: "qca6-06", title: "Ecuaciones integradas y semivida", level: L + "6",
    hojas: [
      { titulo: "Concentración con el tiempo", eyebrow: "tres órdenes", textos: [["Orden 0, baja en línea recta:", r`[A] = [A]_0 - k t`], ["Orden 1, exponencial:", r`\ln [A] = \ln [A]_0 - k t`], ["Orden 2, se frena mucho:", r`\dfrac{1}{[A]} = \dfrac{1}{[A]_0} + k t`]], fig: (b) => <G label="Caída de la concentración según el orden" vista={{ xMin: -0.3, xMax: 5, yMin: -0.1, yMax: 1.15 }} x="t" y="[A]" f={[(t: number) => Math.max(0, 1 - 0.4 * t), (t: number) => Math.exp(-0.6 * t), (t: number) => 1 / (1 + 0.8 * t)].slice(0, b + 1).map((g) => [g, 0, 5] as [(t: number) => number, number, number])} /> },
      { titulo: "Semivida", eyebrow: "la mitad", textos: [["Es el tiempo en que queda la mitad."], ["En orden 1 no depende de la concentración:", r`t_{1/2} = \dfrac{\ln 2}{k}`], ["En orden 0 es [A]₀/2k y en orden 2, 1/(k[A]₀)."]], fig: (b) => <Tabla label="Primer orden con semivida de 30 minutos" cabecera={["t (min)", "queda"]} filas={[["30", "1/2"], ["60", "1/4"], ["90", "1/8"]]} beat={b} /> },
      { titulo: "Averiguar el orden", eyebrow: "gráficas", textos: [["Se representa [A], ln [A] y 1/[A] frente a t."], ["La que sale recta indica el orden."], ["La pendiente da k."]], fig: (b) => <Tabla label="Qué gráfica es recta" cabecera={["recta", "orden", "pendiente"]} filas={[["[A]", "0", "−k"], ["ln [A]", "1", "−k"], ["1/[A]", "2", "+k"]]} beat={b} /> },
    ],
    calculo: { titulo: "Cómo se calcula: primer orden", lead: "Te dan k o la semivida.", caption: "Las unidades de k son el inverso del tiempo.", steps: [[r`k = \ln 2 / t_{1/2}`, "Constante."], [r`[A] = [A]_0 e^{-k t}`, "Concentración."], [r`t = \dfrac{1}{k} \ln \dfrac{[A]_0}{[A]}`, "Tiempo necesario."]] },
    reto: { tipo: "valor", titulo: "Reto: tres semividas", lead: "Primer orden, [A]₀ = 80 y semivida 10 min. Fija [A] a los 30 min.", min: 0, max: 80, paso: 5, inicial: 40, objetivo: 10, texto: (v) => `[A] = ${v}`, fig: (v) => <G label="Curva de primer orden y el punto a los 30 minutos" vista={{ xMin: -3, xMax: 42, yMin: -8, yMax: 92 }} x="t" y="[A]" f={[[(t) => 80 * 2 ** (-t / 10), 0, 40]]} pts={[[0, 80], [30, v]]} />, bien: "Eso es: 80, 40, 20, 10.", bajo: "Solo han pasado tres semividas.", alto: "Divide entre dos tres veces." },
    dudas: [["¿Cómo distingo el orden?", "Por qué gráfica es recta.", "O por cómo cambia la semivida."], ["¿Qué orden sigue la radiactividad?", "Primero.", "Semivida constante."], ["¿Unidades de k en orden 2?", "L/(mol·s).", "Cambian con el orden."], ["¿Se acaba del todo?", "En orden 1 nunca exactamente.", "Tiende a 0."], ["Dame una pista", "30 minutos son tres semividas.", "Divide tres veces."]],
  },
  "qca7-07": {
    id: "qca7-07", title: "Producto de solubilidad", level: L + "7",
    hojas: [
      { titulo: "Un sólido poco soluble", eyebrow: "equilibrio", textos: [["Parte del sólido se disuelve en iones."], ["El sólido no entra en la constante:", r`AgCl (s) \rightarrow Ag^+ + Cl^-`], ["Queda:", r`K_{ps} = [Ag^+] [Cl^-]`]], fig: (b) => <Libre label="Sólido en el fondo en equilibrio con sus iones"><rect x={150} y={50} width={180} height={240} fill={CAL.fTint} stroke={CAL.ink} strokeWidth={3} /><rect x={160} y={255} width={160} height={30} fill={CAL.axis} />{b >= 1 && [[190, 110], [280, 150], [210, 200]].map(([x, y], i) => <T key={i} x={x!} y={y!} size={18} bold color={CAL.bad}>Ag⁺</T>)}{b >= 2 && [[270, 100], [200, 160], [280, 210]].map(([x, y], i) => <T key={i} x={x!} y={y!} size={18} bold color={CAL.f}>Cl⁻</T>)}</Libre> },
      { titulo: "Solubilidad", eyebrow: "s", textos: [["s son los moles que se disuelven por litro."], ["En AgCl:", r`K_{ps} = s^2`], ["En CaF₂, con dos fluoruros:", r`K_{ps} = s (2s)^2 = 4 s^3`]], fig: (b) => <Tabla label="Relación entre Kps y s" cabecera={["sal", "Kps", "s (M)"]} filas={[["AgCl", "1,8·10⁻¹⁰", "1,3·10⁻⁵"], ["CaF₂", "3,9·10⁻¹¹", "2,1·10⁻⁴"], ["BaSO₄", "1,1·10⁻¹⁰", "1,0·10⁻⁵"]]} beat={b} /> },
      { titulo: "Ion común y precipitar", eyebrow: "Q", textos: [["Un ion ya presente reduce la solubilidad."], ["Se compara el producto iónico Q con Kps."], ["Si Q supera a Kps, precipita."]], fig: (b) => <Cajas label="Criterio de precipitación" items={["Q < Kps: se disuelve más", "Q = Kps: saturada", "Q > Kps: precipita"]} beat={b} /> },
    ],
    calculo: { titulo: "Cómo se calcula: solubilidad", lead: "Te dan Kps y la fórmula.", caption: "Los coeficientes van multiplicando y de exponente.", steps: [[r`A_m B_n \rightarrow m A + n B`, "Disociación."], [r`K_{ps} = (m s)^m (n s)^n`, "En función de s."], [r`s`, "Se despeja."]] },
    reto: { tipo: "elegir", titulo: "Reto: ¿precipita?", lead: "Kps = 10⁻¹⁰. Compara cada Q.", opciones: ["precipita", "saturada", "no precipita"], filas: [["Q = 10⁻⁸", 0, "Es mayor que Kps."], ["Q = 10⁻¹⁰", 1, "Iguales."], ["Q = 10⁻¹²", 2, "Menor que Kps."]], bien: "Eso es: solo precipita lo que sobra." },
    dudas: [["¿Más sólido sube s?", "No.", "Solo crece el montón del fondo."], ["¿Kps mayor es más soluble?", "Solo entre sales del mismo tipo.", "Si no, calcula s."], ["¿Qué pasa con el pH?", "Afecta a hidróxidos y sales de ácidos débiles.", "Se gasta un ion."], ["¿Cambia con la temperatura?", "Sí, como toda K.", "Se da a 25 °C."], ["Dame una pista", "Compara exponentes.", "−8 es mayor que −10."]],
  },
  "qca9-07": {
    id: "qca9-07", title: "Leyes de Faraday", level: L + "9",
    hojas: [
      { titulo: "La carga cuenta electrones", eyebrow: "Q = I t", textos: [["La carga que pasa es:", r`Q = I t`], ["Un mol de electrones son 96 485 C."], ["Ese número es la constante de Faraday, F."]], fig: (b) => <Cajas label="De la corriente a la masa" items={["carga: I·t", "moles de e⁻: Q/F", "moles de metal: ÷ n"]} beat={b} /> },
      { titulo: "La masa depositada", eyebrow: "fórmula", textos: [["Cada ion necesita n electrones:", r`Cu^{2+} + 2 e^- \rightarrow Cu`], ["Juntando todo:", r`m = \dfrac{M I t}{n F}`], ["El tiempo va en segundos."]], fig: (b) => <Tabla label="Misma carga, un mol de electrones" cabecera={["ion", "n", "g depositados"]} filas={[["Ag⁺", "1", "107,9"], ["Cu²⁺", "2", "31,8"], ["Al³⁺", "3", "9,0"]]} beat={b} /> },
      { titulo: "Cubas en serie", eyebrow: "segunda ley", textos: [["Por varias cubas en serie pasa la misma carga."], ["Las masas son proporcionales a M/n."], ["Los gases se calculan con el mismo conteo de electrones."]], fig: (b) => <Cajas label="Dos cubas en serie" items={["cuba de plata", "misma carga Q", "cuba de cobre"]} beat={b} /> },
    ],
    calculo: { titulo: "Cómo se calcula: electrólisis", lead: "Te dan I, t y el ion.", caption: "Si piden tiempo, se despeja al revés.", steps: [[r`Q = I t`, "Carga."], [r`n_e = Q / F`, "Moles de electrones."], [r`m = M n_e / n`, "Masa."]] },
    reto: { tipo: "valor", titulo: "Reto: moles depositados", lead: "Pasan 4 mol de electrones por una disolución de Cu²⁺. ¿Cuántos moles de cobre salen?", min: 0, max: 8, paso: 1, inicial: 4, objetivo: 2, texto: (v) => `${v} mol Cu`, fig: (v) => <Tabla label="Reparto de electrones" cabecera={["e⁻", "Cu", "e⁻ usados"]} filas={[["4", String(v), String(2 * v)]]} beat={0} />, bien: "Eso es: 2 electrones por átomo.", bajo: "Aún sobran electrones.", alto: "No hay electrones para tantos." },
    dudas: [["¿Dónde se deposita el metal?", "En el cátodo.", "Ahí se reduce."], ["¿F de dónde sale?", "Carga de un electrón por N_A.", "1,602·10⁻¹⁹ por 6,022·10²³."], ["¿Y el rendimiento?", "Si no es del 100 %, se multiplica.", "Parte de la carga hace otra cosa."], ["¿Para gases?", "Cl₂ usa 2 electrones; O₂, 4.", "Luego gas ideal."], ["Dame una pista", "Cada cobre usa dos electrones.", "Reparte los 4."]],
  },
  "qca9-08": {
    id: "qca9-08", title: "Ajuste en medio básico", level: L + "9",
    hojas: [
      { titulo: "Primero como en ácido", eyebrow: "método", textos: [["Se escriben las dos semirreacciones."], ["Se ajusta el oxígeno con H₂O y el hidrógeno con H⁺."], ["Se igualan los electrones y se suman."]], fig: (b) => <Cajas label="Pasos previos" items={["semirreacciones", "ajuste como en ácido", "sumar"]} beat={b} /> },
      { titulo: "Quitar los protones", eyebrow: "añadir OH⁻", textos: [["Se suman tantos OH⁻ como H⁺, a los dos lados."], ["H⁺ con OH⁻ forma agua:", r`H^+ + OH^- \rightarrow H_2 O`], ["Se simplifica el agua repetida."]], fig: (b) => <Tabla label="Ejemplo con el permanganato" cabecera={["paso", "queda"]} filas={[["en ácido", "2 H⁺ a la izquierda"], ["+2 OH⁻", "2 H₂O | 2 OH⁻"], ["simplificar", "1 H₂O | 2 OH⁻"]]} beat={b} /> },
      { titulo: "Resultado", eyebrow: "comprobar", textos: [["Permanganato con sulfito en medio básico:", r`2 MnO_4^- + 3 SO_3^{2-} + H_2 O \rightarrow 2 MnO_2 + 3 SO_4^{2-} + 2 OH^-`], ["Se revisan los átomos."], ["Y la carga: −8 a cada lado."]], fig: (b) => <Tabla label="Comprobación" cabecera={["", "izquierda", "derecha"]} filas={[["Mn; S", "2; 3", "2; 3"], ["O", "18", "18"], ["carga", "−8", "−8"]]} beat={b} /> },
    ],
    calculo: { titulo: "Cómo se calcula: medio básico", lead: "Te dan los reactivos y productos.", caption: "No debe quedar ningún H⁺.", steps: [[r`\text{ajuste en ácido}`, "Como siempre."], [r`+ n \ OH^- \ \text{a cada lado}`, "n es el número de H⁺."], [r`H^+ + OH^- \rightarrow H_2 O`, "Se convierten."], [r`\text{simplificar } H_2 O`, "Y comprobar cargas."]] },
    reto: { tipo: "valor", titulo: "Reto: cuántos OH⁻", lead: "Tras sumar en ácido quedan 6 H⁺ a la izquierda. ¿Cuántos OH⁻ añades a cada lado?", min: 0, max: 12, paso: 1, inicial: 0, objetivo: 6, texto: (v) => `${v} OH⁻`, fig: (v) => <Tabla label="Los dos lados" cabecera={["izquierda", "derecha"]} filas={[[`6 H⁺ + ${v} OH⁻`, `${v} OH⁻`]]} beat={0} />, bien: "Eso es: se forman 6 moléculas de agua.", bajo: "Aún quedan protones.", alto: "Sobran OH⁻ a la izquierda." },
    dudas: [["¿Por qué no uso H⁺?", "En medio básico casi no hay.", "La ecuación debe reflejarlo."], ["¿A los dos lados?", "Para no romper el balance.", "Es sumar lo mismo."], ["¿El MnO₂ es sólido?", "Sí, precipita.", "Color pardo."], ["¿Cómo compruebo?", "Átomos y carga.", "Ambos deben cuadrar."], ["Dame una pista", "Un OH⁻ por cada H⁺.", "Ni más ni menos."]],
  },
};
