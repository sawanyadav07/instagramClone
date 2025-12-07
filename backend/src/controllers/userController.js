const User = require('../models/User');
const bcrypt = require('bcryptjs');

exports.getUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ user });
  } catch (err) {
    next(err);
  }
};

exports.updateUser = async (req, res, next) => {
  try {
    const fields = {};
    if (req.body.username) fields.username = req.body.username;
    if (req.body.bio) fields.bio = req.body.bio;
    if (req.body.avatar) fields.avatar = req.body.avatar;
    if (req.body.password) {
      const salt = await bcrypt.genSalt(10);
      fields.password = await bcrypt.hash(req.body.password, salt);
    }

    const user = await User.findByIdAndUpdate(req.params.id, { $set: fields }, { new: true }).select('-password');
    res.json({ user });
  } catch (err) {
    next(err);
  }
};

exports.getMyProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    res.json({ user });
  } catch (err) {
    next(err);
  }
};
