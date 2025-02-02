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
                                    <img src="./images/profile_${randomInt}.jpg" alt="${user.username}" class="profimg img-fluid">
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
