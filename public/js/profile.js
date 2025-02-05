const randomInt = Math.floor(Math.random() * 6) + 1;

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
                        <img src="./images/profile_${randomInt}.jpg" alt="${user.username}" class="img-fluid profimg">
                    </div>
                    <div class="profile-text col-lg-7 col-md-6">
                        <div class="name">${user.username}</div>
                        <div class="email">${user.email}</div>
                        <div class="id">User ID: ${user.user_id}</div>
                        <div class="points">Skillpoints: ${user.skillpoints}</div>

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


  //edit user 

    document.addEventListener("DOMContentLoaded", function () {
        const token = localStorage.getItem("token");
        if (!token) return;

        const editUserForm = document.getElementById("editUserForm");

        // Open Modal When "Edit User" Button is Clicked
        document.getElementById("Edit").addEventListener("click", function () {
            let modal = new bootstrap.Modal(document.getElementById("editUserModal"));
            modal.show();

            // Optional: Fetch current user details (if stored locally)
            const storedUsername = localStorage.getItem("username");
            const storedEmail = localStorage.getItem("email");

            document.getElementById("editUsername").value = storedUsername || "";
            document.getElementById("editEmail").value = storedEmail || "";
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
                    
                    // Update local storage (if needed)
                    localStorage.setItem("username", username);
                    localStorage.setItem("email", email);

                    // Close Modal
                    let modalElement = document.getElementById("editUserModal");
                    let modalInstance = bootstrap.Modal.getInstance(modalElement);
                    modalInstance.hide();

                    location.reload(); // Refresh page after update
                } else {
                    alert("Failed to update user. " + (responseData.message || ""));
                }
            }, "PUT", requestData, token);
        });
    });



