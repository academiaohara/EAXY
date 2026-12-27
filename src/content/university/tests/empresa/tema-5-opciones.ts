import type { OptionWhy } from "../types";

/** «¿por qué no?» de las opciones que no valen del test del tema 5 (El sistema productivo), en el orden de `options`. */
export const OPCIONES_TEMA_5: Record<string, OptionWhy> = {
  "e5-automatizacion": [null, "En la mecanización, una persona controla la máquina.", "Es guardar material o datos en espera.", "La máquina maneja datos, pero lo descrito es que se controla sola."],
  "e5-flexibilidad": ["La calidad interna es cumplir el diseño.", "El plazo es lo que tarda en llegar un pedido.", null, "Es la atención después de la venta."],
  "e5-botijos": ["Producir más no es ser más productivo: también se gasta más.", null, "Eso pasaría con precios constantes; aquí cada mes lleva los suyos.", "Los factores se pueden sumar porque están en euros."],
  "e5-variacion": ["Es la resta, 0,4, sin dividir entre 1,6.", "Se ha dividido entre 2, que es el valor final.", "La resta es 0,4, y además hay que dividirla entre 1,6.", null],
  "e5-variable": ["Se paga igual aunque no se haga ninguna galleta.", null, "La cuota no cambia con la producción.", "Al ser fijo, no depende de los paquetes que salgan."],
  "e5-medio": ["Es solo la parte fija de cada unidad.", "Es solo la parte variable.", null, "Es el coste total, sin dividir entre las unidades."],
  "e5-coste-variable": ["Es el margen, no el coste variable.", null, "Con ese coste, el punto muerto sería de 5000 unidades.", "Hay tres datos de los cuatro de la fórmula: bastan."],
  "e5-medio-muerto": ["Es solo la parte del coste fijo.", "Es el coste variable: falta repartir el fijo.", "Si costara menos que el precio, habría beneficio, y ahí es cero.", null],
  "e5-beneficio": [null, "Es el margen total: faltan por restar los costes fijos.", "Son los ingresos, sin restar ningún coste.", "Son los costes variables."],
  "e5-reduce": ["Baja el margen, y el punto muerto sube.", "Suben los costes fijos, y hay que vender más.", null, "Aumenta el beneficio, pero el punto muerto sigue en su sitio."],
  "e5-apalancamiento": [null, "Eso pasaría con un apalancamiento de 1.", "Se ha dividido entre 3 en vez de multiplicar.", "El beneficio va en el mismo sentido que las ventas."],
  "e5-riesgo": ["Al revés: los costes fijos se pagan aunque no se venda.", "El riesgo depende de cuánto pesan los costes fijos.", "Perdería menos, porque sus costes bajan con las ventas.", null],
  "e5-procesos": ["Es verdad, pero 1000 unidades no compensan sus costes fijos.", null, "Eso ocurre con 1500 unidades.", "Sin el precio de venta no se puede saber si hay pérdidas."],
  "e5-proyecto": [null, "En un lote salen varias unidades iguales.", "En la continua el material fluye sin parar.", "En masa se hacen muchas unidades iguales."],
  "e5-masa": ["Eso es propio de los sistemas flexibles.", "Es al revés: muchos costes fijos y poco coste unitario.", "Eso describe la producción artesanal.", null],
  "e5-jit": ["Necesita operarios versátiles, que cambien de tarea.", "Necesita máquinas que se ajusten rápido.", null, "Los almacenes son justo lo que quiere evitar."],
  "e5-kanban": ["Así se acumularían piezas que nadie ha pedido.", null, "Eso es empujar la producción con un plan.", "Un almacén lleno sería motivo para parar."],
  "e5-cuello": ["Es la suma, y las piezas pasan por los tres puestos.", "Es lo que podría pintar, pero no le llegan tantas.", "Es lo que puede cortar, pero no se sueldan tan deprisa.", null],
  "e5-funcional": [null, "Las máquinas irían en fila, en el orden del proceso.", "La pieza no se movería.", "Habría máquinas distintas juntas para una familia de piezas."],
  "e5-celula-u": ["Eso es la posición fija.", null, "Al contrario: hacen falta operarios versátiles.", "Busca justo lo contrario: pocas piezas en espera."],
};
