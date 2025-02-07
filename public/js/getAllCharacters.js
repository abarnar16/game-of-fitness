document.addEventListener("DOMContentLoaded", function () {
    const urlParams = new URLSearchParams(window.location.search);
    const excludedCharacterId = urlParams.get("character_id");

    const callback = (responseStatus, responseData) => {
        console.log("responseStatus:", responseStatus);
        console.log("responseData:", responseData);

        const characterList = document.getElementById("characterList");
        characterList.innerHTML = `
            <div id="characterCarousel" class="carousel slide" data-bs-ride="carousel">
                <div class="carousel-inner"></div>
                <button class="carousel-control-prev" type="button" data-bs-target="#characterCarousel" data-bs-slide="prev">
                    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span class="visually-hidden">Previous</span>
                </button>
                <button class="carousel-control-next" type="button" data-bs-target="#characterCarousel" data-bs-slide="next">
                    <span class="carousel-control-next-icon" aria-hidden="true"></span>
                    <span class="visually-hidden">Next</span>
                </button>
            </div>
        `;

        const carouselInner = characterList.querySelector(".carousel-inner");
        
        const filteredCharacters = responseData.filter(character => character.character_id !== excludedCharacterId);
        
        filteredCharacters.forEach((character, index) => {
            const isActive = index === 0 ? "active" : "";
            const carouselItem = document.createElement("div");
            carouselItem.className = `carousel-item ${isActive}`;
            carouselItem.innerHTML = `
                <div class="container">
                    <div class="row align-items-center">
                        <!-- Buttons (Left Side) -->
                        <div class="col-md-4 d-flex justify-content-center align-items-center mt-3">
                            <div class="d-grid">
                                <button class="btn circular-btn editCharacterBtn" data-id="${character.character_id}" data-name="${character.name}" data-house="${character.house}">Edit</button>
                                <a href="characterStats.html?character_id=${character.character_id}" class="btn circular-btn">View Stats</a>
                                <button class="btn circular-btn levelUpBtn" data-id="${character.character_id}">Level-up!</button>
                                <a href="game.html?character_id=${character.character_id}" class="btn circular-btn">Select</a>
                            </div>
                        </div>
                        <!-- Character Image (Center) -->
                        <div class="col-md-4 text-center character-container">
                            <img src="../images/characters/caro_${character.name}.png" class="img character-image" alt="${character.name}">
                        </div>
                        <!-- Character Stats (Right Side) -->
                        <div class="col-md-4 character-stats">
                            <h1 class="stat-text">${character.character_id}</h1>
                            <p class="stat-text character-name">${character.name}</p>
                            <p class="stat-text">Level: ${character.level}</p>
                            <p class="stat-text">House: ${character.house}</p>
                            <p class="stat-text">Points: ${character.experience_points}</p>
                        </div>
                    </div>
                </div>
            `;
            carouselInner.appendChild(carouselItem);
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
    