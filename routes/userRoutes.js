const express = require('express');
const path = require('path');
const multer = require('multer');
const userController = require('../controllers/userController');

const router = express();

const avatarStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../public/avatar'));
  },
  filename: (req, file, cb) => {
    cb(null, `${req.session.currentUser._id}.jpg`);
  }
});

const uploadAvatar = multer({
  storage: avatarStorage,
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith('image/')) {
      return cb(new Error('Only image files are allowed'));
    }
    cb(null, true);
  }
});

router.get('/', userController.user_index);

router.get('/signup', userController.user_create_get);

router.post('/', userController.user_create_post);

router.get('/:id', userController.user_details);

router.post('/:id/edit', userController.user_edit_put);

router.get('/:id/edit', userController.user_edit_get);

router.post('/:id/avatar', uploadAvatar.single('avatar'), userController.user_avatar_post);

router.delete('/:id', userController.user_delete);

module.exports = router;