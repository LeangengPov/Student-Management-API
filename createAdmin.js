const bcrypt = require('bcryptjs');
const db = require('./config/database');
require('dotenv').config();

async function createAdmin() {
    try {
        const username = 'Povleangeng';
        const email = 'Povleangeng@gmail.com';
        const password = 'Povleangeng123456';

        // Check existing admin
        const [existing] = await db.query(
            'SELECT user_id FROM users WHERE email = ?',
            [email]
        );

        if (existing.length > 0) {
            console.log('Admin account already exists!');
            return;
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Insert Admin
        const [result] = await db.query(
            `INSERT INTO users (username, email, password, role)
             VALUES (?, ?, ?, ?)`,
            [username, email, hashedPassword, 'admin']
        );

        console.log('Super Admin created successfully!');
        console.log('User ID:', result.insertId);
        console.log('Email:', email);
        console.log('Role: admin');

    } catch (error) {
        console.error('Create Admin Error:', error);
    } finally {
        await db.end();
    }
}

createAdmin();