document.addEventListener("DOMContentLoaded", function () {
    const token = localStorage.getItem("token"); // Retrieve token from localStorage
    if (!token) {
        return;
    }

    // Attach event listener to challenge list using event delegation
    document.getElementById("challengeList").addEventListener("click", function (event) {
        if (event.target.classList.contains("delete-btn")) {
            const challengeId = localStorage.getItem("selectedChallengeId");


            if (!challengeId) {
                alert("Error: No challenge ID found.");
                return;
            }

            // Confirm before deleting
            const confirmDelete = confirm("Are you sure you want to delete this challenge?");
            if (!confirmDelete) {
                return;
            }

            // Callback function to handle API response
            const callback = (responseStatus, responseData) => {
                if (responseStatus === 204) {
                    location.reload(); // Reload page to reflect changes
                } else {
                    alert("Failed to delete challenge. " + (responseData.message || ""));
                }
            };

            // Call fetchMethod to send DELETE request
            fetchMethod(currentUrl + `/api/challenges/${challengeId}`, callback, "DELETE", null, token);
        }
    });
});
