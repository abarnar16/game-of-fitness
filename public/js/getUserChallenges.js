document.addEventListener("DOMContentLoaded", function () {
    const token = localStorage.getItem("token");

    const callback = (responseStatus, responseData) => {
        console.log("responseStatus:", responseStatus);
        console.log("responseData:", responseData);

        const challengeList = document.getElementById("challengeList");
        challengeList.innerHTML = ""; // Clear existing content

        if (!responseData || responseData.length === 0) {
            const emptyMessage = document.createElement("div");
            emptyMessage.className = "d-flex justify-content-center";
            emptyMessage.innerHTML = `
                <div class="userChal-error text-center mt-3 col-8">
                    <h3>No challenges created</h3>
                    <p>You currently have not created any challenge</p>
                    <a href="challenges.html" class="btn btn-primary mt-2">Create Challenges</a>
                </div>
            `;
            challengeList.appendChild(emptyMessage);
            return;
        }

        responseData.forEach((challenge) => {
            const displayItem = document.createElement("div");
            displayItem.className = "col-lg-3 col-md-4 col-sm-6 col-xs-12 p-3";
            displayItem.innerHTML = `
                <div class="card">
                    <div class="card-body">
                        <div class="card-text">
                            <strong>Challenge ID:</strong> ${challenge.challenge_id} <br>
                            <strong>Challenge:</strong> ${challenge.challenge} <br>
                            <strong>Skillpoints:</strong> ${challenge.skillpoints} <br>

                            <!-- Edit Button -->
                            <div class="button-container">
                                <button class="btn btn-primary edit-btn" data-id="${challenge.challenge_id}" data-bs-toggle="modal" data-bs-target="#editChallengeModal">
                                    Edit
                                </button>
                            </div>

                            <!-- Delete Button -->
                            <div class="button-container">
                                <button class="btn btn-danger delete-btn" data-id="${challenge.challenge_id}">
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            challengeList.appendChild(displayItem);
        });
    };

    // Attach event listener to the challengeList container
    document.getElementById("challengeList").addEventListener("click", function (event) {
        let clickedButton = event.target; // Get the clicked element

        if (clickedButton.classList.contains("edit-btn") || clickedButton.classList.contains("delete-btn")) {
            const challengeId = clickedButton.getAttribute("data-id");
            localStorage.setItem("selectedChallengeId", challengeId);
            console.log("Stored Challenge ID in localStorage:", challengeId);
        }
    });

    // Fetch challenges from API
    fetchMethod(currentUrl + `/api/challenges/user`, callback, "GET", null, token);
});


document.addEventListener("DOMContentLoaded", function () {
    const token = localStorage.getItem("token");

    const callback = (responseStatus, responseData) => {
        console.log("responseStatus:", responseStatus);
        console.log("responseData:", responseData);

        const attemptList = document.getElementById("attemptList");
        attemptList.innerHTML = ""; // Clear previous content

        if (!responseData || responseData.length === 0) {
            attemptList.innerHTML = "<p>No challenges attempted</p>";
            return;
        }

        // Create elements for each challenge
        responseData.forEach(challenge => {
            const displayItem = document.createElement("div");
            displayItem.className = "col-lg-3 col-md-4 col-sm-6 col-xs-12 p-3";
            displayItem.innerHTML = `
                <div class="challenge-card position-relative">
                    <div class="card-body" id="card${challenge.challenge_id}">
                        <img src="./images/challenge_${challenge.challenge_id}.jpg" class="challenges-card-img">
                        <p class="card-text">
                            Challenge ID: ${challenge.challenge_id}<br>
                            Creator ID: ${challenge.user_id}<br>
                            Notes: ${challenge.notes}<br>
                            Completed: ${challenge.completed ? "Yes" : "No"}<br>
                        </p>
                        <div class="review-stars">
                            <span class="star" data-value="1">&#9733;</span>
                            <span class="star" data-value="2">&#9733;</span>
                            <span class="star" data-value="3">&#9733;</span>
                            <span class="star" data-value="4">&#9733;</span>
                            <span class="star" data-value="5">&#9733;</span>
                        </div>
                    </div>
                </div>
            `;
            attemptList.appendChild(displayItem);

            // Add event listeners for star rating
            const stars = displayItem.querySelectorAll(".star");
            stars.forEach(star => {
                star.addEventListener("click", function () {
                    const rating = this.getAttribute("data-value");
                    alert(`You rated challenge ${challenge.challenge_id} with ${rating} stars!`);
                    // Here you could send the rating to your backend via an API call
                });
            });
        });
    };

    fetchMethod(currentUrl + "/api/challenges/attempts", callback, "GET", null, token);
});



