# Spain VTC Tech

Web de servicios digitales para empresas y conductores VTC en España
(páginas web, paneles de reservas, sistemas de reservas y logos).

Titular: Adam Bejaoui · adambejaoui95@gmail.com · 652 71 51 85

> Proyecto **independiente**. No comparte cuentas, claves, datos, textos ni
> configuración con ningún otro proyecto o web.

---

## Estado por fases

| Fase | Qué es | Estado |
|------|--------|--------|
| 1 | Proyecto base, web separada en archivos, SEO | ✅ Hecho |
| 2 | Páginas legales + banner de cookies | ⏳ Pendiente |
| 3 | Formulario de contacto que funcione | ⏳ Pendiente (ahora solo avisa) |
| 4 | Panel de reservas real (Firebase) | ⏳ Pendiente |
| 5 | Demo 2: traslados de aeropuerto | ⏳ Pendiente |
| 6 | Publicación y dominio | ⏳ Pendiente |

---

## Estructura

```
spain-vtc-tech/
├── README.md              ← este archivo
├── .gitignore             ← evita subir claves, .env y archivos temporales
└── web/                   ← LA WEB. Todo lo que hay aquí se publica tal cual.
    ├── index.html         ← página principal (servicios, demos, contacto)
    ├── 404.html           ← página de "no encontrada"
    ├── robots.txt         ← instrucciones para Google
    ├── sitemap.xml        ← lista de páginas para Google
    ├── assets/
    │   ├── css/styles.css ← todos los estilos de la web
    │   ├── js/main.js     ← script principal
    │   ├── fonts/         ← fuentes Inter y Space Grotesk (alojadas aquí)
    │   └── img/           ← favicon, icono de iPhone e imagen para redes
    └── paneles/           ← vista previa de los paneles demo
        ├── demo-data.js   ← DATOS de las dos demos (ficticios)
        ├── demo-panel.js  ← código que dibuja el panel (sirve para las 2 demos)
        └── demo-panel.css ← estilos del panel
```

En la Fase 4 se añadirá una carpeta aparte, `panel-app/`, con el panel real
(Firebase), porque se publica en otra dirección
(`panel-de-reservas-demo-vtc.web.app`).

### ¿Por qué HTML/CSS/JS sin Vite ni frameworks?

- **No hay que instalar ni "compilar" nada.** Lo que ves en `web/` es
  exactamente lo que se publica. Menos piezas = menos cosas que se rompen.
- El JavaScript moderno ya permite separar el código en archivos
  (`import`/`export`) sin herramientas extra.
- Si algún día el proyecto crece mucho, se puede pasar a Vite sin rehacer nada.

### Cambios típicos

- **Precios o textos:** `web/index.html` (busca el texto y cámbialo).
- **Colores:** variables al principio de `web/assets/css/styles.css`.
- **Datos de las demos:** `web/paneles/demo-data.js`. Las métricas de arriba
  (reservas, pendientes, conductores, ingresos) se calculan solas.

---

## Ejecutar en local (en tu ordenador)

Necesitas un pequeño servidor local (abrir el `index.html` con doble clic
**no** funciona del todo, porque los navegadores bloquean los módulos JS
abiertos como archivo).

**Opción A – Python** (viene instalado en Mac y Linux):

```bash
cd spain-vtc-tech/web
python3 -m http.server 8080
```

**Opción B – Node.js:**

```bash
npx serve spain-vtc-tech/web
```

**Opción C – VS Code:** instala la extensión *Live Server*, abre la carpeta
`web` y pulsa *Go Live*.

Luego abre <http://localhost:8080> en el navegador.

---

## Publicar (resumen; el paso a paso completo llega en la Fase 6)

La carpeta `web/` es una web estática, así que vale cualquier hosting estático
gratuito con HTTPS:

- **Cloudflare Pages** (recomendado para la web principal): conectas el
  repositorio de GitHub, pones como carpeta de salida `spain-vtc-tech/web`,
  sin comando de compilación, y se publica sola en cada cambio.
- **Firebase Hosting**: `firebase deploy` desde tu ordenador.

---

## Pendiente de completar por ti

- [ ] **NIF**: aparece como `[PENDIENTE: NIF]` en el pie de página.
- [ ] **Dominio**: las URLs de SEO (`canonical`, Open Graph, `sitemap.xml`,
      `robots.txt`) usan `https://spainvtctech.es`. Si compras el `.com` o
      otro, hay que cambiarlo en esos 4 sitios (busca `spainvtctech.es`).
- [ ] **URL de la Demo 2**: ahora pone "URL por definir"
      (`web/paneles/demo-data.js`).

## Créditos

Fuentes Inter y Space Grotesk bajo licencia SIL Open Font License
(ver `web/assets/fonts/LICENSE-*.txt`).
