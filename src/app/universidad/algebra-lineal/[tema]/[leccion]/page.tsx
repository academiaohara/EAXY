import Vista from "@/components/lesson/notebook/vistas/uni-alg";
import { rutaLeccion } from "@/components/university/rutas/leccion";

const ruta = rutaLeccion("algebra-lineal", Vista);

export const generateStaticParams = ruta.generateStaticParams;
export const generateMetadata = ruta.generateMetadata;
export default ruta.Page;
