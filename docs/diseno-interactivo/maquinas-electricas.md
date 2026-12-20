# Máquinas Eléctricas

[Índice de diseño](README.md) · [Temario universitario](../university/maquinas-electricas-temario.md) · [Catálogo](../../src/content/university/catalog.ts)

**Dirección visual.** Pantalla de banco de ensayos. La máquina se reconoce por una sección técnica, con cobre, chapa y entrehierro diferenciados por forma. El esquema equivalente, la máquina y el registro comparten referencias de bornes y convención de signos. Mostrar como máximo dos vistas de análisis simultáneas. Al ampliar una, mantener un pequeño indicador del punto de operación.

<a id="curso-25"></a>

## El ventilador cambia de carga

[Circuito equivalente y par](../../src/components/lesson/notebook/uni-me/M02Circuito.tsx) · `circuito-equivalente-par` · `me3-02`

> En el ensayo anterior el conjunto se estabilizó cerca de 1 450 r/min. El ventilador se sustituye por otro que exige un 20 % más de par a cada velocidad. ¿Dónde se estabilizará ahora?

**Conservar.** El reto actual ya deja arrastrar un punto por la curva del motor y compara los dos pares. El nuevo reto pide que el alumno prediga el sentido del movimiento y demuestre la estabilidad tras una perturbación. Aprovechar [el modelo local](../../src/components/lesson/notebook/uni-me/asincrona.ts) y [las figuras del tema](../../src/components/lesson/notebook/uni-me/tema3-figuras.tsx).

### Guion del ensayo

1. **Montaje.** El alumno extrae la tarjeta del ventilador y coloca la de mayor carga. Las dos curvas de carga comparten origen. La anterior queda en trazo discontinuo. El punto inicial se conserva durante la predicción.
2. **Lectura.** Se abre una llave vertical entre el par motor y el resistente. El alumno orienta la flecha de aceleración donde espera que el par neto sea negativo y fija dos marcas de velocidad que encierren el nuevo equilibrio.
3. **Prueba.** Soltar el punto desde cada extremo del intervalo. En ambos casos debe aproximarse al mismo cruce. Una repetición con la carga original recupera la referencia.
4. **Informe.** Guardar una sola figura con los dos puntos, la diferencia de pares a ambos lados y la corriente estimada. Al desplegar la figura, resaltar en el circuito el término que depende del deslizamiento.

### Referencia numérica reproducible

El nuevo ventilador sigue la ley 1,2 × 82 × (n / 1 450)² en N·m. La siguiente tabla usa las funciones locales `torque(n)` y `fanTorque(n)`, multiplicando únicamente la segunda por 1,2. Redondear al presentar y comparar con la precisión original.

| Velocidad en r/min | Par motor en N·m | Nuevo par resistente en N·m | Par neto en N·m | Evolución |
| ---: | ---: | ---: | ---: | --- |
| 1 435 | 102,28 | 96,37 | +5,91 | Acelera |
| 1 440 | 95,76 | 97,05 | −1,28 | Frena |
| 1 450 | 81,99 | 98,40 | −16,41 | Frena |

**Criterio.** Con el paso actual de 5 r/min, aceptar el intervalo [1 435, 1 440] y las dos flechas dirigidas al cruce. No pedir igualdad exacta en una marca. Si el alumno sube la velocidad porque ha aumentado la carga, conservar 1 450 r/min y mostrar las dos aportaciones de par en sentidos contrarios. Resolver enseña primero el signo y después el intervalo.

**Límite del modelo.** Sin un valor de inercia, usar flechas y pasos cualitativos. Evitar rotular segundos o asignar una duración física al transitorio. La simulación se limita al modelo de la lección.

## Una práctica para cada tema

| Tema | Encargo y representación | Cómo distinguir comprensión de ensayo al azar |
| --- | --- | --- |
| 1 · Transformadores | **El reparto oculto.** Con el esquema en paralelo, conectar tarjetas de demanda a un embarrado y localizar qué transformador llega antes a su límite. Mostrar bases por unidad y carga de cada rama. | Mantener potencia total y cambiar las impedancias relativas. El alumno debe corregir su predicción del primer límite. |
| 2 · Generadores I | **Dos manos sobre un fasor.** Dada una red ideal y el modelo simplificado de la lección, cambiar la excitación y reconstruir el fasor con P fija. | Comprobar la componente que mantiene P y el signo de Q. Repetir atravesando el punto de factor de potencia unidad. |
| 3 · Motores I | **El ventilador cambia de carga.** Usar la ficha anterior. | Una perturbación desde arriba y otra desde abajo exigen predicciones opuestas. |
| 4 · Generadores II | **El límite que manda.** En el plano P–Q, mover una orden de potencia entre las fronteras de corriente de inducido y excitación. | Pedir dos puntos próximos con restricciones activas distintas. Señalar la primera frontera que atraviesa una consigna inviable. |
| 5 · Motores II | **El variador y la carga.** Intercambiar tarjetas de frecuencia y tensión sobre la característica U/f del tema. Superponer el límite de tensión disponible. | Comparar dos velocidades a ambos lados del punto base. Mostrar cuándo deja de ser posible conservar U/f. |

## Criterios de acabado

- Las puntas de los fasores se pueden agarrar con el teclado y el ratón. Indicar el fasor de referencia y el sentido de giro antes de pedir un signo.
- El esquema indica si las magnitudes son de fase o de línea y si son eficaces. Las unidades por unidad llevan la base accesible desde la propia figura.
- Una magnitud medida y otra calculada llevan símbolos distintos. La ampliación mantiene ejes, escalas y procedencia del dato.
- El informe opcional conserva el caso, las condiciones y la decisión revisada. Un alumno que vuelva a él debe poder reproducir el ensayo.
