const router = require('express').Router();
const { validationResult } = require('express-validator');
const { studentRules } = require('../middleware/validators');
const store = require('../data/store');

// List
router.get('/', (req, res) => {
  res.render('students', { title: 'Students', students: store.all(), flash: req.query.msg });
});

// Show form
router.get('/register', (req, res) => {
  res.render('register', { title: 'Register', errors: [], old: {} });
});

// Process form with validation
router.post('/register', studentRules, (req, res) => {
  const errors = validationResult(req).array().map(e => e.msg);
  if (!errors.length && store.emailExists(req.body.email)) errors.push('Email already registered');

  if (errors.length) {
    return res.status(400).render('register', { title: 'Register', errors, old: req.body });
  }
  const { name, email, age, course } = req.body;   // never store password in plain text
  store.add({ name, email, age: Number(age), course });
  res.redirect('/students?msg=Registration+successful');
});

// Delete
router.post('/:id/delete', (req, res, next) => {
  if (!store.remove(Number(req.params.id))) {
    const err = new Error('Student not found'); err.status = 404; return next(err);
  }
  res.redirect('/students?msg=Student+deleted');
});

module.exports = router;
