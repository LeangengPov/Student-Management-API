
const db = require('../config/database');

// Find User By Email
const findUserByEmail = async (email) => {
    const [rows] = await db.query(
        'SELECT * FROM users WHERE email = ?',
        [email]
    );

    return rows[0];
};

// Find User By ID
const findUserById = async (id) => {
    const [rows] = await db.query(
        `SELECT user_id, username, email, role, created_at
         FROM users
         WHERE user_id = ?`,
        [id]
    );

    return rows[0];
};

// Create New User
const createUser = async (user) => {
    const { username, email, password } = user;

    const [result] = await db.query(
        `INSERT INTO users (username, email, password)
         VALUES (?, ?, ?)`,
        [username, email, password]
    );

    return result.insertId;
};

// Export Functions
module.exports = {
    findUserByEmail,
    findUserById,
    createUser
};
