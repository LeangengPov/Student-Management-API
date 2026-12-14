
const db = require('../config/database');

// Get all attendance
exports.getAllAttendance = async () => {
    const [rows] = await db.query(`
        SELECT
            a.*,
            e.student_id,
            e.class_id
        FROM attendance a
        LEFT JOIN enrollments e
        ON a.enrollment_id = e.enrollment_id
        ORDER BY a.attendance_id DESC
    `);

    return rows;
};

// Get attendance by ID
exports.getAttendanceById = async (id) => {
    const [rows] = await db.query(
        'SELECT * FROM attendance WHERE attendance_id = ?',
        [id]
    );

    return rows[0];
};

// Create attendance
exports.createAttendance = async (data) => {
    const {
        enrollment_id,
        attendance_date,
        status,
        remarks
    } = data;

    const [result] = await db.query(
        `INSERT INTO attendance
        (enrollment_id, attendance_date, status, remarks)
        VALUES (?, ?, ?, ?)`,
        [enrollment_id, attendance_date, status, remarks]
    );

    return result.insertId;
};

// Update attendance
exports.updateAttendance = async (id, data) => {
    const {
        enrollment_id,
        attendance_date,
        status,
        remarks
    } = data;

    const [result] = await db.query(
        `UPDATE attendance
        SET enrollment_id = ?,
            attendance_date = ?,
            status = ?,
            remarks = ?
        WHERE attendance_id = ?`,
        [enrollment_id, attendance_date, status, remarks, id]
    );

    return result.affectedRows;
};

// Delete attendance
exports.deleteAttendance = async (id) => {
    const [result] = await db.query(
        'DELETE FROM attendance WHERE attendance_id = ?',
        [id]
    );

    return result.affectedRows;
};
