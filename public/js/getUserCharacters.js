document.addEventListener("DOMContentLoaded", function () {
    const userId = localStorage.getItem("user_id");

    const callback = (responseStatus, responseData) => {
      console.log("responseStatus:", responseStatus);
      console.log("responseData:", responseData);
      const characterList = document.getElementById("characterList");

      if (!responseData || responseData.length === 0) {
        const emptyMessage = document.createElement("div");
        emptyMessage.className = "d-flex justify-content-center";
        emptyMessage.innerHTML = `
        <div class ="userChar-error text-center mt-3 col-8">
          <h3>No characters found</h3>
          <p>You currently don't own any characters.</p>
          <a href="characters.html" class="btn btn-primary mt-2">
            Create Characters
          </a>
          </div>
        `;
        characterList.appendChild(emptyMessage);
        return;
      }
  

      responseData.forEach((character) => {
        const displayItem = document.createElement("div");
        displayItem.className =
          "col-lg-3 col-md-4 col-sm-6 col-xs-12 p-3";
        displayItem.innerHTML = `
          <div class="card">
              <div class="card-body" id = "card${character.character_id}" >
              <span class="house-flag">
  <a href="houseRanks.html">
    <img src="./images/flag_${character.house}.png" alt="${character.house}">
  </a>
</span>
              <img  src="./images/card_${character.name}.jpg" class="card-img">
                 <div class="card-text">
    Character id: ${character.character_id}<br>
    Name: ${character.name}<br>
    Level: ${character.level}<br>
    House: ${character.house}<br>
    Experience points: ${character.experience_points}<br>

    <!-- Button -->
   <div class="button-container">
    <a href="characterStats.html?character_id=${character.character_id}">
        <button class="btn">View Stats</button>
    </a>
</div>
</div>
              </div>
          </div>
          `;
        characterList.appendChild(displayItem);
      });
    };
  
    fetchMethod(currentUrl + `/api/characters/${userId}`, callback);
  });