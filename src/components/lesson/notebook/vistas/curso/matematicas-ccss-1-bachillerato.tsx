"use client";

import { crearVista } from "../crear-vista";
import { PIEZAS as derivadas_1bach } from "../derivadas-1bach";
import { PIEZAS as derivadas_ccss1 } from "../derivadas-ccss1";
import { PIEZAS as bach1 } from "../bach1";
import { PIEZAS as eso3 } from "../eso3";
import { PIEZAS as eso4a } from "../eso4a";
import { PIEZAS as eso4b } from "../eso4b";

export default crearVista({ ...derivadas_1bach, ...derivadas_ccss1, ...bach1, ...eso3, ...eso4a, ...eso4b });
