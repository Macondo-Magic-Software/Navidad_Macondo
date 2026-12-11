# Lumina Noël: demo de iluminación navideña

SPA en React 18 + Vite + TypeScript + Tailwind, sin backend. Todo se guarda en el navegador (IndexedDB).

## Desarrollo local

Requiere Node 20 o superior.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # verifica tipos y genera dist/
npm run preview    # sirve dist/
```

## Docker

```bash
docker compose up --build                        # producción (Nginx): http://localhost:8080
docker compose --profile dev up --build dev      # desarrollo con recarga: http://localhost:5173
docker compose down
```

## Panel de administración

`/admin`. Usuario `admin@luminanoel.demo`, contraseña `Navidad2026` (o el botón de autocompletar).

| Sección | Qué hace |
| --- | --- |
| Buzón | Solicitudes, estados, filtros, notas y respuesta simulada por WhatsApp o correo |
| Contenido | Textos de todas las secciones y tarjetas de servicio |
| Campos | Campos del formulario y atributos de las tarjetas |
| Imágenes | Carrusel principal y galerías, con compresión en el navegador |
| Animaciones | Modo, partículas, velocidad, brillo, guirnalda y destellos |
| SEO | Meta etiquetas, vistas previas, JSON-LD y restauración de fábrica |

## Estructura

```
src/
  models/        tipos, datos semilla, persistencia, compresión de imágenes
  controllers/   hooks con la lógica de negocio
  views/         public/, admin/, layouts/, components/
```

## Límites de la demo

- **Datos locales:** los cambios solo existen en este navegador. Otro visitante ve la demo original. Las reservas no llegan a ningún servidor.
- **Login simulado:** no es seguridad real. No guardar datos de clientes reales.
- **SEO:** las meta etiquetas se editan con JavaScript. Las vistas previas de WhatsApp o Facebook leen el `index.html` estático, así que para producción hay que prerenderizar o usar un servidor.
- **Dominio:** `public/robots.txt`, `public/sitemap.xml` y la URL del panel SEO usan `www.luminanoel.demo`; cambiarlos al dominio real. Los dos archivos no se editan desde el panel.
- **Contenido de muestra:** empresa, cifras, proyectos y contactos son ficticios. Las fotos son de [Unsplash](https://unsplash.com/license), se cargan desde su CDN (requieren internet) y no muestran montajes propios.
