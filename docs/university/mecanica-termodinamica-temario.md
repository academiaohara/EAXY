# Mecánica y Termodinámica (1.º) — temario y decisiones

Fuente: carpeta local «Mecánica y termodinámica» (fuera de git): apuntes de teoría de siete temas, un formulario,
libretas de clase y de ejercicios de dos alumnos (escaneadas) y exámenes de 2011 a 2024, varios con solución.

## Qué se pregunta en el examen

Todo son problemas; no hay test ni teoría para desarrollar. Los enunciados revisados (30 convocatorias) repiten el
mismo esquema: dos problemas de 2,25 puntos (90 minutos) y cuatro cuestiones de 1 punto (60 minutos).

| Pregunta | Qué suele caer | Tema |
| --- | --- | --- |
| Problema 1 | Bloques, muelles, pistas circulares y rozamiento, a menudo encadenados | 2 y 3 |
| Problema 2 | Ciclo de un gas ideal: diagrama p-V, tabla de estados, Q, W y ΔU por proceso y rendimiento | 6 y 7 |
| Cuestión 1 | Cinemática: integrar o derivar, componentes intrínsecas; a veces, dimensiones de las constantes | 1 |
| Cuestión 2 | Dinámica de la partícula: plano inclinado, cuñas, bloques apilados, péndulo | 2 y 3 |
| Cuestión 3 | Sólido rígido: vuelco, barras y escaleras en equilibrio, poleas con masa | 4 |
| Cuestión 4 | Mezclas con hielo, o motor, frigorífico y máquina de Carnot | 5 y 7 |

Es la tendencia, no una regla fija: hay convocatorias que se salen (por ejemplo, un problema 2 sin ciclo).

## Temas propuestos

Los apuntes traen siete temas. Aquí también son siete, con dos cambios: las magnitudes (dos páginas) se unen a la
cinemática, porque caen en la misma cuestión; y el tema 6 de los apuntes se parte en dos, porque de él sale casi
todo el problema 2.

1. **Magnitudes y cinemática:** dimensiones y homogeneidad; posición, velocidad y aceleración; trayectoria;
   componentes intrínsecas; coordenadas polares; de la aceleración a la posición (a según t, v o x); movimiento
   circular; tiro parabólico.
2. **Dinámica de la partícula:** leyes de Newton y diagrama de cuerpo libre; normal y plano inclinado; rozamiento
   estático y dinámico; poleas fijas y móviles; bloques apilados y cuñas; dinámica circular; muelles; momento angular.
3. **Trabajo y energía:** trabajo y potencia; fuerzas conservativas; energía cinética; energía mecánica con y sin
   rozamiento; pistas circulares y pérdida de contacto; problemas encadenados.
4. **Sólido rígido:** centro de masas; Guldin; cantidad de movimiento; equilibrio; vuelco o deslizamiento; momento de
   inercia y Steiner; rotación con eje fijo y poleas con masa; energía de rotación.
5. **Termometría y calorimetría:** equilibrio térmico y escalas; dilatación; calor específico y mezclas; calorímetro y
   equivalente en agua; cambios de fase y mezclas con hielo.
6. **Gases ideales y primer principio:** sistemas y ecuación de estado; trabajo en el diagrama p-V; primer principio;
   calores molares y Mayer; isócoro, isobárico e isotermo; adiabático; ciclos y tabla de estados.
7. **Segundo principio y máquinas térmicas:** motor y rendimiento; frigorífico y bomba de calor; reversibilidad; ciclo
   y teorema de Carnot; Stirling y Ericsson; potencia y ciclos por minuto.

## Criterios

- **Genérico:** sin universidad, ciudad, grupos ni fechas. En `source`, solo «Examen final» u «Hoja de problemas».
- **Examen:** `theoryExam: "ninguna"`. Sin test ni simulacro de test; el peso va a los ejercicios resueltos.
- **Lecciones y ejercicios:** misma estructura que `calculo-temario.md` y `algebra-temario.md` («Receta»). Reto
  manipulable solo donde el dibujo lo pida.
- **Dibujos:** SVG técnico, estilo Máquinas Eléctricas.
- **Signos:** ΔU = Q − W, con W > 0 en la expansión, como en los apuntes y los exámenes.
- **Piezas por crear:** mesa de fuerzas (bloque, plano, polea, muelle y sus vectores) y diagrama p-V manipulable sobre
  `uni-calc/grafica.tsx`.

## Errores de los apuntes que no hay que copiar

- Tema 7, dibujo de la máquina frigorífica: los signos están al revés que en el texto. Con el convenio de aquí,
  Q_F > 0, Q_C < 0 y W < 0.
- Tema 7: la eficiencia de un frigorífico no tiene por qué ser mayor que 1.
- Tema 3: las tres componentes del gradiente aparecen derivadas respecto de x; son respecto de x, y, z.
- Tema 6: (5/2)kT es la energía media de una molécula diatómica con rotación, no solo la de traslación, que es (3/2)kT.
- El tema 1 anuncia el tratamiento de errores de medida, pero los apuntes no lo desarrollan.

## Estado (25-12-2026)

- Índice aprobado. **Tema 1 hecho, pendiente de revisión**: 8 lecciones (`notebook/uni-myt/`, claves `myt1-01`…`myt1-08`),
  38 ejercicios resueltos (`ejercicios/uni-myt/`: 11 propios y 27 cuestiones de examen) con dudas del tutor
  (`src/lib/tutor/dudas/uni-myt1.ts`). Sin test: `theoryExam: "ninguna"`.
- **Tema 2 hecho, pendiente de revisión**: 8 lecciones (claves `myt2-01`…`myt2-08`), 48 ejercicios resueltos (9 propios y
  39 de examen; 30 con figura) y dudas del tutor (`src/lib/tutor/dudas/uni-myt2.ts`). Las piezas de dibujo de fuerzas,
  rampas, poleas y muelles están en `notebook/uni-myt/escenas.tsx`.
- **Tema 3 hecho, pendiente de revisión**: 8 lecciones (claves `myt3-01`…`myt3-08`), 40 ejercicios resueltos (10 propios y
  30 de examen) y dudas del tutor. Código en `uni-myt/C01…C08` y `ejercicios/uni-myt/Energia*.tsx`. «Un valle y una cresta»
  es un problema de examen adaptado: con los arcos de 60° del original, el cuerpo se despega antes de llegar a la cresta
  (h ≤ 0,75R y h ≥ R a la vez), así que aquí son de 30°.
- **Tema 4 hecho, pendiente de revisión**: 8 lecciones (claves `myt4-01`…`myt4-08`), 44 ejercicios resueltos (12 propios y
  32 de examen) y dudas del tutor. Código en `uni-myt/D01…D08`, `uni-myt/solido.tsx` y `ejercicios/uni-myt/Solido*.tsx`.
- **Tema 5 hecho, pendiente de revisión**: 8 lecciones (claves `myt5-01`…`myt5-08`), 31 ejercicios resueltos (15 propios y
  16 de examen). Las cuestiones que mezclan hielo o vapor con motores y frigoríficos se reservan para el Tema 7.
- **Tema 6 hecho, pendiente de revisión**: 8 lecciones (claves `myt6-01`…`myt6-08`), 33 ejercicios resueltos (11 propios y
  22 de examen; 22 con figura) y dudas del tutor. Código en `uni-myt/F01…F08`, `uni-myt/gas.tsx` (procesos y estados en el
  diagrama p-V, cilindro con pistón) y `ejercicios/uni-myt/Gas*.tsx`. En «Una recta y una isoterma» el gas cede calor al
  final de la recta: el rendimiento es 0,132 (dividir entre el calor neto, 0,176, no es correcto). El rendimiento η = W/Q_abs se presenta en la lección 8.
- **Tema 7 hecho, pendiente de revisión**: 8 lecciones (claves `myt7-01`…`myt7-08`), 37 ejercicios resueltos (8 propios y
  29 de examen). Código en `notebook/uni-myt/G01…G08`, `maquina.tsx` y `notebook/ejercicios/uni-myt/Maquina*.tsx`. Con él
  están los 7 temas.
  - «Dos isotermas, 27 y 627 °C»: contar solo el calor de CD daría 0,92, más que Carnot (0,667). Se cuentan BC y CD: 0,312.
  - «El calor cedido evapora agua»: el calor latente del enunciado, 2250 J/kg, es 2250 kJ/kg; el resultado es 0,1 kg.
  - «Un motor con 100 mg de helio»: se piden los dos rendimientos: con todo el calor absorbido, 0,288;
    con un regenerador que aporta el de AB, 0,503, que es el que pedía el examen.
