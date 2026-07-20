# FORJA

Coach y seguimiento de gimnasio personal. PWA instalable, tema oscuro con acentos lima, rutina fija de 5 días, registro de sesiones, progreso, nutrición y logros. Cada persona usa su propio celular: no hay correo ni contraseña, solo nombre + peso al abrir por primera vez.

Stack: Next.js 16 (App Router) + TypeScript + Tailwind CSS 4 + Prisma + SQLite + Recharts. Todo el historial vive en la base de datos propia del servidor (nada de Google Sheets).

## Desarrollo local

```bash
npm install
npx prisma migrate dev   # crea prisma/dev.db
npm run dev
```

Abre `http://localhost:3000`. La primera vez pedirá nombre y peso (eso crea tu usuario local, identificado por un ID guardado en `localStorage` de ese navegador/celular).

## Desplegar en Railway

1. Sube este proyecto a un repositorio de GitHub (o usa `railway up` directo desde esta carpeta con el CLI de Railway).
2. En [railway.app](https://railway.app), crea un proyecto nuevo → **Deploy from GitHub repo** (o desde el CLI). Railway detecta el `Dockerfile` automáticamente.
3. En la pestaña **Volumes** del servicio, agrega un volumen montado en `/data` (esto es lo que hace persistente la base de datos entre despliegues).
4. En **Variables**, agrega:
   - `DATABASE_URL` = `file:/data/forja.db`
5. Despliega. El contenedor corre `prisma migrate deploy` automáticamente antes de levantar el servidor, así que la base de datos se crea sola en el volumen la primera vez.
6. Railway te da una URL `https://tu-app.up.railway.app` con HTTPS automático — esa es la que abres en el celular y usas "Agregar a pantalla de inicio" para instalarla como app.

Cada vez que hagas un nuevo despliegue (nuevo build), el Service Worker detecta la versión nueva y la app se actualiza sola la próxima vez que la abras (una recarga automática, sin pedir confirmación).

## Estructura

- `src/lib/routine.ts` — rutina fija de 5 días, ejercicios, tips, tags y alternativas de "cambiar ejercicio".
- `src/lib/nutrition.ts` — plan de comidas con alternativas por franja.
- `src/lib/achievements.ts` — catálogo de logros y sus reglas de desbloqueo automático.
- `src/lib/strength-ranks.ts` — umbrales de los rangos de fuerza (Novato/Intermedio/Avanzado/Élite).
- `src/app/api/*` — endpoints del backend propio (sesiones, pesajes, récords, progreso, logros, respaldo).
- `prisma/schema.prisma` — modelo de datos.

## Respaldo de datos

Desde **Ajustes** se puede descargar en cualquier momento un JSON con todo el historial (sesiones, pesajes, récords y logros). La app también sugiere hacerlo automáticamente cada 7 días o cada 20 sesiones nuevas.
