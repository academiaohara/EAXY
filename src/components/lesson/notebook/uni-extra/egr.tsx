"use client";

import type { ReactNode } from "react";
import { CAL } from "../uni-calc/dibujo";
import { T } from "../uni-myt/dibujo";
import { Cajas, Libre, Tabla } from "./kit";
import type { LeccionExtra } from "./tipos";

/** Expresión Gráfica: lo que el plan inicial dejaba fuera. */

const r = String.raw;
const L = "Expresión Gráfica; Tema ";

/** Segmento del dibujo: visto, oculto (trazos) o auxiliar (fino). */
const S = ({ p, tipo = "visto", c = CAL.ink }: { p: [number, number, number, number]; tipo?: "visto" | "oculto" | "aux"; c?: string }) => (
  <line x1={p[0]} y1={p[1]} x2={p[2]} y2={p[3]} stroke={c} strokeWidth={tipo === "aux" ? 1.4 : 3} strokeDasharray={tipo === "oculto" ? "9 6" : undefined} strokeLinecap="round" />
);
const Punto = ({ x, y, t }: { x: number; y: number; t: string }) => (
  <g>
    <circle cx={x} cy={y} r={5} fill={CAL.p} />
    <T x={x + 10} y={y - 6} size={16} bold anchor="start">{t}</T>
  </g>
);
const LT = () => (
  <>
    <S p={[40, 160, 440, 160]} />
    <S p={[40, 168, 62, 168]} />
    <S p={[418, 168, 440, 168]} />
  </>
);

/** Punto en uno de los cuatro diedros: altura positiva sobre LT, alejamiento positivo debajo. */
const Diedro = ({ cota, alej, label }: { cota: number; alej: number; label: string }) => (
  <Libre label={label}>
    <LT />
    <S p={[240, 160 - cota, 240, 160 + alej]} tipo="aux" />
    <Punto x={240} y={160 - cota} t="a′" />
    <g>
      <circle cx={240} cy={160 + alej} r={5} fill={CAL.g} />
      <T x={230} y={160 + alej - 6} size={16} bold anchor="end">a</T>
    </g>
  </Libre>
);

const Trazas = ({ beat }: { beat: number }) => (
  <Libre label="Un plano oblicuo dado por sus dos trazas, que se cortan en la línea de tierra">
    <LT />
    <S p={[110, 160, 340, 40]} c={CAL.f} />
    {beat >= 1 && <S p={[110, 160, 340, 290]} c={CAL.g} />}
    <T x={345} y={50} size={18} bold anchor="start" color={CAL.f}>α′</T>
    {beat >= 1 && <T x={345} y={290} size={18} bold anchor="start" color={CAL.g}>α</T>}
    {beat >= 2 && (
      <>
        <S p={[225, 100, 440, 100]} c={CAL.p} />
        <S p={[225, 160, 340, 290]} c={CAL.g} tipo="aux" />
        <S p={[225, 100, 225, 160]} tipo="aux" />
        <T x={430} y={92} size={15} bold color={CAL.p}>horizontal</T>
      </>
    )}
  </Libre>
);

const Cilindros = ({ beat }: { beat: number }) => (
  <Libre label="Dos cilindros del mismo diámetro que se cortan: en el alzado la intersección son dos rectas">
    <S p={[190, 40, 190, 110]} /><S p={[290, 40, 290, 110]} /><S p={[190, 40, 290, 40]} />
    <S p={[190, 210, 190, 280]} /><S p={[290, 210, 290, 280]} /><S p={[190, 280, 290, 280]} />
    <S p={[80, 110, 190, 110]} /><S p={[290, 110, 400, 110]} /><S p={[80, 210, 190, 210]} /><S p={[290, 210, 400, 210]} />
    <S p={[80, 110, 80, 210]} /><S p={[400, 110, 400, 210]} />
    {beat >= 1 && <><S p={[190, 110, 290, 210]} c={CAL.p} /><S p={[290, 110, 190, 210]} c={CAL.p} /></>}
    {beat >= 2 && <S p={[60, 160, 420, 160]} tipo="aux" />}
  </Libre>
);

const Conica = ({ beat }: { beat: number }) => (
  <Libre label="Perspectiva cónica de una caja con dos puntos de fuga sobre el horizonte">
    <S p={[10, 90, 470, 90]} tipo="aux" />
    <T x={30} y={78} size={15} bold>F₁</T>
    <T x={450} y={78} size={15} bold>F₂</T>
    <S p={[230, 150, 230, 270]} />
    {beat >= 1 && <><S p={[230, 150, 30, 90]} tipo="aux" /><S p={[230, 270, 30, 90]} tipo="aux" /><S p={[230, 150, 450, 90]} tipo="aux" /><S p={[230, 270, 450, 90]} tipo="aux" /></>}
    {beat >= 2 && <><S p={[130, 120, 130, 180]} /><S p={[230, 150, 130, 120]} /><S p={[230, 270, 130, 180]} /><S p={[350, 117, 350, 193]} /><S p={[230, 150, 350, 117]} /><S p={[230, 270, 350, 193]} /></>}
  </Libre>
);

const Tangente = ({ beat }: { beat: number }) => (
  <Libre label="Enlace de dos rectas perpendiculares con un arco tangente">
    <S p={[80, 60, 80, 180]} />
    <S p={[180, 280, 420, 280]} />
    <path d="M80 180 A100 100 0 0 0 180 280" fill="none" stroke={CAL.ink} strokeWidth={3} />
    {beat >= 1 && <><S p={[180, 40, 180, 280]} tipo="aux" /><S p={[60, 180, 420, 180]} tipo="aux" /></>}
    {beat >= 1 && <Punto x={180} y={180} t="O" />}
    {beat >= 2 && <><Punto x={80} y={180} t="T₁" /><Punto x={180} y={280} t="T₂" /></>}
  </Libre>
);

const Cadena = () => (
  <Libre label="Esquema: depósito, bomba, retención y válvula en serie">
    <rect x={30} y={130} width={60} height={60} fill={CAL.fTint} stroke={CAL.ink} strokeWidth={3} />
    <S p={[90, 160, 130, 160]} />
    <circle cx={160} cy={160} r={30} fill="none" stroke={CAL.ink} strokeWidth={3} />
    <polygon points="145,135 145,185 190,160" fill="none" stroke={CAL.ink} strokeWidth={3} />
    <S p={[190, 160, 240, 160]} />
    <polygon points="240,142 240,178 290,160" fill={CAL.ink} />
    <S p={[290, 138, 290, 182]} />
    <S p={[290, 160, 340, 160]} />
    <polygon points="340,138 340,182 375,160" fill="none" stroke={CAL.ink} strokeWidth={3} />
    <polygon points="410,138 410,182 375,160" fill="none" stroke={CAL.ink} strokeWidth={3} />
    <S p={[410, 160, 450, 160]} />
    <T x={60} y={215} size={15}>depósito</T>
    <T x={160} y={215} size={15}>bomba</T>
    <T x={265} y={215} size={15}>retención</T>
    <T x={375} y={215} size={15}>válvula</T>
  </Libre>
);

/** Dibujo de cada ejercicio añadido, por título. */
export const FIGURAS_EGR: Record<string, (props: { beat: number }) => ReactNode> = {
  "Identificar un plano": ({ beat }) => <Trazas beat={Math.min(beat, 1)} />,
  "Situar un punto": () => <Diedro label="Punto en el cuarto diedro" cota={-50} alej={90} />,
  "Dos tubos iguales": ({ beat }) => <Cilindros beat={Math.min(beat, 1)} />,
  "Cuántas fugas": ({ beat }) => <Conica beat={Math.min(beat, 2)} />,
  "Enlace entre circunferencias": () => (
    <Libre label="Dos circunferencias y el arco tangente exterior a ambas">
      <circle cx={120} cy={220} r={45} fill="none" stroke={CAL.ink} strokeWidth={3} />
      <circle cx={330} cy={220} r={75} fill="none" stroke={CAL.ink} strokeWidth={3} />
      <circle cx={179} cy={129} r={60} fill="none" stroke={CAL.f} strokeWidth={3} />
      <S p={[120, 220, 179, 129]} tipo="aux" />
      <S p={[179, 129, 330, 220]} tipo="aux" />
      <Punto x={179} y={129} t="O" />
    </Libre>
  ),
  "Escala de un plano": () => (
    <Libre label="Un eje dibujado que mide 36 en el papel">
      <rect x={120} y={120} width={240} height={60} fill="none" stroke={CAL.ink} strokeWidth={3} />
      <S p={[120, 230, 360, 230]} tipo="aux" />
      <T x={240} y={220} size={17} bold>36 en el papel; escala 1:5</T>
    </Libre>
  ),
  "Leer un circuito de agua": () => <Cadena />,
};

export const EGR: Record<string, LeccionExtra> = {
  "egr1-06": {
    id: "egr1-06", title: "Trazas de un plano", level: L + "1",
    hojas: [
      { titulo: "La línea de tierra", eyebrow: "planos de proyección", textos: [["Es la recta donde se cortan el plano horizontal y el vertical."], ["Las trazas son las rectas donde el plano corta a cada uno."], ["La vertical se llama α′ y la horizontal, α."]], fig: (b) => <Trazas beat={b >= 1 ? 1 : 0} /> },
      { titulo: "Tipos de plano", eyebrow: "por sus trazas", textos: [["Horizontal: solo traza vertical, paralela a la línea de tierra."], ["De canto: traza horizontal perpendicular a la línea de tierra."], ["Oblicuo: las dos trazas inclinadas."]], fig: (b) => <Tabla label="Trazas según el plano" cabecera={["plano", "α′", "α"]} filas={[["horizontal", "paralela a LT", "no tiene"], ["de canto", "inclinada", "perpendicular"], ["oblicuo", "inclinada", "inclinada"]]} beat={b} /> },
      { titulo: "Una recta del plano", eyebrow: "pertenencia", textos: [["Una recta está en el plano si sus trazas están en las del plano."], ["La horizontal del plano va paralela a α en planta."], ["En alzado es paralela a la línea de tierra."]], fig: (b) => <Trazas beat={b >= 1 ? 2 : 1} /> },
    ],
    calculo: { titulo: "Cómo se dibuja: trazas por dos rectas", lead: "Te dan dos rectas que se cortan.", caption: "Las dos trazas se cortan en la línea de tierra.", steps: [[r`V_r, \ V_s`, "Trazas verticales de las rectas."], [r`\alpha' = V_r V_s`, "Traza vertical del plano."], [r`\alpha = H_r H_s`, "Traza horizontal."]] },
    reto: { tipo: "elegir", titulo: "Reto: qué plano es", lead: "Elige el plano según sus trazas.", opciones: ["horizontal", "de canto", "oblicuo"], filas: [["Solo α′, paralela a LT", 0, "No corta al horizontal."], ["α ⊥ LT y α′ inclinada", 1, "Es perpendicular al vertical."], ["Las dos inclinadas", 2, "Es el caso general."]], bien: "Eso es: las trazas dan la posición." },
    dudas: [["¿Las trazas siempre se cortan en LT?", "Sí, o son paralelas a ella.", "Las tres rectas concurren."], ["¿Por qué no salen en el examen?", "En sistema libre no hay línea de tierra.", "Se ven al venir de Bachillerato."], ["¿Qué es el plano de canto?", "Perpendicular al vertical.", "En alzado se ve como una recta."], ["¿Cómo hallo la traza de una recta?", "Se prolonga hasta LT y se baja.", "Con la otra proyección."], ["Dame una pista", "Mira qué traza falta.", "Y el ángulo de la otra."]],
  },
  "egr1-07": {
    id: "egr1-07", title: "Los cuatro diedros", level: L + "1",
    hojas: [
      { titulo: "Cuatro espacios", eyebrow: "signos", textos: [["Los dos planos dividen el espacio en cuatro."], ["Cada punto tiene cota y alejamiento con signo."], ["En el primero son los dos positivos."]], fig: (b) => <Tabla label="Signos en cada diedro" cabecera={["diedro", "cota", "alejamiento"]} filas={[["1.º", "+", "+"], ["2.º", "+", "−"], ["3.º", "−", "−"], ["4.º", "−", "+"]]} beat={b === 2 ? 3 : b} /> },
      { titulo: "Cómo se dibuja", eyebrow: "abatimiento", textos: [["Cota positiva: a′ por encima de la línea de tierra."], ["Alejamiento positivo: a por debajo."], ["En el segundo diedro las dos quedan arriba."]], fig: (b) => <Diedro label="Punto en cada uno de los diedros" cota={[70, 90, -70][b]!} alej={[90, -50, -90][b]!} /> },
      { titulo: "Primero y tercero", eyebrow: "vistas", textos: [["El sistema europeo coloca la pieza en el primer diedro."], ["El americano la coloca en el tercero."], ["Cambia dónde se dibuja cada vista."]], fig: (b) => <Cajas label="Dónde va la planta" items={["europeo: planta debajo", "americano: planta encima", "se indica con su símbolo"]} beat={b} /> },
    ],
    calculo: { titulo: "Cómo se decide: el diedro", lead: "Te dan las proyecciones.", caption: "a′ da la cota y a el alejamiento.", steps: [[r`a' \ \text{sobre LT} \Rightarrow \text{cota} > 0`, "Altura."], [r`a \ \text{bajo LT} \Rightarrow \text{alejamiento} > 0`, "Profundidad."], [r`\text{signos} \Rightarrow \text{diedro}`, "Se mira la tabla."]] },
    reto: { tipo: "elegir", titulo: "Reto: en qué diedro", lead: "Di el diedro de cada punto.", opciones: ["1.º", "2.º", "3.º", "4.º"], filas: [["a′ arriba y a abajo", 0, "Los dos positivos."], ["a′ arriba y a arriba", 1, "Alejamiento negativo."], ["a′ abajo y a arriba", 2, "Los dos negativos."], ["a′ abajo y a abajo", 3, "Cota negativa."]], bien: "Eso es: primero a′ para la cota y luego a." },
    dudas: [["¿Puede coincidir a con a′?", "Sí, en el 2.º o el 4.º.", "Si cota y alejamiento se compensan."], ["¿Y si está en LT?", "Cota y alejamiento son 0.", "Las dos coinciden en LT."], ["¿Qué símbolo lleva el europeo?", "El cono truncado con la base menor hacia el círculo exterior.", "Va en el cajetín."], ["¿Cambia la geometría?", "No, solo la colocación.", "Las medidas son las mismas."], ["Dame una pista", "Mira primero a′.", "Arriba es positivo."]],
  },
  "egr1-08": {
    id: "egr1-08", title: "Intersección de dos sólidos", level: L + "1",
    hojas: [
      { titulo: "Una línea común", eyebrow: "qué se busca", textos: [["Son los puntos que están en las dos superficies."], ["Con caras planas sale una poligonal."], ["Con superficies curvas, una curva."]], fig: () => <Cilindros beat={0} /> },
      { titulo: "Planos auxiliares", eyebrow: "método", textos: [["Se corta todo con un plano."], ["En cada sólido sale una figura sencilla."], ["Donde las dos figuras se cruzan hay puntos de la intersección."]], fig: (b) => <Cilindros beat={b >= 1 ? 2 : 0} /> },
      { titulo: "Un caso notable", eyebrow: "mismo diámetro", textos: [["Dos cilindros iguales con ejes que se cortan."], ["La intersección son dos elipses."], ["Vistas de frente, son dos rectas."]], fig: (b) => <Cilindros beat={b >= 1 ? 1 : 0} /> },
    ],
    calculo: { titulo: "Cómo se dibuja", lead: "Dos sólidos en dos vistas.", caption: "Se empieza por los puntos de contorno.", steps: [[r`P_1, P_2, \dots`, "Puntos donde los contornos se tocan."], [r`\text{plano auxiliar}`, "Puntos intermedios."], [r`\text{unir en orden}`, "Visto u oculto según las caras."]] },
    reto: { tipo: "elegir", titulo: "Reto: qué sale", lead: "Elige la forma de cada intersección.", opciones: ["poligonal", "curva"], filas: [["Prisma con pirámide", 0, "Todas las caras son planas."], ["Cilindro con cono", 1, "Superficies curvas."], ["Cubo con prisma", 0, "Caras planas."]], bien: "Eso es: plano con plano da rectas." },
    dudas: [["¿Qué plano auxiliar elijo?", "El que dé rectas o círculos.", "Nunca una curva difícil."], ["¿Cómo sé si se ve?", "Un punto se ve si las dos caras que lo forman se ven.", "Si no, va oculto."], ["¿Penetración o mordedura?", "Penetración: un sólido atraviesa entero, dos curvas.", "Mordedura: una sola."], ["¿Por qué rectas?", "Las elipses se ven de canto.", "Están en planos perpendiculares al alzado."], ["Dame una pista", "Mira si hay alguna superficie curva.", "Eso decide."]],
  },
  "egr4-06": {
    id: "egr4-06", title: "Perspectiva cónica", level: L + "4",
    hojas: [
      { titulo: "Como ve el ojo", eyebrow: "proyección desde un punto", textos: [["Los rayos salen de un punto de vista."], ["Lo lejano se ve más pequeño."], ["La altura del ojo marca la línea de horizonte."]], fig: () => <Conica beat={0} /> },
      { titulo: "Puntos de fuga", eyebrow: "paralelas", textos: [["Las rectas paralelas se juntan en un punto."], ["Si son horizontales, ese punto está en el horizonte."], ["Las verticales siguen verticales."]], fig: (b) => <Conica beat={b >= 1 ? 1 : 0} /> },
      { titulo: "Frontal u oblicua", eyebrow: "uno o dos puntos", textos: [["Con una cara paralela al cuadro hay un punto de fuga."], ["Girada, hay dos."], ["Las alturas se miden en la arista que toca el cuadro."]], fig: (b) => <Conica beat={b >= 1 ? 2 : 1} /> },
    ],
    calculo: { titulo: "Cómo se dibuja: caja con dos fugas", lead: "Te dan el horizonte y la arista delantera.", caption: "La arista delantera se mide en verdadera magnitud.", steps: [[r`LH, \ F_1, \ F_2`, "Horizonte y fugas."], [r`h`, "Arista vertical a escala."], [r`h \rightarrow F_1, F_2`, "Líneas a las fugas."], [r`\text{cerrar}`, "Verticales del fondo."]] },
    reto: { tipo: "elegir", titulo: "Reto: qué se ve", lead: "Según la altura del horizonte, di qué cara se ve.", opciones: ["la de arriba", "ni arriba ni abajo", "la de abajo"], filas: [["Horizonte por encima de la caja", 0, "Se mira desde arriba."], ["Horizonte a media altura", 1, "El ojo está a su altura."], ["Horizonte por debajo de la caja", 2, "Se mira desde abajo."]], bien: "Eso es: el horizonte es la altura del ojo." },
    dudas: [["¿Se puede medir en cónica?", "Solo en el plano del cuadro.", "Lo demás se reduce."], ["¿En qué se diferencia de la isométrica?", "La isométrica mantiene las paralelas.", "No hay fugas."], ["¿Puede haber tres fugas?", "Si el cuadro está inclinado.", "Para edificios altos."], ["¿Se usa en planos técnicos?", "Poco: deforma las medidas.", "Sirve para presentar."], ["Dame una pista", "Compara la caja con el ojo.", "Ves lo que queda por debajo de tu mirada."]],
  },
  "egr4-07": {
    id: "egr4-07", title: "Geometría plana: tangencias", level: L + "4",
    hojas: [
      { titulo: "Qué es ser tangente", eyebrow: "un solo punto", textos: [["Una recta tangente toca el arco en un punto."], ["El radio en ese punto es perpendicular a la recta."], ["Dos circunferencias tangentes tienen centros y contacto alineados."]], fig: (b) => <Tangente beat={b} /> },
      { titulo: "Enlazar dos rectas", eyebrow: "radio dado", textos: [["Se trazan paralelas a cada recta a distancia R."], ["Donde se cortan está el centro."], ["Las perpendiculares desde el centro dan los puntos de tangencia."]], fig: (b) => <Tangente beat={b} /> },
      { titulo: "Entre circunferencias", eyebrow: "radios", textos: [["Exteriores: la distancia entre centros es la suma:", r`d = R + r`], ["Interiores: es la resta:", r`d = R - r`], ["Para enlazar dos con radio dado se cortan dos arcos."]], fig: (b) => <Tabla label="Distancia del centro de enlace" cabecera={["tangencia", "distancia"]} filas={[["exterior", "R + r"], ["interior", "R − r"], ["con una recta", "R"]]} beat={b} /> },
    ],
    calculo: { titulo: "Cómo se dibuja: un enlace", lead: "Te dan las rectas y el radio.", caption: "Primero el centro, luego las tangencias y al final el arco.", steps: [[r`\text{paralelas a distancia } R`, "Lugar del centro."], [r`O`, "Intersección."], [r`T_1, \ T_2`, "Perpendiculares desde O."], [r`\text{arco } T_1 T_2`, "Se traza."]] },
    reto: { tipo: "valor", titulo: "Reto: distancia entre centros", lead: "Circunferencias de radios 30 y 12 tangentes exteriores.", min: 12, max: 60, paso: 3, inicial: 30, objetivo: 42, texto: (v) => `d = ${v}`, fig: (v) => <Libre label="Dos circunferencias según la distancia entre centros"><circle cx={170} cy={160} r={90} fill="none" stroke={CAL.ink} strokeWidth={3} /><circle cx={170 + v * 3} cy={160} r={36} fill="none" stroke={CAL.f} strokeWidth={3} /><S p={[170, 160, 170 + v * 3, 160]} tipo="aux" /></Libre>, bien: "Eso es: 30 + 12 = 42.", bajo: "Se cortan o una queda dentro.", alto: "No llegan a tocarse." },
    dudas: [["¿Y si las rectas no son perpendiculares?", "El método es el mismo.", "Paralelas a distancia R."], ["¿Cómo trazo una paralela?", "Con escuadra y cartabón.", "Deslizando uno sobre otro."], ["¿Dónde está T?", "Al pie de la perpendicular desde O.", "O en la línea de centros."], ["¿Por qué importa marcar T?", "Define dónde empieza el arco.", "Evita picos."], ["Dame una pista", "Exteriores se tocan por fuera.", "Suma los radios."]],
  },
  "egr6-05": {
    id: "egr6-05", title: "La norma de memoria", level: L + "6",
    hojas: [
      { titulo: "Formatos de papel", eyebrow: "serie A", textos: [["A0 tiene un metro cuadrado."], ["Cada formato es la mitad del anterior."], ["La proporción de los lados es raíz de 2."]], fig: (b) => <Tabla label="Medidas en milímetros" cabecera={["formato", "medidas"]} filas={[["A0", "841 × 1189"], ["A3", "297 × 420"], ["A4", "210 × 297"]]} beat={b} /> },
      { titulo: "Líneas", eyebrow: "tipo y grosor", textos: [["Continua gruesa: aristas vistas."], ["De trazos: ocultas. Continua fina: cotas y rayado."], ["De trazo y punto: ejes de simetría."]], fig: (b) => <Libre label="Los tres tipos de línea principales"><S p={[60, 80, 300, 80]} /><T x={320} y={86} size={16} anchor="start">vista</T>{b >= 1 && <><S p={[60, 160, 300, 160]} tipo="oculto" /><T x={320} y={166} size={16} anchor="start">oculta</T></>}{b >= 2 && <><line x1={60} y1={240} x2={300} y2={240} stroke={CAL.ink} strokeWidth={1.6} strokeDasharray="22 6 3 6" /><T x={320} y={246} size={16} anchor="start">eje</T></>}</Libre> },
      { titulo: "Escalas", eyebrow: "normalizadas", textos: [["Reducción: 1:2, 1:5, 1:10."], ["Ampliación: 2:1, 5:1, 10:1."], ["La cota escrita es siempre la medida real."]], fig: (b) => <Tabla label="Una pieza de 100 mm" cabecera={["escala", "se dibuja", "se acota"]} filas={[["1:2", "50", "100"], ["1:1", "100", "100"], ["2:1", "200", "100"]]} beat={b} /> },
    ],
    calculo: { titulo: "Cómo se calcula: medida en el papel", lead: "Te dan la escala a:b.", caption: "La cota no cambia con la escala.", steps: [[r`\text{dibujo} = \text{real} \cdot \dfrac{a}{b}`, "Para dibujar."], [r`\text{real} = \text{dibujo} \cdot \dfrac{b}{a}`, "Para leer un plano."]] },
    reto: { tipo: "elegir", titulo: "Reto: qué línea", lead: "Elige la línea para cada elemento.", opciones: ["continua gruesa", "de trazos", "continua fina", "trazo y punto"], filas: [["Arista vista", 0, "Es el contorno."], ["Arista oculta", 1, "No se ve."], ["Línea de cota", 2, "Es auxiliar."], ["Eje de un taladro", 3, "Marca la simetría."]], bien: "Eso es: las cuatro líneas de cualquier lámina." },
    dudas: [["¿Margen en un A4?", "Normalmente 20 mm al encuadernar y 10 en el resto.", "Se ve en la plantilla."], ["¿Dónde va el cajetín?", "Abajo a la derecha.", "Se lee sin girar."], ["¿Puedo usar 1:3?", "No es normalizada.", "Usa 1:2 o 1:5."], ["¿Qué grosor tienen?", "La gruesa, el doble que la fina.", "Por ejemplo 0,5 y 0,25."], ["Dame una pista", "Gruesa solo para lo que se ve.", "El resto, fino o a trazos."]],
  },
  "egr7-08": {
    id: "egr7-08", title: "Símbolos eléctricos y de tuberías", level: L + "7",
    hojas: [
      { titulo: "Un esquema no es un dibujo", eyebrow: "símbolos", textos: [["Representa conexiones, no formas ni distancias."], ["Cada aparato tiene un símbolo normalizado."], ["Las líneas son cables o tuberías."]], fig: (b) => <Cajas label="Cómo se lee un esquema" items={["fuente", "mando y protección", "receptor"]} beat={b} /> },
      { titulo: "Eléctricos", eyebrow: "básicos", textos: [["Resistencia: rectángulo."], ["Condensador: dos rayas paralelas."], ["Lámpara: círculo con un aspa."]], fig: (b) => <Libre label="Resistencia, condensador y lámpara"><S p={[40, 80, 140, 80]} /><rect x={140} y={64} width={80} height={32} fill="none" stroke={CAL.ink} strokeWidth={3} /><S p={[220, 80, 320, 80]} /><T x={380} y={86} size={16}>resistencia</T>{b >= 1 && <><S p={[40, 160, 170, 160]} /><S p={[170, 135, 170, 185]} /><S p={[190, 135, 190, 185]} /><S p={[190, 160, 320, 160]} /><T x={390} y={166} size={16}>condensador</T></>}{b >= 2 && <><S p={[40, 245, 155, 245]} /><circle cx={180} cy={245} r={25} fill="none" stroke={CAL.ink} strokeWidth={3} /><S p={[162, 227, 198, 263]} /><S p={[198, 227, 162, 263]} /><S p={[205, 245, 320, 245]} /><T x={380} y={251} size={16}>lámpara</T></>}</Libre> },
      { titulo: "Tuberías", eyebrow: "válvulas y bombas", textos: [["Válvula: dos triángulos unidos por la punta."], ["Bomba: círculo con un triángulo hacia la impulsión."], ["Retención: deja pasar en un solo sentido."]], fig: (b) => <Libre label="Válvula, bomba y válvula de retención"><S p={[40, 80, 160, 80]} /><polygon points="160,55 160,105 210,80" fill="none" stroke={CAL.ink} strokeWidth={3} /><polygon points="260,55 260,105 210,80" fill="none" stroke={CAL.ink} strokeWidth={3} /><S p={[260, 80, 330, 80]} /><T x={390} y={86} size={16}>válvula</T>{b >= 1 && <><S p={[40, 165, 180, 165]} /><circle cx={210} cy={165} r={30} fill="none" stroke={CAL.ink} strokeWidth={3} /><polygon points="195,140 195,190 240,165" fill="none" stroke={CAL.ink} strokeWidth={3} /><S p={[240, 165, 330, 165]} /><T x={390} y={171} size={16}>bomba</T></>}{b >= 2 && <><S p={[40, 250, 180, 250]} /><polygon points="180,230 180,270 240,250" fill={CAL.ink} /><S p={[240, 228, 240, 272]} /><S p={[240, 250, 330, 250]} /><T x={390} y={256} size={16}>retención</T></>}</Libre> },
    ],
    calculo: { titulo: "Cómo se lee un esquema", lead: "Se sigue desde la fuente.", caption: "Los nombres de aparatos van junto al símbolo.", steps: [[r`\text{fuente}`, "De dónde sale la energía o el fluido."], [r`\text{líneas}`, "Se siguen las conexiones."], [r`\text{símbolos}`, "Se identifica cada aparato en la leyenda."]] },
    reto: { tipo: "elegir", titulo: "Reto: qué aparato es", lead: "Elige el aparato de cada descripción.", opciones: ["condensador", "lámpara", "válvula", "bomba"], filas: [["Dos rayas paralelas", 0, "Son las armaduras."], ["Círculo con un aspa", 1, "Es el receptor de luz."], ["Dos triángulos opuestos", 2, "Corta o regula el paso."], ["Círculo con triángulo", 3, "Impulsa el fluido."]], bien: "Eso es: la forma identifica la función." },
    dudas: [["¿Qué norma fija los símbolos?", "IEC 60617 en eléctrica; ISO 10628 en plantas.", "La leyenda lo confirma."], ["¿Las distancias importan?", "No.", "Importa qué se conecta con qué."], ["¿Cruce sin unión?", "Sin punto no hay conexión.", "El punto indica nudo."], ["¿Y el interruptor?", "Un tramo que se abre.", "Se dibuja en reposo."], ["Dame una pista", "Los triángulos son de tuberías.", "Las rayas, de electricidad."]],
  },
};
