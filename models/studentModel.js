
const db = require('../config/database');

// 1. Get All Students
const getAllStudents = async () => {
    const [rows] = await db.query(
        'SELECT * FROM students ORDER BY student_id DESC'
    );

    return rows;
};

// 2. Get Student By ID
const getStudentById = async (id) => {
    const [rows] = await db.query(
        'SELECT * FROM students WHERE student_id = ?',
        [id]
    );

    return rows[0];
};

// 3. Create Student
const createStudent = async (student) => {
    const {
        student_code,
        first_name,
        last_name,
        gender,
        date_of_birth,
        email,
        phone,
        address
    } = student;

    const sql = `
        INSERT INTO students
        (
            student_code,
            first_name,
            last_name,
            gender,
            date_of_birth,
            email,
            phone,
            address
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const [result] = await db.query(sql, [
        student_code,
        first_name,
        last_name,
        gender || null,
        date_of_birth || null,
        email || null,
        phone || null,
        address || null
    ]);

    return result.insertId;
};

// 4. Update Student
const updateStudent = async (id, student) => {
    const {
        student_code,
        first_name,
        last_name,
        gender,
        date_of_birth,
        email,
        phone,
        address
    } = student;

    const sql = `
        UPDATE students SET
            student_code = ?,
            first_name = ?,
            last_name = ?,
            gender = ?,
            date_of_birth = ?,
            email = ?,
            phone = ?,
            address = ?
        WHERE student_id = ?
    `;

    const [result] = await db.query(sql, [
        student_code,
        first_name,
        last_name,
        gender || null,
        date_of_birth || null,
        email || null,
        phone || null,
        address || null,
        id
    ]);

    return result.affectedRows;
};

// 5. Delete Student
const deleteStudent = async (id) => {
    const [result] = await db.query(
        'DELETE FROM students WHERE student_id = ?',
        [id]
    );

    return result.affectedRows;
};

// Export Functions
module.exports = {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent
};
