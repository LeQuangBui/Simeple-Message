const express = require('express');
const threadController = require('../controllers/threadController');

const router = express();

router.get('/', threadController.thread_index);

router.get('/create', threadController.thread_create_get);

router.post('/', threadController.thread_create_post);

router.get('/:id', threadController.thread_details);

router.delete('/:id', threadController.thread_delete);

module.exports = router;