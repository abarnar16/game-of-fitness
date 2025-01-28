document.addEventListener("DOMContentLoaded", function () {
  // Select the logout button in the body
  const logoutButton = document.getElementById("logoutButton");

  // Check if the logout button exists before adding an event listener
  if (logoutButton) {
    logoutButton.addEventListener("click", function (e) {
      e.preventDefault(); // Prevent the default behavior of the link
      console.log("Logout button clicked"); // Debugging log to verify click

      // Remove the token from local storage
      localStorage.removeItem("token");
      localStorage.removeItem("user_id");

      // Redirect the user to the index page
      window.location.href = "index.html";
    });
  }
});

