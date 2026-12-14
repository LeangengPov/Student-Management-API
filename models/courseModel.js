
const db = require('../config/database');

// 1. Get All Courses
const getAllCourses = async () => {
    const [rows] = await db.query(
        'SELECT * FROM courses ORDER BY course_id DESC'
    );
    return rows;
};

// 2. Get Course By ID
const getCourseById = async (id) => {
    const [rows] = await db.query(
        'SELECT * FROM courses WHERE course_id = ?',
        [id]
    );
    return rows[0];
};

// 3. Create Course
const createCourse = async (data) => {
    const {
        course_name,
        course_code,
        description
    } = data;

    const [result] = await db.query(
        `INSERT INTO courses
        (course_name, course_code, description)
        VALUES (?, ?, ?)`,
        [
            course_name,
            course_code,
            description || null
        ]
    );

    return result.insertId;
};

// 4. Update Course
const updateCourse = async (id, data) => {
    const {
        course_name,
        course_code,
        description
    } = data;

    const [result] = await db.query(
        `UPDATE courses SET
        course_name = ?,
        course_code = ?,
        description = ?
        WHERE course_id = ?`,
        [
            course_name,
            course_code,
            description || null,
            id
        ]
    );

    return result.affectedRows;
};

// 5. Delete Course
const deleteCourse = async (id) => {
    const [result] = await db.query(
        'DELETE FROM courses WHERE course_id = ?',
        [id]
    );

    return result.affectedRows;
};

// Export Functions
module.exports = {
    getAllCourses,
    getCourseById,
    createCourse,
    updateCourse,
    deleteCourse
};
