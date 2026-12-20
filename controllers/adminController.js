
const db = require('../config/database');

// Get Dashboard Statistics
const getDashboardStats = async (req, res) => {
    try {
        const tables = [
            'students',
            'teachers',
            'courses',
            'classes',
            'enrollments',
            'attendance',
            'users'
        ];

        const stats = {};

        for (const table of tables) {
            const [rows] = await db.query(
                `SELECT COUNT(*) AS total FROM ${table}`
            );

            stats[table] = rows[0].total;
        }

        res.status(200).json({
            success: true,
            message: 'Dashboard statistics retrieved successfully',
            data: stats
        });

    } catch (error) {
        console.error('Dashboard Stats Error:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to retrieve dashboard statistics'
        });
    }
};

// Get All Users
const getAllUsers = async (req, res) => {
    try {
        const [users] = await db.query(`
            SELECT user_id, username, email, role, created_at
            FROM users
            ORDER BY user_id DESC
        `);

        res.status(200).json({
            success: true,
            message: 'Users retrieved successfully',
            data: users
        });

    } catch (error) {
        console.error('Get Users Error:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to retrieve users'
        });
    }
};

// Update User Role
const updateUserRole = async (req, res) => {
    try {
        const { id } = req.params;
        const { role } = req.body;

        const allowedRoles = ['admin', 'student'];

        if (!allowedRoles.includes(role)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid user role'
            });
        }

        // Prevent Admin from changing their own role
        if (Number(id) === Number(req.user.userId)) {
            return res.status(403).json({
                success: false,
                message: 'You cannot change your own role'
            });
        }

        const [result] = await db.query(
            'UPDATE users SET role = ? WHERE user_id = ?',
            [role, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'User role updated successfully'
        });

    } catch (error) {
        console.error('Update User Role Error:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to update user role'
        });
    }
};

// Export Functions
module.exports = {
    getDashboardStats,
    getAllUsers,
    updateUserRole
};
