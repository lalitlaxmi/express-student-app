const router = require('express').Router();
const { validationResult } = require('express-validator');
const { studentRules } = require('../middleware/validators');
const store = require('../data/store');

router.get('/students', (req, res) => res.json({ success: true, data: store.all() }));

router.get('/students/:id', (req, res, next) => {
  const s = store.find(Number(req.params.id));
  if (!s) { const e = new Error('Student not found'); e.status = 404; return next(e); }
  res.json({ success: true, data: s });
});

router.post('/students', studentRules, (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array().map(e => e.msg) });
  const { name, email, age, course } = req.body;
  res.status(201).json({ success: true, data: store.add({ name, email, age: Number(age), course }) });
});

router.delete('/students/:id', (req, res, next) => {
  if (!store.remove(Number(req.params.id))) { const e = new Error('Student not found'); e.status = 404; return next(e); }
  res.json({ success: true, message: 'Deleted' });
});

module.exports = router;
