
const users = [
    { id: 1, name: 'John Doe' },
    { id: 2, name: 'Jane Smith' }
];

function getUsers() {
    return users;
}

function getUserById(id) {
    return users.find(u => u.id === id);
}

function createUser(user) {
    users.push(user);
    return user;
}

function updateUser(id, updatedUser) {
    const index = users.findIndex(u => u.id === id);
    if (index !== -1) {
        users[index] = { ...users[index], ...updatedUser };
        return users[index];
    }
    return null; 
}

function deleteUser(id) {
    const index = users.findIndex(u => u.id === id);
    if (index !== -1) {
        return users.splice(index, 1)[0];
    }
    return null;
}

module.exports = { getUsers, getUserById, createUser, updateUser, deleteUser };
