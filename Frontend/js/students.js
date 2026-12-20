// let allStudents = [];
// // Store the ID of the student being edited
// let editingStudentId = null;

// // HTML Elements
// const addStudentBtn = document.getElementById("addStudentBtn");
// const studentFormContainer = document.getElementById("studentFormContainer");
// const cancelStudentBtn = document.getElementById("cancelStudentBtn");
// const studentForm = document.getElementById("studentForm");

// // Load Students from Backend API
// // async function loadStudents() {
// //     try {
// //         const result = await apiRequest("/students");
// //         const studentsTable = document.getElementById("studentsTable");

// //         studentsTable.innerHTML = "";

// //         result.data.forEach(student => {
// //             const row = document.createElement("tr");

// //             const values = [
// //                 student.student_id,
// //                 student.student_code,
// //                 `${student.first_name} ${student.last_name}`,
// //                 student.gender,
// //                 student.email,
// //                 student.phone
// //             ];

// //             values.forEach(value => {
// //                 const cell = document.createElement("td");
// //                 cell.textContent = value ?? "";
// //                 row.appendChild(cell);
// //             });

// //             // Edit Button
// //             const actionCell = document.createElement("td");

// //             const editBtn = document.createElement("button");
// //             editBtn.textContent = "Edit";
// //             editBtn.type = "button";
// //             editBtn.className = "edit-btn";
// //             editBtn.dataset.id = student.student_id;

// //             actionCell.appendChild(editBtn);
// //             // Delete Button
// // const deleteBtn = document.createElement("button");
// // deleteBtn.textContent = "Delete";
// // deleteBtn.type = "button";
// // deleteBtn.className = "delete-btn";
// // deleteBtn.dataset.id = student.student_id;

// // actionCell.appendChild(deleteBtn);
// //             row.appendChild(actionCell);

// //             studentsTable.appendChild(row);
// //         });

// //         console.log("Students loaded successfully!");

// //     } catch (error) {
// //         console.error("Cannot load students:", error);
// //     }
// // }

// // Load Students from Backend API
// async function loadStudents() {
//     try {
//         const result = await apiRequest("/students");

//         allStudents = result.data;

//         displayStudents(allStudents);

//         console.log("Students loaded successfully!");

//     } catch (error) {
//         console.error("Cannot load students:", error);
//     }
// }

// // Display Students
// function displayStudents(students) {
//     const studentsTable = document.getElementById("studentsTable");

//     studentsTable.innerHTML = "";

//     students.forEach(student => {
//         const row = document.createElement("tr");

//         const values = [
//             student.student_id,
//             student.student_code,
//             `${student.first_name} ${student.last_name}`,
//             student.gender,
//             student.email,
//             student.phone
//         ];

//         values.forEach(value => {
//             const cell = document.createElement("td");
//             cell.textContent = value ?? "";
//             row.appendChild(cell);
//         });

//         // Edit Button
//         const actionCell = document.createElement("td");

//         const editBtn = document.createElement("button");
//         editBtn.textContent = "Edit";
//         editBtn.type = "button";
//         editBtn.className = "edit-btn";
//         editBtn.dataset.id = student.student_id;

//         actionCell.appendChild(editBtn);

//         // Delete Button
//         const deleteBtn = document.createElement("button");
//         deleteBtn.textContent = "Delete";
//         deleteBtn.type = "button";
//         deleteBtn.className = "delete-btn";
//         deleteBtn.dataset.id = student.student_id;

//         actionCell.appendChild(deleteBtn);

//         row.appendChild(actionCell);

//         studentsTable.appendChild(row);
//     });
// }

// // Search and Filter Students
// const searchStudent = document.getElementById("searchStudent");
// const filterGender = document.getElementById("filterGender");

// function applyFilters() {

//     const keyword = searchStudent.value.toLowerCase().trim();
//     const gender = filterGender.value;

//     const filteredStudents = allStudents.filter(student => {

//         const studentCode = (student.student_code || "").toLowerCase();
//         const firstName = (student.first_name || "").toLowerCase();
//         const lastName = (student.last_name || "").toLowerCase();

//         const fullName = `${firstName} ${lastName}`.toLowerCase();

//         const matchSearch =
//             studentCode.includes(keyword) ||
//             firstName.includes(keyword) ||
//             lastName.includes(keyword) ||
//             fullName.includes(keyword);

//         const matchGender =
//             gender === "" || student.gender === gender;

//         return matchSearch && matchGender;
//     });

//     displayStudents(filteredStudents);
// }

// // Search Event
// if (searchStudent) {
//     searchStudent.addEventListener("input", applyFilters);
// }

// // Gender Filter Event
// if (filterGender) {
//     filterGender.addEventListener("change", applyFilters);
// }

// // Show Add Student Form
// if (addStudentBtn) {
//     addStudentBtn.addEventListener("click", function() {
//         editingStudentId = null;
//         studentForm.reset();

//         document.getElementById("formTitle").textContent = "Add New Student";
//         document.getElementById("saveStudentBtn").textContent = "Save Student";

//         studentFormContainer.style.display = "block";
//     });
// }

// // Hide Form
// if (cancelStudentBtn) {
//     cancelStudentBtn.addEventListener("click", function() {
//         studentFormContainer.style.display = "none";
//         studentForm.reset();
//         editingStudentId = null;
//     });
// }

// // Edit Student
// document.getElementById("studentsTable").addEventListener("click", async function(event) {
//     const button = event.target.closest(".edit-btn");

//     if (!button) return;

//     const id = button.dataset.id;

//     try {
//         const result = await apiRequest(`/students/${id}`);

//         // Get Student Information
//         const student = result.data;

//         editingStudentId = id;

//         // Fill Form
//         document.getElementById("studentCode").value = student.student_code ?? "";
//         document.getElementById("firstName").value = student.first_name ?? "";
//         document.getElementById("lastName").value = student.last_name ?? "";
//         document.getElementById("gender").value = student.gender ?? "";
//         document.getElementById("dateOfBirth").value =
//             student.date_of_birth ? student.date_of_birth.substring(0, 10) : "";
//         document.getElementById("email").value = student.email ?? "";
//         document.getElementById("phone").value = student.phone ?? "";
//         document.getElementById("address").value = student.address ?? "";

//         // Change Form Title
//         document.getElementById("formTitle").textContent = "Edit Student";
//         document.getElementById("saveStudentBtn").textContent = "Update Student";

//         studentFormContainer.style.display = "block";

//     } catch (error) {
//         alert("Cannot get student information: " + error.message);
//     }
// });

//  // Delete Student
// document.getElementById("studentsTable").addEventListener("click", async function(event) {

//     const button = event.target.closest(".delete-btn");

//     if (!button) return;

//     const id = button.dataset.id;

//     // Confirm Before Delete
//     const confirmDelete = confirm("Are you sure you want to delete this student?");

//     if (!confirmDelete) return;

//     try {
//         const result = await apiRequest(`/students/${id}`, {
//             method: "DELETE"
//         });

//         alert(result.message || "Student deleted successfully!");

//         // Reload Students Table
//         await loadStudents();

//     } catch (error) {
//         alert("Cannot delete student: " + error.message);
//     }
// });


// // Save or Update Student
// if (studentForm) {
//     studentForm.addEventListener("submit", async function(event) {
//         event.preventDefault();

//         const studentData = {
//             student_code: document.getElementById("studentCode").value.trim(),
//             first_name: document.getElementById("firstName").value.trim(),
//             last_name: document.getElementById("lastName").value.trim(),
//             gender: document.getElementById("gender").value,
//             date_of_birth: document.getElementById("dateOfBirth").value || null,
//             email: document.getElementById("email").value.trim() || null,
//             phone: document.getElementById("phone").value.trim() || null,
//             address: document.getElementById("address").value.trim() || null
//         };

//         try {
//             let result;

//             if (editingStudentId !== null) {
//                 // Update Existing Student
//                 result = await apiRequest(`/students/${editingStudentId}`, {
//                     method: "PUT",
//                     body: JSON.stringify(studentData)
//                 });

//                 alert(result.message || "Student updated successfully!");

//             } else {
//                 // Add New Student
//                 result = await apiRequest("/students", {
//                     method: "POST",
//                     body: JSON.stringify(studentData)
//                 });

//                 alert(result.message || "Student added successfully!");
//             }

//             studentForm.reset();
//             studentFormContainer.style.display = "none";
//             editingStudentId = null;

//             await loadStudents();

//         } catch (error) {
//             alert("Operation failed: " + error.message);
//         }
//     });
// }

// // Run
// loadStudents();


























let allStudents = [];
// Store the ID of the student being edited
let editingStudentId = null;

// HTML Elements
const addStudentBtn = document.getElementById("addStudentBtn");
const studentFormContainer = document.getElementById("studentFormContainer");
const cancelStudentBtn = document.getElementById("cancelStudentBtn");
const studentForm = document.getElementById("studentForm");

// Load Students from Backend API
// async function loadStudents() {
//     try {
//         const result = await apiRequest("/students");
//         const studentsTable = document.getElementById("studentsTable");

//         studentsTable.innerHTML = "";

//         result.data.forEach(student => {
//             const row = document.createElement("tr");

//             const values = [
//                 student.student_id,
//                 student.student_code,
//                 `${student.first_name} ${student.last_name}`,
//                 student.gender,
//                 student.email,
//                 student.phone
//             ];

//             values.forEach(value => {
//                 const cell = document.createElement("td");
//                 cell.textContent = value ?? "";
//                 row.appendChild(cell);
//             });

//             // Edit Button
//             const actionCell = document.createElement("td");

//             const editBtn = document.createElement("button");
//             editBtn.textContent = "Edit";
//             editBtn.type = "button";
//             editBtn.className = "edit-btn";
//             editBtn.dataset.id = student.student_id;

//             actionCell.appendChild(editBtn);
//             // Delete Button
// const deleteBtn = document.createElement("button");
// deleteBtn.textContent = "Delete";
// deleteBtn.type = "button";
// deleteBtn.className = "delete-btn";
// deleteBtn.dataset.id = student.student_id;

// actionCell.appendChild(deleteBtn);
//             row.appendChild(actionCell);

//             studentsTable.appendChild(row);
//         });

//         console.log("Students loaded successfully!");

//     } catch (error) {
//         console.error("Cannot load students:", error);
//     }
// }

// Load Students from Backend API
async function loadStudents() {
    try {
        const result = await apiRequest("/students");

        allStudents = result.data;

        displayStudents(allStudents);

        console.log("Students loaded successfully!");

    } catch (error) {
        console.error("Cannot load students:", error);
    }
}

// Display Students
function displayStudents(students) {
    const studentsTable = document.getElementById("studentsTable");

    studentsTable.innerHTML = "";

    students.forEach(student => {
        const row = document.createElement("tr");

        const values = [
            student.student_id,
            student.student_code,
            `${student.first_name} ${student.last_name}`,
            student.gender,
            student.email,
            student.phone
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value ?? "";
            row.appendChild(cell);
        });

        // Edit Button
        const actionCell = document.createElement("td");

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.type = "button";
        editBtn.className = "edit-btn";
        editBtn.dataset.id = student.student_id;

        actionCell.appendChild(editBtn);

        // Delete Button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.type = "button";
        deleteBtn.className = "delete-btn";
        deleteBtn.dataset.id = student.student_id;

        actionCell.appendChild(deleteBtn);

        row.appendChild(actionCell);

        studentsTable.appendChild(row);
    });
}

// Search and Filter Students
const searchStudent = document.getElementById("searchStudent");
const filterGender = document.getElementById("filterGender");

function applyFilters() {

    const keyword = searchStudent.value.toLowerCase().trim();
    const gender = filterGender.value;

    const filteredStudents = allStudents.filter(student => {

        const studentCode = (student.student_code || "").toLowerCase();
        const firstName = (student.first_name || "").toLowerCase();
        const lastName = (student.last_name || "").toLowerCase();

        const fullName = `${firstName} ${lastName}`.toLowerCase();

        const matchSearch =
            studentCode.includes(keyword) ||
            firstName.includes(keyword) ||
            lastName.includes(keyword) ||
            fullName.includes(keyword);

        const matchGender =
            gender === "" || student.gender === gender;

        return matchSearch && matchGender;
    });

    displayStudents(filteredStudents);
}

// Search Event
if (searchStudent) {
    searchStudent.addEventListener("input", applyFilters);
}

// Gender Filter Event
if (filterGender) {
    filterGender.addEventListener("change", applyFilters);
}

// Show Add Student Form
if (addStudentBtn) {
    addStudentBtn.addEventListener("click", function() {
        editingStudentId = null;
        studentForm.reset();

        document.getElementById("formTitle").textContent = "Add New Student";
        document.getElementById("saveStudentBtn").textContent = "Save Student";

        studentFormContainer.style.display = "block";
    });
}

// Hide Form
if (cancelStudentBtn) {
    cancelStudentBtn.addEventListener("click", function() {
        studentFormContainer.style.display = "none";
        studentForm.reset();
        editingStudentId = null;
    });
}

// Edit Student
document.getElementById("studentsTable").addEventListener("click", async function(event) {
    const button = event.target.closest(".edit-btn");

    if (!button) return;

    const id = button.dataset.id;

    try {
        const result = await apiRequest(`/students/${id}`);

        // Get Student Information
        const student = result.data;

        editingStudentId = id;

        // Fill Form
        document.getElementById("studentCode").value = student.student_code ?? "";
        document.getElementById("firstName").value = student.first_name ?? "";
        document.getElementById("lastName").value = student.last_name ?? "";
        document.getElementById("gender").value = student.gender ?? "";
        document.getElementById("dateOfBirth").value =
            student.date_of_birth ? student.date_of_birth.substring(0, 10) : "";
        document.getElementById("email").value = student.email ?? "";
        document.getElementById("phone").value = student.phone ?? "";
        document.getElementById("address").value = student.address ?? "";

        // Change Form Title
        document.getElementById("formTitle").textContent = "Edit Student";
        document.getElementById("saveStudentBtn").textContent = "Update Student";

        studentFormContainer.style.display = "block";

    } catch (error) {
        alert("Cannot get student information: " + error.message);
    }
});

 // Delete Student
document.getElementById("studentsTable").addEventListener("click", async function(event) {

    const button = event.target.closest(".delete-btn");

    if (!button) return;

    const id = button.dataset.id;

    // Confirm Before Delete
    const confirmDelete = confirm("Are you sure you want to delete this student?");

    if (!confirmDelete) return;

    try {
        const result = await apiRequest(`/students/${id}`, {
            method: "DELETE"
        });

        alert(result.message || "Student deleted successfully!");

        // Reload Students Table
        await loadStudents();

    } catch (error) {
        alert("Cannot delete student: " + error.message);
    }
});


// Save or Update Student
if (studentForm) {
    studentForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const studentData = {
            student_code: document.getElementById("studentCode").value.trim(),
            first_name: document.getElementById("firstName").value.trim(),
            last_name: document.getElementById("lastName").value.trim(),
            gender: document.getElementById("gender").value,
            date_of_birth: document.getElementById("dateOfBirth").value || null,
            email: document.getElementById("email").value.trim() || null,
            phone: document.getElementById("phone").value.trim() || null,
            address: document.getElementById("address").value.trim() || null
        };

        try {
            let result;

            if (editingStudentId !== null) {
                // Update Existing Student
                result = await apiRequest(`/students/${editingStudentId}`, {
                    method: "PUT",
                    body: JSON.stringify(studentData)
                });

                alert(result.message || "Student updated successfully!");

            } else {
                // Add New Student
                result = await apiRequest("/students", {
                    method: "POST",
                    body: JSON.stringify(studentData)
                });

                alert(result.message || "Student added successfully!");
            }

            studentForm.reset();
            studentFormContainer.style.display = "none";
            editingStudentId = null;

            await loadStudents();

        } catch (error) {
            alert("Operation failed: " + error.message);
        }
    });
}

// Run
loadStudents();

