# Subdominios de illi education

Un solo proyecto sirve las tres partes. La regla está en `src/lib/brand/hosts.ts` y la aplica `src/proxy.ts`.

| Dirección | Qué sirve |
|---|---|
| `illi.com` (y `www.`) | Portada de illi education (`src/app/page.tsx`) |
| `school.illi.com` | illi school: su `/` es `/school`; `/aprender`, `/repasar`… igual que siempre |
| `university.illi.com` | illi university: su `/` es `/universidad`; las asignaturas siguen en `/universidad/...` |

- Se activa con la variable de entorno **`ILLI_ROOT_DOMAIN`** (p. ej. `illi.com`, o el dominio que se compre).
  Sin ella el proxy no hace nada: en local y en las vistas previas todo funciona por rutas (`/`, `/school`, `/universidad`).
- Cada parte manda a su subdominio lo que no es suyo (p. ej. `school.illi.com/universidad` → `university.illi.com/universidad`).
- Rutas compartidas en cualquier subdominio: `/login`, `/registro`, `/auth`, `/api`, ficheros (`/brand/…`, `*.svg`, `robots.txt`…).
- Probar en local: arrancar con `ILLI_ROOT_DOMAIN=localhost` y abrir `localhost:3000`, `school.localhost:3000`
  y `university.localhost:3000` (Chrome resuelve `*.localhost` solo).

## Al comprar el dominio (Vercel)
1. Añadir al proyecto los dominios `illi.com`, `www.illi.com`, `school.illi.com` y `university.illi.com`.
2. Poner `ILLI_ROOT_DOMAIN=illi.com` en las variables de entorno de producción.
3. Supabase Auth: añadir las tres direcciones a las URL de redirección permitidas. Las cookies de sesión van
   por host, así que la sesión de `school.` y la de `university.` son independientes salvo que se configure el
   dominio de la cookie como `.illi.com`.
