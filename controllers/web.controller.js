const { company, getPage: findPage } = require('../models/pages.model');

/** GET / → home.pug */
const getHome = (req, res) => {
  res.render('home', { title: 'Inicio', company, current: 'home' });
};

/**
 * Crea el controlador de una página que usa la plantilla común page.pug.
 * Así una sola plantilla sirve para varias vistas: solo cambian los datos.
 * @param {string} name - 'about', 'location' o 'mission'
 */
const getPage = (name) => (req, res) => {
  const page = findPage(name);
  res.render('page', { ...page, company, current: name });
};

/** GET /contact → contact.pug con el formulario vacío */
const getContact = (req, res) => {
  res.render('contact', { title: 'Contacto', company, current: 'contact' });
};

/** POST /contact → vuelve a pintar contact.pug con un mensaje */
const postContact = (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).render('contact', {
      title: 'Contacto',
      company,
      current: 'contact',
      error: 'Rellena todos los campos',
      form: { name, email, message },
    });
  }

  return res.render('contact', {
    title: 'Contacto',
    company,
    current: 'contact',
    success: `¡Gracias, ${name}! Te responderemos a ${email} lo antes posible.`,
  });
};

module.exports = { getHome, getPage, getContact, postContact };
