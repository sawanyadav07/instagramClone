const express = require('express');
const router = express.Router();
const { getUser, updateUser, getMyProfile } = require('../controllers/userController');
const { protect } = require('../middlewares/auth');

router.get('/profile', protect, getMyProfile); // current user
router.get('/:id', getUser);
router.put('/:id', protect, updateUser);

module.exports = router;
