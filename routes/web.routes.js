const router = require('express').Router();
const webController = require('../controllers/web.controller');

// GET http://localhost:3000/
router.get('/', webController.getHome);

// Las tres usan LA MISMA plantilla (page.pug) con distintos datos
// GET http://localhost:3000/about
router.get('/about', webController.getPage('about'));
// GET http://localhost:3000/location
router.get('/location', webController.getPage('location'));
// GET http://localhost:3000/mission
router.get('/mission', webController.getPage('mission'));

// GET y POST http://localhost:3000/contact
router.get('/contact', webController.getContact);
router.post('/contact', webController.postContact);

module.exports = router;
