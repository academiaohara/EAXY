# Empresa (1.º) — temario y decisiones

Fuente: carpeta local «Empresa» (fuera de git): un examen final con su plantilla, apuntes manuscritos de dos alumnos con
las transparencias, hojas de ejercicios de los temas 1, 4 y 5 con solución, y un cuaderno de microeconomía. Todo está
escaneado.

## Qué se pregunta en el examen

30 preguntas de test, cuatro opciones y una correcta. Unas 12 llevan cuentas cortas. Reparto del examen disponible:

| Tema | Preguntas | Qué piden |
| --- | --- | --- |
| 1 Actividad económica | 6, 16, 17, 18 | Monopolio; equilibrio con dos rectas; precio fijado; coste de oportunidad |
| 2 La empresa y sus tipos | 4, 19, 26, 27 | Pymes; capital mínimo; rasgos de la SL; grupos de interés |
| 3 Entorno y estrategia | 9, 22, 23, 30 | Innovación y estrategia; integración hacia atrás; barrera de entrada; macro y microentorno |
| 4 Inversión y financiación | 2, 7, 8, 10, 11, 12, 13 | Gasto y pago; rentabilidades y apalancamiento; beneficio; VAN, TIR y plazo |
| 5 Sistema productivo | 15, 21, 24, 25 | Productividad; justo a tiempo; punto muerto y coste medio |
| 6 Marketing | 3, 14, 28 | Comunicación; fuentes primarias; distribución intensiva |
| 7 Dirección | 1, 5, 20, 29 | Funciones directivas; organigrama; perfil del puesto; eficacia |

## Decisiones (25-12-2026)

- **Genérico:** sin universidad, ciudad, grupos ni fechas. En `source` solo «Examen final» o «Hoja de problemas».
- **Examen:** `theoryExam: "test"`, con test por tema y simulacro, además de los ejercicios resueltos.
- **Temario de las transparencias** (7 temas). Del cuaderno de microeconomía no entran elasticidades, excedentes ni
  curvas de coste a largo plazo: no salen en las transparencias ni en el examen.
- **La plantilla del examen tiene dos respuestas dudosas**, que aquí se corrigen:
  - Pregunta 2 (se paga la nómina del mes que termina): la plantilla dice «gasto, pero no pago». Pagarla es un gasto del
    mes y también un pago.
  - Pregunta 10 (beneficio a partir de saldos): no da las existencias iniciales, y sin ellas no se puede calcular. Se
    pregunta dando las existencias iniciales.
- **Legislación vigente:** la sociedad limitada se constituye desde 1 € (Ley 18/2022, «Crea y Crece»), y la sociedad
  limitada nueva empresa ya no existe. Los apuntes dan 3000 €; se avisa en la lección.

## En la plataforma

- Catálogo: `src/content/university/catalog.ts` (`empresa`), icono `EmpresaIcon`.
- Lecciones: `src/components/lesson/notebook/uni-emp/`, `A01…` (Tema 1) a `G06…` (Tema 7), claves `emp<N>-<k>`. Datos y
  corrección de los retos en `tema<N>.ts`; dudas en `tema<N>-dudas.ts`. Cada lección: tres hojas de teoría, «Cómo se
  calcula» (o «Cómo se hace») y reto.
- Piezas en `uni-emp/dibujo.tsx`: `Icono` (fábrica, tienda, banco, dinero…), `Flecha`, `Organigrama` y `Balance`; reexporta
  las de Informática y Cálculo que se reutilizan. Gráficas: `uni-calc/grafica.tsx`.
- Ejercicios: `notebook/ejercicios/uni-emp/`; dudas en `src/lib/tutor/dudas/uni-emp<N>.ts`.
- Test: `src/content/university/tests/empresa/`.
- Comprobaciones: `src/tests/unit/lesson/notebook-uni-emp<N>.test.tsx`.

## Estado (25-12-2026)

Hechos los 7 temas: 51 lecciones, 143 ejercicios, test por tema y simulacro. Pendientes de la revisión del usuario.
