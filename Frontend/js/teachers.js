
// // Load Teachers from Backend API
// async function loadTeachers() {

//     try {
//         const result = await apiRequest("/teachers");

//         const teachersTable = document.getElementById("teachersTable");

//         teachersTable.innerHTML = "";

//         result.data.forEach(teacher => {

//             const row = document.createElement("tr");

//             const values = [
//                 teacher.teacher_id,
//                 teacher.first_name,
//                 teacher.last_name,
//                 teacher.gender,
//                 teacher.email,
//                 teacher.phone,
//                 teacher.address
//             ];

//             values.forEach(value => {
//                 const cell = document.createElement("td");
//                 cell.textContent = value ?? "";
//                 row.appendChild(cell);
//             });

//             // Action Buttons
//             const actionCell = document.createElement("td");

//             const editBtn = document.createElement("button");
//             editBtn.textContent = "Edit";
//             editBtn.type = "button";
//             editBtn.className = "edit-teacher-btn";
//             editBtn.dataset.id = teacher.teacher_id;
//             editBtn.addEventListener("click", () => {
//     editTeacher(teacher.teacher_id);
// });
//             const deleteBtn = document.createElement("button");
//             deleteBtn.textContent = "Delete";
//             deleteBtn.type = "button";
//             deleteBtn.className = "delete-teacher-btn";
//             deleteBtn.dataset.id = teacher.teacher_id;


//             actionCell.appendChild(editBtn);
//             deleteBtn.addEventListener("click", async () => {

//     const confirmDelete = confirm(
//         "Are you sure you want to delete this teacher?"
//     );

//     if (!confirmDelete) {
//         return;
//     }

//     try {
//         await apiRequest(`/teachers/${teacher.teacher_id}`, {
//             method: "DELETE"
//         });

//         alert("Teacher deleted successfully!");

//         await loadTeachers();

//     } catch (error) {
//         console.error("Delete Teacher Error:", error);
//         alert("Failed to delete teacher.");
//     }
// });
//             actionCell.appendChild(deleteBtn);

//             row.appendChild(actionCell);

//             teachersTable.appendChild(row);
//         });

//         console.log("Teachers loaded successfully!");

//     } catch (error) {
//         console.error("Cannot load teachers:", error);
//     }
// }

// // Run API
// loadTeachers();
// // Search Teacher by ID, Name, Email, Phone, Address
// document.getElementById("searchTeacher").addEventListener("input", function () {

//     const searchValue = this.value.toLowerCase().trim();

//     const rows = document.querySelectorAll("#teachersTable tr");
   
//     rows.forEach(row => {

//         const teacherId = row.cells[0].textContent.toLowerCase();

//         const teacherInfo = row.textContent.toLowerCase();

//         if (
//             teacherId.includes(searchValue) ||
//             teacherInfo.includes(searchValue)
//         ) {
//             row.style.display = "";
//         } else {
//             row.style.display = "none";
//         }

//     });

// });
// // Open Add Teacher Form
// document.getElementById("addTeacherBtn").addEventListener("click", () => {

//     document.getElementById("teacherForm").reset();

//     document.getElementById("teacherFormTitle").textContent = "Add New Teacher";

//     document.getElementById("teacherFormContainer").style.display = "block";
// });

// // Cancel Teacher Form
// document.getElementById("cancelTeacherBtn").addEventListener("click", () => {

//     document.getElementById("teacherForm").reset();

//     document.getElementById("teacherFormContainer").style.display = "none";
// });

// // Save or Update Teacher
// document.getElementById("teacherForm").addEventListener("submit", async (event) => {

//     event.preventDefault();

//     const form = document.getElementById("teacherForm");
//     const teacherId = form.dataset.teacherId;

//     const teacherData = {
//         first_name: document.getElementById("teacherFirstName").value.trim(),
//         last_name: document.getElementById("teacherLastName").value.trim(),
//         gender: document.getElementById("teacherGender").value,
//         email: document.getElementById("teacherEmail").value.trim(),
//         phone: document.getElementById("teacherPhone").value.trim(),
//         address: document.getElementById("teacherAddress").value.trim()
//     };

//     try {
//         if (teacherId) {

//             // Update Teacher (PUT)
//             await apiRequest(`/teachers/${teacherId}`, {
//                 method: "PUT",
//                 body: JSON.stringify(teacherData)
//             });

//             alert("Teacher updated successfully!");

//         } else {

//             // Add Teacher (POST)
//             await apiRequest("/teachers", {
//                 method: "POST",
//                 body: JSON.stringify(teacherData)
//             });

//             alert("Teacher added successfully!");
//         }

//         form.reset();
//         delete form.dataset.teacherId;

//         document.getElementById("teacherFormContainer").style.display = "none";

//         await loadTeachers();

//     } catch (error) {
//         console.error("Save/Update Teacher Error:", error);
//         alert("Failed to save or update teacher.");
//     }
// });

// // Edit Teacher
// async function editTeacher(id) {
//     try {
//         const result = await apiRequest(`/teachers/${id}`);

//         const teacher = result.data;

//         document.getElementById("teacherFormTitle").textContent = "Edit Teacher";

//         document.getElementById("teacherFirstName").value = teacher.first_name || "";
//         document.getElementById("teacherLastName").value = teacher.last_name || "";
//         document.getElementById("teacherGender").value = teacher.gender || "";
//         document.getElementById("teacherEmail").value = teacher.email || "";
//         document.getElementById("teacherPhone").value = teacher.phone || "";
//         document.getElementById("teacherAddress").value = teacher.address || "";

//         document.getElementById("teacherFormContainer").style.display = "block";

//         // រក្សាទុក ID របស់ Teacher ដែលត្រូវកែប្រែ
//         document.getElementById("teacherForm").dataset.teacherId = id;

//     } catch (error) {
//         console.error("Edit Teacher Error:", error);
//         alert("Cannot load teacher information.");
//     }
// }






















// Load Teachers from Backend API
async function loadTeachers() {

    try {
        const result = await apiRequest("/teachers");

        const teachersTable = document.getElementById("teachersTable");

        teachersTable.innerHTML = "";

        result.data.forEach(teacher => {

            const row = document.createElement("tr");

            const values = [
                teacher.teacher_id,
                teacher.first_name,
                teacher.last_name,
                teacher.gender,
                teacher.email,
                teacher.phone,
                teacher.address
            ];

            values.forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value ?? "";
                row.appendChild(cell);
            });

            // Action Buttons
            const actionCell = document.createElement("td");

            const editBtn = document.createElement("button");
            editBtn.textContent = "Edit";
            editBtn.type = "button";
            editBtn.className = "edit-teacher-btn";
            editBtn.dataset.id = teacher.teacher_id;
            editBtn.addEventListener("click", () => {
    editTeacher(teacher.teacher_id);
});
            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.type = "button";
            deleteBtn.className = "delete-teacher-btn";
            deleteBtn.dataset.id = teacher.teacher_id;


            actionCell.appendChild(editBtn);
            deleteBtn.addEventListener("click", async () => {

    const confirmDelete = confirm(
        "Are you sure you want to delete this teacher?"
    );

    if (!confirmDelete) {
        return;
    }

    try {
        await apiRequest(`/teachers/${teacher.teacher_id}`, {
            method: "DELETE"
        });

        alert("Teacher deleted successfully!");

        await loadTeachers();

    } catch (error) {
        console.error("Delete Teacher Error:", error);
        alert("Failed to delete teacher.");
    }
});
            actionCell.appendChild(deleteBtn);

            row.appendChild(actionCell);

            teachersTable.appendChild(row);
        });

        console.log("Teachers loaded successfully!");

    } catch (error) {
        console.error("Cannot load teachers:", error);
    }
}

// Run API
loadTeachers();
// Search Teacher by ID, Name, Email, Phone, Address
document.getElementById("searchTeacher").addEventListener("input", function () {

    const searchValue = this.value.toLowerCase().trim();

    const rows = document.querySelectorAll("#teachersTable tr");
   
    rows.forEach(row => {

        const teacherId = row.cells[0].textContent.toLowerCase();

        const teacherInfo = row.textContent.toLowerCase();

        if (
            teacherId.includes(searchValue) ||
            teacherInfo.includes(searchValue)
        ) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }

    });

});
// Open Add Teacher Form
document.getElementById("addTeacherBtn").addEventListener("click", () => {

    document.getElementById("teacherForm").reset();

    document.getElementById("teacherFormTitle").textContent = "Add New Teacher";

    document.getElementById("teacherFormContainer").style.display = "block";
});

// Cancel Teacher Form
document.getElementById("cancelTeacherBtn").addEventListener("click", () => {

    document.getElementById("teacherForm").reset();

    document.getElementById("teacherFormContainer").style.display = "none";
});

// Save or Update Teacher
document.getElementById("teacherForm").addEventListener("submit", async (event) => {

    event.preventDefault();

    const form = document.getElementById("teacherForm");
    const teacherId = form.dataset.teacherId;

    const teacherData = {
        first_name: document.getElementById("teacherFirstName").value.trim(),
        last_name: document.getElementById("teacherLastName").value.trim(),
        gender: document.getElementById("teacherGender").value,
        email: document.getElementById("teacherEmail").value.trim(),
        phone: document.getElementById("teacherPhone").value.trim(),
        address: document.getElementById("teacherAddress").value.trim()
    };

    try {
        if (teacherId) {

            // Update Teacher (PUT)
            await apiRequest(`/teachers/${teacherId}`, {
                method: "PUT",
                body: JSON.stringify(teacherData)
            });

            alert("Teacher updated successfully!");

        } else {

            // Add Teacher (POST)
            await apiRequest("/teachers", {
                method: "POST",
                body: JSON.stringify(teacherData)
            });

            alert("Teacher added successfully!");
        }

        form.reset();
        delete form.dataset.teacherId;

        document.getElementById("teacherFormContainer").style.display = "none";

        await loadTeachers();

    } catch (error) {
        console.error("Save/Update Teacher Error:", error);
        alert("Failed to save or update teacher.");
    }
});

// Edit Teacher
async function editTeacher(id) {
    try {
        const result = await apiRequest(`/teachers/${id}`);

        const teacher = result.data;

        document.getElementById("teacherFormTitle").textContent = "Edit Teacher";

        document.getElementById("teacherFirstName").value = teacher.first_name || "";
        document.getElementById("teacherLastName").value = teacher.last_name || "";
        document.getElementById("teacherGender").value = teacher.gender || "";
        document.getElementById("teacherEmail").value = teacher.email || "";
        document.getElementById("teacherPhone").value = teacher.phone || "";
        document.getElementById("teacherAddress").value = teacher.address || "";

        document.getElementById("teacherFormContainer").style.display = "block";

        // រក្សាទុក ID របស់ Teacher ដែលត្រូវកែប្រែ
        document.getElementById("teacherForm").dataset.teacherId = id;

    } catch (error) {
        console.error("Edit Teacher Error:", error);
        alert("Cannot load teacher information.");
    }
}