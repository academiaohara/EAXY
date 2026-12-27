import type { NotebookDoubt } from "../tutor";

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const A01_DOUBTS: Pages = [
  [d("signo", "¿El signo de la carga va en la fórmula del módulo?", "No: el módulo lleva el valor absoluto.", "El signo solo decide hacia dónde apunta la flecha: sale de la positiva y entra en la negativa.")],
  [d("sumar", "¿Puedo sumar los módulos?", "Solo si las flechas van en la misma dirección y sentido.", "En general se suman por componentes: las x con las x y las y con las y.")],
  [d("fuerza", "¿Y si piden fuerza nula?", "Es lo mismo que campo nulo donde está la carga.", "Como F = qE, la fuerza se anula cuando el campo de las demás cargas es cero en ese punto.")],
  [d("incog", "¿Qué hago si no sé el signo de la incógnita?", "Déjala como q con signo y resuelve.", "Si sale negativa, la carga es negativa. También puedes razonar primero hacia dónde debe apuntar su flecha.")],
  [d("pista", "Una pista", "El campo de la otra carga apunta hacia arriba y a la derecha.", "La tuya tiene que apuntar justo al revés y tener el mismo q/r².")],
];

export const A02_DOUBTS: Pages = [
  [d("vector", "¿El potencial tiene dirección?", "No, es un número con signo.", "Por eso se suma directamente, sin componentes.")],
  [d("trabajo", "¿Qué significa un trabajo negativo?", "Que el campo se opone al movimiento.", "Hace falta que un agente exterior empuje la carga, y hace ese mismo trabajo en positivo.")],
  [d("cero", "Si V = 0, ¿también E = 0?", "No.", "Entre dos cargas de signo contrario hay puntos con V = 0 donde las dos flechas apuntan hacia el mismo lado.")],
  [d("orden", "¿Es V_A − V_B o V_B − V_A?", "Para ir de A a B, inicial menos final.", "W = q (V_A − V_B): primero el punto de salida.")],
  [d("pista", "Una pista", "Los dos potenciales deben ser iguales y de signo contrario.", "Como una carga es el triple, su distancia también ha de ser el triple.")],
];

export const A03_DOUBTS: Pages = [
  [d("dq", "¿Qué es dq?", "Un trozo tan pequeño que se trata como carga puntual.", "En un hilo, dq = λ por la longitud del trozo.")],
  [d("sime", "¿Aquí se anula alguna componente?", "No: el potencial es un número y no tiene componentes.", "Las que se anulan por simetría son las del campo. Aquí suman todos los trozos.")],
  [d("eje", "¿Sirve λ/(2πε₀ r) para un arco?", "No.", "Esa fórmula es de un hilo recto infinito. En arcos y tramos cortos hay que integrar.")],
  [d("limites", "¿Qué límites pongo?", "Los extremos del trozo cargado, medidos desde el mismo origen que la variable.", "En un arco son ángulos; en un tramo recto, distancias.")],
];

export const A04_DOUBTS: Pages = [
  [d("flujo", "¿Qué mide el flujo?", "Cuánto campo atraviesa una superficie.", "Sale positivo si el campo sale y negativo si entra.")],
  [d("fuera", "¿Las cargas de fuera no crean campo?", "Sí crean campo, pero su flujo neto es cero.", "Lo que entra por un lado de la superficie sale por otro.")],
  [d("elegir", "¿Cómo elijo la superficie?", "Con la misma simetría que la carga.", "Así E vale lo mismo en toda la cara que cruza y sale de la integral.")],
  [d("total", "¿Cuándo se usa la carga total?", "Solo si la superficie la encierra entera.", "Dentro de la distribución se encierra una parte.")],
  [d("pista", "Una pista", "El flujo solo depende de lo que queda dentro.", "Busca qué cargas suman +2q.")],
];

export const A05_DOUBTS: Pages = [
  [d("volumen", "¿Por qué sale r³?", "Porque la carga llena el volumen.", "El volumen de una esfera de radio r es 4πr³/3.")],
  [d("hueco", "¿Y en el hueco?", "No hay carga encerrada, así que E = 0.", "Vale para cualquier radio menor que el del hueco.")],
  [d("rho", "¿Y si ρ cambia con r?", "Se integra por capas.", "Cada capa fina tiene volumen 4πr² dr; no sirve multiplicar ρ por el volumen.")],
  [d("cont", "¿El campo puede dar saltos?", "Con carga en volumen, no.", "Solo salta al cruzar una superficie cargada.")],
  [d("pista", "Una pista", "Dentro, E es proporcional a r; fuera, a 1/r².", "Iguala el valor en R/4 con Q/(4πε₀ r²).")],
];

export const A06_DOUBTS: Pages = [
  [d("tapas", "¿Por qué no cuentan las tapas del cilindro?", "El campo es radial y va paralelo a ellas.", "No las atraviesa, así que su flujo es cero.")],
  [d("lamina", "¿Por qué el campo de la lámina no depende de la distancia?", "Las líneas no se abren: siguen paralelas.", "Vale mientras estés cerca comparado con el tamaño de la lámina.")],
  [d("sigma", "¿σ o ρ?", "σ es carga por unidad de área; ρ, por unidad de volumen.", "Una lámina gruesa de espesor e equivale, vista desde fuera, a σ = ρe.")],
  [d("cil", "¿Qué pasa con la longitud L?", "Se cancela.", "Está en el área lateral y en la carga encerrada.")],
  [d("pista", "Una pista", "Entre las láminas, los campos de una y otra se restan si tienen el mismo signo.", "Escribe las dos condiciones y busca el valor que las cumple.")],
];

export const A07_DOUBTS: Pages = [
  [d("menos", "¿De dónde sale el signo menos?", "El potencial baja en el sentido del campo.", "Si avanzas con E a favor, V disminuye.")],
  [d("cont", "¿Qué es eso de que V es continuo?", "No da saltos al cambiar de región.", "La constante de cada tramo se elige para que empalme con el anterior.")],
  [d("inf", "¿Siempre V = 0 en el infinito?", "No.", "Con hilos, cilindros o láminas infinitas no se puede: se calculan diferencias de potencial.")],
  [d("area", "¿Y si E es cero en un tramo?", "Ese tramo no suma área.", "V se queda constante.")],
  [d("pista", "Una pista", "La diferencia de potencial es el área bajo la gráfica.", "Primero hay un triángulo y después un rectángulo que se alarga.")],
];

export const A08_DOUBTS: Pages = [
  [d("sup", "¿Puedo usar Gauss con las dos esferas a la vez?", "No: juntas no tienen simetría.", "Se calcula cada una por separado y se suman los vectores.")],
  [d("neg", "¿Por qué un hueco es carga negativa?", "Porque ρ y −ρ en el mismo sitio suman cero.", "Así el hueco se cambia por dos esferas macizas, que sí sabemos resolver.")],
  [d("dentro", "¿Qué fórmula uso si el punto está dentro de una?", "La de dentro para esa y la de fuera para la otra.", "Cada esfera se mira por separado, con la distancia a su propio centro.")],
  [d("vdentro", "¿Y si piden V dentro de una esfera?", "Parte del valor en su superficie.", "Súmale la integral de E desde el punto hasta la superficie. La otra esfera aporta su potencial de fuera.")],
  [d("pista", "Una pista", "Compara las cargas totales: radio al cubo por densidad.", "La distancia a cada centro va con la raíz cuadrada de la carga.")],
];
