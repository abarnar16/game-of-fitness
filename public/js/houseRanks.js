document.addEventListener("DOMContentLoaded", function () {
    const callback = (responseStatus, responseData) => {
      console.log("responseStatus:", responseStatus);
      console.log("responseData:", responseData);
  
      // Loop through the houseRanks array and create character cards
      (responseData.houseRanks).forEach((house) => {
        // Create a new div for the character
        const displayItem = document.createElement("div");
        displayItem.innerHTML = `
          <div class="card-body">
          <span class="ranks">${house.rank}</span>
          <div class="house-flag">
          <a href="houseRanks.html">
          <img src="./images/characters/houses/house_${house.house}.png" alt="${house.house}">
          </a>
          </div>
          <div class="house">${house.house}</div>
          <div class="points">Total points: ${house.total_experience_points}</div>
          </div>
        `;
  
        // Find the correct div by rank
        const targetDiv = document.getElementById(`div${house.rank}`);
        if (targetDiv) {
          targetDiv.appendChild(displayItem); // Append the character card to the respective div
        }
      });
    };
  
    // Call the API to fetch house rank data
    fetchMethod(currentUrl + "/api/characters/house/ranks", callback);
  });
  