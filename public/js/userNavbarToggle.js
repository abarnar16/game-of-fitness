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

      // Redirect the user to the index page
      window.location.href = "index.html";
    });
  }
});





// Function to check if the token exists and is still valid
function isTokenValid() {
  const token = localStorage.getItem("token");
  const loginTime = localStorage.getItem("loginTime"); // Get login timestamp

  console.log("Token from localStorage:", token); // Debugging
  console.log("Login Time from localStorage:", loginTime); // Debugging

  if (!token || token.trim() === "") {
    console.warn("No token found in localStorage.");
    return false;
  }

  if (!loginTime) {
    console.warn("No login time found in localStorage.");
    return false;
  }

  const loginTimestamp = parseInt(loginTime, 10);
  if (isNaN(loginTimestamp)) {
    console.warn("Invalid login time format.");
    return false;
  }

  const currentTime = Date.now();
  const elapsedTime = currentTime - loginTimestamp;
  const fifteenMinutes = 15 * 60 * 1000; // 15 minutes in milliseconds

  console.log("Current Time:", currentTime, "Login Time:", loginTimestamp, "Elapsed Time:", elapsedTime);

  if (elapsedTime > fifteenMinutes) {
    console.warn("Token has expired (more than 15 minutes since login).");
    localStorage.removeItem("token"); // Remove expired token
    localStorage.removeItem("loginTime");
    return false;
  }

  return true;
}

// Function to check authentication before allowing navigation
function checkAuthBeforeNavigation(event) {
  console.log("Checking authentication before navigating...");

  if (!isTokenValid()) {
    event.preventDefault(); // Stop navigation
    alert("Your session has expired or you are not logged in. Please log in again.");
  } else {
    console.log("Token is valid. Allowing navigation.");
  }
}

// Function to attach authentication check to protected links
function protectLinks() {
  console.log("Adding authentication checks to protected links...");

  // Select all protected links
  const protectedLinks = document.querySelectorAll('a[href="profile.html"], a[href="challenges.html"], a[href="/userCharacter.html"]');

  if (protectedLinks.length === 0) {
    console.warn("No protected links found. Check your selectors.");
  }

  // Attach click event listener to each protected link
  protectedLinks.forEach(link => {
    if (link) {
      console.log("Adding authentication check to:", link.href);
      link.addEventListener("click", checkAuthBeforeNavigation);
    }
  });
}

// Run the function when the DOM is fully loaded
document.addEventListener("DOMContentLoaded", protectLinks);

