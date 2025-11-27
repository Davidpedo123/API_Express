
// src/app/api.js
const express = require('express');
const router = express.Router();
const { getUsers, getUserById, createUser, updateUser, deleteUser } = require('./service/crud');

// Endpoints
router.get('/users', (req, res) => {
    res.json(getUsers());
});

router.get('/users/:id', (req, res) => {
    const user = getUserById(parseInt(req.params.id));
    if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });
    res.json(user);
});

router.post('/users', (req, res) => {
    const newUser = createUser(req.body);
    res.status(201).json(newUser);
});

router.put('/users/:id', (req, res) => {
    const updatedUser = updateUser(parseInt(req.params.id), req.body);
    if (!updatedUser) return res.status(404).json({ message: 'Usuario no encontrado' });
    res.json(updatedUser);
});
router.delete('/users/:id', (req, res) => {
    const deletedUser = deleteUser(parseInt(req.params.id));
    if (!deletedUser) return res.status(404).json({ message: 'Usuario no encontrado' });
    res.json(deletedUser);
}
);


module.exports = router;
