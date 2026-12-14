
const db = require('../config/database');

// GET: Get all enrollments
const getAllEnrollments = async () => {
    const [rows] = await db.query(`
        SELECT
            e.enrollment_id,
            e.student_id,
            e.class_id,
            e.enrollment_date,
            e.status,
            s.first_name,
            s.last_name,
            c.class_name
        FROM enrollments e
        LEFT JOIN students s
            ON e.student_id = s.student_id
        LEFT JOIN classes c
            ON e.class_id = c.class_id
        ORDER BY e.enrollment_id DESC
    `);

    return rows;
};

// GET: Get enrollment by ID
const getEnrollmentById = async (id) => {
    const [rows] = await db.query(`
        SELECT
            e.enrollment_id,
            e.student_id,
            e.class_id,
            e.enrollment_date,
            e.status,
            s.first_name,
            s.last_name,
            c.class_name
        FROM enrollments e
        LEFT JOIN students s
            ON e.student_id = s.student_id
        LEFT JOIN classes c
            ON e.class_id = c.class_id
        WHERE e.enrollment_id = ?
    `, [id]);

    return rows[0];
};

// POST: Create enrollment
const createEnrollment = async (data) => {
    const {
        student_id,
        class_id,
        enrollment_date,
        status
    } = data;

    const [result] = await db.query(
        `INSERT INTO enrollments
        (student_id, class_id, enrollment_date, status)
        VALUES (?, ?, ?, ?)`,
        [
            student_id,
            class_id,
            enrollment_date,
            status || 'Active'
        ]
    );

    return result;
};

// PUT: Update enrollment
const updateEnrollment = async (id, data) => {
    const {
        student_id,
        class_id,
        enrollment_date,
        status
    } = data;

    const [result] = await db.query(
        `UPDATE enrollments
        SET student_id = ?,
            class_id = ?,
            enrollment_date = ?,
            status = ?
        WHERE enrollment_id = ?`,
        [
            student_id,
            class_id,
            enrollment_date,
            status,
            id
        ]
    );

    return result;
};

// DELETE: Delete enrollment
const deleteEnrollment = async (id) => {
    const [result] = await db.query(
        'DELETE FROM enrollments WHERE enrollment_id = ?',
        [id]
    );

    return result;
};

module.exports = {
    getAllEnrollments,
    getEnrollmentById,
    createEnrollment,
    updateEnrollment,
    deleteEnrollment
};
