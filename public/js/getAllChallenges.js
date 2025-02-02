document.addEventListener("DOMContentLoaded", function () {
    const token = localStorage.getItem("token");

    const callback = (responseStatus, responseData) => {
        console.log("responseStatus:", responseStatus);
        console.log("responseData:", responseData);

        const challengeList = document.getElementById("challengeList");
        responseData.forEach((challenge) => {
            const displayItem = document.createElement("div");
            displayItem.className = "col-lg-3 col-md-4 col-sm-6 col-xs-12 p-3";

            displayItem.innerHTML = `
                <div class="challenge-card" id="cardContainer${challenge.challenge_id}">
                    <!-- Front Side -->
                    <div class="card-body">
                        <h5 class="challenges-card-title">${challenge.challenge}</h5>
                        <p class="card-text">
                            Challenge ID: ${challenge.challenge_id}<br>
                            Creator ID: ${challenge.creator_id}<br>
                            Skillpoints: ${challenge.skillpoints}<br>
                        </p>
                        <div class="d-flex justify-content-center align-items-center gap-3 m-3">
                            <button class="btn attemptBtn" data-id="${challenge.challenge_id}" 
                                style="background: url('../images/attempted_btn.png') no-repeat center; 
                                       background-size: contain; width: 90px; height: 90px; border: none;">
                            </button>
                            <button class="btn completeBtn" data-id="${challenge.challenge_id}" 
                                style="background: url('../images/completed_btn.png') no-repeat center; 
                                       background-size: contain; width: 90px; height: 90px; border: none;">
                            </button>
                        </div>
                    </div>

                    <!-- Back Side for Notes Submission -->
                    <div class="card-body card-back">
                        <h5>Add Notes</h5>
                        <textarea id="challengeNotes${challenge.challenge_id}" class="form-control" 
                                   rows="3"></textarea>
                        <div class="d-flex justify-content-center align-items-center gap-3 mt-1 buttons">
    <button class="btn submitNotesBtn flex-grow-1" data-id="${challenge.challenge_id}">Submit</button>
    <button class="btn flipBackBtn flex-grow-1">Cancel</button>
</div>

                    </div>
                </div>
            `;

            challengeList.appendChild(displayItem);

            const cardContainer = document.getElementById(`cardContainer${challenge.challenge_id}`);

            // Flip the card when clicking Attempted or Completed
            cardContainer.querySelector(".attemptBtn").addEventListener("click", function () {
                cardContainer.classList.add("flip");
                localStorage.setItem("isChallengeCompleted", "false"); // Mark as attempted
            });

            cardContainer.querySelector(".completeBtn").addEventListener("click", function () {
                cardContainer.classList.add("flip");
                localStorage.setItem("isChallengeCompleted", "true"); // Mark as completed
            });

            // Flip back when clicking Cancel
            cardContainer.querySelector(".flipBackBtn").addEventListener("click", function () {
                cardContainer.classList.remove("flip");
            });

            // Submit notes when clicking the submit button
            cardContainer.querySelector(".submitNotesBtn").addEventListener("click", function () {
                const challengeId = this.getAttribute("data-id");
                const notes = document.getElementById(`challengeNotes${challengeId}`).value;
                const isCompleted = localStorage.getItem("isChallengeCompleted") === "true";

                if (!notes.trim()) {
                    alert("Please enter notes before submitting.");
                    return;
                }

                function formatDateForMySQL(date) {
                    const pad = (num) => num.toString().padStart(2, "0");
                    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ` +
                           `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
                }

                const requestData = {
                    completed: isCompleted,
                    creation_date: formatDateForMySQL(new Date()),
                    notes: notes
                };

                // Use existing fetchMethod to submit notes
                fetchMethod(currentUrl + `/api/challenges/${challengeId}`, function(responseStatus, responseData) {
                    console.log("Challenge status updated:", responseStatus, responseData);

                    if (responseStatus === 201) {
                        alert("Notes successfully submitted!");
                        cardContainer.classList.remove("flip"); // Flip back after successful submission
                    } else {
                        alert("Failed to submit notes.");
                    }
                }, "POST", requestData, token);
            });
        });
    };

    fetchMethod(currentUrl + "/api/challenges", callback);
});





    document.addEventListener("DOMContentLoaded", function () {
        const createChallengeButton = document.getElementById("createChallenge");
        const addChallengeForm = document.getElementById("addChallengeForm");

        // Open Modal When "Create Challenge!" Button is Clicked
        createChallengeButton.addEventListener("click", function (event) {
            event.preventDefault(); // Prevent default link behavior
            let modal = new bootstrap.Modal(document.getElementById("addChallengeModal"));
            modal.show();
        });

        // Function to Post a New Challenge Using Existing fetchMethod
        function postChallenge(event) {
            event.preventDefault(); // Prevent form from refreshing page

            const challenge = document.getElementById("challengeName").value;
            const skillpoints = document.getElementById("challengeSkillpoints").value;
            const token = localStorage.getItem("token");

            if (!challenge || !skillpoints) {
                alert("Please fill in all fields.");
                return;
            }

            const requestData = {
                challenge: challenge,
                skillpoints: parseInt(skillpoints),
            };

            // Use the existing fetchMethod function
            fetchMethod(currentUrl + "/api/challenges", function(responseStatus, responseData) {
                console.log("Challenge Created:", responseStatus, responseData);
                
                if (responseStatus === 201) {
                    alert("Challenge successfully created!");
                    location.reload(); 
                    // Close Modal After Successful Submission
                    let modalElement = document.getElementById("addChallengeModal");
                    let modalInstance = bootstrap.Modal.getInstance(modalElement);
                    modalInstance.hide();

                    addChallengeForm.reset(); // Reset Form Fields
                } else {
                    alert("Failed to create challenge.");
                }
            }, "POST", requestData, token);
        }

        // Attach Submit Event to Form
        addChallengeForm.addEventListener("submit", postChallenge);
    });






    document.addEventListener("DOMContentLoaded", function () {
        const token = localStorage.getItem("token");

        // Function to open the modal and store challenge_id in local storage
        function openNotesModal(challengeId, isCompleted) {
            localStorage.setItem("selectedChallengeId", challengeId);
            localStorage.setItem("isChallengeCompleted", isCompleted ? "true" : "false");

            let modal = new bootstrap.Modal(document.getElementById("notesModal"));
            modal.show();
        }

        // Function to post challenge status using existing fetchMethod
        function postChallengeStatus(event) {
            event.preventDefault(); // Prevent default form behavior

            const challengeId = localStorage.getItem("selectedChallengeId");
            const isCompleted = localStorage.getItem("isChallengeCompleted") === "true";
            const notes = document.getElementById("challengeNotes").value;

            if (!challengeId) {
                alert("No challenge selected.");
                return;
            }

            function formatDateForMySQL(date) {
              const pad = (num) => num.toString().padStart(2, "0");
              return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ` +
                     `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
          }
          

            const requestData = {
                completed: isCompleted,
                creation_date: formatDateForMySQL(new Date()),
                notes: notes
            };

            // Use the existing fetchMethod function
            fetchMethod(currentUrl + `/api/challenges/${challengeId}`, function(responseStatus, responseData) {
                console.log("Challenge status updated:", responseStatus, responseData);

                if (responseStatus === 201) {

                    // Close Modal
                    let modalElement = document.getElementById("notesModal");
                    let modalInstance = bootstrap.Modal.getInstance(modalElement);
                    modalInstance.hide();

                    localStorage.removeItem("selectedChallengeId");
                    localStorage.removeItem("isChallengeCompleted");

                    location.reload(); // Refresh the page after submission
                } else {
                    alert("Failed to update challenge.");
                }
            }, "POST", requestData, token);
        }

        // Attach event listeners to Attempted and Completed buttons dynamically
        document.addEventListener("click", function (event) {
            if (event.target.matches(".attemptBtn")) {
                const challengeId = event.target.getAttribute("data-id");
                openNotesModal(challengeId, false);
            } else if (event.target.matches(".completeBtn")) {
                const challengeId = event.target.getAttribute("data-id");
                openNotesModal(challengeId, true);
            }
        });

        // Attach submit event to modal button
        document.getElementById("submitNotes").addEventListener("click", postChallengeStatus);
    });






    document.addEventListener("DOMContentLoaded", function () {
        const token = localStorage.getItem("token");
        const userId = parseJwt(token)?.userId; // Extract user ID from the token
    
        document.addEventListener("click", function (event) {
            let card = event.target.closest(".challenge-card"); // Find the closest challenge card
    
            if (card) {
                let frontSide = card.querySelector(".card-body"); // Select the front side container
    
                // Ensure the clicked area is inside frontSide and NOT a button
                if (frontSide.contains(event.target) && !event.target.closest("button")) {
                    const challengeId = card.getAttribute("id").replace("cardContainer", ""); // Extract challenge ID
                    openReviewModal(challengeId);
                }
            }
        });
    
        function openReviewModal(challengeId) {
            const modal = new bootstrap.Modal(document.getElementById("viewReviewsModal"));
            const reviewsContainer = document.getElementById("reviewsContainer");
    
            // Show loading message
            reviewsContainer.innerHTML = `<p class="text-center">Loading reviews...</p>`;
    
            // Fetch reviews
            fetchMethod(`${currentUrl}/api/review/${challengeId}`, function (status, response) {
                if (status !== 200 || !response || response.length === 0) {
                    reviewsContainer.innerHTML = `<p class="text-center">No reviews available for this challenge.</p>`;
                    return;
                }
    
                // Generate reviews dynamically
                reviewsContainer.innerHTML = response.map(review => {
                    let reviewHtml = `
                        <div class="review-item p-3 border rounded mb-2" data-review-id="${review.review_id}">
                            <strong>User ID: ${review.user_id}</strong> - <span>${"⭐".repeat(review.stars)}</span>
                            <p>${review.review}</p>`;
    
                    // Check if the review belongs to the logged-in user and add buttons
                    if (review.user_id === userId) {
                        reviewHtml += `
                            <button class="btn btn-sm btn-warning editReviewBtn" data-id="${review.review_id}">Edit</button>
                            <button class="btn btn-sm btn-danger deleteReviewBtn" data-id="${review.review_id}">Delete</button>`;
                    };
    
                    reviewHtml += `</div>`;
                    return reviewHtml;
                }).join("");
    
            }, "GET", null, token);
    
            // Show modal
            modal.show();
        }
    
        // Function to Decode JWT Token
        function parseJwt(token) {
            try {
                return JSON.parse(atob(token.split(".")[1]));
            } catch (e) {
                return null;
            }
        }
    });
    
    document.addEventListener("DOMContentLoaded", function () {
        const token = localStorage.getItem("token");
    
        document.addEventListener("click", function (event) {
            if (event.target.classList.contains("editReviewBtn")) {
                const reviewItem = event.target.closest(".review-item");
                const reviewId = event.target.getAttribute("data-id");
                let currentReview = event.target.getAttribute("data-review") || ""; // Default to empty string if null
                let currentStars = parseInt(event.target.getAttribute("data-stars")) || 1; // Default to 1 star
    
                // Store original content before replacing it
                reviewItem.setAttribute("data-original-content", reviewItem.innerHTML);
    
                // Replace content with editable inputs
                reviewItem.innerHTML = `
                    <div>
                        <strong>You</strong> - 
                        <span class="edit-stars">
                            ${[1,2,3,4,5].map(star => `
                                <span class="star-edit" data-value="${star}" style="cursor:pointer; color: ${star <= currentStars ? 'gold' : '#ccc'};">
                                    &#9733;
                                </span>
                            `).join('')}
                        </span>
                    </div>
                    <textarea class="form-control mt-2 edit-review-text" placeholder="${currentReview}"></textarea>
                    <div class="mt-2">
                        <button class="btn btn-success btn-sm saveEditReviewBtn" data-id="${reviewId}">Save</button>
                        <button class="btn btn-secondary btn-sm cancelEditReviewBtn">Cancel</button>
                        <button class="btn btn-sm btn-danger deleteReviewBtn" data-id="${reviewId}">Delete</button>
                    </div>
                `;
    
                // Handle star selection
                let selectedStars = currentStars;
                reviewItem.querySelectorAll(".star-edit").forEach(star => {
                    star.addEventListener("click", function () {
                        selectedStars = parseInt(this.getAttribute("data-value"));
                        reviewItem.querySelectorAll(".star-edit").forEach(s => s.style.color = "#ccc");
                        this.style.color = "gold";
                        let prev = this.previousElementSibling;
                        while (prev) {
                            prev.style.color = "gold";
                            prev = prev.previousElementSibling;
                        }
                    });
                });
    
                // Save edited review
                reviewItem.querySelector(".saveEditReviewBtn").addEventListener("click", function () {
                    const updatedReviewText = reviewItem.querySelector(".edit-review-text").value.trim();
                    if (!selectedStars || updatedReviewText === "") {
                        alert("Please provide a review and select a star rating.");
                        return;
                    }
    
                    const updatedReview = { review: updatedReviewText, stars: selectedStars };
    
                    fetchMethod(`${currentUrl}/api/review/${reviewId}`, function (status) {
                        if (status === 200) {
                            alert("Review updated successfully!");
                            reviewItem.innerHTML = `
                                <div>
                                    <strong>You</strong> - <span>${"⭐".repeat(selectedStars)}</span>
                                    <p>${updatedReviewText}</p>
                                    <button class="btn btn-sm btn-warning editReviewBtn" data-id="${reviewId}" data-review="${updatedReviewText}" data-stars="${selectedStars}">Edit</button>
                                    <button class="btn btn-sm btn-danger deleteReviewBtn" data-id="${reviewId}">Delete</button>
                                </div>
                            `;
                        } else {
                            alert("Failed to update review.");
                        }
                    }, "PUT", updatedReview, token);
                });
    
                // Cancel editing - Restore original content with Delete button
                reviewItem.querySelector(".cancelEditReviewBtn").addEventListener("click", function () {
                    window.location.reload();

                });
            }
        });
    });
    
// delete review

// Function to handle review deletion
function deleteReview(reviewId, reviewItem) {
    if (confirm("Are you sure you want to delete this review?")) {
        fetchMethod(`${currentUrl}/api/review/${reviewId}`, function (status) {
            if (status === 200) {
                alert("Review deleted successfully!");
                reviewItem.remove(); // Remove review from UI
            } else {
                alert("Failed to delete review.");
            }
        }, "DELETE", null, localStorage.getItem("token"));
    }
}

// Event listener for Delete button
document.addEventListener("click", function (event) {
    if (event.target.classList.contains("deleteReviewBtn")) {
        const reviewItem = event.target.closest(".review-item");
        const reviewId = event.target.getAttribute("data-id");
        deleteReview(reviewId, reviewItem);
    }
});
