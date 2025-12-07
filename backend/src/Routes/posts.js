const express = require('express');
const router = express.Router();
const {
  getPosts,
  createPost,
  getPost,
  deletePost,
  likePost
} = require('../controllers/postController');
const { protect } = require('../middlewares/auth');

router.get('/', getPosts);
router.post('/', protect, createPost);
router.get('/:id', getPost);
router.delete('/:id', protect, deletePost);
router.post('/:id/like', protect, likePost);

module.exports = router;
