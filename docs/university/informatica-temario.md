# Fundamentos de Informática (1.º) — temario y decisiones

Fuente: carpeta local «Fundamentos de informática» (fuera de git): exámenes escritos de varios años con solución,
pruebas de laboratorio, guías de prácticas de Python y apuntes de teoría.

## Qué se pregunta en el examen

El examen escrito repite el mismo esquema todos los años (10 puntos). Manda sobre el temario: cada lección responde a
una de estas preguntas.

| Pregunta | Qué piden | Puntos | Tema |
| --- | --- | --- | --- |
| Expresión lógica | Traducir un enunciado a Python y negarlo con De Morgan, sin `not` | 0,5–1 | 1 |
| Cambio de base | Decimal, binario y hexadecimal; complemento a 2 | 0,5 | 1 |
| Traza | Tabla de iteraciones de un código; pasar de `for` a `while` y al revés | 1–1,5 | 2 |
| Tabla de expresiones | Si es correcta, de qué tipo es y cuánto vale | 1 | 2 |
| Programar | Una función y un programa que la usa: listas, cadenas, matrices, ficheros | 2,5–3 | 3 |
| Bases de datos | Diseño de tablas o E-R, con claves principales y ajenas y relaciones 1:n y n:m | 2 | 4 |
| Hardware y redes | Verdadero o falso, o preguntas cortas | 1 | 5 |
| Sistemas operativos | Verdadero o falso, o preguntas cortas | 1 | 6 |
| Hoja de cálculo (laboratorio) | Suma y porcentaje, SI con formato condicional, CONTAR.SI, los dos menores de un rango con nombre y un gráfico 3D | Prueba aparte | 7 |

En verdadero o falso, el acierto suma 0,25 y el fallo resta 0,125. Aparte hay pruebas de laboratorio: dos de Python
(la primera sin funciones, listas ni ficheros), una de Access (tablas, reglas de validación, consultas e informe) y
una de hoja de cálculo.

## Decisiones (21-12-2026)

- **Genérico:** sin universidad, grupos ni fechas. Los ejercicios de examen pueden ser idénticos a los reales; en
  `source` solo se pone «Examen final» o «Examen de laboratorio».
- **Examen:** `theoryExam: "test"` → test por tema y simulacro, además de los ejercicios resueltos.
- **Python 3.** Los exámenes antiguos usan Python 2 (`print x`, `raw_input`, división entera con `/`): se pasan a
  Python 3. Los apuntes de la carpeta sobre C no se usan.
- **Un solo nombre para cada cosa:** `and`, `or`, `not` como en Python, y V / F en las tablas.
- **Negar:** se enseña la respuesta sin simplificar como válida, y la simplificación como paso extra.
- **Bases de datos:** entra lo que se pide de Access en el laboratorio (tipos, reglas, consultas e informe). No se
  enseña SQL, porque no se pregunta. Cada tabla lleva su «Id» propio como clave principal.
- **Hoja de cálculo:** al principio quedó fuera; se añade como Tema 7 porque tiene su propia prueba de laboratorio. Solo
  entra lo que pide esa prueba, con las funciones en español y «;» entre argumentos. Los datos de la prueba no se tienen:
  sus cinco apartados se resuelven con las celdas, y las filas 57 (primer grado) y 90 (último) son supuestas.
- **Tema a tema:** cada tema se completa (lecciones, ejercicios, dudas y test) y se revisa antes de empezar el siguiente.

## Temas

1. **Información y lógica** (hecho, pendiente de revisión): binario; hexadecimal y cambios de base; complemento a 2 y
   resta; tablas de verdad; De Morgan; del enunciado a Python.
2. **Python I: expresiones y control de flujo** (hecho, pendiente de revisión): tipos y operadores; cadenas, conversiones
   y errores; `if`; `while` y traza; `for` y `range`; de `for` a `while`; bucles anidados; escribir un programa.
3. **Python II: funciones, listas, cadenas y ficheros** (hecho, pendiente de revisión): `def` y `return`; listas;
   recorrer una lista; funciones que cambian una lista; cadenas; matrices; ficheros de texto; el problema completo.
4. **Bases de datos** (hecho, pendiente de revisión): tablas; clave principal y ajena, e integridad referencial;
   relación 1:n; relación n:m; diagrama E-R; tipos y reglas de validación; consultas; el problema de diseño completo.
5. **El ordenador: hardware y redes** (hecho, pendiente de revisión): partes del ordenador (Von Neumann); procesador;
   memoria principal; los tres buses; de los registros al disco; periféricos; redes; dirección IP, máscara y DNS.
6. **Sistemas operativos** (hecho, pendiente de revisión): funciones y tipos; arranque; procesos y planificación de la CPU;
   usuarios y entorno seguro; memoria virtual y paginación; ficheros y rutas; drivers; comandos y ventanas; seguridad y
   mantenimiento. La frase de examen «el intérprete de comandos es realmente un lenguaje de programación» no tiene
   solución oficial: es falsa, porque los apuntes lo definen como un programa.
7. **Hoja de cálculo** (hecho, pendiente de revisión): celdas, fórmulas y referencias; sumas, porcentajes y decimales; `SI`
   y formato condicional; `CONTAR.SI`, rangos con nombre y `K.ESIMO.MENOR`; gráficos de columnas.

## En la plataforma

- Catálogo: `src/content/university/catalog.ts` (`fundamentos-informatica`), icono `FundamentosInformaticaIcon`.
- Lecciones: `src/components/lesson/notebook/uni-inf/`, `A01Binario` … `A06Traducir` (claves `inf1-01`…`inf1-06`);
  cuentas y retos en `tema1.ts`, dudas en `tema1-dudas.ts`. Tema 2: `B01Tipos` … `B08Programar` (claves `inf2-01`…`inf2-08`), con
  `tema2.ts` y `tema2-dudas.ts`. Tema 3: `C01Funciones` … `C08ProblemaCompleto` (claves `inf3-01`…`inf3-08`), con
  `tema3.ts` y `tema3-dudas.ts`. Tema 4: `D01Tablas` … `D08DisenoCompleto` (claves `inf4-01`…`inf4-08`), con
  `tema4.ts` y `tema4-dudas.ts`. Tema 5: `E01VonNeumann` … `E08DireccionIp` (claves `inf5-01`…`inf5-08`), con
  `tema5.ts` y `tema5-dudas.ts`. Tema 6: `F01Funciones` … `F09Seguridad` (claves `inf6-01`…`inf6-09`), con
  `tema6.ts` y `tema6-dudas.ts`. Tema 7: `G01Referencias` … `G05Graficos` (claves `inf7-01`…`inf7-05`), con
  `tema7.ts` y `tema7-dudas.ts`. Cada lección: tres hojas de teoría, «Cómo se calcula» y reto.
- Piezas en `uni-inf/dibujo.tsx`: `Bits` (casillas con su peso, que se pulsan), `Tabla` (tabla de verdad), `Codigo`
  (condición de Python con fichas que cambian al pulsarlas) y `Enteros` (recta de enteros).
- Programas dibujados en `uni-inf/programa.tsx`: `Programa` (letra de ancho fijo, línea activa y fichas que se pulsan),
  `Salida` (pantalla) y `Rejilla` (unos y ceros de dos bucles anidados). Varias líneas en una fórmula: `codigo(…)`.
- Listas en `uni-inf/listas.tsx`: `Lista` (casillas con su posición), `MatrizLista` (filas y columnas), `Fichero` (hoja
  con las líneas de un fichero) y `Flecha`.
- Bases de datos en `uni-inf/bd.tsx`: `Esquema` (tablas con PK y FK unidas por líneas con su 1 y su n), `Entidad`, `Enlace`,
  las piezas del diagrama E-R (`Caja`, `Rombo`, `Ovalo`) y `Rejilla` (diseño de una consulta).
- Hardware en `uni-inf/hardware.tsx`: `Aparato` (teclado, disco, router, nube…), `Bloque` y `Marco` (cajas con nombre), `Bus`
  (flecha ancha), `Cable`, `Ondas` (WiFi) y `Pulsador` (ficha que cambia al pulsarla).
- Sistema operativo en `uni-inf/sistema.tsx`: `Arbol` (carpetas y ficheros), `Terminal`, `Persona`, `Encargos` (filas que se
  clasifican) y `Ordenar` (filas que se intercambian). El reto de comandos los ejecuta de verdad con `ejecuta8` de `tema6.ts`.
- Hoja de cálculo en `uni-inf/hoja.tsx`: `Excel` (cuadrícula), `Barra` y `Formula` (con fichas que se pulsan), `Columnas`
  (gráfico plano o 3D) y `Renglon`. Los valores se calculan de verdad con `uni-inf/formulas.ts`, que también copia
  fórmulas respetando los dólares. El `$` de una referencia: `renglones(…)` de `tema7.ts` en un `tex`, y `xl(…)` en un
  enunciado o en el test. En la pizarra de ejercicios la letra de los dibujos sale un 24 % más grande.
- Código de Python dentro de una fórmula: siempre con `py("…")` de `tema1.ts`, que escapa `%`, `_` y la barra invertida de `\n`.
- Ejercicios: `notebook/ejercicios/uni-inf/`, `LogicaEjercicios.tsx`, `PythonEjercicios.tsx` (trazas con `traza(…)`),
  `FuncionesEjercicios.tsx`, `BasesDatosEjercicios.tsx`, `HardwareEjercicios.tsx`, `SistemasEjercicios.tsx` y `HojaCalculoEjercicios.tsx`; dudas en `src/lib/tutor/dudas/uni-inf1.ts` a
  `uni-inf7.ts`.
- Test: `src/content/university/tests/fundamentos-informatica/`.
- Comprobaciones: `src/tests/unit/lesson/notebook-uni-inf1.test.tsx` a `notebook-uni-inf7.test.tsx`.
