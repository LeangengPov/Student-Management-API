
const db = require('../config/database');

// 1. Get All Teachers
const getAllTeachers = async () => {
    const [rows] = await db.query(
        'SELECT * FROM teachers ORDER BY teacher_id DESC'
    );
    return rows;
};

// 2. Get Teacher By ID
const getTeacherById = async (id) => {
    const [rows] = await db.query(
        'SELECT * FROM teachers WHERE teacher_id = ?',
        [id]
    );
    return rows[0];
};

// 3. Create Teacher
const createTeacher = async (data) => {
    const {
        first_name,
        last_name,
        gender,
        email,
        phone,
        address
    } = data;

    const [result] = await db.query(
        `INSERT INTO teachers
        (first_name, last_name, gender, email, phone, address)
        VALUES (?, ?, ?, ?, ?, ?)`,
        [
            first_name,
            last_name,
            gender || null,
            email || null,
            phone || null,
            address || null
        ]
    );

    return result.insertId;
};

// 4. Update Teacher
const updateTeacher = async (id, data) => {
    const {
        first_name,
        last_name,
        gender,
        email,
        phone,
        address
    } = data;

    const [result] = await db.query(
        `UPDATE teachers SET
        first_name = ?,
        last_name = ?,
        gender = ?,
        email = ?,
        phone = ?,
        address = ?
        WHERE teacher_id = ?`,
        [
            first_name,
            last_name,
            gender || null,
            email || null,
            phone || null,
            address || null,
            id
        ]
    );

    return result.affectedRows;
};

// 5. Delete Teacher
const deleteTeacher = async (id) => {
    const [result] = await db.query(
        'DELETE FROM teachers WHERE teacher_id = ?',
        [id]
    );

    return result.affectedRows;
};

module.exports = {
    getAllTeachers,
    getTeacherById,
    createTeacher,
    updateTeacher,
    deleteTeacher
};
