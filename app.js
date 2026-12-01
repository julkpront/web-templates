const express = require('express');
const webRoutes = require('./routes/web.routes');
const error404 = require('./middlewares/error404');

const app = express();
const port = process.env.PORT || 3000;

// Motor de plantillas: Pug
app.set('view engine', 'pug');
app.set('views', './views');

// Middlewares
app.use(express.urlencoded({ extended: true })); // leer los datos del formulario de contacto
app.use(express.static('public')); // CSS, JS e imágenes del front

// Rutas web
app.use('/', webRoutes);

// Ninguna ruta ha respondido → 404
app.use(error404);

app.listen(port, () => {
  console.log(`🌐 Web en http://localhost:${port}`);
});

module.exports = app;
