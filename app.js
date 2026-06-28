// API URL
const apiUrl = "https://jsonplaceholder.typicode.com/users";

// Function to fetch users
async function fetchUsers() {

    const status = document.getElementById("status-container");
    const userGrid = document.getElementById("user-grid");

    status.innerHTML = "Loading users...";

    try {

        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        const users = await response.json();

        status.innerHTML = "";

        displayUsers(users);

    }

    catch (error) {

        status.innerHTML = "Unable to load users. Please try again.";

    }

}

// Function to display users
function displayUsers(users) {

    const userGrid = document.getElementById("user-grid");

    users.forEach(function(user) {

        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `
            <h2>${user.name}</h2>

            <p><strong>Email:</strong> ${user.email}</p>

            <p><strong>Phone:</strong> ${user.phone}</p>

            <p><strong>Website:</strong> ${user.website}</p>

            <p><strong>Company:</strong> ${user.company.name}</p>
        `;

        userGrid.appendChild(card);

    });

}

// Call the function
fetchUsers();