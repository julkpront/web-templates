/**
 * Middleware propio para rutas que no existen.
 * Va al final de app.js: si llega aquí es que ninguna ruta ha respondido.
 */
const error404 = (req, res) => {
  res.status(404).render('404', { title: 'Página no encontrada', url: req.originalUrl });
};

module.exports = error404;
