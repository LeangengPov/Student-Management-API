
// // ======================================
// // 1. Load All Enrollments
// // ======================================

// async function loadEnrollments() {
//     try {

//         const result = await apiRequest("/enrollments");

//         const enrollmentsTable =
//             document.getElementById("enrollmentsTable");

//         enrollmentsTable.innerHTML = "";

//         result.data.forEach(enrollment => {

//             const row = document.createElement("tr");

//             const studentName = enrollment.first_name
//                 ? `${enrollment.first_name} ${enrollment.last_name || ""}`
//                 : "Unknown Student";

//             const className = enrollment.class_name || "Unknown Class";

//             const values = [
//                 enrollment.enrollment_id,
//                 studentName,
//                 className,
//                 enrollment.enrollment_date,
//                 enrollment.status
//             ];

//             values.forEach(value => {

//                 const cell = document.createElement("td");

//                 cell.textContent = value ?? "";

//                 row.appendChild(cell);

//             });

//             // const actionCell = document.createElement("td");

//             // actionCell.textContent = "Actions";

//             // row.appendChild(actionCell);


// // const actionCell = document.createElement("td");

// // // Edit Button
// // const editBtn = document.createElement("button");

// // editBtn.textContent = "Edit";
// // editBtn.type = "button";

// // editBtn.addEventListener("click", () => {
// //     editEnrollment(enrollment.enrollment_id);
// // });

// // actionCell.appendChild(editBtn);

// // row.appendChild(actionCell);
// const actionCell = document.createElement("td");

// // Edit Button
// const editBtn = document.createElement("button");

// editBtn.textContent = "Edit";
// editBtn.type = "button";

// editBtn.addEventListener("click", () => {
//     editEnrollment(enrollment.enrollment_id);
// });

// actionCell.appendChild(editBtn);


// // Delete Button
// const deleteBtn = document.createElement("button");

// deleteBtn.textContent = "Delete";
// deleteBtn.type = "button";

// deleteBtn.addEventListener("click", () => {
//     deleteEnrollment(enrollment.enrollment_id);
// });

// actionCell.appendChild(deleteBtn);

// // Add Action Cell to Row
// row.appendChild(actionCell);

//             enrollmentsTable.appendChild(row);

//         });

//         console.log("Enrollments loaded successfully!");

//     } catch (error) {

//         console.error("Cannot load enrollments:", error);

//     }
// }



// // ======================================
// // 2. Load Students Dropdown
// // ======================================

// async function loadStudentsDropdown() {
//     try {

//         const result = await apiRequest("/students");

//         const studentSelect =
//             document.getElementById("enrollmentStudent");

//         studentSelect.innerHTML =
//             '<option value="">Select Student</option>';

//         result.data.forEach(student => {

//             const option = document.createElement("option");

//             option.value = student.student_id;

//             option.textContent =
//                 `${student.first_name} ${student.last_name}`;

//             studentSelect.appendChild(option);

//         });

//         console.log("Students dropdown loaded!");

//     } catch (error) {

//         console.error("Cannot load students:", error);

//     }
// }


// // ======================================
// // 3. Load Classes Dropdown
// // ======================================

// async function loadClassesDropdown() {
//     try {

//         const result = await apiRequest("/classes");

//         const classSelect =
//             document.getElementById("enrollmentClass");

//         classSelect.innerHTML =
//             '<option value="">Select Class</option>';

//         result.data.forEach(classItem => {

//             const option = document.createElement("option");

//             option.value = classItem.class_id;

//             option.textContent = classItem.class_name;

//             classSelect.appendChild(option);

//         });

//         console.log("Classes dropdown loaded!");

//     } catch (error) {

//         console.error("Cannot load classes:", error);

//     }
// }


// // ======================================
// // 4. Run Functions
// // ======================================

// loadEnrollments();
// loadStudentsDropdown();
// loadClassesDropdown();



// // ======================================
// // 5. Open Add Enrollment Form
// // ======================================

// document.getElementById("addEnrollmentBtn").addEventListener("click", () => {

//     const form = document.getElementById("enrollmentForm");

//     form.reset();

//     delete form.dataset.enrollmentId;

//     document.getElementById("enrollmentFormTitle").textContent =
//         "Add New Enrollment";

//     document.getElementById("enrollmentFormContainer").style.display =
//         "block";

// });


// // ======================================
// // 6. Cancel Enrollment Form
// // ======================================

// document.getElementById("cancelEnrollmentBtn").addEventListener("click", () => {

//     const form = document.getElementById("enrollmentForm");

//     form.reset();

//     delete form.dataset.enrollmentId;

//     document.getElementById("enrollmentFormContainer").style.display =
//         "none";

// });


// // ======================================
// // 7. Add New Enrollment (POST API)
// // ======================================

// document.getElementById("enrollmentForm").addEventListener("submit", async (event) => {
//     event.preventDefault();

//     const form = document.getElementById("enrollmentForm");
//     const enrollmentId = form.dataset.enrollmentId;

//     const enrollmentData = {
//         student_id: document.getElementById("enrollmentStudent").value,
//         class_id: document.getElementById("enrollmentClass").value,
//         enrollment_date: document.getElementById("enrollmentDate").value,
//         status: document.getElementById("enrollmentStatus").value
//     };

//     try {
//         if (enrollmentId) {
//             // UPDATE Enrollment
//             await apiRequest(`/enrollments/${enrollmentId}`, {
//                 method: "PUT",
//                 body: JSON.stringify(enrollmentData)
//             });

//             alert("Enrollment updated successfully!");
//         } else {
//             // ADD Enrollment
//             await apiRequest("/enrollments", {
//                 method: "POST",
//                 body: JSON.stringify(enrollmentData)
//             });

//             alert("Enrollment added successfully!");
//         }

//         form.reset();
//         delete form.dataset.enrollmentId;

//         document.getElementById("enrollmentFormContainer").style.display = "none";

//         await loadEnrollments();

//     } catch (error) {
//         console.error("Save Enrollment Error:", error);
//         alert("Failed to save enrollment. Please check the data.");
//     }
// });



// // ======================================
// // 8. Edit Enrollment - Get By ID
// // ======================================

// async function editEnrollment(id) {

//     try {

//         const result = await apiRequest(`/enrollments/${id}`);

//         const enrollment = result.data;

//         document.getElementById("enrollmentFormTitle").textContent =
//             "Edit Enrollment";

//         document.getElementById("enrollmentStudent").value =
//             enrollment.student_id;

//         document.getElementById("enrollmentClass").value =
//             enrollment.class_id;

//         document.getElementById("enrollmentDate").value =
//             enrollment.enrollment_date
//                 ? String(enrollment.enrollment_date).slice(0, 10)
//                 : "";

//         document.getElementById("enrollmentStatus").value =
//             enrollment.status || "Active";

//         document.getElementById("enrollmentFormContainer").style.display =
//             "block";

//         document.getElementById("enrollmentForm").dataset.enrollmentId = id;

//     } catch (error) {

//         console.error("Edit Enrollment Error:", error);

//         alert("Cannot load enrollment information.");

//     }
// }


// // ======================================
// // 9. Delete Enrollment
// // ======================================

// async function deleteEnrollment(id) {

//     const confirmDelete = confirm(
//         "Are you sure you want to delete this enrollment?"
//     );

//     if (!confirmDelete) {
//         return;
//     }

//     try {

//         // await apiRequest(`/enrollments/${id}`, {
//         //     method: "DELETE"
//         // });
//         const result = await apiRequest(`/enrollments/${id}`, {
//     method: "DELETE"
// });

// console.log("Delete ID:", id);
// console.log("Delete API Response:", result);

//         alert("Enrollment deleted successfully!");

//         await loadEnrollments();

//     } catch (error) {

//         console.error("Delete Enrollment Error:", error);

//         alert("Failed to delete enrollment.");

//     }
// }


// // ======================================
// // 10. Search Enrollment
// // ======================================

// document.getElementById("searchEnrollment")
//     .addEventListener("input", function () {

//         const searchValue = this.value.toLowerCase();

//         const rows = document.querySelectorAll(
//             "#enrollmentsTable tr"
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


























// ======================================
// 1. Load All Enrollments
// ======================================

async function loadEnrollments() {
    try {

        const result = await apiRequest("/enrollments");

        const enrollmentsTable =
            document.getElementById("enrollmentsTable");

        enrollmentsTable.innerHTML = "";

        result.data.forEach(enrollment => {

            const row = document.createElement("tr");

            const studentName = enrollment.first_name
                ? `${enrollment.first_name} ${enrollment.last_name || ""}`
                : "Unknown Student";

            const className = enrollment.class_name || "Unknown Class";

            const values = [
                enrollment.enrollment_id,
                studentName,
                className,
                enrollment.enrollment_date,
                enrollment.status
            ];

            values.forEach(value => {

                const cell = document.createElement("td");

                cell.textContent = value ?? "";

                row.appendChild(cell);

            });

            // const actionCell = document.createElement("td");

            // actionCell.textContent = "Actions";

            // row.appendChild(actionCell);


// const actionCell = document.createElement("td");

// // Edit Button
// const editBtn = document.createElement("button");

// editBtn.textContent = "Edit";
// editBtn.type = "button";

// editBtn.addEventListener("click", () => {
//     editEnrollment(enrollment.enrollment_id);
// });

// actionCell.appendChild(editBtn);

// row.appendChild(actionCell);
const actionCell = document.createElement("td");

// Edit Button
const editBtn = document.createElement("button");

editBtn.textContent = "Edit";
editBtn.type = "button";

editBtn.addEventListener("click", () => {
    editEnrollment(enrollment.enrollment_id);
});

actionCell.appendChild(editBtn);


// Delete Button
const deleteBtn = document.createElement("button");

deleteBtn.textContent = "Delete";
deleteBtn.type = "button";

deleteBtn.addEventListener("click", () => {
    deleteEnrollment(enrollment.enrollment_id);
});

actionCell.appendChild(deleteBtn);

// Add Action Cell to Row
row.appendChild(actionCell);

            enrollmentsTable.appendChild(row);

        });

        console.log("Enrollments loaded successfully!");

    } catch (error) {

        console.error("Cannot load enrollments:", error);

    }
}



// ======================================
// 2. Load Students Dropdown
// ======================================

async function loadStudentsDropdown() {
    try {

        const result = await apiRequest("/students");

        const studentSelect =
            document.getElementById("enrollmentStudent");

        studentSelect.innerHTML =
            '<option value="">Select Student</option>';

        result.data.forEach(student => {

            const option = document.createElement("option");

            option.value = student.student_id;

            option.textContent =
                `${student.first_name} ${student.last_name}`;

            studentSelect.appendChild(option);

        });

        console.log("Students dropdown loaded!");

    } catch (error) {

        console.error("Cannot load students:", error);

    }
}


// ======================================
// 3. Load Classes Dropdown
// ======================================

async function loadClassesDropdown() {
    try {

        const result = await apiRequest("/classes");

        const classSelect =
            document.getElementById("enrollmentClass");

        classSelect.innerHTML =
            '<option value="">Select Class</option>';

        result.data.forEach(classItem => {

            const option = document.createElement("option");

            option.value = classItem.class_id;

            option.textContent = classItem.class_name;

            classSelect.appendChild(option);

        });

        console.log("Classes dropdown loaded!");

    } catch (error) {

        console.error("Cannot load classes:", error);

    }
}


// ======================================
// 4. Run Functions
// ======================================

loadEnrollments();
loadStudentsDropdown();
loadClassesDropdown();



// ======================================
// 5. Open Add Enrollment Form
// ======================================

document.getElementById("addEnrollmentBtn").addEventListener("click", () => {

    const form = document.getElementById("enrollmentForm");

    form.reset();

    delete form.dataset.enrollmentId;

    document.getElementById("enrollmentFormTitle").textContent =
        "Add New Enrollment";

    document.getElementById("enrollmentFormContainer").style.display =
        "block";

});


// ======================================
// 6. Cancel Enrollment Form
// ======================================

document.getElementById("cancelEnrollmentBtn").addEventListener("click", () => {

    const form = document.getElementById("enrollmentForm");

    form.reset();

    delete form.dataset.enrollmentId;

    document.getElementById("enrollmentFormContainer").style.display =
        "none";

});


// ======================================
// 7. Add New Enrollment (POST API)
// ======================================

document.getElementById("enrollmentForm").addEventListener("submit", async (event) => {
    event.preventDefault();

    const form = document.getElementById("enrollmentForm");
    const enrollmentId = form.dataset.enrollmentId;

    const enrollmentData = {
        student_id: document.getElementById("enrollmentStudent").value,
        class_id: document.getElementById("enrollmentClass").value,
        enrollment_date: document.getElementById("enrollmentDate").value,
        status: document.getElementById("enrollmentStatus").value
    };

    try {
        if (enrollmentId) {
            // UPDATE Enrollment
            await apiRequest(`/enrollments/${enrollmentId}`, {
                method: "PUT",
                body: JSON.stringify(enrollmentData)
            });

            alert("Enrollment updated successfully!");
        } else {
            // ADD Enrollment
            await apiRequest("/enrollments", {
                method: "POST",
                body: JSON.stringify(enrollmentData)
            });

            alert("Enrollment added successfully!");
        }

        form.reset();
        delete form.dataset.enrollmentId;

        document.getElementById("enrollmentFormContainer").style.display = "none";

        await loadEnrollments();

    } catch (error) {
        console.error("Save Enrollment Error:", error);
        alert("Failed to save enrollment. Please check the data.");
    }
});



// ======================================
// 8. Edit Enrollment - Get By ID
// ======================================

async function editEnrollment(id) {

    try {

        const result = await apiRequest(`/enrollments/${id}`);

        const enrollment = result.data;

        document.getElementById("enrollmentFormTitle").textContent =
            "Edit Enrollment";

        document.getElementById("enrollmentStudent").value =
            enrollment.student_id;

        document.getElementById("enrollmentClass").value =
            enrollment.class_id;

        document.getElementById("enrollmentDate").value =
            enrollment.enrollment_date
                ? String(enrollment.enrollment_date).slice(0, 10)
                : "";

        document.getElementById("enrollmentStatus").value =
            enrollment.status || "Active";

        document.getElementById("enrollmentFormContainer").style.display =
            "block";

        document.getElementById("enrollmentForm").dataset.enrollmentId = id;

    } catch (error) {

        console.error("Edit Enrollment Error:", error);

        alert("Cannot load enrollment information.");

    }
}


// ======================================
// 9. Delete Enrollment
// ======================================

async function deleteEnrollment(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this enrollment?"
    );

    if (!confirmDelete) {
        return;
    }

    try {

        // await apiRequest(`/enrollments/${id}`, {
        //     method: "DELETE"
        // });
        const result = await apiRequest(`/enrollments/${id}`, {
    method: "DELETE"
});

console.log("Delete ID:", id);
console.log("Delete API Response:", result);

        alert("Enrollment deleted successfully!");

        await loadEnrollments();

    } catch (error) {

        console.error("Delete Enrollment Error:", error);

        alert("Failed to delete enrollment.");

    }
}


// ======================================
// 10. Search Enrollment
// ======================================

document.getElementById("searchEnrollment")
    .addEventListener("input", function () {

        const searchValue = this.value.toLowerCase();

        const rows = document.querySelectorAll(
            "#enrollmentsTable tr"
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

