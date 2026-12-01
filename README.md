# Calcar

App web (PWA) para calcar dibujos con el celular o la tablet:

1. Buscá un dibujo de líneas (Openverse y Wikimedia Commons, con licencias libres) o abrí uno de la galería.
2. Acomodalo: arrastrar, pellizcar para zoom, girar con dos dedos, espejar, invertir, reforzar líneas.
3. **Bloquear y calcar**: pantalla completa, pantalla siempre encendida (Wake Lock) y todos los toques bloqueados.
4. Para desbloquear: tocar el 🔒 de la esquina y después los números **1 → 2 → 3** (aparecen en lugares al azar, hay 6 segundos). En compu: tocar `U` dos veces.

## Deploy

**GitHub Pages:** Settings → Pages → Deploy from a branch → `main` / `/docs`.

**Alternativa Cloudflare Workers (solo assets estáticos):**

```bash
npx wrangler deploy
```

Opcional: poner la URL detrás de Cloudflare Access (Zero Trust) con tu mail.

## Tips en Android
- Subí el brillo al máximo antes de bloquear.
- Para que el botón Atrás/Inicio tampoco salga: Ajustes → Seguridad → **Fijar aplicaciones** y fijá Chrome (o la app instalada).
- Instalala con "Agregar a pantalla principal" para abrirla en pantalla completa.
