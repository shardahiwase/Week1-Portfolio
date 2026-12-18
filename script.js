
console.log("JavaScript is working!");

const button = document.createElement("button");

button.textContent = "🌙 Dark Mode";
button.id = "themeToggle";

button.style.position = "fixed";
button.style.top = "15px";
button.style.right = "15px";
button.style.padding = "10px 15px";
button.style.cursor = "pointer";
button.style.zIndex = "1000";
button.style.backgroundColor = "#173b57";
button.style.color = "white";
button.style.border = "none";
button.style.borderRadius = "5px";

document.body.appendChild(button);

const style = document.createElement("style");

style.textContent = `
body {
    background: #f3f6fc !important;
    color: #263445 !important;
}

body section,
body .card {
    background: white !important;
}

body h2,
body h3 {
    color: #173b57 !important;
}

body p,
body li,
body label {
    color: #263445 !important;
}

body .skills li {
    color: #173b57 !important;
    font-weight: bold !important;
}

body.dark-mode {
    background: #121212 !important;
    color: white !important;
}

body.dark-mode section,
body.dark-mode .card {
    background: #1e1e1e !important;
}

body.dark-mode h2,
body.dark-mode h3,
body.dark-mode p,
body.dark-mode li,
body.dark-mode label {
    color: white !important;
}

body.dark-mode .skills li {
    background: #34495e !important;
    color: #ffffff !important;
    font-weight: 700 !important;
    opacity: 1 !important;
    text-shadow: none !important;
    border: 1px solid #ffffff !important;
}

body.dark-mode input,
body.dark-mode textarea {
    background: #292929 !important;
    color: white !important;
    border-color: #666 !important;
}

body.dark-mode input::placeholder,
body.dark-mode textarea::placeholder {
    color: #cccccc !important;
}
`;

document.head.appendChild(style);

const contactForm = document.querySelector("#contact form");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        alert("Please fill in all fields!");
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email address!");
        return;
    }

    alert("Thank you! Your message has been submitted successfully.");

    contactForm.reset();
});

button.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        button.textContent = "☀️ Light Mode";
    } else {
        button.textContent = "🌙 Dark Mode";
    }
});

const topButton = document.createElement("button");

topButton.textContent = "↑ Top";

topButton.style.position = "fixed";
topButton.style.bottom = "20px";
topButton.style.right = "20px";
topButton.style.padding = "12px 18px";
topButton.style.display = "none";
topButton.style.zIndex = "1000";

document.body.appendChild(topButton);

window.addEventListener("scroll", function () {
    if (window.scrollY > 200) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }
});

topButton.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
