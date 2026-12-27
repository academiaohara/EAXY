import type { EjExtra } from "./ejercicios";

const r = String.raw;
const e = (set: string, lesson: number, level: EjExtra["level"], kind: string, title: string, statement: string, steps: EjExtra["steps"], answer: string, answerTex: string): EjExtra => ({ set, lesson, level, kind, title, statement, steps, answer, answerTex });

export const EJ_EST: EjExtra[] = [
  e("est1-ejercicios", 7, "basico", "Intervalos", "Media de datos agrupados", "Clases $[0,10)$, $[10,20)$ y $[20,30)$ con frecuencias 4, 9 y 7. Halla la media aproximada.", [
    [r`c = 5,\ 15,\ 25`, "Tomamos las marcas de clase.", "¿Qué es la marca?", "Usamos el punto medio de cada intervalo.", "Representa a sus datos."],
    [r`\bar{x} = \dfrac{4 \cdot 5 + 9 \cdot 15 + 7 \cdot 25}{20} = \dfrac{330}{20} = 16{,}5`, "Ponderamos por las frecuencias.", "¿Por qué 20?", "Sumamos 4, 9 y 7.", "Es el total de datos."],
  ], "16,5", r`\bar{x} = 16{,}5`),
  e("est2-ejercicios", 5, "medio", "Combinatoria", "Muestra con defectuosas", "De 10 piezas, 3 son defectuosas. Se eligen 2 al azar. Probabilidad de que ambas sean buenas.", [
    [r`\binom{10}{2} = 45`, "Contamos las muestras posibles.", "¿Importa el orden?", "Elegimos un grupo, así que no.", "Son combinaciones."],
    [r`\binom{7}{2} = 21`, "Contamos las muestras con dos buenas.", "¿Cuántas buenas hay?", "Restamos 3 a 10.", "Quedan 7."],
    [r`P = \dfrac{21}{45} = \dfrac{7}{15} \approx 0{,}4667`, "Aplicamos Laplace.", "¿Son equiprobables?", "Elegimos al azar, así que sí.", "Cada pareja por igual."],
  ], "7/15 ≈ 0,4667", r`P \approx 0{,}4667`),
  e("est2-ejercicios", 6, "basico", "Axiomas", "Unión de sucesos", "$P(A) = 0{,}5$, $P(B) = 0{,}4$ y $P(A \\cap B) = 0{,}2$. Halla $P(A \\cup B)$ y la de que no ocurra ninguno.", [
    [r`P(A \cup B) = 0{,}5 + 0{,}4 - 0{,}2 = 0{,}7`, "Sumamos y restamos el solape.", "¿Por qué resto?", "Contamos la intersección dos veces.", "Hay que quitar una."],
    [r`P(\bar{A} \cap \bar{B}) = 1 - 0{,}7 = 0{,}3`, "Usamos el complementario.", "¿Por qué el complementario?", "Vemos que ninguno es lo contrario de al menos uno.", "Restamos de 1."],
  ], "0,7 y 0,3", r`0{,}7 \ \text{y} \ 0{,}3`),
  e("est3-ejercicios", 9, "medio", "Gamma", "Esperar tres llamadas", "Llegan llamadas a razón de 2 por minuto. Halla la media y la desviación del tiempo hasta la tercera.", [
    [r`T \sim \Gamma(3,\ 2)`, "Identificamos la gamma.", "¿Por qué gamma?", "Esperamos el tercer suceso.", "Es suma de tres exponenciales."],
    [r`E(T) = \dfrac{3}{2} = 1{,}5 \ \text{min}; \quad \sigma = \dfrac{\sqrt{3}}{2} \approx 0{,}8660`, "Aplicamos las fórmulas.", "¿La varianza?", "Dividimos 3 entre 4.", "Luego raíz."],
  ], "1,5 min; 0,8660 min", r`E(T) = 1{,}5; \quad \sigma \approx 0{,}8660`),
  e("est4-ejercicios", 7, "medio", "Varianza", "Intervalo al 95 %", "Con $n = 10$ y $s^2 = 4$, halla el intervalo al 95 % para $\\sigma^2$. Datos: $\\chi^2_{9;0{,}975} = 19{,}02$; $\\chi^2_{9;0{,}025} = 2{,}70$.", [
    [r`(n-1) s^2 = 36`, "Calculamos el numerador.", "¿Grados de libertad?", "Restamos 1 a 10.", "Son 9."],
    [r`\dfrac{36}{19{,}02} \approx 1{,}8927; \quad \dfrac{36}{2{,}70} \approx 13{,}3333`, "Dividimos entre los dos valores.", "¿Cuál va abajo?", "Ponemos el grande en el extremo inferior.", "Se invierten."],
  ], "(1,8927; 13,3333)", r`\sigma^2 \in (1{,}8927;\ 13{,}3333)`),
  e("est4-ejercicios", 8, "reto", "Estimadores", "Comparar dos estimadores", "Con $X_1$, $X_2$ de media $\\mu$ y varianza $\\sigma^2$, compara $T_1 = (X_1 + X_2)/2$ y $T_2 = (X_1 + 3 X_2)/4$.", [
    [r`E(T_1) = \mu; \quad E(T_2) = \mu`, "Comprobamos la esperanza.", "¿Son insesgados?", "Vemos que los pesos suman 1.", "Los dos."],
    [r`V(T_1) = \dfrac{\sigma^2}{2}; \quad V(T_2) = \dfrac{10 \sigma^2}{16}`, "Calculamos las varianzas.", "¿De dónde sale 10?", "Sumamos 1 y 9.", "Los pesos van al cuadrado."],
    [r`\dfrac{\sigma^2}{2} < \dfrac{5 \sigma^2}{8}`, "Comparamos.", "¿Cuál elegimos?", "Preferimos el de menor varianza.", "T₁."],
  ], "T₁ es más eficiente", r`V(T_1) < V(T_2)`),
  e("est5-ejercicios", 9, "reto", "Potencia", "Potencia de un contraste", "$H_0: \\mu = 100$ frente a $H_1: \\mu > 100$ con $\\sigma = 10$, $n = 25$, $\\alpha = 0{,}05$. Halla la potencia si $\\mu = 105$. Datos: $z_{0{,}05} = 1{,}6449$; $P(Z < 0{,}8551) = 0{,}8038$.", [
    [r`x_c = 100 + 1{,}6449 \cdot 2 = 103{,}2898`, "Hallamos la frontera de rechazo.", "¿De dónde sale 2?", "Dividimos 10 entre la raíz de 25.", "Es el error estándar."],
    [r`z = \dfrac{103{,}2898 - 105}{2} = -0{,}8551`, "Tipificamos con la media real.", "¿Por qué 105?", "Suponemos que H₀ es falsa.", "Es la alternativa."],
    [r`\pi = P(Z > -0{,}8551) = 0{,}8038`, "Calculamos la potencia.", "¿Y β?", "Restamos a 1.", "β = 0,1962."],
  ], "potencia ≈ 0,8038", r`\pi \approx 0{,}8038`),
  e("est5-ejercicios", 10, "medio", "Ajuste", "¿Está equilibrado el dado?", "En 60 lanzamientos salen 14, 8, 12, 9, 7 y 10. Contrasta con $\\chi^2_{5;0{,}95} = 11{,}07$.", [
    [r`E_i = 10`, "Calculamos las esperadas.", "¿Por qué 10?", "Repartimos 60 entre 6 caras.", "Modelo uniforme."],
    [r`\chi^2 = \dfrac{16 + 4 + 4 + 1 + 9 + 0}{10} = 3{,}4`, "Calculamos el estadístico.", "¿Qué se suma?", "Elevamos al cuadrado cada diferencia.", "Y dividimos entre 10."],
    [r`3{,}4 < 11{,}07`, "Comparamos con la tabla.", "¿Conclusión?", "No rechazamos el modelo.", "No hay evidencia de trucaje."],
  ], "No se rechaza que esté equilibrado", r`\chi^2 = 3{,}4`),
  e("est6-ejercicios", 8, "medio", "Regresión", "Ajuste exponencial", "Al ajustar $\\ln y$ frente a $x$ sale $\\ln y = 0{,}6931 + 0{,}5 x$. Escribe el modelo y predice en $x = 2$.", [
    [r`a = e^{0{,}6931} \approx 2`, "Deshacemos el logaritmo.", "¿Por qué e elevado?", "Invertimos el ln.", "Sale 2."],
    [r`y = 2 e^{0{,}5 x}; \quad y(2) = 2 e \approx 5{,}4366`, "Escribimos y evaluamos.", "¿Qué es b?", "Lo leemos en la pendiente.", "No cambia."],
  ], "y = 2·e^(0,5x); y(2) ≈ 5,4366", r`y(2) \approx 5{,}4366`),
  e("est6-ejercicios", 9, "medio", "ANOVA", "Tabla de tres grupos", "Grupos: $(3,4,5)$, $(5,6,7)$, $(8,9,10)$. Contrasta con $F_{2,6;0{,}95} = 5{,}14$.", [
    [r`\bar{y}_j = 4,\ 6,\ 9; \quad \bar{y} = \dfrac{19}{3}`, "Calculamos las medias.", "¿La global?", "Promediamos las tres, de igual tamaño.", "19 entre 3."],
    [r`SCE = 38; \quad SCD = 6`, "Sumas de cuadrados.", "¿Cómo sale 6?", "Sumamos 2 por cada grupo.", "1 + 0 + 1."],
    [r`F = \dfrac{19}{1} = 19 > 5{,}14`, "Calculamos F y decidimos.", "¿Qué concluimos?", "Rechazamos la igualdad de medias.", "Alguna difiere."],
  ], "F = 19: se rechaza", r`F = 19`),
  e("est6-ejercicios", 10, "reto", "Predicción", "Intervalo para un dato nuevo", "Recta $\\hat{y} = 2 + 3x$, $s = 2$, $n = 10$, $\\bar{x} = 5$, $S_{xx} = 40$, $t_{8;0{,}975} = 2{,}306$. Predice un dato en $x = 5$.", [
    [r`\hat{y} = 17`, "Valor puntual.", "¿Cómo sale 17?", "Sustituimos 5 en la recta.", "2 + 15."],
    [r`e = 2 \sqrt{1 + 0{,}1 + 0} \approx 2{,}0976`, "Error de predicción.", "¿Por qué el último es 0?", "Estamos en la media de x.", "No hay distancia."],
    [r`17 \pm 2{,}306 \cdot 2{,}0976 = (12{,}1629;\ 21{,}8371)`, "Intervalo.", "¿Es ancho?", "Comparamos con el de la media, que mide ±1,46.", "Sí."],
  ], "(12,1629; 21,8371)", r`(12{,}1629;\ 21{,}8371)`),
  e("est7-ejercicios", 7, "medio", "Fiabilidad", "Tasa media entre dos instantes", "$R(100) = 0{,}90$ y $R(200) = 0{,}75$. Halla la tasa media de fallo en ese tramo.", [
    [r`\ln 0{,}90 - \ln 0{,}75 = \ln 1{,}2 \approx 0{,}1823`, "Restamos los logaritmos.", "¿Por qué un cociente?", "Convertimos la resta en un cociente.", "0,90 entre 0,75."],
    [r`\bar{h} = \dfrac{0{,}1823}{100} \approx 0{,}0018 \ \text{h}^{-1}`, "Dividimos entre la duración.", "¿Unidades?", "Expresamos fallos por hora.", "Las del tiempo al revés."],
  ], "≈ 0,0018 por hora", r`\bar{h} \approx 0{,}0018`),
];
