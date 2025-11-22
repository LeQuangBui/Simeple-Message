const express = require('express');
const messageController = require('../controllers/messageController');

const router = express();

router.post('/', messageController.message_create_post);

router.delete('/:id', messageController.message_delete);

module.exports = router;