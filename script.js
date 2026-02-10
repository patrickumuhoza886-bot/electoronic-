// Smooth Scroll
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });
}

// When page loads
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("loginForm");

    // LOGIN PAGE LOGIC
    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            const fullname = document.getElementById("fullname").value.trim();
            const studentId = document.getElementById("studentId").value.trim();
            const errorMsg = document.getElementById("errorMsg");

            // Validation
            if (fullname === "" || studentId === "") {
                errorMsg.textContent = "All fields are required.";
                return;
            }

            if (studentId.length < 4) {
                errorMsg.textContent = "Student ID must be at least 4 characters.";
                return;
            }

            // Save to localStorage
            localStorage.setItem("studentName", fullname);
            localStorage.setItem("studentId", studentId);

            // Redirect
            window.location.href = "index.html";
        });
    }

    // HOME PAGE LOGIC
    const welcomeMessage = document.getElementById("welcomeMessage");

    if (welcomeMessage) {
        const savedName = localStorage.getItem("studentName");
        const savedId = localStorage.getItem("studentId");

        if (savedName && savedId) {
            welcomeMessage.textContent = 
                `Welcome ${savedName} (ID: ${savedId})`;
        } else {
            // If not logged in, send back to login
            window.location.href = "login.html";
        }
    }
});

// Logout function
function logout() {
    localStorage.removeItem("studentName");
    localStorage.removeItem("studentId");
    window.location.href = "login.html";
}
