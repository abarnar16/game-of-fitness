const randomInt = Math.floor(Math.random() * 6) + 1;


//Get profile details
document.addEventListener("DOMContentLoaded", function () {
    const token = localStorage.getItem("token");

    const callback = (responseStatus, responseData) => {
        console.log("Response Status:", responseStatus);
        console.log("Response Data:", responseData);

        if (responseStatus === 200) {
            const characterList = document.getElementById("characterList");
            if (!characterList) {
                console.error("characterList element not found in the DOM");
                return;
            }

            const user = responseData[0];

            // Store skillpoints in local storage
            localStorage.setItem("skillpoints", user.skillpoints);

            const displayItem = document.createElement("div");
            displayItem.className = "col-12";
            displayItem.innerHTML = `
                <div class="profile-body row p-5">
                    <div class="profile-img col-lg-5 col-md-6">
                        <img src="./images/users/profile_${randomInt}.jpg" alt="${user.username}" class="img-fluid profimg" id="profileImage">
                    </div>
                    <div class="profile-text col-lg-7 col-md-6">
                        <div class="name" id="profileUsername">${user.username}</div>
                        <div class="email" id="profileEmail">${user.email}</div>
                        <div class="id">User ID: ${user.user_id}</div>
                        <div class="points">Skillpoints: <span id="profileSkillpoints">${user.skillpoints}</span></div>

                        <!-- Button to go to getAllUsers.html -->
                        <div class="mt-3">
                            <a href="#" class="btn w-100 w-md-auto" id="usersBtn" data-bs-toggle="modal" data-bs-target="#userModal">
                                View All Users
                            </a>
                        </div>
                    </div>
                </div>
            `;
            characterList.appendChild(displayItem);
        } else {
            console.error("Failed to fetch user data. Status:", responseStatus);
        }
    };

    fetchMethod(currentUrl + `/api/users`, callback, "GET", null, token);
});

// Edit user dynamically without refreshing the page
document.addEventListener("DOMContentLoaded", function () {
    const token = localStorage.getItem("token");
    if (!token) return;

    const editUserForm = document.getElementById("editUserForm");

    // Open Modal When "Edit User" Button is Clicked
    document.getElementById("Edit").addEventListener("click", function () {
        let modal = new bootstrap.Modal(document.getElementById("editUserModal"));
        modal.show();

        // Populate fields with current values
        document.getElementById("editUsername").value = document.getElementById("profileUsername").textContent.trim();
        document.getElementById("editEmail").value = document.getElementById("profileEmail").textContent.trim();
    });

    // Function to Post Updated User Data
    editUserForm.addEventListener("submit", function (event) {
        event.preventDefault(); // Prevent form from refreshing

        const username = document.getElementById("editUsername").value.trim();
        const email = document.getElementById("editEmail").value.trim();

        if (!username || !email) {
            alert("Please fill out all fields before submitting.");
            return;
        }

        const requestData = { username, email };

        fetchMethod(currentUrl + "/api/users", function(responseStatus, responseData) {
            console.log("User Update Response:", responseStatus, responseData);

            if (responseStatus === 200) {
                alert("User updated successfully!");

                // Update UI dynamically
                document.getElementById("profileUsername").textContent = username;
                document.getElementById("profileEmail").textContent = email;

                // Update local storage
                localStorage.setItem("username", username);
                localStorage.setItem("email", email);

                // Close Modal
                let modalElement = document.getElementById("editUserModal");
                let modalInstance = bootstrap.Modal.getInstance(modalElement);
                modalInstance.hide();
            } else {
                alert("Failed to update user. " + (responseData.message || ""));
            }
        }, "PUT", requestData, token);
    });
});

// Fetch and display all users ]
document.addEventListener("DOMContentLoaded", function () {
    const modalBody = document.getElementById("modalUserList");
    const userModalElement = document.getElementById("userModal");

    if (typeof fetchMethod !== "function") {
        console.error("🚨 fetchMethod is not defined.");
        return;
    }

    document.addEventListener("click", function (event) {
        const target = event.target;
        if (target && target.id === "usersBtn") {
            event.preventDefault();
            modalBody.innerHTML = `<p class="text-center">Loading users...</p>`;

            fetchMethod(currentUrl + "/api/users/all", (responseStatus, responseData) => {
                console.log("responseStatus:", responseStatus);
                console.log("responseData:", responseData);

                if (responseStatus !== 200 || !responseData || responseData.length === 0) {
                    modalBody.innerHTML = `<p class="text-center mt-3 text-danger">Failed to load users or no users found.</p>`;
                    return;
                }

                modalBody.innerHTML = "";

                responseData.forEach((user) => {
                    const randomInt = Math.floor(Math.random() * 6) + 1;

                    const displayItem = document.createElement("div");
                    displayItem.className = "card user-card my-2 p-2";

                    displayItem.innerHTML = `
                        <div class="container-fluid">
                            <div class="row align-items-center">
                                <!-- Profile Image -->
                                <div class="col-3 col-md-2 text-center">
                                    <img src="./images/users/profile_${randomInt}.jpg" alt="${user.username}" class="profimg img-fluid">
                                </div>
                                <!-- User Info -->
                                <div class="col-9 col-md-10 d-flex justify-content-between align-items-center">
                                    <div class="fw-bold name">${user.username}</div>
                                    <div class="email">${user.email}</div>
                                    <div class="skillpoints">Skillpoints: ${user.skillpoints}</div>
                                </div>
                            </div>
                        </div>
                    `;

                    modalBody.appendChild(displayItem);
                });

                const userModal = new bootstrap.Modal(userModalElement);
                userModal.show();
            });
        }
    });

    userModalElement.addEventListener("hidden.bs.modal", function () {
        console.log("🛠 Cleaning up after modal close...");
        document.querySelectorAll(".modal-backdrop").forEach((el) => el.remove());
        document.body.classList.remove("modal-open");
        document.body.style.overflow = "auto";
        document.activeElement.blur();
    });
});
