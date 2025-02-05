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
                <div class="challenge-card">
                    <div class="card-body">
                        <div class="card-text">
                            <h5 class="challenges-card-title mt-5">${challenge.challenge}</h5>
                        <p class="card-text">
                            Challenge ID: ${challenge.challenge_id}<br>
                            Skillpoints: ${challenge.skillpoints}<br>
                        </p>

                            <!-- Button Container for Side-by-Side Alignment -->
<div class="d-flex justify-content-center align-items-center gap-3 mt-3">
    <!-- Edit Button -->
    <button class="btn edit-btn" data-id="${challenge.challenge_id}" data-bs-toggle="modal" data-bs-target="#editChallengeModal">
        Edit
    </button>

    <!-- Delete Button -->
    <button class="btn delete-btn" data-id="${challenge.challenge_id}">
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
                        <h5 class="mt-5"> ${challenge.notes}</h5>
                        <p class="card-text mt-4">
                            Challenge ID: ${challenge.challenge_id}<br>
                             ${challenge.completed ? "Challenge fully completed" : "Challenge partially attempted"}<br>
                        </p>
                        <button class="btn reviewBtn mt-3" data-id="${challenge.challenge_id}" 
                                style="background: url('../images/review_btn.png') no-repeat center; 
                                       background-size: contain; width: 90px; height: 90px; border: none;">
                            </button>
                    </div>
                </div>
            `;
            attemptList.appendChild(displayItem);

        });
    };

    fetchMethod(currentUrl + "/api/challenges/attempts", callback, "GET", null, token);
});





document.addEventListener("DOMContentLoaded", function () {
    const token = localStorage.getItem("token");
    let selectedStars = 0;
    let challengeId = null;

    // Event listener for review button clicks
    document.addEventListener("click", function (event) {
        if (event.target.classList.contains("reviewBtn")) {
            challengeId = event.target.getAttribute("data-id"); // Get challenge ID
            selectedStars = 0;
            document.querySelectorAll(".star").forEach(star => star.classList.remove("selected")); // Reset stars
            document.getElementById("reviewText").value = ""; // Reset text box
            new bootstrap.Modal(document.getElementById("reviewModal")).show();
        }
    });

    // Star rating selection logic
    document.querySelectorAll(".star").forEach(star => {
        star.addEventListener("click", function () {
            selectedStars = this.getAttribute("data-value");
            document.querySelectorAll(".star").forEach(s => s.classList.remove("selected"));
            this.classList.add("selected");
            let prev = this.previousElementSibling;
            while (prev) {
                prev.classList.add("selected");
                prev = prev.previousElementSibling;
            }
        });
    });

    // Submit review function
    document.getElementById("submitReview").addEventListener("click", function () {
        const reviewText = document.getElementById("reviewText").value.trim();

        if (!selectedStars || reviewText === "") {
            alert("Please select a star rating and write a review.");
            return;
        }

        const reviewData = {
            review: reviewText,
            stars: parseInt(selectedStars)
        };

        fetchMethod(currentUrl + `/api/review/${challengeId}`, (status, response) => {
            console.log("Response Status:", status);
            console.log("Response Data:", response);
            alert("Review submitted successfully!");
            bootstrap.Modal.getInstance(document.getElementById("reviewModal")).hide(); // Close modal
        }, "POST", reviewData, token);
    });
});



