const router = require('express').Router();
const bcrypt = require('bcryptjs');
const { getDb } = require('../db');
const { AppError } = require('../errors');
const { clean } = require('../validate');

router.post('/login', (req, res) => {
  const { username, password } = clean(req.body, {
    username: { label: 'Username', required: true, max: 50 },
    password: { label: 'Password', required: true, max: 100 }
  });
  const user = getDb().prepare('SELECT * FROM users WHERE username = ?').get(username);
  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    throw new AppError(401, 'Invalid username or password.', 'BAD_CREDENTIALS');
  }
  req.session.user = { id: user.id, username: user.username, full_name: user.full_name, role: user.role };
  res.json(req.session.user);
});

router.post('/logout', (req, res) => req.session.destroy(() => res.json({ ok: true })));

router.get('/me', (req, res) => {
  if (!req.session.user) throw new AppError(401, 'Not logged in.', 'UNAUTHENTICATED');
  res.json(req.session.user);
});

module.exports = router;
