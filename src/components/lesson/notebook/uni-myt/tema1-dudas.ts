import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 8 lecciones del Tema 1 de Mecánica y Termodinámica (cinemática), una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];

const d = (id: string, label: string, message: string, detail?: string[]): NotebookDoubt => ({ id, label, message, ...(detail ? { detail } : {}) });

export const A01_DOUBTS: Pages = [
  [
    d("dimension-unidad", "¿Es lo mismo dimensión que unidad?", "No. La dimensión dice de qué tipo es la magnitud (una longitud, L) y la unidad, con qué se mide (metros, kilómetros). Una magnitud tiene una dimensión y muchas unidades posibles."),
    d("exponente-cero", "¿Qué significa un exponente 0?", "Que esa magnitud no interviene. La velocidad tiene exponente 0 en M: no depende de la masa."),
  ],
  [
    d("angulo", "¿Un ángulo no tiene dimensiones?", "No: en radianes es arco entre radio, longitud entre longitud. Se puede poner dentro de un seno."),
    d("homogenea-correcta", "Si es homogénea, ¿la ecuación es correcta?", "No necesariamente: x = v₀t + at² es homogénea y le falta el 1/2. Si no es homogénea, en cambio, seguro que está mal."),
  ],
  [
    d("dividir-36", "¿Por qué se divide entre 3,6 para pasar de km/h a m/s?", "Porque 1 km/h son 1000/3600 m/s, que es 1/3,6."),
    d("cuadrado", "¿Y si la unidad está al cuadrado?", "El factor también se eleva: 1 km/h² = 1000/3600² m/s²."),
  ],
  [
    d("vale-menos", "¿Da igual que el sumando lleve un signo menos?", "Sí. El signo y los números no tienen dimensiones; solo cuentan las magnitudes."),
    d("si-si", "¿Cómo paso de las dimensiones a la unidad del SI?", "Cambia L por m, M por kg y T por s: L²T⁻² es m²/s²."),
  ],
  [d("reto-g", "¿Qué tiene que ver G con las barras?", "Las barras empiezan en las dimensiones de m₁m₂/r², que son M²L⁻². Lo que subes o bajas cada una es el exponente que aporta G.")],
];

export const A02_DOUBTS: Pages = [
  [
    d("media", "¿En qué se diferencia de la velocidad media?", "La media es el desplazamiento entre el tiempo empleado, Δr/Δt. La velocidad es ese cociente cuando Δt tiende a 0."),
    d("tangente", "¿Por qué es tangente?", "La cuerda une dos puntos de la trayectoria. Al acercarlos, la recta que los une se convierte en la tangente."),
  ],
  [
    d("concavo", "¿Por qué apunta hacia el lado cóncavo?", "Porque el vector velocidad gira hacia ese lado, y la aceleración lleva la dirección en que cambia la velocidad."),
    d("rapidez-constante", "¿Puede haber aceleración con rapidez constante?", "Sí: basta con que cambie la dirección. Es lo que pasa en una curva tomada a velocidad constante."),
  ],
  [
    d("no-despeja", "¿Y si no se puede despejar t?", "Con senos y cosenos se usa sen² + cos² = 1. Por ejemplo, x = R cos ωt, y = R sen ωt da x² + y² = R²."),
    d("trozo", "¿Se recorre toda la curva?", "No siempre. Con t ≥ 0, x = 2t solo da valores positivos: se recorre media parábola."),
  ],
  [
    d("sustituir-antes", "¿Por qué no se puede sustituir t antes de derivar?", "Porque al sustituir queda un número, y la derivada de un número es 0."),
    d("rapidez", "¿Qué es la rapidez?", "El módulo de la velocidad: un número positivo, sin dirección. Es lo que marca un velocímetro."),
  ],
  [d("reto-escala", "¿Qué longitud tiene que tener el vector?", "Cada cuadro vale 1 m/s: si la componente x es 2 m/s, la punta queda 2 cuadros a la derecha del punto, no del origen.")],
];

export const A03_DOUBTS: Pages = [
  [
    d("tangencial-negativa", "¿La componente tangencial puede ser negativa?", "Sí, cuando la partícula frena. La normal, en cambio, nunca es negativa: siempre va hacia el centro de curvatura."),
    d("modulo-vector", "¿Por qué dv/dt no es el módulo de la aceleración?", "Porque v es el módulo de la velocidad. Su derivada solo recoge el cambio de rapidez; falta el cambio de dirección, que es la parte normal."),
  ],
  [
    d("producto", "¿Por qué sale con el producto escalar?", "v · a es el módulo de v por la proyección de a sobre v. Al dividir entre v queda esa proyección, con su signo."),
    d("angulo-llano", "¿Y si el ángulo es de 0° o de 180°?", "La aceleración es toda tangencial: el movimiento es recto en ese instante."),
  ],
  [
    d("inflexion", "¿Qué pasa si la componente normal es 0?", "El radio de curvatura es infinito: la trayectoria es recta, o tiene ahí un punto de inflexión."),
    d("radio-cambia", "¿El radio de curvatura cambia a lo largo de la curva?", "Sí, en general es distinto en cada punto. Solo es siempre el mismo en una circunferencia."),
  ],
  [
    d("derivar-o-proyectar", "¿Es mejor derivar v(t) o proyectar?", "Si solo se pide un instante, proyectar es más corto. Si se pide en función del tiempo, suele convenir derivar el módulo."),
    d("signo-raiz", "¿Qué signo se toma en la raíz?", "El positivo: la componente normal se da siempre como módulo."),
  ],
  [d("reto-normal", "¿Cuál es aquí la componente normal?", "La velocidad va según x, así que la dirección normal es la del eje y. De a = (2; 3), la parte normal es 3 y la tangencial, 2.")],
];

export const A04_DOUBTS: Pages = [
  [
    d("area-negativa", "¿Y si la aceleración es negativa?", "El área queda por debajo del eje y se resta: la velocidad disminuye."),
    d("constante", "¿Dónde está la constante de integración?", "Es v₀. Con los límites de integración ya queda incluida."),
  ],
  [
    d("logaritmo", "¿Cómo se pasa del logaritmo a la exponencial?", "La integral da ln(v/v₀) = −kt. Se aplica la exponencial a los dos lados: v/v₀ = e⁻ᵏᵗ."),
    d("nunca-para", "Si la velocidad nunca llega a 0, ¿por qué hay un límite de posición?", "Porque cada vez avanza menos: la suma de todos esos avances es finita y vale v₀/k."),
  ],
  [
    d("cadena", "¿Por qué a = v dv/dx?", "v depende de x y x depende de t. Por la regla de la cadena, dv/dt = (dv/dx)(dx/dt), y dx/dt es v."),
    d("integral-p-qx", "¿Cuánto vale la integral de 1/(p − qx)?", "−(1/q) ln(p − qx). El factor −1/q sale de la derivada de p − qx."),
  ],
  [
    d("no-constante", "¿Por qué no uso x = v₀t + at²/2?", "Porque esa fórmula se obtiene suponiendo a constante. Si a depende de t, de v o de x, no vale."),
    d("letra-repetida", "¿Pasa algo por usar la misma letra en el límite y dentro de la integral?", "Es un abuso de notación habitual: dentro de la integral la letra recorre los valores hasta llegar al límite."),
  ],
  [d("reto-area", "¿Cómo leo el área?", "Cada tramo es un rectángulo: altura (la aceleración) por base (2 s). Bajo el eje, el área resta.")],
];

export const A05_DOUBTS: Pages = [
  [
    d("sin-tiempo", "¿De dónde sale la fórmula sin tiempo?", "De despejar t = (v − v₀)/a y sustituirlo en la ecuación de la posición."),
    d("espacio-posicion", "¿x es la distancia recorrida?", "Es la posición. Si el móvil da la vuelta, la distancia recorrida es mayor que x − x₀."),
  ],
  [
    d("masa", "¿Un cuerpo más pesado cae antes?", "Sin rozamiento, no: la aceleración es g para todos."),
    d("eje-abajo", "¿Puedo poner el eje hacia abajo?", "Sí, y entonces a = +g. Lo importante es usar el mismo sentido en todas las ecuaciones."),
  ],
  [
    d("dos-cortes", "¿Por qué hay dos cortes en el dibujo?", "Salen juntos, así que en t = 0 también están en la misma posición. El encuentro que se busca es el otro."),
    d("velocidad-igual", "¿Tienen la misma velocidad al encontrarse?", "No tiene por qué: coincide la posición. La velocidad es la pendiente de cada gráfica."),
  ],
  [
    d("signo-frenar", "¿Qué signo le pongo a la aceleración al frenar?", "El contrario al de la velocidad. Si el coche avanza hacia x positivas, a es negativa."),
    d("dos-incognitas", "¿Y si faltan dos datos?", "Se usan las dos ecuaciones a la vez, la de v y la de x."),
  ],
  [d("reto-frenada", "¿Qué distancia tengo que calcular?", "La que recorre mientras frena, v₀²/(2a). Después, resta esa distancia de la posición del muro.")],
];

export const A06_DOUBTS: Pages = [
  [
    d("radianes", "¿Por qué el ángulo tiene que ir en radianes?", "Porque s = Rφ es la definición de radián. En grados habría que multiplicar además por π/180."),
    d("rpm", "¿Cómo paso de rpm a rad/s?", "Una vuelta son 2π rad y un minuto, 60 s: se multiplica por 2π/60."),
  ],
  [
    d("centrifuga", "¿No debería ir hacia fuera?", "No: para que la trayectoria se cierre, la velocidad tiene que girar hacia el centro. Hacia ahí apunta la aceleración normal."),
    d("igual-siempre", "Si la normal es constante, ¿la aceleración es constante?", "Su módulo sí, pero su dirección va girando, así que el vector no es constante."),
  ],
  [
    d("amplitud", "¿Qué es A?", "La amplitud: el radio de la circunferencia, es decir, la mayor distancia al centro de la oscilación."),
    d("aceleracion-centro", "¿Dónde es mayor la aceleración?", "En los extremos, donde x = ±A. En el centro es nula, y ahí la velocidad es máxima."),
  ],
  [
    d("s-angulo", "¿Y si me dan φ(t) en vez de s(t)?", "Multiplica por R: s = Rφ. O usa directamente ω = dφ/dt, y luego v = ωR."),
    d("despejar-r", "¿Cómo se despeja R?", "De $a^2 = a_t^2 + a_n^2$ se saca $a_n$, y de $a_n = v^2/R$, $R = v^2/a_n$."),
  ],
  [d("reto-dos", "¿Qué dos componentes tengo que juntar?", "En (2; 0) el centro queda a la izquierda, así que la normal es horizontal. La tangencial es vertical, hacia arriba, porque gira en sentido antihorario.")],
];

export const A07_DOUBTS: Pages = [
  [
    d("radio-curvatura", "¿ρ es el radio de curvatura?", "Aquí no: es la distancia al origen. Solo coinciden en una circunferencia centrada en el origen."),
    d("theta-posicion", "¿Por qué el vector de posición no lleva $u_\\theta$?", "Porque $u_\\rho$ ya apunta del origen a la partícula. El ángulo está dentro: $u_\\rho$ cambia de dirección con θ."),
  ],
  [
    d("menos", "¿Por qué aparece un signo menos?", "Al girar, $u_\\theta$ se inclina hacia el origen, es decir, en el sentido contrario a $u_\\rho$."),
    d("demostrar", "¿Cómo se demuestra?", "Con $u_\\rho$ = (cos θ; sen θ). Al derivar respecto de t sale θ′(−sen θ; cos θ), que es θ′$u_\\theta$."),
  ],
  [
    d("coriolis", "¿De dónde sale el 2 de 2ρ′θ′?", "Ese término aparece dos veces al derivar: una porque $u_\\rho$ gira y otra porque cambia ρ en ρθ′."),
    d("rho-segunda", "Si ρ″ = 0, ¿la componente radial es nula?", "No: queda −ρθ′², que es la que hace que la trayectoria se curve."),
  ],
  [
    d("pasar-cartesianas", "¿Puedo pasar a x e y?", "Sí, con x = ρ cos θ e y = ρ sen θ, pero las derivadas son más largas. El resultado es el mismo."),
    d("polares-intrinsecas", "¿$a_\\rho$ y $a_\\theta$ son las componentes intrínsecas?", "No, salvo en una circunferencia centrada en el origen. Las intrínsecas dependen de la dirección de la velocidad."),
  ],
  [d("reto-direcciones", "¿Hacia dónde van aquí los dos vectores unitarios?", "En el eje y, $u_\\rho$ apunta hacia arriba y $u_\\theta$, hacia la izquierda, que es hacia donde crece el ángulo.")],
];

export const A08_DOUBTS: Pages = [
  [
    d("parabola", "¿Por qué la trayectoria es una parábola?", "Al despejar t = x/v₀ₓ y sustituirlo en y, queda un polinomio de segundo grado en x."),
    d("rozamiento", "¿Y si hay rozamiento con el aire?", "Estas fórmulas no valen: la aceleración depende de la velocidad y hay que integrar."),
  ],
  [
    d("45", "¿Con qué ángulo se llega más lejos?", "Con 45°, si sale y llega a la misma altura, porque sen 2α vale 1. Desde una altura h, el ángulo óptimo es algo menor."),
    d("formulas-altura", "¿Valen estas fórmulas si se lanza desde una altura h?", "La del alcance, no: hay que resolver y = 0. La altura máxima se mide entonces desde el punto de lanzamiento."),
  ],
  [
    d("apuntar", "¿Hay que apuntar por encima del blanco si este cae a la vez?", "No: como los dos caen lo mismo, basta con apuntar directamente a él."),
    d("resta-orden", "¿En qué orden se resta?", "Lo que se observa menos quien observa: B vista desde A es B − A."),
  ],
  [
    d("elegir-raiz", "¿Qué solución se toma en y = 0?", "La positiva. La negativa correspondería a un instante anterior al lanzamiento."),
    d("angulo-llegada", "¿Cómo se calcula el ángulo con el que llega?", "Con las componentes de la velocidad en ese instante: tg β = $|v_y| / v_x$."),
  ],
  [d("reto-tiempo", "¿Cómo lo resuelvo sin ir probando?", "Elige v₀ₓ. El tiempo hasta la vertical del blanco es t = 40/v₀ₓ, y de y = 20 se despeja la velocidad vertical.")],
];
