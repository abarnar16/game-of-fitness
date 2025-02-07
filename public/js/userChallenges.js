// GET user's created challenges dynamically
document.addEventListener("DOMContentLoaded", function () {
    const token = localStorage.getItem("token");

    if (!token) return;

    // Function to refresh the challenge list dynamically
    function refreshChallengeList() {
        fetchMethod(currentUrl + "/api/challenges/user", (responseStatus, responseData) => {
            const challengeList = document.getElementById("challengeList");
            challengeList.innerHTML = ""; // Clear existing content

            if (responseStatus !== 200 || !responseData || responseData.length === 0) {
                // Display a message when no challenges exist
                challengeList.innerHTML = `
                    <div class="userChal-error text-center mt-3 col-8">
                        <h3>No challenges created</h3>
                        <p>You currently have not created any challenge</p>
                        <a href="challenges.html" class="btn btn-primary mt-2">Create Challenges</a>
                    </div>
                `;
                return;
            }

            responseData.forEach((challenge) => {
                const displayItem = document.createElement("div");
                displayItem.className = "col-lg-3 col-md-4 col-sm-6 col-xs-12 p-3";
                displayItem.setAttribute("data-id", challenge.challenge_id); // Assign ID for dynamic updates
                displayItem.innerHTML = `
                    <div class="challenge-card">
                        <div class="card-body">
                            <div class="card-text">
                                <h5 class="challenges-card-title mt-5">${challenge.challenge}</h5>
                                <p class="card-text">
                                    Challenge ID: ${challenge.challenge_id}<br>
                                    Skillpoints: <span class="skillpoints">${challenge.skillpoints}</span>
                                </p>
                                <div class="d-flex justify-content-center align-items-center gap-3 mt-3">
                                    <button class="btn edit-btn" data-id="${challenge.challenge_id}" data-bs-toggle="modal" data-bs-target="#editChallengeModal">Edit</button>
                                    <button class="btn delete-btn" data-id="${challenge.challenge_id}">Delete</button>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                challengeList.appendChild(displayItem);
            });
        }, "GET", null, token);
    }

    // Attach event listener to the challengeList container (for Edit/Delete buttons)
    document.getElementById("challengeList").addEventListener("click", function (event) {
        const clickedButton = event.target;
        const challengeId = clickedButton.getAttribute("data-id");

        if (clickedButton.classList.contains("edit-btn")) {
            localStorage.setItem("selectedChallengeId", challengeId);
        } else if (clickedButton.classList.contains("delete-btn")) {
            deleteChallenge(challengeId);
        }
    });

    refreshChallengeList(); // Initial load of challenges

    // Function to handle challenge deletion dynamically
    function deleteChallenge(challengeId) {
        if (!challengeId) {
            alert("Error: No challenge ID found.");
            return;
        }

        if (!confirm("Are you sure you want to delete this challenge?")) return;

        fetchMethod(currentUrl + `/api/challenges/${challengeId}`, (responseStatus) => {
            if (responseStatus === 204) {
                document.querySelector(`[data-id="${challengeId}"]`).remove(); // Remove element from UI
            } else {
                alert("Failed to delete challenge.");
            }
        }, "DELETE", null, token);
    }
});

// EDIT CHALLENGE
document.addEventListener("DOMContentLoaded", function () {
    const token = localStorage.getItem("token");
    if (!token) return;

    const editChallengeForm = document.getElementById("editChallengeForm");

    // Load existing challenge details when modal opens
    document.getElementById("editChallengeModal").addEventListener("show.bs.modal", function () {
        const challengeId = localStorage.getItem("selectedChallengeId");

        if (challengeId) {
            fetchMethod(currentUrl + `/api/challenges/${challengeId}`, (responseStatus, responseData) => {
                if (responseStatus === 200) {
                    document.getElementById("challengeName").value = responseData.challenge || "";
                    document.getElementById("challengeSkillpoints").value = responseData.skillpoints || "";
                }
            }, "GET", null, token);
        }
    });

    // Handle challenge update dynamically
    editChallengeForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const challengeId = localStorage.getItem("selectedChallengeId");
        if (!challengeId) {
            alert("Error: No challenge selected for editing.");
            return;
        }

        const challengeName = document.getElementById("challengeName").value.trim();
        const challengeSkillpoints = document.getElementById("challengeSkillpoints").value.trim();

        if (!challengeName || !challengeSkillpoints) {
            alert("Please fill out all fields before submitting.");
            return;
        }

        const data = { challenge: challengeName, skillpoints: challengeSkillpoints };

        fetchMethod(currentUrl + `/api/challenges/${challengeId}`, (responseStatus) => {
            if (responseStatus === 200) {
                localStorage.removeItem("selectedChallengeId");
                updateChallengeUI(challengeId, challengeName, challengeSkillpoints); // Update UI dynamically
                bootstrap.Modal.getInstance(document.getElementById("editChallengeModal")).hide(); // Close modal
            } else {
                alert("Failed to update challenge.");
            }
        }, "PUT", data, token);
    });

    // Function to update challenge details dynamically in UI
    function updateChallengeUI(challengeId, newName, newSkillpoints) {
        const challengeCard = document.querySelector(`[data-id="${challengeId}"]`);
        if (challengeCard) {
            challengeCard.querySelector(".challenges-card-title").textContent = newName;
            challengeCard.querySelector(".skillpoints").textContent = newSkillpoints;
        }
    }
});
