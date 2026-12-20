

// Test Button
const testBtn = document.getElementById("testBtn");
const message = document.getElementById("message");

if (testBtn && message) {
    testBtn.addEventListener("click", function() {
        message.textContent = "Frontend is working successfully!";
    });
}

// Load Dashboard Statistics
async function loadDashboardStatistics(endpoint, elementId) {
    try {
        const result = await apiRequest(endpoint);

        const element = document.getElementById(elementId);

        if (element) {
            element.textContent =
                result.count ?? result.data?.length ?? 0;
        }

        console.log(`${endpoint} API Connected Successfully!`);

    } catch (error) {
        console.error(`Cannot load ${endpoint}:`, error);
    }
}

// Get Student Data from Backend API
async function testStudentAPI() {
    try {
        const result = await apiRequest("/students");

        console.log("Student API Connected Successfully!");
        console.log(result);

        // Display Total Students
        const totalStudents = document.getElementById("totalStudents");

        if (totalStudents) {
            totalStudents.textContent =
                result.count ?? result.data?.length ?? 0;
        }

        // Display Recent Students
        const tableBody = document.getElementById("recentStudents");

        if (tableBody) {
            tableBody.innerHTML = "";

            result.data.forEach(student => {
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

                tableBody.appendChild(row);
            });
        }

    } catch (error) {
        console.error("Cannot connect to Student API:", error);
    }
}

// Run Dashboard APIs
testStudentAPI();

loadDashboardStatistics("/teachers", "totalTeachers");
loadDashboardStatistics("/courses", "totalCourses");
loadDashboardStatistics("/classes", "totalClasses");
