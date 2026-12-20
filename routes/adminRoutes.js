
const express = require('express');
const router = express.Router();

const adminController = require('../controllers/adminController');

const {
    authMiddleware,
    authorizeRoles
} = require('../middleware/authMiddleware');

// Admin Dashboard Statistics
router.get(
    '/dashboard',
    authMiddleware,
    authorizeRoles('admin'),
    adminController.getDashboardStats
);

// Get All Users
router.get(
    '/users',
    authMiddleware,
    authorizeRoles('admin'),
    adminController.getAllUsers
);

module.exports = router;

// Update User Role
router.put(
    '/users/:id/role',
    authMiddleware,
    authorizeRoles('admin'),
    adminController.updateUserRole
);