document.addEventListener("DOMContentLoaded", function () {
    const callback = (responseStatus, responseData) => {
      console.log("responseStatus:", responseStatus);
      console.log("responseData:", responseData);
  
      const challengeList = document.getElementById("challengeList");
      responseData.forEach((challenge) => {
        const displayItem = document.createElement("div");
        displayItem.className =
          "col-lg-3 col-md-4 col-sm-6 col-xs-12 p-3";
        displayItem.innerHTML = `
          <div class="challenge-card">
    <div class="card-body" id="card${challenge.challenge_id}">
        <img src="./images/challenge_${challenge.challenge_id}.jpg" class="challenges-card-img">
        <h5 class="challenges-card-title">${challenge.challenge}</h5>
        <p class="card-text">
            Challenge ID: ${challenge.challenge_id}<br>
            Creator ID: ${challenge.creator_id}<br>
            Skillpoints: ${challenge.skillpoints}<br>
        </p>
        <div class="d-flex justify-content-between m-3">
    <button class="btn btn-warning w-45 attemptBtn" data-id="${challenge.challenge_id}">Attempted</button>
    <button class="btn btn-success w-45 completeBtn" data-id="${challenge.challenge_id}">Completed</button>
</div>

    </div>
</div>

          `;
          challengeList.appendChild(displayItem);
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










    