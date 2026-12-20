
// const loginForm = document.getElementById("loginForm");

// loginForm.addEventListener("submit", async function(event) {
//     event.preventDefault();

//     const email = document.getElementById("email").value.trim();
//     const password = document.getElementById("password").value;
//     const message = document.getElementById("loginMessage");

//     try {
//         const result = await apiRequest("/auth/login", {
//             method: "POST",
//             body: JSON.stringify({
//                 email,
//                 password
//             })
//         });

//         if (result.success && result.token) {
//             // Save JWT Token
//             localStorage.setItem("token", result.token);

//             // Check Admin Role
//             if (result.user.role === "admin") {
//                 window.location.href = "admin.html";
//             } else {
//                 message.textContent = "You do not have Admin permission.";
//                 message.style.color = "red";
//             }
//         }

//     } catch (error) {
//         message.textContent = error.message;
//         message.style.color = "red";
//     }
// });


// const loginForm = document.getElementById("loginForm");

// loginForm.addEventListener("submit", async function(event) {
//     event.preventDefault();

//     const email = document.getElementById("email").value.trim();
//     const password = document.getElementById("password").value;
//     const message = document.getElementById("loginMessage");

//     try {
//         message.textContent = "Checking login...";
//         message.style.color = "blue";

//         const result = await apiRequest("/auth/login", {
//             method: "POST",
//             body: JSON.stringify({ email, password })
//         });

//         console.log("Login Response:", result);

//         if (!result.success || !result.token) {
//             throw new Error(result.message || "Login failed");
//         }

//         if (result.user?.role !== "admin") {
//             localStorage.removeItem("token");
//             message.textContent = "You do not have Admin permission.";
//             message.style.color = "red";
//             return;
//         }

//         localStorage.setItem("token", result.token);

//         message.textContent = "Login successful!";
//         message.style.color = "green";

//         window.location.replace("index.html");

//     } catch (error) {
//         console.error("Login Error:", error);
//         message.textContent = error.message;
//         message.style.color = "red";
//     }
// });
























const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const message = document.getElementById("loginMessage");

    try {
        message.textContent = "Checking login...";
        message.style.color = "blue";

        const result = await apiRequest("/auth/login", {
            method: "POST",
            body: JSON.stringify({ email, password })
        });

        console.log("Login Response:", result);

        if (!result.success || !result.token) {
            throw new Error(result.message || "Login failed");
        }

        if (result.user?.role !== "admin") {
            localStorage.removeItem("token");
            message.textContent = "You do not have Admin permission.";
            message.style.color = "red";
            return;
        }

        localStorage.setItem("token", result.token);

        message.textContent = "Login successful!";
        message.style.color = "green";

        window.location.replace("index.html");

    } catch (error) {
        console.error("Login Error:", error);
        message.textContent = error.message;
        message.style.color = "red";
    }
});


