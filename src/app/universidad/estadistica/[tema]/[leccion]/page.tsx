import Vista from "@/components/lesson/notebook/vistas/uni-est";
import { rutaLeccion } from "@/components/university/rutas/leccion";

const ruta = rutaLeccion("estadistica", Vista);

export const generateStaticParams = ruta.generateStaticParams;
export const generateMetadata = ruta.generateMetadata;
export default ruta.Page;
