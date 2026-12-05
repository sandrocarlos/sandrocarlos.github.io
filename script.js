// Close the welcome modal
document.getElementById("closeModal").addEventListener("click", function() {
    document.getElementById("welcomeModal").style.display = "none";
});

// Display featured content based on project count
let projectCount = document.querySelectorAll("#projects a").length;

if (projectCount < 3) {
    document.getElementById("universityResources").style.display = "block";
    document.getElementById("personalProjects").style.display = "block";
}
else {
    document.getElementById("universityResources").style.display = "none";
    document.getElementById("personalProjects").style.display = "block";
}

// Loop through skills array to create a bulleted list
const skills = ["SQL", "SAS", "Tableau", "Python", "C#"];

for (let i = 0; i < skills.length; i++) {
    const listItem = document.createElement("li");
    listItem.textContent = skills[i];
    document.getElementById("skillsList").appendChild(listItem);
}

// Retrieve saved dark mode preference
if (localStorage.getItem("darkMode") === "enabled") {
    document.body.classList.add("darkMode");
    document.getElementById("darkMode").checked = true;
}

// Toggle dark mode and save preference
document.getElementById("darkMode").addEventListener("change", function() {
    if (document.getElementById("darkMode").checked) {
        document.body.classList.add("darkMode");
        localStorage.setItem("darkMode", "enabled");
    }
    else {
        document.body.classList.remove("darkMode");
        localStorage.setItem("darkMode", "disabled");
    }
});

// Add a new project description
let newProject = document.createElement("p");

newProject.textContent = "My latest project is SafePlate, an Android mobile application designed to help users find restaurants that accommodate food allergies.";

document.getElementById("projects").appendChild(newProject);

// Modify existing elements
document.querySelector("#projects h2").textContent = "My Software Development Projects";

document.getElementById("about").style.backgroundColor = "lightgray";

// Display a timed confirmation message
function submitMessage(event) {
    event.preventDefault();

    let statusMessage = document.createElement("p");
    statusMessage.textContent = "Sending message...";

    document.getElementById("contactForm").appendChild(statusMessage);

    setTimeout(function() {
        statusMessage.textContent = "Message sent successfully!";
        statusMessage.style.color = "green";
    }, 3000);
}

document.getElementById("contactForm").addEventListener("submit", submitMessage);