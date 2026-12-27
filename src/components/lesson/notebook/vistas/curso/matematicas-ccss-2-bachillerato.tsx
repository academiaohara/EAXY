"use client";

import { crearVista } from "../crear-vista";
import { PIEZAS as derivadas_1bach } from "../derivadas-1bach";
import { PIEZAS as derivadas_2bach } from "../derivadas-2bach";
import { PIEZAS as bach1 } from "../bach1";
import { PIEZAS as bach2 } from "../bach2";

export default crearVista({ ...derivadas_1bach, ...derivadas_2bach, ...bach1, ...bach2 });
