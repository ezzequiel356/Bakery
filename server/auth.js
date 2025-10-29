const express = require('express');
const router = express.Router();
const { login, listUsers } = require('./authController');

router.post('/login', login);
router.get('/users', listUsers);

module.exports = router;
