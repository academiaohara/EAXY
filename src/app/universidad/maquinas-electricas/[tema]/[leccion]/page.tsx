import Vista from "@/components/lesson/notebook/vistas/uni-me";
import { rutaLeccion } from "@/components/university/rutas/leccion";

const ruta = rutaLeccion("maquinas-electricas", Vista);

export const generateStaticParams = ruta.generateStaticParams;
export const generateMetadata = ruta.generateMetadata;
export default ruta.Page;
