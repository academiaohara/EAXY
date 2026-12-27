import type { EjExtra } from "./ejercicios";

const r = String.raw;
const e = (set: string, lesson: number, level: EjExtra["level"], kind: string, title: string, statement: string, steps: EjExtra["steps"], answer: string, answerTex: string): EjExtra => ({ set, lesson, level, kind, title, statement, steps, answer, answerTex });

export const EJ_OYE: EjExtra[] = [
  e("oye1-ejercicios", 9, "medio", "Dipolo", "Potencial de un dipolo", "Un dipolo de $q = 1$ nC y $d = 2$ cm. Halla su momento y el potencial a $1$ m sobre su eje.", [
    [r`p = q d = 10^{-9} \cdot 0{,}02 = 2 \cdot 10^{-11} \ \text{C m}`, "Calculamos el momento dipolar.", "¿Qué distancia es d?", "Tomamos la separación entre las cargas.", "Son 2 cm."],
    [r`V = \dfrac{9 \cdot 10^{9} \cdot 2 \cdot 10^{-11}}{1^2} = 0{,}18 \ \text{V}`, "Sobre el eje el coseno vale 1.", "¿Puedo usar la aproximación?", "Comparamos: 1 m es mucho mayor que 2 cm.", "Sí."],
  ], "p = 2·10⁻¹¹ C m; V = 0,18 V", r`V = 0{,}18 \ \text{V}`),
  e("oye2-ejercicios", 8, "medio", "Dieléctricos", "D, E y P entre placas", "Placas aisladas con $\\sigma = 8{,}85 \\cdot 10^{-6}$ C/m$^2$ y dieléctrico $\\varepsilon_r = 4$. Halla $D$, $E$ y $P$.", [
    [r`D = \sigma = 8{,}85 \cdot 10^{-6} \ \text{C/m}^2`, "Gauss con la carga libre.", "¿Cuento la ligada?", "No la metemos: D solo ve la libre.", "Por eso es directo."],
    [r`E = \dfrac{D}{4 \varepsilon_0} = 2{,}5 \cdot 10^{5} \ \text{V/m}`, "Dividimos entre la permitividad.", "¿Cuánto es ε₀?", "Usamos 8,85 por 10 a la −12.", "Se simplifica con σ."],
    [r`P = D - \varepsilon_0 E = 6{,}64 \cdot 10^{-6} \ \text{C/m}^2`, "Restamos.", "¿Tiene sentido?", "Comparamos con 3/4 de σ.", "Coincide."],
  ], "D = 8,85 µC/m²; E = 2,5·10⁵ V/m; P = 6,64 µC/m²", r`E = 2{,}5 \cdot 10^{5} \ \text{V/m}`),
  e("oye3-ejercicios", 7, "basico", "Deriva y consumo", "Deriva en un cable", "Por un cable de cobre de $1$ mm$^2$ pasa $1$ A; $n = 8{,}5 \\cdot 10^{28}$ m$^{-3}$. Halla la velocidad de deriva.", [
    [r`S = 10^{-6} \ \text{m}^2`, "Pasamos la sección a metros.", "¿Por qué 10 a la −6?", "Elevamos el milímetro al cuadrado.", "Es un error típico."],
    [r`v_d = \dfrac{1}{8{,}5 \cdot 10^{28} \cdot 1{,}6 \cdot 10^{-19} \cdot 10^{-6}} \approx 7{,}4 \cdot 10^{-5} \ \text{m/s}`, "Despejamos la deriva.", "¿Es muy lento?", "Calculamos que avanza unos 26 cm por hora.", "Sí."],
  ], "≈ 7,4·10⁻⁵ m/s", r`v_d \approx 7{,}4 \cdot 10^{-5} \ \text{m/s}`),
  e("oye4-ejercicios", 6, "medio", "Efecto Hall", "Medir un campo con Hall", "Una lámina de espesor $0{,}1$ mm con $n = 10^{25}$ m$^{-3}$ lleva $10$ mA y da $V_H = 3{,}1$ mV. Halla $B$.", [
    [r`B = \dfrac{V_H n q t}{I}`, "Despejamos el campo.", "¿De dónde sale?", "Partimos de V_H = IB/nqt.", "Y aislamos B."],
    [r`B = \dfrac{3{,}1 \cdot 10^{-3} \cdot 10^{25} \cdot 1{,}6 \cdot 10^{-19} \cdot 10^{-4}}{10^{-2}} \approx 0{,}050 \ \text{T}`, "Sustituimos.", "¿Qué unidades pongo?", "Pasamos todo al sistema internacional.", "Sale en teslas."],
  ], "B ≈ 0,050 T", r`B \approx 0{,}050 \ \text{T}`),
  e("oye4-ejercicios", 7, "medio", "Ciclotrón", "Ciclotrón de protones", "Un ciclotrón de protones tiene $B = 1$ T y $R = 0{,}5$ m; $q/m = 9{,}6 \\cdot 10^{7}$ C/kg. Halla la frecuencia y la velocidad de salida.", [
    [r`f = \dfrac{9{,}6 \cdot 10^{7} \cdot 1}{2 \pi} \approx 1{,}5 \cdot 10^{7} \ \text{Hz}`, "Frecuencia de la tensión.", "¿Depende del radio?", "Vemos que no aparece.", "Es constante."],
    [r`v = 9{,}6 \cdot 10^{7} \cdot 1 \cdot 0{,}5 = 4{,}8 \cdot 10^{7} \ \text{m/s}`, "Velocidad en el borde.", "¿Es relativista?", "Comparamos con c: es un 16 %.", "La aproximación aún sirve."],
  ], "f ≈ 15 MHz; v = 4,8·10⁷ m/s", r`f \approx 15 \ \text{MHz}; \quad v = 4{,}8 \cdot 10^{7} \ \text{m/s}`),
  e("oye4-ejercicios", 8, "basico", "Materiales", "Núcleo de hierro", "En un núcleo con $\\mu_r = 1000$ hay $H = 500$ A/m. Halla $B$ y $M$.", [
    [r`B = 4 \pi \cdot 10^{-7} \cdot 1000 \cdot 500 \approx 0{,}63 \ \text{T}`, "Campo en el material.", "¿Y sin núcleo?", "Dividimos entre 1000.", "Serían 0,63 mT."],
    [r`M = (1000 - 1) \cdot 500 \approx 5{,}0 \cdot 10^{5} \ \text{A/m}`, "Imanación.", "¿Por qué resto 1?", "Separamos la parte de las corrientes.", "Queda la del material."],
  ], "B ≈ 0,63 T; M ≈ 5·10⁵ A/m", r`B \approx 0{,}63 \ \text{T}`),
  e("oye6-ejercicios", 11, "medio", "Maxwell", "Desplazamiento al cargar", "Un condensador de placas circulares de radio $10$ cm se carga con $2$ A. Halla $I_d$ y $B$ a $5$ cm del eje.", [
    [r`I_d = I = 2 \ \text{A}`, "Entre placas vale lo mismo que en el cable.", "¿Por qué son iguales?", "Derivamos E = Q/ε₀S.", "Sale dQ/dt."],
    [r`B = \dfrac{\mu_0 I_d r}{2 \pi R^2} = \dfrac{4 \pi \cdot 10^{-7} \cdot 2 \cdot 0{,}05}{2 \pi \cdot 0{,}01} = 2 \cdot 10^{-6} \ \text{T}`, "Ampère con la parte encerrada.", "¿Qué radio va arriba?", "Ponemos el del punto, 5 cm.", "Abajo va el de la placa."],
  ], "2 A; 2 µT", r`B = 2 \cdot 10^{-6} \ \text{T}`),
  e("oye7-ejercicios", 10, "medio", "Péndulo físico", "Barra que oscila", "Halla el periodo de una barra de $1$ m colgada de un extremo.", [
    [r`I = \dfrac{m L^2}{3}, \ d = \dfrac{L}{2}`, "Inercia y centro de masas.", "¿Dónde está el centro?", "Lo situamos en la mitad.", "d es 0,5 m."],
    [r`T = 2 \pi \sqrt{\dfrac{2 L}{3 g}} = 2 \pi \sqrt{\dfrac{2}{3 \cdot 9{,}8}} \approx 1{,}64 \ \text{s}`, "Sustituimos.", "¿Y la masa?", "La cancelamos entre I y md.", "No influye."],
  ], "T ≈ 1,64 s", r`T \approx 1{,}64 \ \text{s}`),
  e("oye7-ejercicios", 11, "basico", "Ondas", "Intensidad de un foco", "Un foco emite $10$ W por igual en todas direcciones. ¿Qué intensidad hay a $5$ m?", [
    [r`I = \dfrac{10}{4 \pi \cdot 25} \approx 0{,}032 \ \text{W/m}^2`, "Repartimos la potencia en la esfera.", "¿Y al doble de distancia?", "Dividimos entre 4.", "Ley del inverso del cuadrado."],
  ], "≈ 0,032 W/m²", r`I \approx 0{,}032 \ \text{W/m}^2`),
  e("oye7-ejercicios", 12, "medio", "Óptica", "Ángulo límite y lente", "a) Ángulo límite del vidrio ($n = 1{,}5$) al aire. b) Imagen de un objeto a $15$ cm de una lente de $f = 10$ cm.", [
    [r`\sin \theta_L = \dfrac{1}{1{,}5} \Rightarrow \theta_L \approx 41{,}8^\circ`, "Ángulo límite.", "¿Qué índice va arriba?", "Ponemos el menor.", "Si no, el seno pasaría de 1."],
    [r`s' = \dfrac{15 \cdot 10}{15 - 10} = 30 \ \text{cm}`, "Posición de la imagen.", "¿Es real?", "Miramos el signo: es positiva.", "Se recoge en pantalla."],
    [r`A = - \dfrac{30}{15} = -2`, "Aumento.", "¿Qué dice el −2?", "Vemos que es doble e invertida.", "Eso indica."],
  ], "41,8°; s′ = 30 cm; A = −2", r`\theta_L \approx 41{,}8^\circ; \quad s' = 30 \ \text{cm}`),
];
