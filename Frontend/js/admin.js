
// /* ================================
//    CHECK ADMIN AUTHENTICATION
// ================================ */

// async function checkAdminAccess() {
//     const token = localStorage.getItem("token");

//     // Check Token
//     if (!token) {
//         window.location.href = "login.html";
//         return false;
//     }

//     try {
//         // Verify Current User
//         const result = await apiRequest("/auth/me");

//         if (!result.success || result.user?.role !== "admin") {
//             localStorage.removeItem("token");
//             window.location.href = "login.html";
//             return false;
//         }

//         console.log("Admin Access Granted:", result.user);

//         return true;

//     } catch (error) {
//         console.error("Admin Access Error:", error);

//         localStorage.removeItem("token");
//         window.location.href = "login.html";

//         return false;
//     }
// }


// /* ================================
//    LOAD ADMIN DASHBOARD
// ================================ */

// async function loadAdminDashboard() {
//     try {
//         const result = await apiRequest("/admin/dashboard");

//         console.log("Admin Dashboard API Success:", result);

//         const stats = result.data;

//         document.getElementById("totalStudents").textContent =
//             stats.students ?? 0;

//         document.getElementById("totalTeachers").textContent =
//             stats.teachers ?? 0;

//         document.getElementById("totalCourses").textContent =
//             stats.courses ?? 0;

//         document.getElementById("totalClasses").textContent =
//             stats.classes ?? 0;

//         document.getElementById("totalEnrollments").textContent =
//             stats.enrollments ?? 0;

//         document.getElementById("totalAttendance").textContent =
//             stats.attendance ?? 0;

//         document.getElementById("totalUsers").textContent =
//             stats.users ?? 0;

//     } catch (error) {
//         console.error("Cannot load Admin Dashboard:", error);
//     }
// }


// /* ================================
//    ADMIN LOGOUT
// ================================ */

// const adminLogout = document.getElementById("adminLogout");

// if (adminLogout) {
//     adminLogout.addEventListener("click", function () {
//         localStorage.removeItem("token");
//         window.location.href = "login.html";
//     });
// }


// /* ================================
//    RUN ADMIN PAGE
// ================================ */

// document.addEventListener("DOMContentLoaded", async () => {
//     const isAdmin = await checkAdminAccess();

//     if (isAdmin) {
//         await loadAdminDashboard();
//     }
// });












/* ================================
   CHECK ADMIN AUTHENTICATION
================================ */

async function checkAdminAccess() {
    const token = localStorage.getItem("token");

    // Check Token
    if (!token) {
        window.location.href = "login.html";
        return false;
    }

    try {
        // Verify Current User
        const result = await apiRequest("/auth/me");

        if (!result.success || result.user?.role !== "admin") {
            localStorage.removeItem("token");
            window.location.href = "login.html";
            return false;
        }

        console.log("Admin Access Granted:", result.user);

        return true;

    } catch (error) {
        console.error("Admin Access Error:", error);

        localStorage.removeItem("token");
        window.location.href = "login.html";

        return false;
    }
}


/* ================================
   LOAD ADMIN DASHBOARD
================================ */

async function loadAdminDashboard() {
    try {
        const result = await apiRequest("/admin/dashboard");

        console.log("Admin Dashboard API Success:", result);

        const stats = result.data;

        document.getElementById("totalStudents").textContent =
            stats.students ?? 0;

        document.getElementById("totalTeachers").textContent =
            stats.teachers ?? 0;

        document.getElementById("totalCourses").textContent =
            stats.courses ?? 0;

        document.getElementById("totalClasses").textContent =
            stats.classes ?? 0;

        document.getElementById("totalEnrollments").textContent =
            stats.enrollments ?? 0;

        document.getElementById("totalAttendance").textContent =
            stats.attendance ?? 0;

        document.getElementById("totalUsers").textContent =
            stats.users ?? 0;

    } catch (error) {
        console.error("Cannot load Admin Dashboard:", error);
    }
}


/* ================================
   ADMIN LOGOUT
================================ */


document.addEventListener("DOMContentLoaded", function () {

    const adminLogout = document.getElementById("adminLogout");

    console.log("Admin Logout:", adminLogout);

    if (adminLogout) {

        adminLogout.addEventListener("click", function () {

            const confirmLogout = confirm("Are you sure you want to logout?");

            if (confirmLogout) {

                localStorage.removeItem("token");
                localStorage.removeItem("user");

                window.location.href = "login.html";
            }

        });

    } else {
        console.error("Logout button not found!");
    }

});






/* ================================
   RUN ADMIN PAGE
================================ */

document.addEventListener("DOMContentLoaded", async () => {
    const isAdmin = await checkAdminAccess();

    if (isAdmin) {
        await loadAdminDashboard();
    }
});
