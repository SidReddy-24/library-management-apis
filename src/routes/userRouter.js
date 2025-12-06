const express = require('express');
const { getAllUsers, getUserById, createUser, updateUser, deleteUser, loginUser, profile } = require('../controllers/userController');

const router = express.Router();

router.get('/', getAllUsers);
router.get('/:id', getUserById);
router.post('/', createUser);
router.post('/login', loginUser);
router.get('/profile', profile);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

module.exports = router;
