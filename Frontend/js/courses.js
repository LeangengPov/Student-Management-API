
// // Load Courses from Backend API
// async function loadCourses() {

//     try {

//         const result = await apiRequest("/courses");

//         const coursesTable = document.getElementById("coursesTable");

//         coursesTable.innerHTML = "";

//         result.data.forEach(course => {

//             const row = document.createElement("tr");

//             const values = [
//                 course.course_id,
//                 course.course_name,
//                 course.course_code,
//                 course.description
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
//             editBtn.className = "edit-course-btn";
//             editBtn.dataset.id = course.course_id;
//             editBtn.addEventListener("click", () => {
//     editCourse(course.course_id);
// });

//             const deleteBtn = document.createElement("button");
//             deleteBtn.textContent = "Delete";
//             deleteBtn.type = "button";
//             deleteBtn.className = "delete-course-btn";
//             deleteBtn.dataset.id = course.course_id;

// deleteBtn.addEventListener("click", async () => {

//     const confirmDelete = confirm(
//         "Are you sure you want to delete this course?"
//     );

//     if (!confirmDelete) {
//         return;
//     }

//     try {

//         await apiRequest(`/courses/${course.course_id}`, {
//             method: "DELETE"
//         });

//         alert("Course deleted successfully!");

//         await loadCourses();

//     } catch (error) {

//         console.error("Delete Course Error:", error);

//         alert("Failed to delete course.");

//     }
// });


//             actionCell.appendChild(editBtn);
//             actionCell.appendChild(deleteBtn);

//             row.appendChild(actionCell);

//             coursesTable.appendChild(row);

//         });

//         console.log("Courses loaded successfully!");

//     } catch (error) {

//         console.error("Cannot load courses:", error);

//     }
// }

// // Run API
// loadCourses();
// // Open Add Course Form
// document.getElementById("addCourseBtn").addEventListener("click", () => {

//     document.getElementById("courseForm").reset();

//     document.getElementById("courseFormTitle").textContent = "Add New Course";

//     document.getElementById("courseFormContainer").style.display = "block";

// });

// // Cancel Course Form
// document.getElementById("cancelCourseBtn").addEventListener("click", () => {

//     document.getElementById("courseForm").reset();

//     document.getElementById("courseFormContainer").style.display = "none";

// });

// // // Save Course to Database (POST API)
// // document.getElementById("courseForm").addEventListener("submit", async (event) => {

// //     event.preventDefault();

// //     const courseData = {
// //         course_name: document.getElementById("courseName").value.trim(),
// //         course_code: document.getElementById("courseCode").value.trim(),
// //         description: document.getElementById("courseDescription").value.trim()
// //     };

// //     try {

// //         await apiRequest("/courses", {
// //             method: "POST",
// //             body: JSON.stringify(courseData)
// //         });

// //         alert("Course added successfully!");

// //         document.getElementById("courseForm").reset();

// //         document.getElementById("courseFormContainer").style.display = "none";

// //         await loadCourses();

// //     } catch (error) {

// //         console.error("Save Course Error:", error);

// //         alert("Failed to save course. Please check the data and try again.");

// //     }
// // });


// // Save or Update Course
// document.getElementById("courseForm").addEventListener("submit", async (event) => {

//     event.preventDefault();

//     const form = document.getElementById("courseForm");
//     const courseId = form.dataset.courseId;

//     const courseData = {
//         course_name: document.getElementById("courseName").value.trim(),
//         course_code: document.getElementById("courseCode").value.trim(),
//         description: document.getElementById("courseDescription").value.trim()
//     };

//     try {

//         if (courseId) {

//             // Update Course (PUT)
//             await apiRequest(`/courses/${courseId}`, {
//                 method: "PUT",
//                 body: JSON.stringify(courseData)
//             });

//             alert("Course updated successfully!");

//         } else {

//             // Add Course (POST)
//             await apiRequest("/courses", {
//                 method: "POST",
//                 body: JSON.stringify(courseData)
//             });

//             alert("Course added successfully!");
//         }

//         form.reset();
//         delete form.dataset.courseId;

//         document.getElementById("courseFormContainer").style.display = "none";

//         await loadCourses();

//     } catch (error) {

//         console.error("Save/Update Course Error:", error);

//         alert("Failed to save or update course.");

//     }
// });

// // Edit Course
// async function editCourse(id) {

//     try {

//         const result = await apiRequest(`/courses/${id}`);

//         const course = result.data;

//         document.getElementById("courseFormTitle").textContent = "Edit Course";

//         document.getElementById("courseName").value = course.course_name || "";
//         document.getElementById("courseCode").value = course.course_code || "";
//         document.getElementById("courseDescription").value = course.description || "";

//         document.getElementById("courseFormContainer").style.display = "block";

//         // Store Course ID
//         document.getElementById("courseForm").dataset.courseId = id;

//     } catch (error) {

//         console.error("Edit Course Error:", error);

//         alert("Cannot load course information.");

//     }
// }

// // Search Course by ID, Name and Code
// document.getElementById("searchCourse").addEventListener("input", function () {

//     const searchValue = this.value.toLowerCase().trim();

//     const rows = document.querySelectorAll("#coursesTable tr");

//     rows.forEach(row => {

//         const courseId = row.cells[0].textContent.toLowerCase();

//         const courseInfo = row.textContent.toLowerCase();

//         if (
//             courseId.includes(searchValue) ||
//             courseInfo.includes(searchValue)
//         ) {
//             row.style.display = "";
//         } else {
//             row.style.display = "none";
//         }

//     });

// });























// Load Courses from Backend API
async function loadCourses() {

    try {

        const result = await apiRequest("/courses");

        const coursesTable = document.getElementById("coursesTable");

        coursesTable.innerHTML = "";

        result.data.forEach(course => {

            const row = document.createElement("tr");

            const values = [
                course.course_id,
                course.course_name,
                course.course_code,
                course.description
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
            editBtn.className = "edit-course-btn";
            editBtn.dataset.id = course.course_id;
            editBtn.addEventListener("click", () => {
    editCourse(course.course_id);
});

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.type = "button";
            deleteBtn.className = "delete-course-btn";
            deleteBtn.dataset.id = course.course_id;

deleteBtn.addEventListener("click", async () => {

    const confirmDelete = confirm(
        "Are you sure you want to delete this course?"
    );

    if (!confirmDelete) {
        return;
    }

    try {

        await apiRequest(`/courses/${course.course_id}`, {
            method: "DELETE"
        });

        alert("Course deleted successfully!");

        await loadCourses();

    } catch (error) {

        console.error("Delete Course Error:", error);

        alert("Failed to delete course.");

    }
});


            actionCell.appendChild(editBtn);
            actionCell.appendChild(deleteBtn);

            row.appendChild(actionCell);

            coursesTable.appendChild(row);

        });

        console.log("Courses loaded successfully!");

    } catch (error) {

        console.error("Cannot load courses:", error);

    }
}

// Run API
loadCourses();
// Open Add Course Form
document.getElementById("addCourseBtn").addEventListener("click", () => {

    document.getElementById("courseForm").reset();

    document.getElementById("courseFormTitle").textContent = "Add New Course";

    document.getElementById("courseFormContainer").style.display = "block";

});

// Cancel Course Form
document.getElementById("cancelCourseBtn").addEventListener("click", () => {

    document.getElementById("courseForm").reset();

    document.getElementById("courseFormContainer").style.display = "none";

});

// // Save Course to Database (POST API)
// document.getElementById("courseForm").addEventListener("submit", async (event) => {

//     event.preventDefault();

//     const courseData = {
//         course_name: document.getElementById("courseName").value.trim(),
//         course_code: document.getElementById("courseCode").value.trim(),
//         description: document.getElementById("courseDescription").value.trim()
//     };

//     try {

//         await apiRequest("/courses", {
//             method: "POST",
//             body: JSON.stringify(courseData)
//         });

//         alert("Course added successfully!");

//         document.getElementById("courseForm").reset();

//         document.getElementById("courseFormContainer").style.display = "none";

//         await loadCourses();

//     } catch (error) {

//         console.error("Save Course Error:", error);

//         alert("Failed to save course. Please check the data and try again.");

//     }
// });


// Save or Update Course
document.getElementById("courseForm").addEventListener("submit", async (event) => {

    event.preventDefault();

    const form = document.getElementById("courseForm");
    const courseId = form.dataset.courseId;

    const courseData = {
        course_name: document.getElementById("courseName").value.trim(),
        course_code: document.getElementById("courseCode").value.trim(),
        description: document.getElementById("courseDescription").value.trim()
    };

    try {

        if (courseId) {

            // Update Course (PUT)
            await apiRequest(`/courses/${courseId}`, {
                method: "PUT",
                body: JSON.stringify(courseData)
            });

            alert("Course updated successfully!");

        } else {

            // Add Course (POST)
            await apiRequest("/courses", {
                method: "POST",
                body: JSON.stringify(courseData)
            });

            alert("Course added successfully!");
        }

        form.reset();
        delete form.dataset.courseId;

        document.getElementById("courseFormContainer").style.display = "none";

        await loadCourses();

    } catch (error) {

        console.error("Save/Update Course Error:", error);

        alert("Failed to save or update course.");

    }
});

// Edit Course
async function editCourse(id) {

    try {

        const result = await apiRequest(`/courses/${id}`);

        const course = result.data;

        document.getElementById("courseFormTitle").textContent = "Edit Course";

        document.getElementById("courseName").value = course.course_name || "";
        document.getElementById("courseCode").value = course.course_code || "";
        document.getElementById("courseDescription").value = course.description || "";

        document.getElementById("courseFormContainer").style.display = "block";

        // Store Course ID
        document.getElementById("courseForm").dataset.courseId = id;

    } catch (error) {

        console.error("Edit Course Error:", error);

        alert("Cannot load course information.");

    }
}

// Search Course by ID, Name and Code
document.getElementById("searchCourse").addEventListener("input", function () {

    const searchValue = this.value.toLowerCase().trim();

    const rows = document.querySelectorAll("#coursesTable tr");

    rows.forEach(row => {

        const courseId = row.cells[0].textContent.toLowerCase();

        const courseInfo = row.textContent.toLowerCase();

        if (
            courseId.includes(searchValue) ||
            courseInfo.includes(searchValue)
        ) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }

    });

});

