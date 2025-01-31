document.addEventListener("DOMContentLoaded", function () {
    const token = localStorage.getItem("token"); // Retrieve token from localStorage
    if (!token) {
        return;
    }

    const editChallengeForm = document.getElementById("editChallengeForm");

    // Ensure the modal opens with the correct challenge ID
    document.getElementById("editChallengeModal").addEventListener("show.bs.modal", function () {
        const challengeId = localStorage.getItem("selectedChallengeId");

        if (challengeId) {
            // Fetch challenge details from API
            fetchMethod(currentUrl + `/api/challenges/${challengeId}`, (responseStatus, responseData) => {
                if (responseStatus === 200) {
                    document.getElementById("challengeName").value = responseData.name || "";
                    document.getElementById("challengeSkillpoints").value = responseData.skillpoints || "";
                }
            }, "GET", null, token);
        }
    });

    editChallengeForm.addEventListener("submit", function (event) {
        event.preventDefault(); // Prevent default form submission

        const challengeId = localStorage.getItem("selectedChallengeId"); // Retrieve stored ID

        if (!challengeId) {
            alert("Error: No challenge selected for editing.");
            return;
        }

        // Retrieve input values
        const challengeName = document.getElementById("challengeName").value.trim();
        const challengeSkillpoints = document.getElementById("challengeSkillpoints").value.trim();

        // Validate inputs
        if (!challengeName || !challengeSkillpoints) {
            alert("Please fill out all fields before submitting.");
            return;
        }

        // Prepare request payload
        const data = {
            challenge: challengeName,
            skillpoints: challengeSkillpoints
        };

        // Callback function to handle API response
        const callback = (responseStatus, responseData) => {
            if (responseStatus === 200) {
                localStorage.removeItem("selectedChallengeId"); // Clear stored ID after update
                location.reload(); // Reload page
            } else {
                alert("Failed to update challenge. " + (responseData.message || ""));
            }
        };

        // Call existing fetchMethod function (Fix: use `challengeId` dynamically)
        fetchMethod(currentUrl + `/api/challenges/${challengeId}`, callback, "PUT", data, token);
    });
});
