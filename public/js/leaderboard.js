document.addEventListener("DOMContentLoaded", function () {
    const callback = (responseStatus, responseData) => {
      console.log("responseStatus:", responseStatus);
      console.log("responseData:", responseData);
      
      const characterList = document.getElementById("characterList");
      (responseData.leaderboard).forEach((character) => {
        const displayItem = document.createElement("div");
        displayItem.innerHTML = `
        <div class="card leaderboard-card my-3" id="card${character.rank}">
           <span class="corner-rank">${character.rank}</span>
           <span class="house-flag">
  <a href="houseRanks.html">
    <img src="./images/characters/houses/flag_${character.house}.png" alt="${character.house}">
  </a>
</span>
           <div class="row align-items-center">
              <!-- Profile Image & Name -->
              <div class="col-12 col-sm-3 col-md-3 text-center">
                <img src="./images/characters/cards/card_${character.character_name}.jpg" class="profile-img mb-2" alt="${character.character_name}">
                <p class="name">${character.character_name}</p>
              </div>
              <!-- ID -->
              <div class="col-6 col-sm-2 col-md-2 text-center">
                <div class="label">ID</div>
                <div class="stat">${character.character_id}</div>
              </div>
              <!-- Level -->
              <div class="col-6 col-sm-2 col-md-2 text-center">
                <div class="label">Level</div>
                <div class="stat">${character.level}</div>
              </div>
              <!-- House -->
              <div class="col-6 col-sm-2 col-md-2 text-center">
                <div class="label">House</div>
                <div class="stat">${character.house}</div>
              </div>
              <!-- Points -->
              <div class="col-6 col-sm-3 col-md-3 text-center">
                <div class="label" >Points</div>
                <div class="stat" id ="points">${character.experience_points}</div>
              </div>
            </div>
        </div>
        `;
        
        characterList.appendChild(displayItem);
      });
    };
  
    fetchMethod(currentUrl + "/api/characters/leaderboard", callback);
  });