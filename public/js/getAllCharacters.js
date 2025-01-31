document.addEventListener("DOMContentLoaded", function () {
    const callback = (responseStatus, responseData) => {
      console.log("responseStatus:", responseStatus);
      console.log("responseData:", responseData);
  
      const characterList = document.getElementById("characterList");
      responseData.forEach((character) => {
        const displayItem = document.createElement("div");
        displayItem.className =
          "col-lg-3 col-md-4 col-sm-6 col-xs-12 p-3";
        displayItem.innerHTML = `
          <div class="card">
              <div class="card-body" id = "card${character.character_id}" >
              <img  src="./images/card_${character.name}.jpg" class="card-img">
                  <h5 class="card-title">${character.name}</h5>
                  <p class="card-text">
                      Character id: ${character.character_id}<br>
                      Name: ${character.name}<br>
                      Level: ${character.level} <br>
                      House: ${character.house}<br>
                  </p>

                  <div class="col-12 mb-2">
    <a class="btn btn-danger w-100 battleBtn" data-opponent-id="${character.character_id}">Battle this character!</a>
</div>
              </div>
          </div>
          `;
        characterList.appendChild(displayItem);
      });
    };
  
    fetchMethod(currentUrl + "/api/characters", callback);
  });


  //Battle 

    document.addEventListener("DOMContentLoaded", function () {
        const token = localStorage.getItem("token");
        if (!token) return;

        // Retrieve character_id from URL parameters
        const urlParams = new URLSearchParams(window.location.search);
        const characterId = urlParams.get("character_id");

        if (!characterId) {
            console.error("Character ID not found in URL parameters.");
            return;
        }

        // Function to initiate battle
        function startBattle(event) {
            event.preventDefault();

            const opponentId = event.target.getAttribute("data-opponent-id");
            if (!opponentId) {
                alert("Error: Opponent ID not found.");
                return;
            }

            const requestData = {
                opponent_id: opponentId
            };

            fetchMethod(currentUrl + `/api/characters/battle/${characterId}`, function(responseStatus, responseData) {
                console.log("Battle Response:", responseStatus, responseData);

                if (responseStatus === 200 || responseStatus === 201) {
                    alert("Battle started successfully!");

                    // Store battle response data in localStorage for use in battle.html
                    localStorage.setItem("battleResult", JSON.stringify(responseData));

                    // Redirect to battle.html with character_id
                    window.location.href = `battle.html?character_id=${characterId}`;
                } else {
                    alert("Failed to start battle.\n" + (responseData.message || JSON.stringify(responseData)));
                }
            }, "POST", requestData, token);
        }

        // Attach event listener to Battle buttons dynamically
        document.addEventListener("click", function (event) {
            if (event.target.matches(".battleBtn")) {
                startBattle(event);
            }
        });
    });


    //FOR BATTLE.HTML

    document.addEventListener("DOMContentLoaded", function () {
      // Retrieve battle result from localStorage
      const battleResult = localStorage.getItem("battleResult");

      if (battleResult) {
          const battleData = JSON.parse(battleResult);

          // Display battle details in the page
          const battleResultDiv = document.getElementById("battleResult");
          battleResultDiv.innerHTML = `
              <h3>${battleData.battleResult}</h3>
              <hr>
              <div class="row">
                  <div class="col-6">
                      <h4>Your Character</h4>
                      <p><strong>Name:</strong> ${battleData.yourCharacter.name}</p>
                      <p><strong>Artifacts Owned:</strong> ${battleData.yourCharacter.artifacts}</p>
                  </div>
                  <div class="col-6">
                      <h4>Opponent</h4>
                      <p><strong>Name:</strong> ${battleData.opponent.name}</p>
                      <p><strong>Artifacts Owned:</strong> ${battleData.opponent.artifacts}</p>
                  </div>
              </div>
          `;

          // Retrieve character_id from URL params and update "Back to Stats" button
          const urlParams = new URLSearchParams(window.location.search);
          const characterId = urlParams.get("character_id");
          document.getElementById("backToStats").href = `characterStats.html?character_id=${characterId}`;

          // Clear stored battle result after displaying
          localStorage.removeItem("battleResult");
      } else {
          document.getElementById("battleResult").innerHTML = "<p>No battle data found.</p>";
      }
  });