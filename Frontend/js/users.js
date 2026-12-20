
// // /* ================================
// //    LOAD ALL USERS
// // ================================ */

// // async function loadUsers() {
// //     try {
// //         const result = await apiRequest("/admin/users");

// //         console.log("Users API Success:", result);

// //         const usersTable = document.getElementById("usersTable");

// //         if (!usersTable) return;

// //         usersTable.innerHTML = "";

// //         result.data.forEach(user => {
// //             const row = document.createElement("tr");

// //             const values = [
// //                 user.user_id,
// //                 user.username,
// //                 user.email,
// //                 user.role,
// //                 user.created_at
// //                     ? new Date(user.created_at).toLocaleDateString()
// //                     : ""
// //             ];

// //             values.forEach(value => {
// //                 const cell = document.createElement("td");
// //                 cell.textContent = value ?? "";
// //                 row.appendChild(cell);
// //             });

// //             usersTable.appendChild(row);
// //         });

// //     } catch (error) {
// //         console.error("Load Users Error:", error);
// //         alert("Cannot load users. Please login again.");
// //     }
// // }


// /* ================================
//    CHECK ADMIN ACCESS
// ================================ */

// async function checkUsersAdminAccess() {
//     const token = localStorage.getItem("token");

//     if (!token) {
//         window.location.href = "login.html";
//         return false;
//     }

//     try {
//         const result = await apiRequest("/auth/me");

//         if (!result.success || result.user?.role !== "admin") {
//             localStorage.removeItem("token");
//             window.location.href = "login.html";
//             return false;
//         }

//         console.log("Users Admin Access Granted");

//         return true;

//     } catch (error) {
//         console.error("Users Access Error:", error);

//         localStorage.removeItem("token");
//         window.location.href = "login.html";

//         return false;
//     }
// }


// /* LOAD ALL USERS */
// async function loadUsers() {
//     try {
//         const result = await apiRequest("/admin/users");

//         console.log("Users API Success:", result);

//         const usersTable = document.getElementById("usersTable");

//         if (!usersTable) return;

//         usersTable.innerHTML = "";

//         result.data.forEach(user => {
//             const row = document.createElement("tr");

//             row.innerHTML = `
//                 <td>${user.user_id}</td>
//                 <td>${user.username}</td>
//                 <td>${user.email}</td>
//                 <td>${user.role}</td>
//                 <td>${user.created_at
//                     ? new Date(user.created_at).toLocaleDateString()
//                     : ""}</td>
//                 <td>
//                     <button onclick="changeUserRole(${user.user_id}, '${user.role}')">
//                         Change Role
//                     </button>
//                 </td>
//             `;

//             usersTable.appendChild(row);
//         });

//     } catch (error) {
//         console.error("Load Users Error:", error);
//         alert("Cannot load users. Please login again.");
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
//    RUN
// ================================ */

// // document.addEventListener("DOMContentLoaded", () => {
// //     loadUsers();
// // });

// document.addEventListener("DOMContentLoaded", async () => {

//     const isAdmin = await checkUsersAdminAccess();

//     if (isAdmin) {
//         await loadUsers();
//     }

// });

// /* CHANGE USER ROLE */
// async function changeUserRole(userId, currentRole) {

//     // Prevent changing own role
//     const confirmChange = confirm(
//         `Are you sure you want to change this user's role?`
//     );

//     if (!confirmChange) return;

//     // Choose New Role
//     const newRole = currentRole === "student"
//         ? "admin"
//         : "student";

//     try {
//         const result = await apiRequest(
//             `/admin/users/${userId}/role`,
//             {
//                 method: "PUT",
//                 body: JSON.stringify({
//                     role: newRole
//                 })
//             }
//         );

//         alert(result.message);

//         // Reload Users Table
//         await loadUsers();

//     } catch (error) {
//         console.error("Change Role Error:", error);
//         alert(error.message);
//     }
// }
































// /* ================================
//    LOAD ALL USERS
// ================================ */

// async function loadUsers() {
//     try {
//         const result = await apiRequest("/admin/users");

//         console.log("Users API Success:", result);

//         const usersTable = document.getElementById("usersTable");

//         if (!usersTable) return;

//         usersTable.innerHTML = "";

//         result.data.forEach(user => {
//             const row = document.createElement("tr");

//             const values = [
//                 user.user_id,
//                 user.username,
//                 user.email,
//                 user.role,
//                 user.created_at
//                     ? new Date(user.created_at).toLocaleDateString()
//                     : ""
//             ];

//             values.forEach(value => {
//                 const cell = document.createElement("td");
//                 cell.textContent = value ?? "";
//                 row.appendChild(cell);
//             });

//             usersTable.appendChild(row);
//         });

//     } catch (error) {
//         console.error("Load Users Error:", error);
//         alert("Cannot load users. Please login again.");
//     }
// }


/* ================================
   CHECK ADMIN ACCESS
================================ */

async function checkUsersAdminAccess() {
    const token = localStorage.getItem("token");

    if (!token) {
        window.location.href = "login.html";
        return false;
    }

    try {
        const result = await apiRequest("/auth/me");

        if (!result.success || result.user?.role !== "admin") {
            localStorage.removeItem("token");
            window.location.href = "login.html";
            return false;
        }

        console.log("Users Admin Access Granted");

        return true;

    } catch (error) {
        console.error("Users Access Error:", error);

        localStorage.removeItem("token");
        window.location.href = "login.html";

        return false;
    }
}


/* LOAD ALL USERS */
async function loadUsers() {
    try {
        const result = await apiRequest("/admin/users");

        console.log("Users API Success:", result);

        const usersTable = document.getElementById("usersTable");

        if (!usersTable) return;

        usersTable.innerHTML = "";

        result.data.forEach(user => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${user.user_id}</td>
                <td>${user.username}</td>
                <td>${user.email}</td>
                <td>${user.role}</td>
                <td>${user.created_at
                    ? new Date(user.created_at).toLocaleDateString()
                    : ""}</td>
                <td>
                    <button onclick="changeUserRole(${user.user_id}, '${user.role}')">
                        Change Role
                    </button>
                </td>
            `;

            usersTable.appendChild(row);
        });

    } catch (error) {
        console.error("Load Users Error:", error);
        alert("Cannot load users. Please login again.");
    }
}


/* ================================
   ADMIN LOGOUT
================================ */

const adminLogout = document.getElementById("adminLogout");

if (adminLogout) {
    adminLogout.addEventListener("click", function () {
        localStorage.removeItem("token");
        window.location.href = "login.html";
    });
}

/* ================================
   RUN
================================ */

// document.addEventListener("DOMContentLoaded", () => {
//     loadUsers();
// });

document.addEventListener("DOMContentLoaded", async () => {

    const isAdmin = await checkUsersAdminAccess();

    if (isAdmin) {
        await loadUsers();
    }

});

/* CHANGE USER ROLE */
async function changeUserRole(userId, currentRole) {

    // Prevent changing own role
    const confirmChange = confirm(
        `Are you sure you want to change this user's role?`
    );

    if (!confirmChange) return;

    // Choose New Role
    const newRole = currentRole === "student"
        ? "admin"
        : "student";

    try {
        const result = await apiRequest(
            `/admin/users/${userId}/role`,
            {
                method: "PUT",
                body: JSON.stringify({
                    role: newRole
                })
            }
        );

        alert(result.message);

        // Reload Users Table
        await loadUsers();

    } catch (error) {
        console.error("Change Role Error:", error);
        alert(error.message);
    }
}


