const router = require('express').Router();

router.get('/', (req, res) => res.render('index', { title: 'Home' }));
router.get('/about', (req, res) => res.render('about', { title: 'About' }));

// Route parameter + query string demo: /greet/Ravi?lang=hi
router.get('/greet/:name', (req, res) => {
  const greeting = req.query.lang === 'hi' ? 'Namaste' : 'Hello';
  res.send(`${greeting}, ${req.params.name}!`);
});

// Intentional error to demo error handling
router.get('/crash', (req, res, next) => next(new Error('Intentional server error for demo')));

module.exports = router;
