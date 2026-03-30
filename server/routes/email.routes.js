const express = require('express');
const router = express.Router();
const emailController = require('../controllers/email.controller');

router.post('/send', (req, res) => emailController.sendEmail(req, res));

module.exports = router;
