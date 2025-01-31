document.addEventListener("DOMContentLoaded", function () {
    const callback = (responseStatus, responseData) => {
        console.log("responseStatus:", responseStatus);
        console.log("responseData:", responseData);

        const userList = document.getElementById("userList");
        userList.innerHTML = ""; // Clear previous content

        if (!responseData || responseData.length === 0) {
            userList.innerHTML = `<p class="text-center mt-3">No users found.</p>`;
            return;
        }

        // Create user cards
        responseData.forEach((user) => {
            const displayItem = document.createElement("div");
            displayItem.className = "card user-card my-3 p-3";
            displayItem.innerHTML = `
              <div class="card user-card my-3 p-3 shadow-sm">
    <div class="row align-items-center">
        <!-- Profile Image & Username -->
        <div class="col-12 col-sm-4 text-center">
            <img src="./images/profile_default.jpg" class="profile-img rounded-circle mb-2" alt="${user.username}">
            <h5 class="name fw-bold">${user.username}</h5>
        </div>
        
        <!-- User Details (Email & Skillpoints) -->
        <div class="col-12 col-sm-4 text-center">
            <div class="label text-muted">Email</div>
            <div class="stat fw-semibold">${user.email}</div>
        </div>
        
        <div class="col-12 col-sm-4 text-center">
            <div class="label text-muted">Skillpoints</div>
            <div class="stat fw-semibold">${user.skillpoints}</div>
        </div>
    </div>
</div>

            `;

            userList.appendChild(displayItem);
        });
    };

    fetchMethod(currentUrl + "/api/users/all", callback);
});
