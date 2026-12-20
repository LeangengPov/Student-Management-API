
// const API_URL = "http://localhost:3000/api";

// // Function សម្រាប់ហៅ Backend API
// async function apiRequest(endpoint, options = {}) {
//     try {
//         const token = localStorage.getItem("token");

//         const response = await fetch(`${API_URL}${endpoint}`, {
//             ...options,
//             headers: {
//                 "Content-Type": "application/json",
//                 ...(token && {
//                     "Authorization": `Bearer ${token}`
//                 }),
//                 ...options.headers
//             }
//         });

//         const result = await response.json();

//         if (!response.ok) {
//             throw new Error(
//                 result.message || `HTTP Error: ${response.status}`
//             );
//         }

//         return result;

//     } catch (error) {
//         console.error("API Error:", error);
//         throw error;
//     }
// }


// const API_URL = "http://localhost:3000/api";

// async function apiRequest(endpoint, options = {}) {
//     const token = localStorage.getItem("token");

//     const headers = {
//         "Content-Type": "application/json",
//         ...options.headers
//     };

//     if (token) {
//         headers.Authorization = `Bearer ${token}`;
//     }

//     try {
//         const response = await fetch(`${API_URL}${endpoint}`, {
//             ...options,
//             headers
//         });

//         const result = await response.json();

//         if (!response.ok) {
//             throw new Error(
//                 result.message || `HTTP Error: ${response.status}`
//             );
//         }

//         return result;

//     } catch (error) {
//         console.error("API Error:", error);
//         throw error;
//     }
// }











const API_URL = "http://localhost:3000/api";

async function apiRequest(endpoint, options = {}) {
    const token = localStorage.getItem("token");

    const headers = {
        "Content-Type": "application/json",
        ...options.headers
    };

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    try {
        const response = await fetch(`${API_URL}${endpoint}`, {
            ...options,
            headers
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.message || `HTTP Error: ${response.status}`
            );
        }

        return result;

    } catch (error) {
        console.error("API Error:", error);
        throw error;
    }
}

