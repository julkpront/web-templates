/**
 * Modelo: los datos de cada página.
 * El controlador los coge de aquí y se los pasa a la vista.
 */

const company = {
  name: 'Huerto Urbano Madrid',
  slogan: 'Verduras de proximidad, cultivadas en la ciudad',
};

const pages = {
  about: {
    title: '¿Quiénes somos?',
    image: '/img/team.svg',
    paragraphs: [
      'Somos un grupo de vecinos que en 2020 convertimos una azotea vacía en un huerto.',
      'Hoy cultivamos más de 30 variedades de verduras y hortalizas sin pesticidas.',
    ],
    list: ['Ana — Coordinación', 'Luis — Riego y mantenimiento', 'Marta — Talleres'],
  },
  location: {
    title: '¿Dónde estamos?',
    image: '/img/map.svg',
    paragraphs: [
      'Estamos en la azotea del Centro Cultural del barrio de Lavapiés, en Madrid.',
      'Puedes visitarnos de martes a sábado, de 10:00 a 14:00.',
    ],
    list: ['Metro: Lavapiés (L3)', 'Bus: líneas 27 y 34', 'Acceso por ascensor'],
  },
  mission: {
    title: '¿Qué hacemos?',
    image: '/img/plant.svg',
    paragraphs: [
      'Queremos acercar la agricultura a la ciudad y que cualquiera pueda aprender a cultivar.',
    ],
    list: ['Cestas semanales de verdura', 'Talleres para colegios', 'Compostaje comunitario'],
  },
};

/**
 * Devuelve los datos de una página.
 * @param {string} name - 'about', 'location' o 'mission'
 * @returns {Object|undefined}
 */
const getPage = (name) => pages[name];

module.exports = { company, getPage };
