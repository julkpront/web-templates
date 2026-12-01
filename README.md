# 🌱 Web clásica con Express + Pug

Ejercicio **"Templates con Node.js + Express"**: web de una asociación ficticia (*Huerto Urbano Madrid*)
con vistas renderizadas en el servidor con Pug.

## Endpoints

| Método | Ruta | Vista |
| --- | --- | --- |
| GET | `/` | `home.pug` |
| GET | `/about` | `page.pug` (datos de "¿Quiénes somos?") |
| GET | `/location` | `page.pug` (datos de "¿Dónde estamos?") |
| GET | `/mission` | `page.pug` (datos de "¿Qué hacemos?") |
| GET | `/contact` | `contact.pug` |
| POST | `/contact` | `contact.pug` con mensaje de éxito o de error |
| — | cualquier otra | `404.pug` |

**Una plantilla, varias vistas:** `/about`, `/location` y `/mission` usan la misma plantilla `page.pug`.
Lo único que cambia son los datos que le pasa el controlador (sacados de `models/pages.model.js`).

## Estructura

```
01-web-templates/
├── app.js                       # configuración de Express y Pug
├── routes/web.routes.js         # rutas
├── controllers/web.controller.js
├── models/pages.model.js        # contenido de cada página
├── middlewares/error404.js      # middleware propio de 404
├── views/
│   ├── layout.pug               # estructura común (extends / block)
│   ├── partials/header.pug      # menú (include)
│   ├── partials/footer.pug
│   ├── home.pug  page.pug  contact.pug  404.pug
└── public/                      # estáticos: css, js, img
```

## Arrancar

```bash
npm install
npm start      # o npm run dev para reiniciar al guardar
```

Abre http://localhost:3000
