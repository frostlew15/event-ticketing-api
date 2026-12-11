
const db = require('../database');

// GET all users
const getUsers = (req, res) => {
    res.status(200).json(db.users);
};

// GET one user
const getUserById = (req, res) => {
    const user = db.users.find(
        u => u.id === Number(req.params.id)
    );

    if (!user) {
        return res.status(404).json({
            message: 'User not found'
        });
    }

    res.status(200).json(user);
};

// POST add user
const addUser = (req, res) => {
    const { name, email } = req.body;

    if (
        typeof name !== 'string' || !name.trim() ||
        typeof email !== 'string' || !email.trim()
    ) {
        return res.status(400).json({
            message: 'Name and email are required'
        });
    }

    const newUser = {
        id: db.users.length
            ? Math.max(...db.users.map(u => u.id)) + 1
            : 1,
        name: name.trim(),
        email: email.trim()
    };

    db.users.push(newUser);

    res.status(201).json({
        message: 'User created successfully',
        user: newUser
    });
};

// PUT update user
const updateUser = (req, res) => {
    const user = db.users.find(
        u => u.id === Number(req.params.id)
    );

    if (!user) {
        return res.status(404).json({
            message: 'User not found'
        });
    }

    const { name, email } = req.body;

    if (
        typeof name !== 'string' || !name.trim() ||
        typeof email !== 'string' || !email.trim()
    ) {
        return res.status(400).json({
            message: 'Name and email are required'
        });
    }

    user.name = name.trim();
    user.email = email.trim();

    res.status(200).json({
        message: 'User updated successfully',
        user
    });
};

// DELETE user
const deleteUser = (req, res) => {
    const index = db.users.findIndex(
        u => u.id === Number(req.params.id)
    );

    if (index === -1) {
        return res.status(404).json({
            message: 'User not found'
        });
    }

    const deletedUser = db.users.splice(index, 1)[0];

    res.status(200).json({
        message: 'User deleted successfully',
        user: deletedUser
    });
};

module.exports = {
    getUsers,
    getUserById,
    addUser,
    updateUser,
    deleteUser
};
