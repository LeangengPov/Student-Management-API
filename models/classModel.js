
const db = require('../config/database');

// 1. Get All Classes
const getAllClasses = async () => {
    const [rows] = await db.query(`
        SELECT
            c.class_id,
            c.class_name,
            c.teacher_id,
            c.course_id,
            c.room,
            c.created_at,
            t.first_name,
            t.last_name,
            co.course_name
        FROM classes c
        LEFT JOIN teachers t
            ON c.teacher_id = t.teacher_id
        LEFT JOIN courses co
            ON c.course_id = co.course_id
        ORDER BY c.class_id DESC
    `);

    return rows;
};

// 2. Get Class By ID
const getClassById = async (id) => {
    const [rows] = await db.query(`
        SELECT
            c.class_id,
            c.class_name,
            c.teacher_id,
            c.course_id,
            c.room,
            c.created_at,
            t.first_name,
            t.last_name,
            co.course_name
        FROM classes c
        LEFT JOIN teachers t
            ON c.teacher_id = t.teacher_id
        LEFT JOIN courses co
            ON c.course_id = co.course_id
        WHERE c.class_id = ?
    `, [id]);

    return rows[0];
};

// 3. Create Class
const createClass = async (data) => {
    const {
        class_name,
        teacher_id,
        course_id,
        room
    } = data;

    const [result] = await db.query(
        `INSERT INTO classes
        (class_name, teacher_id, course_id, room)
        VALUES (?, ?, ?, ?)`,
        [
            class_name,
            teacher_id,
            course_id,
            room || null
        ]
    );

    return result.insertId;
};

// 4. Update Class
const updateClass = async (id, data) => {
    const {
        class_name,
        teacher_id,
        course_id,
        room
    } = data;

    const [result] = await db.query(
        `UPDATE classes SET
            class_name = ?,
            teacher_id = ?,
            course_id = ?,
            room = ?
        WHERE class_id = ?`,
        [
            class_name,
            teacher_id,
            course_id,
            room || null,
            id
        ]
    );

    return result.affectedRows;
};

// 5. Delete Class
const deleteClass = async (id) => {
    const [result] = await db.query(
        'DELETE FROM classes WHERE class_id = ?',
        [id]
    );

    return result.affectedRows;
};

// Export Functions
module.exports = {
    getAllClasses,
    getClassById,
    createClass,
    updateClass,
    deleteClass
};
