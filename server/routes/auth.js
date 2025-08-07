// routes/auth.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  signup,
  login,
  getUser
} = require('../controllers/authController');

router.post('/signup', signup);
router.post('/login', login);
router.get('/', auth, getUser);

module.exports = router;
