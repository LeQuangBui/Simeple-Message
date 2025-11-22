const express = require('express');
const authController = require('../controllers/authController');

const router = express();

router.get('/', authController.auth_get);

router.get('/logout', authController.auth_logout);

router.post('/', authController.auth_post);

module.exports = router;