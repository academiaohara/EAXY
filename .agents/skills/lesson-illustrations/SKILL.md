---
name: lesson-illustrations
description: Usar al diseñar, pedir o integrar ilustraciones PNG en escenarios (docs/lesson-illustrations.md), animaciones (<Sprite>) o libretas de Matemáticas (<Sketch>).
---

# Ilustraciones PNG en lecciones, animaciones y libretas

Consulta las dos guías según el caso de uso:

1. **Escenarios (`story`, `figure` y stage):** `docs/lesson-illustrations.md` (estilo libro 1.º ESO, entrega en `Assets/` → `public/lesson/<carpeta>/`).
2. **Animaciones en diapositivas (`<Sprite>`):** `docs/animaciones-png/README.md` (fondo transparente pensando en hoja amarilla `#fdf3ae`, rutas `public/lesson/anim/<escena>/<nombre>.png`, encargo en `docs/animaciones-png/<escena>.md` y `fallback` vectorial obligatorio).
3. **Libretas de Matemáticas (`<Sketch>`):** `docs/animaciones-png/README.md` (subsección «Estilo cuaderno», referencia `docs/animaciones-png/referencia-libreta-garabato.png`) y `docs/cuaderno-libreta.md` (garabato dibujado a mano de apuntes de estudiante: contornos negros ligeramente irregulares y coloreado con rayados imperfectos, fondo 100 % transparente incluyendo espacios vacíos interiores, sin texto ni cifras, ruta `public/lesson/notebook/<tema>/<nombre>.png`, encargo en `docs/animaciones-png/libreta-<tema>.md` y `fallback` vectorial obligatorio). Para pasar de fondo `#FFFFFF` a transparencia real dejando transparentes los huecos internos usa `node scripts/notebook-sketch-png.mjs --mode=ink`.
4. **Física y Química.** Consultar `docs/animaciones-png/README.md` → «Física y Química». Usar gráficos digitales limpios en todas las hojas. Evitar el rayado manual y comprobar también el estilo de los recursos reutilizados.

En todos los casos: canal alfa real, sin texto ni números que spoileen el ejercicio, y reserva vectorial funcional mientras el PNG esté `pendiente`.
