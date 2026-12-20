
// // ======================================
// // 1. Load All Classes
// // ======================================

// async function loadClasses() {
//     try {
//         const result = await apiRequest("/classes");

//         const classesTable = document.getElementById("classesTable");

//         classesTable.innerHTML = "";

//         result.data.forEach(classItem => {

//             const row = document.createElement("tr");

//             const teacherName = classItem.first_name
//                 ? `${classItem.first_name} ${classItem.last_name || ""}`
//                 : "Not Assigned";

//             const courseName = classItem.course_name || "Not Assigned";

//             const values = [
//                 classItem.class_id,
//                 classItem.class_name,
//                 teacherName,
//                 courseName,
//                 classItem.room || ""
//             ];

//             values.forEach(value => {
//                 const cell = document.createElement("td");
//                 cell.textContent = value ?? "";
//                 row.appendChild(cell);
//             });

//             // Action Cell
//             const actionCell = document.createElement("td");

//             // Edit Button
//             const editBtn = document.createElement("button");
//             editBtn.textContent = "Edit";
//             editBtn.type = "button";

//             editBtn.addEventListener("click", () => {
//                 editClass(classItem.class_id);
//             });

//             // Delete Button
//             const deleteBtn = document.createElement("button");
//             deleteBtn.textContent = "Delete";
//             deleteBtn.type = "button";
//             deleteBtn.style.backgroundColor = "#dc2626";

//             deleteBtn.addEventListener("click", async () => {

//                 const confirmDelete = confirm(
//                     "Are you sure you want to delete this class?"
//                 );

//                 if (!confirmDelete) return;

//                 try {
//                     await apiRequest(`/classes/${classItem.class_id}`, {
//                         method: "DELETE"
//                     });

//                     alert("Class deleted successfully!");

//                     await loadClasses();

//                 } catch (error) {
//                     console.error("Delete Class Error:", error);
//                     alert("Failed to delete class.");
//                 }
//             });

//             actionCell.appendChild(editBtn);
//             actionCell.appendChild(deleteBtn);

//             row.appendChild(actionCell);

//             classesTable.appendChild(row);
//         });

//         console.log("Classes loaded successfully!");

//     } catch (error) {
//         console.error("Cannot load classes:", error);
//     }
// }


// // ======================================
// // 2. Load Teachers Dropdown
// // ======================================

// async function loadTeachersDropdown() {
//     try {
//         const result = await apiRequest("/teachers");

//         const teacherSelect = document.getElementById("classTeacher");

//         teacherSelect.innerHTML =
//             '<option value="">Select Teacher (Optional)</option>';

//         result.data.forEach(teacher => {

//             const option = document.createElement("option");

//             option.value = teacher.teacher_id;

//             option.textContent =
//                 `${teacher.first_name} ${teacher.last_name}`;

//             teacherSelect.appendChild(option);
//         });

//         console.log("Teachers dropdown loaded!");

//     } catch (error) {
//         console.error("Cannot load teachers:", error);
//     }
// }


// // ======================================
// // 3. Load Courses Dropdown
// // ======================================

// async function loadCoursesDropdown() {
//     try {
//         const result = await apiRequest("/courses");

//         const courseSelect = document.getElementById("classCourse");

//         courseSelect.innerHTML =
//             '<option value="">Select Course (Optional)</option>';

//         result.data.forEach(course => {

//             const option = document.createElement("option");

//             option.value = course.course_id;

//             option.textContent = course.course_name;

//             courseSelect.appendChild(option);
//         });

//         console.log("Courses dropdown loaded!");

//     } catch (error) {
//         console.error("Cannot load courses:", error);
//     }
// }


// // ======================================
// // 4. Open Add Class Form
// // ======================================

// document.getElementById("addClassBtn").addEventListener("click", () => {

//     const form = document.getElementById("classForm");

//     form.reset();

//     delete form.dataset.classId;

//     document.getElementById("classFormTitle").textContent =
//         "Add New Class";

//     document.getElementById("classFormContainer").style.display = "block";

// });


// // ======================================
// // 5. Cancel Class Form
// // ======================================

// document.getElementById("cancelClassBtn").addEventListener("click", () => {

//     const form = document.getElementById("classForm");

//     form.reset();

//     delete form.dataset.classId;

//     document.getElementById("classFormContainer").style.display = "none";

// });


// // ======================================
// // 6. Add & Update Class
// // ======================================

// document.getElementById("classForm").addEventListener("submit", async (event) => {

//     event.preventDefault();

//     const form = document.getElementById("classForm");

//     const classId = form.dataset.classId;

//     const classData = {
//         class_name: document.getElementById("className").value.trim(),
//         teacher_id: document.getElementById("classTeacher").value || null,
//         course_id: document.getElementById("classCourse").value || null,
//         room: document.getElementById("classRoom").value.trim()
//     };

//     try {

//         if (classId) {

//             await apiRequest(`/classes/${classId}`, {
//                 method: "PUT",
//                 body: JSON.stringify(classData)
//             });

//             alert("Class updated successfully!");

//         } else {

//             await apiRequest("/classes", {
//                 method: "POST",
//                 body: JSON.stringify(classData)
//             });

//             alert("Class added successfully!");

//         }

//         form.reset();

//         delete form.dataset.classId;

//         document.getElementById("classFormContainer").style.display = "none";

//         await loadClasses();

//     } catch (error) {

//         console.error("Save/Update Class Error:", error);

//         alert("Failed to save or update class.");

//     }

// });


// // ======================================
// // 7. Edit Class - Get Class By ID
// // ======================================

// async function editClass(id) {

//     try {

//         const result = await apiRequest(`/classes/${id}`);

//         const classItem = result.data;

//         document.getElementById("classFormTitle").textContent =
//             "Edit Class";

//         document.getElementById("className").value =
//             classItem.class_name || "";

//         document.getElementById("classTeacher").value =
//             classItem.teacher_id ?? "";

//         document.getElementById("classCourse").value =
//             classItem.course_id ?? "";

//         document.getElementById("classRoom").value =
//             classItem.room || "";

//         document.getElementById("classFormContainer").style.display = "block";

//         document.getElementById("classForm").dataset.classId = id;

//     } catch (error) {

//         console.error("Edit Class Error:", error);

//         alert("Cannot load class information.");

//     }
// }


// // ======================================
// // 8. Search Classes
// // ======================================

// document.getElementById("searchClass").addEventListener("input", function () {

//     const searchValue = this.value.toLowerCase().trim();

//     const rows = document.querySelectorAll("#classesTable tr");

//     rows.forEach(row => {

//         const classInfo = row.textContent.toLowerCase();

//         row.style.display = classInfo.includes(searchValue) ? "" : "none";

//     });

// });


// // ======================================
// // 9. Run Functions
// // ======================================

// loadClasses();
// loadTeachersDropdown();
// loadCoursesDropdown();



















// ======================================
// 1. Load All Classes
// ======================================

async function loadClasses() {
    try {
        const result = await apiRequest("/classes");

        const classesTable = document.getElementById("classesTable");

        classesTable.innerHTML = "";

        result.data.forEach(classItem => {

            const row = document.createElement("tr");

            const teacherName = classItem.first_name
                ? `${classItem.first_name} ${classItem.last_name || ""}`
                : "Not Assigned";

            const courseName = classItem.course_name || "Not Assigned";

            const values = [
                classItem.class_id,
                classItem.class_name,
                teacherName,
                courseName,
                classItem.room || ""
            ];

            values.forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value ?? "";
                row.appendChild(cell);
            });

            // Action Cell
            const actionCell = document.createElement("td");

            // Edit Button
            const editBtn = document.createElement("button");
            editBtn.textContent = "Edit";
            editBtn.type = "button";

            editBtn.addEventListener("click", () => {
                editClass(classItem.class_id);
            });

            // Delete Button
            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.type = "button";
            deleteBtn.style.backgroundColor = "#dc2626";

            deleteBtn.addEventListener("click", async () => {

                const confirmDelete = confirm(
                    "Are you sure you want to delete this class?"
                );

                if (!confirmDelete) return;

                try {
                    await apiRequest(`/classes/${classItem.class_id}`, {
                        method: "DELETE"
                    });

                    alert("Class deleted successfully!");

                    await loadClasses();

                } catch (error) {
                    console.error("Delete Class Error:", error);
                    alert("Failed to delete class.");
                }
            });

            actionCell.appendChild(editBtn);
            actionCell.appendChild(deleteBtn);

            row.appendChild(actionCell);

            classesTable.appendChild(row);
        });

        console.log("Classes loaded successfully!");

    } catch (error) {
        console.error("Cannot load classes:", error);
    }
}


// ======================================
// 2. Load Teachers Dropdown
// ======================================

async function loadTeachersDropdown() {
    try {
        const result = await apiRequest("/teachers");

        const teacherSelect = document.getElementById("classTeacher");

        teacherSelect.innerHTML =
            '<option value="">Select Teacher (Optional)</option>';

        result.data.forEach(teacher => {

            const option = document.createElement("option");

            option.value = teacher.teacher_id;

            option.textContent =
                `${teacher.first_name} ${teacher.last_name}`;

            teacherSelect.appendChild(option);
        });

        console.log("Teachers dropdown loaded!");

    } catch (error) {
        console.error("Cannot load teachers:", error);
    }
}


// ======================================
// 3. Load Courses Dropdown
// ======================================

async function loadCoursesDropdown() {
    try {
        const result = await apiRequest("/courses");

        const courseSelect = document.getElementById("classCourse");

        courseSelect.innerHTML =
            '<option value="">Select Course (Optional)</option>';

        result.data.forEach(course => {

            const option = document.createElement("option");

            option.value = course.course_id;

            option.textContent = course.course_name;

            courseSelect.appendChild(option);
        });

        console.log("Courses dropdown loaded!");

    } catch (error) {
        console.error("Cannot load courses:", error);
    }
}


// ======================================
// 4. Open Add Class Form
// ======================================

document.getElementById("addClassBtn").addEventListener("click", () => {

    const form = document.getElementById("classForm");

    form.reset();

    delete form.dataset.classId;

    document.getElementById("classFormTitle").textContent =
        "Add New Class";

    document.getElementById("classFormContainer").style.display = "block";

});


// ======================================
// 5. Cancel Class Form
// ======================================

document.getElementById("cancelClassBtn").addEventListener("click", () => {

    const form = document.getElementById("classForm");

    form.reset();

    delete form.dataset.classId;

    document.getElementById("classFormContainer").style.display = "none";

});


// ======================================
// 6. Add & Update Class
// ======================================

document.getElementById("classForm").addEventListener("submit", async (event) => {

    event.preventDefault();

    const form = document.getElementById("classForm");

    const classId = form.dataset.classId;

    const classData = {
        class_name: document.getElementById("className").value.trim(),
        teacher_id: document.getElementById("classTeacher").value || null,
        course_id: document.getElementById("classCourse").value || null,
        room: document.getElementById("classRoom").value.trim()
    };

    try {

        if (classId) {

            await apiRequest(`/classes/${classId}`, {
                method: "PUT",
                body: JSON.stringify(classData)
            });

            alert("Class updated successfully!");

        } else {

            await apiRequest("/classes", {
                method: "POST",
                body: JSON.stringify(classData)
            });

            alert("Class added successfully!");

        }

        form.reset();

        delete form.dataset.classId;

        document.getElementById("classFormContainer").style.display = "none";

        await loadClasses();

    } catch (error) {

        console.error("Save/Update Class Error:", error);

        alert("Failed to save or update class.");

    }

});


// ======================================
// 7. Edit Class - Get Class By ID
// ======================================

async function editClass(id) {

    try {

        const result = await apiRequest(`/classes/${id}`);

        const classItem = result.data;

        document.getElementById("classFormTitle").textContent =
            "Edit Class";

        document.getElementById("className").value =
            classItem.class_name || "";

        document.getElementById("classTeacher").value =
            classItem.teacher_id ?? "";

        document.getElementById("classCourse").value =
            classItem.course_id ?? "";

        document.getElementById("classRoom").value =
            classItem.room || "";

        document.getElementById("classFormContainer").style.display = "block";

        document.getElementById("classForm").dataset.classId = id;

    } catch (error) {

        console.error("Edit Class Error:", error);

        alert("Cannot load class information.");

    }
}


// ======================================
// 8. Search Classes
// ======================================

document.getElementById("searchClass").addEventListener("input", function () {

    const searchValue = this.value.toLowerCase().trim();

    const rows = document.querySelectorAll("#classesTable tr");

    rows.forEach(row => {

        const classInfo = row.textContent.toLowerCase();

        row.style.display = classInfo.includes(searchValue) ? "" : "none";

    });

});


// ======================================
// 9. Run Functions
// ======================================

loadClasses();
loadTeachersDropdown();
loadCoursesDropdown();
