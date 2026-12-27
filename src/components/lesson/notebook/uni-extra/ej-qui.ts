import type { EjExtra } from "./ejercicios";

const r = String.raw;
const e = (set: string, lesson: number, level: EjExtra["level"], kind: string, title: string, statement: string, steps: EjExtra["steps"], answer: string, answerTex: string): EjExtra => ({ set, lesson, level, kind, title, statement, steps, answer, answerTex });

export const EJ_QUI: EjExtra[] = [
  e("qca1-ejercicios", 7, "basico", "Separación", "Factor de retención", "En una cromatografía el disolvente avanza $7{,}5$ cm y una mancha, $3{,}0$ cm. Halla $R_f$.", [
    [r`R_f = \dfrac{3{,}0}{7{,}5} = 0{,}40`, "Dividimos las distancias.", "¿Desde dónde mido?", "Medimos las dos desde el origen.", "No desde el borde."],
  ], "0,40", r`R_f = 0{,}40`),
  e("qca1-ejercicios", 8, "medio", "Orgánica", "Combustión de propano", "Calcula la masa de $CO_2$ al quemar $44$ g de propano.", [
    [r`C_3 H_8 + 5 O_2 \rightarrow 3 CO_2 + 4 H_2 O`, "Ajustamos la combustión.", "¿Por dónde empiezo?", "Ajustamos primero el carbono.", "Luego H y O."],
    [r`n = \dfrac{44}{44} = 1 \ \text{mol}`, "Pasamos a moles.", "¿Masa molar?", "Sumamos 36 de C y 8 de H.", "Da 44."],
    [r`m = 3 \cdot 44 = 132 \ \text{g}`, "Aplicamos la proporción.", "¿Por qué 3?", "Leemos 3 CO₂ por cada propano.", "Es el coeficiente."],
  ], "132 g", r`132 \ \text{g}`),
  e("qca2-ejercicios", 7, "medio", "Hibridación", "Los carbonos del propeno", "Indica la hibridación de cada carbono de $CH_2 = CH - CH_3$ y cuenta enlaces $\\sigma$ y $\\pi$.", [
    [r`sp^2,\ sp^2,\ sp^3`, "Contamos direcciones en cada carbono.", "¿Cómo cuento el doble enlace?", "Lo contamos como una sola dirección.", "Los dos primeros tienen 3."],
    [r`8 \ \sigma \ \text{y} \ 1 \ \pi`, "Contamos enlaces.", "¿De dónde salen 8?", "Sumamos 6 C–H y 2 C–C.", "El π es el segundo del doble."],
  ], "sp², sp², sp³; 8 σ y 1 π", r`8 \sigma, \ 1 \pi`),
  e("qca2-ejercicios", 8, "medio", "Orbitales moleculares", "Orden de enlace del O₂⁻", "Halla el orden de enlace del ion superóxido $O_2^-$ (orbitales 2s y 2p).", [
    [r`6 + 6 + 1 = 13 \ e^-`, "Contamos electrones de valencia.", "¿Por qué sumo 1?", "Añadimos el de la carga negativa.", "Es un anión."],
    [r`N_e = 8, \ N_a = 5`, "Llenamos el diagrama.", "¿Dónde va el último?", "Lo ponemos en un antienlazante π.", "Contamos también los 2s."],
    [r`OE = \dfrac{8 - 5}{2} = 1{,}5`, "Aplicamos la fórmula.", "¿Es magnético?", "Vemos que queda uno sin pareja.", "Sí."],
  ], "1,5", r`OE = 1{,}5`),
  e("qca2-ejercicios", 9, "reto", "Born-Haber", "Energía de red del NaCl", "Con $\\Delta H_f = -411$, sublimación $108$, ionización $496$, disociación de $Cl_2$ $242$ y afinidad $-349$ kJ/mol, halla $U$.", [
    [r`108 + 496 + 121 - 349 = 376`, "Sumamos los pasos hasta los iones gaseosos.", "¿Por qué 121?", "Tomamos la mitad de 242.", "Solo un átomo de cloro."],
    [r`U = -411 - 376 = -787 \ \text{kJ/mol}`, "Cerramos el ciclo.", "¿Signo?", "Vemos que formar la red libera energía.", "Es negativo."],
  ], "−787 kJ/mol", r`U = -787 \ \text{kJ/mol}`),
  e("qca3-ejercicios", 6, "medio", "Densidad", "Densidad del cobre", "El cobre es cúbico centrado en las caras con $a = 361$ pm y $M = 63{,}5$ g/mol. Halla su densidad.", [
    [r`Z = 4`, "Contamos átomos por celda.", "¿De dónde sale 4?", "Sumamos 8 octavos y 6 medios.", "1 + 3."],
    [r`a^3 = (3{,}61 \cdot 10^{-8})^3 \approx 4{,}70 \cdot 10^{-23} \ \text{cm}^3`, "Volumen de la celda.", "¿Unidades?", "Pasamos pm a cm.", "10⁻¹⁰."],
    [r`\rho = \dfrac{4 \cdot 63{,}5}{6{,}022 \cdot 10^{23} \cdot 4{,}70 \cdot 10^{-23}} \approx 8{,}97 \ \text{g/cm}^3`, "Densidad.", "¿Concuerda?", "Comparamos con el dato real, 8,96.", "Sí."],
  ], "≈ 8,97 g/cm³", r`\rho \approx 8{,}97 \ \text{g/cm}^3`),
  e("qca3-ejercicios", 7, "medio", "Clausius-Clapeyron", "Hervir a media atmósfera", "¿A qué temperatura hierve el agua a $0{,}5$ atm? $\\Delta H_v = 40{,}7$ kJ/mol.", [
    [r`\dfrac{1}{T_2} = \dfrac{1}{373{,}15} - \dfrac{8{,}314}{40700} \ln 0{,}5`, "Despejamos la temperatura.", "¿Punto conocido?", "Usamos 100 °C a 1 atm.", "En kelvin."],
    [r`T_2 \approx 354{,}4 \ \text{K} \approx 81 \ {}^\circ C`, "Calculamos.", "¿Es lógico?", "Vemos que a menos presión hierve antes.", "Sí."],
  ], "≈ 81 °C", r`T \approx 81 \ {}^\circ C`),
  e("qca3-ejercicios", 8, "medio", "Coligativas", "Glucosa en agua", "Se disuelven $18$ g de glucosa ($M = 180$) en $100$ g de agua. Halla los puntos de congelación y ebullición.", [
    [r`m = \dfrac{0{,}1}{0{,}1} = 1 \ \text{mol/kg}`, "Calculamos la molalidad.", "¿Qué va abajo?", "Ponemos los kilos de disolvente.", "No de disolución."],
    [r`\Delta T_c = 1{,}86 \cdot 1 = 1{,}86 \Rightarrow T_c = -1{,}86 \ {}^\circ C`, "Congelación.", "¿i?", "Usamos 1 porque no se disocia.", "Es molecular."],
    [r`\Delta T_e = 0{,}512 \Rightarrow T_e \approx 100{,}51 \ {}^\circ C`, "Ebullición.", "¿Sube o baja?", "Sumamos en la ebullición.", "Sube."],
  ], "−1,86 °C; 100,51 °C", r`-1{,}86 \ {}^\circ C; \quad 100{,}51 \ {}^\circ C`),
  e("qca3-ejercicios", 9, "medio", "Aleaciones", "Palanca Cu-Ni", "A cierta temperatura $C_L = 32$, $C_S = 43$ (% Ni) y $C_0 = 35$. Halla las fracciones de fases.", [
    [r`W_L = \dfrac{43 - 35}{43 - 32} \approx 0{,}73`, "Aplicamos la palanca.", "¿Qué brazo uso?", "Tomamos el del lado del sólido.", "El contrario."],
    [r`W_S = 1 - 0{,}73 = 0{,}27`, "Completamos.", "¿Suman 1?", "Restamos de 1.", "Siempre."],
  ], "73 % líquido; 27 % sólido", r`W_L \approx 0{,}73; \quad W_S \approx 0{,}27`),
  e("qca4-ejercicios", 6, "basico", "Henry", "CO₂ en un refresco", "$k_H = 0{,}034$ M/atm. Halla los gramos de $CO_2$ disueltos en $1$ L a $3$ atm.", [
    [r`c = 0{,}034 \cdot 3 = 0{,}102 \ \text{M}`, "Aplicamos Henry.", "¿Qué presión?", "Usamos la parcial del CO₂.", "Aquí son 3 atm."],
    [r`m = 0{,}102 \cdot 44 \approx 4{,}49 \ \text{g}`, "Pasamos a gramos.", "¿Volumen?", "Multiplicamos por 1 L.", "Y por 44."],
  ], "≈ 4,49 g", r`\approx 4{,}49 \ \text{g}`),
  e("qca6-ejercicios", 6, "medio", "Semivida", "Descomposición de primer orden", "Con $k = 0{,}0231$ min$^{-1}$, halla la semivida y el tiempo para que quede un octavo.", [
    [r`t_{1/2} = \dfrac{\ln 2}{0{,}0231} \approx 30 \ \text{min}`, "Calculamos la semivida.", "¿Depende de la concentración?", "Vemos que no en orden 1.", "Solo de k."],
    [r`\dfrac{1}{8} = \left( \dfrac{1}{2} \right)^3 \Rightarrow t = 90 \ \text{min}`, "Son tres semividas.", "¿Y si fuera otro número?", "Usaríamos el logaritmo.", "t = ln(cociente)/k."],
  ], "30 min; 90 min", r`t_{1/2} \approx 30; \quad t = 90 \ \text{min}`),
  e("qca7-ejercicios", 7, "medio", "Kps", "Fluoruro de calcio", "$K_{ps}(CaF_2) = 3{,}9 \\cdot 10^{-11}$. Halla la solubilidad molar.", [
    [r`K_{ps} = s (2s)^2 = 4 s^3`, "Planteamos el equilibrio.", "¿Por qué 2s?", "Contamos dos fluoruros por fórmula.", "Y se eleva al cuadrado."],
    [r`s = \sqrt[3]{\dfrac{3{,}9 \cdot 10^{-11}}{4}} \approx 2{,}1 \cdot 10^{-4} \ \text{M}`, "Despejamos.", "¿Raíz cúbica?", "Deshacemos el cubo.", "De Kps/4."],
  ], "≈ 2,1·10⁻⁴ M", r`s \approx 2{,}1 \cdot 10^{-4} \ \text{M}`),
  e("qca7-ejercicios", 7, "reto", "Ion común", "AgCl con cloruro", "Halla la solubilidad de $AgCl$ ($K_{ps} = 1{,}8 \\cdot 10^{-10}$) en $NaCl$ $0{,}1$ M.", [
    [r`K_{ps} = s (0{,}1 + s) \approx 0{,}1 s`, "El cloruro ya está presente.", "¿Puedo despreciar s?", "Comparamos: s es diminuta.", "Sí."],
    [r`s = 1{,}8 \cdot 10^{-9} \ \text{M}`, "Despejamos.", "¿Cuánto baja?", "Comparamos con 1,3·10⁻⁵ en agua.", "Miles de veces."],
  ], "1,8·10⁻⁹ M", r`s = 1{,}8 \cdot 10^{-9} \ \text{M}`),
  e("qca9-ejercicios", 7, "medio", "Faraday", "Depositar cobre", "Se pasan $2$ A durante $30$ min por $CuSO_4$. ¿Cuánto cobre se deposita?", [
    [r`Q = 2 \cdot 1800 = 3600 \ \text{C}`, "Calculamos la carga.", "¿Minutos?", "Pasamos a segundos.", "1800 s."],
    [r`m = \dfrac{63{,}5 \cdot 3600}{2 \cdot 96485} \approx 1{,}18 \ \text{g}`, "Aplicamos Faraday.", "¿Por qué 2?", "Usamos dos electrones por Cu²⁺.", "Es su carga."],
  ], "≈ 1,18 g", r`m \approx 1{,}18 \ \text{g}`),
  e("qca9-ejercicios", 8, "reto", "Medio básico", "Permanganato y yoduro", "Ajusta en medio básico $MnO_4^- + I^- \\rightarrow MnO_2 + I_2$.", [
    [r`MnO_4^- + 4 H^+ + 3 e^- \rightarrow MnO_2 + 2 H_2 O`, "Semirreacción de reducción.", "¿Cuántos electrones?", "Vemos que Mn pasa de +7 a +4.", "Son 3."],
    [r`2 I^- \rightarrow I_2 + 2 e^-`, "Semirreacción de oxidación.", "¿Por qué 2 I?", "Necesitamos dos para formar I₂.", "Ceden 2."],
    [r`2 MnO_4^- + 6 I^- + 8 H^+ \rightarrow 2 MnO_2 + 3 I_2 + 4 H_2 O`, "Igualamos electrones y sumamos.", "¿Factores?", "Multiplicamos por 2 y por 3.", "Son 6 electrones."],
    [r`2 MnO_4^- + 6 I^- + 4 H_2 O \rightarrow 2 MnO_2 + 3 I_2 + 8 OH^-`, "Añadimos 8 OH⁻ y simplificamos.", "¿Y el agua?", "Formamos 8 y restamos 4.", "Quedan 4 a la izquierda."],
  ], "2 MnO₄⁻ + 6 I⁻ + 4 H₂O → 2 MnO₂ + 3 I₂ + 8 OH⁻", r`2 MnO_4^- + 6 I^- + 4 H_2 O \rightarrow 2 MnO_2 + 3 I_2 + 8 OH^-`),
];
