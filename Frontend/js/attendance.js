

// // ======================================
// // 1. Load All Attendance
// // ======================================

// async function loadAttendance() {
//     try {

//         const result = await apiRequest("/attendance");

//         const attendanceTable =
//             document.getElementById("attendanceTable");

//         attendanceTable.innerHTML = "";

//         result.data.forEach(attendance => {

//             const row = document.createElement("tr");

//             const values = [
//                 attendance.attendance_id,
//                 attendance.enrollment_id,
//                 attendance.attendance_date
//                     ? String(attendance.attendance_date).slice(0, 10)
//                     : "",
//                 attendance.status,
//                 attendance.remarks || ""
//             ];

//             values.forEach(value => {

//                 const cell = document.createElement("td");

//                 cell.textContent = value ?? "";

//                 row.appendChild(cell);

//             });

//             // Action Column
//             // const actionCell = document.createElement("td");

//             // actionCell.textContent = "Actions";

//             // row.appendChild(actionCell);

// const actionCell = document.createElement("td");

// // Edit Button
// const editBtn = document.createElement("button");

// editBtn.textContent = "Edit";
// editBtn.type = "button";

// editBtn.addEventListener("click", () => {
//     editAttendance(attendance.attendance_id);
// });

// actionCell.appendChild(editBtn);



// // Delete Button
// const deleteBtn = document.createElement("button");

// deleteBtn.textContent = "Delete";
// deleteBtn.type = "button";

// deleteBtn.addEventListener("click", () => {
//     deleteAttendance(attendance.attendance_id);
// });

// actionCell.appendChild(deleteBtn);


// row.appendChild(actionCell);


//             attendanceTable.appendChild(row);

//         });

//         console.log("Attendance loaded successfully!");

//     } catch (error) {

//         console.error("Cannot load attendance:", error);

//     }
// }


// // ======================================
// // 2. Load Enrollments Dropdown
// // ======================================

// async function loadEnrollmentsDropdown() {
//     try {

//         const result = await apiRequest("/enrollments");

//         const enrollmentSelect =
//             document.getElementById("attendanceEnrollment");

//         enrollmentSelect.innerHTML =
//             '<option value="">Select Enrollment</option>';

//         result.data.forEach(enrollment => {

//             const option = document.createElement("option");

//             option.value = enrollment.enrollment_id;

//             option.textContent =
//                 `ID: ${enrollment.enrollment_id} - ${enrollment.first_name || ""} ${enrollment.last_name || ""} - ${enrollment.class_name || ""}`;

//             enrollmentSelect.appendChild(option);

//         });

//         console.log("Enrollments dropdown loaded successfully!");

//     } catch (error) {

//         console.error("Cannot load enrollments:", error);

//     }
// }


// // ======================================
// // 3. Run Functions
// // ======================================

// loadAttendance();

// loadEnrollmentsDropdown();

// // ======================================
// // 4. Open Add Attendance Form
// // ======================================

// document.getElementById("addAttendanceBtn").addEventListener("click", () => {

//     const form = document.getElementById("attendanceForm");

//     form.reset();

//     delete form.dataset.attendanceId;

//     document.getElementById("attendanceFormTitle").textContent =
//         "Add New Attendance";

//     document.getElementById("attendanceFormContainer").style.display =
//         "block";

// });


// // ======================================
// // 5. Cancel Attendance Form
// // ======================================

// document.getElementById("cancelAttendanceBtn").addEventListener("click", () => {

//     const form = document.getElementById("attendanceForm");

//     form.reset();

//     delete form.dataset.attendanceId;

//     document.getElementById("attendanceFormContainer").style.display =
//         "none";

// });


//  // ======================================
//  // 6. Add / Update Attendance
//  // ======================================

// document.getElementById("attendanceForm").addEventListener("submit", async (event) => {

//     event.preventDefault();

//     const form = document.getElementById("attendanceForm");

//     const attendanceId = form.dataset.attendanceId;

//     const attendanceData = {
//         enrollment_id: document.getElementById("attendanceEnrollment").value,
//         attendance_date: document.getElementById("attendanceDate").value,
//         status: document.getElementById("attendanceStatus").value,
//         remarks: document.getElementById("attendanceRemarks").value
//     };

//     try {

//         if (attendanceId) {

//             // UPDATE Attendance
//             await apiRequest(`/attendance/${attendanceId}`, {
//                 method: "PUT",
//                 body: JSON.stringify(attendanceData)
//             });

//             alert("Attendance updated successfully!");

//         } else {

//             // ADD Attendance
//             await apiRequest("/attendance", {
//                 method: "POST",
//                 body: JSON.stringify(attendanceData)
//             });

//             alert("Attendance added successfully!");

//         }

//         form.reset();

//         delete form.dataset.attendanceId;

//         document.getElementById("attendanceFormContainer").style.display =
//             "none";

//         await loadAttendance();

//     } catch (error) {

//         console.error("Save Attendance Error:", error);

//         alert("Failed to save attendance. Please check the data.");

//     }

// });



//  // ======================================
//  // 7. Edit Attendance - Get By ID
//  // ======================================

// async function editAttendance(id) {

//     try {

//         const result = await apiRequest(`/attendance/${id}`);

//         const attendance = result.data;

//         document.getElementById("attendanceFormTitle").textContent =
//             "Edit Attendance";

//         document.getElementById("attendanceEnrollment").value =
//             attendance.enrollment_id;

//         document.getElementById("attendanceDate").value =
//             attendance.attendance_date
//                 ? String(attendance.attendance_date).slice(0, 10)
//                 : "";

//         document.getElementById("attendanceStatus").value =
//             attendance.status;

//         document.getElementById("attendanceRemarks").value =
//             attendance.remarks || "";

//         document.getElementById("attendanceFormContainer").style.display =
//             "block";

//         document.getElementById("attendanceForm").dataset.attendanceId = id;

//     } catch (error) {

//         console.error("Edit Attendance Error:", error);

//         alert("Cannot load attendance information.");

//     }
// }


// // ======================================
// // 8. Delete Attendance
// // ======================================

// async function deleteAttendance(id) {

//     const confirmDelete = confirm(
//         "Are you sure you want to delete this attendance?"
//     );

//     if (!confirmDelete) {
//         return;
//     }

//     try {

//         await apiRequest(`/attendance/${id}`, {
//             method: "DELETE"
//         });

//         alert("Attendance deleted successfully!");

//         await loadAttendance();

//     } catch (error) {

//         console.error("Delete Attendance Error:", error);

//         alert("Failed to delete attendance.");

//     }
// }


// // ======================================
// // 9. Search Attendance
// // ======================================

// document.getElementById("searchAttendance")
//     .addEventListener("input", function () {

//         const searchValue = this.value.toLowerCase();

//         const rows = document.querySelectorAll(
//             "#attendanceTable tr"
//         );

//         rows.forEach(row => {

//             const rowText = row.textContent.toLowerCase();

//             if (rowText.includes(searchValue)) {
//                 row.style.display = "";
//             } else {
//                 row.style.display = "none";
//             }

//         });

//     });

//     // ======================================
// // 10. Filter Attendance by Date & Status
// // ======================================

// function filterAttendance() {
//     const dateValue = document.getElementById(
//         "filterAttendanceDate"
//     ).value;

//     const statusValue = document.getElementById(
//         "filterAttendanceStatus"
//     ).value.toLowerCase();

//     const rows = document.querySelectorAll(
//         "#attendanceTable tr"
//     );

//     rows.forEach(row => {
//         const cells = row.querySelectorAll("td");

//         const attendanceDate = cells[2]?.textContent.trim();
//         const attendanceStatus = cells[3]?.textContent
//             .trim()
//             .toLowerCase();

//         const matchDate =
//             !dateValue || attendanceDate === dateValue;

//         const matchStatus =
//             !statusValue || attendanceStatus === statusValue;

//         row.style.display =
//             matchDate && matchStatus ? "" : "none";
//     });
// }

// // Date Filter Event
// document.getElementById("filterAttendanceDate")
//     .addEventListener("change", filterAttendance);

// // Status Filter Event
// document.getElementById("filterAttendanceStatus")
//     .addEventListener("change", filterAttendance);

// // ======================================
// // 12. Reset Attendance Filters
// // ======================================

// document.getElementById("resetAttendanceFilter")
//     .addEventListener("click", function () {

//         // Clear Date Filter
//         document.getElementById(
//             "filterAttendanceDate"
//         ).value = "";

//         // Clear Status Filter
//         document.getElementById(
//             "filterAttendanceStatus"
//         ).value = "";

//         // Show All Attendance
//         filterAttendance();

//         console.log("Attendance filters reset successfully!");
//     });


















// ======================================
// 1. Load All Attendance
// ======================================

async function loadAttendance() {
    try {

        const result = await apiRequest("/attendance");

        const attendanceTable =
            document.getElementById("attendanceTable");

        attendanceTable.innerHTML = "";

        result.data.forEach(attendance => {

            const row = document.createElement("tr");

            const values = [
                attendance.attendance_id,
                attendance.enrollment_id,
                attendance.attendance_date
                    ? String(attendance.attendance_date).slice(0, 10)
                    : "",
                attendance.status,
                attendance.remarks || ""
            ];

            values.forEach(value => {

                const cell = document.createElement("td");

                cell.textContent = value ?? "";

                row.appendChild(cell);

            });

            // Action Column
            // const actionCell = document.createElement("td");

            // actionCell.textContent = "Actions";

            // row.appendChild(actionCell);

const actionCell = document.createElement("td");

// Edit Button
const editBtn = document.createElement("button");

editBtn.textContent = "Edit";
editBtn.type = "button";

editBtn.addEventListener("click", () => {
    editAttendance(attendance.attendance_id);
});

actionCell.appendChild(editBtn);



// Delete Button
const deleteBtn = document.createElement("button");

deleteBtn.textContent = "Delete";
deleteBtn.type = "button";

deleteBtn.addEventListener("click", () => {
    deleteAttendance(attendance.attendance_id);
});

actionCell.appendChild(deleteBtn);


row.appendChild(actionCell);


            attendanceTable.appendChild(row);

        });

        console.log("Attendance loaded successfully!");

    } catch (error) {

        console.error("Cannot load attendance:", error);

    }
}


// ======================================
// 2. Load Enrollments Dropdown
// ======================================

async function loadEnrollmentsDropdown() {
    try {

        const result = await apiRequest("/enrollments");

        const enrollmentSelect =
            document.getElementById("attendanceEnrollment");

        enrollmentSelect.innerHTML =
            '<option value="">Select Enrollment</option>';

        result.data.forEach(enrollment => {

            const option = document.createElement("option");

            option.value = enrollment.enrollment_id;

            option.textContent =
                `ID: ${enrollment.enrollment_id} - ${enrollment.first_name || ""} ${enrollment.last_name || ""} - ${enrollment.class_name || ""}`;

            enrollmentSelect.appendChild(option);

        });

        console.log("Enrollments dropdown loaded successfully!");

    } catch (error) {

        console.error("Cannot load enrollments:", error);

    }
}


// ======================================
// 3. Run Functions
// ======================================

loadAttendance();

loadEnrollmentsDropdown();

// ======================================
// 4. Open Add Attendance Form
// ======================================

document.getElementById("addAttendanceBtn").addEventListener("click", () => {

    const form = document.getElementById("attendanceForm");

    form.reset();

    delete form.dataset.attendanceId;

    document.getElementById("attendanceFormTitle").textContent =
        "Add New Attendance";

    document.getElementById("attendanceFormContainer").style.display =
        "block";

});


// ======================================
// 5. Cancel Attendance Form
// ======================================

document.getElementById("cancelAttendanceBtn").addEventListener("click", () => {

    const form = document.getElementById("attendanceForm");

    form.reset();

    delete form.dataset.attendanceId;

    document.getElementById("attendanceFormContainer").style.display =
        "none";

});


 // ======================================
 // 6. Add / Update Attendance
 // ======================================

document.getElementById("attendanceForm").addEventListener("submit", async (event) => {

    event.preventDefault();

    const form = document.getElementById("attendanceForm");

    const attendanceId = form.dataset.attendanceId;

    const attendanceData = {
        enrollment_id: document.getElementById("attendanceEnrollment").value,
        attendance_date: document.getElementById("attendanceDate").value,
        status: document.getElementById("attendanceStatus").value,
        remarks: document.getElementById("attendanceRemarks").value
    };

    try {

        if (attendanceId) {

            // UPDATE Attendance
            await apiRequest(`/attendance/${attendanceId}`, {
                method: "PUT",
                body: JSON.stringify(attendanceData)
            });

            alert("Attendance updated successfully!");

        } else {

            // ADD Attendance
            await apiRequest("/attendance", {
                method: "POST",
                body: JSON.stringify(attendanceData)
            });

            alert("Attendance added successfully!");

        }

        form.reset();

        delete form.dataset.attendanceId;

        document.getElementById("attendanceFormContainer").style.display =
            "none";

        await loadAttendance();

    } catch (error) {

        console.error("Save Attendance Error:", error);

        alert("Failed to save attendance. Please check the data.");

    }

});



 // ======================================
 // 7. Edit Attendance - Get By ID
 // ======================================

async function editAttendance(id) {

    try {

        const result = await apiRequest(`/attendance/${id}`);

        const attendance = result.data;

        document.getElementById("attendanceFormTitle").textContent =
            "Edit Attendance";

        document.getElementById("attendanceEnrollment").value =
            attendance.enrollment_id;

        document.getElementById("attendanceDate").value =
            attendance.attendance_date
                ? String(attendance.attendance_date).slice(0, 10)
                : "";

        document.getElementById("attendanceStatus").value =
            attendance.status;

        document.getElementById("attendanceRemarks").value =
            attendance.remarks || "";

        document.getElementById("attendanceFormContainer").style.display =
            "block";

        document.getElementById("attendanceForm").dataset.attendanceId = id;

    } catch (error) {

        console.error("Edit Attendance Error:", error);

        alert("Cannot load attendance information.");

    }
}


// ======================================
// 8. Delete Attendance
// ======================================

async function deleteAttendance(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this attendance?"
    );

    if (!confirmDelete) {
        return;
    }

    try {

        await apiRequest(`/attendance/${id}`, {
            method: "DELETE"
        });

        alert("Attendance deleted successfully!");

        await loadAttendance();

    } catch (error) {

        console.error("Delete Attendance Error:", error);

        alert("Failed to delete attendance.");

    }
}


// ======================================
// 9. Search Attendance
// ======================================

document.getElementById("searchAttendance")
    .addEventListener("input", function () {

        const searchValue = this.value.toLowerCase();

        const rows = document.querySelectorAll(
            "#attendanceTable tr"
        );

        rows.forEach(row => {

            const rowText = row.textContent.toLowerCase();

            if (rowText.includes(searchValue)) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }

        });

    });

    // ======================================
// 10. Filter Attendance by Date & Status
// ======================================

function filterAttendance() {
    const dateValue = document.getElementById(
        "filterAttendanceDate"
    ).value;

    const statusValue = document.getElementById(
        "filterAttendanceStatus"
    ).value.toLowerCase();

    const rows = document.querySelectorAll(
        "#attendanceTable tr"
    );

    rows.forEach(row => {
        const cells = row.querySelectorAll("td");

        const attendanceDate = cells[2]?.textContent.trim();
        const attendanceStatus = cells[3]?.textContent
            .trim()
            .toLowerCase();

        const matchDate =
            !dateValue || attendanceDate === dateValue;

        const matchStatus =
            !statusValue || attendanceStatus === statusValue;

        row.style.display =
            matchDate && matchStatus ? "" : "none";
    });
}

// Date Filter Event
document.getElementById("filterAttendanceDate")
    .addEventListener("change", filterAttendance);

// Status Filter Event
document.getElementById("filterAttendanceStatus")
    .addEventListener("change", filterAttendance);

// ======================================
// 12. Reset Attendance Filters
// ======================================

document.getElementById("resetAttendanceFilter")
    .addEventListener("click", function () {

        // Clear Date Filter
        document.getElementById(
            "filterAttendanceDate"
        ).value = "";

        // Clear Status Filter
        document.getElementById(
            "filterAttendanceStatus"
        ).value = "";

        // Show All Attendance
        filterAttendance();

        console.log("Attendance filters reset successfully!");
    });