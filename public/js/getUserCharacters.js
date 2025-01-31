document.addEventListener("DOMContentLoaded", function () {
    const token = localStorage.getItem("token");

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

    <div class="container">
    <div class="row justify-content-center text-center mt-3">
        <div class="col-12  mb-2">
            <button class="btn btn-primary w-100 editCharacterBtn" 
    data-id="${character.character_id}" 
    data-name="${character.name}" 
    data-house="${character.house}">
    Edit
</button>

        </div>
        <div class="col-12 mb-2">
            <a href="characterStats.html?character_id=${character.character_id}" class="w-100 d-block">
                <button class="btn btn-secondary w-100">View Stats</button>
            </a>
        </div>
        <div class="col-12  mb-2">
           <button class="btn btn-success w-100 levelUpBtn" data-id="${character.character_id}">Level-up!</button>

        </div>
        <div class="col-12 mb-2">
    <a href="game.html?character_id=${character.character_id}" class="btn btn-success w-100">Start Game!</a>
</div>
    </div>
</div>

</div>
          </div>
          </div>
          `;
        characterList.appendChild(displayItem);
      });
    };
  
    fetchMethod(currentUrl + `/api/characters/id`, callback, "GET", null, token);
  });



  // to edit character 

  document.addEventListener("DOMContentLoaded", function () {
    const token = localStorage.getItem("token");
    if (!token) return;

    const editCharacterForm = document.getElementById("editCharacterForm");

    // Function to Open Modal and Store Character ID
    function openEditModal(characterId, currentName, currentHouse) {
        localStorage.setItem("selectedCharacterId", characterId);

        document.getElementById("editCharacterName").value = currentName || "";
        document.getElementById("editCharacterHouse").value = currentHouse || "";

        let modal = new bootstrap.Modal(document.getElementById("editCharacterModal"));
        modal.show();
    }

    // Function to Update Character Using fetchMethod
    function updateCharacter(event) {
        event.preventDefault(); // Prevent default form submission

        const characterId = localStorage.getItem("selectedCharacterId");
        if (!characterId) {
            alert("No character selected.");
            return;
        }

        const updatedName = document.getElementById("editCharacterName").value.trim();
        const updatedHouse = document.getElementById("editCharacterHouse").value.trim();

        if (!updatedName || !updatedHouse) {
            alert("Please fill in all fields.");
            return;
        }

        const requestData = {
            character_id: characterId,
            name: updatedName,
            house: updatedHouse
        };

        fetchMethod(currentUrl + `/api/characters/${characterId}`, function(responseStatus, responseData) {
            console.log("Character Updated:", responseStatus, responseData);

            if (responseStatus === 200) {

                // Close Modal
                let modalElement = document.getElementById("editCharacterModal");
                let modalInstance = bootstrap.Modal.getInstance(modalElement);
                modalInstance.hide();

                location.reload(); // Refresh the page after update
            } else {
              alert("Failed to update character.\n" + (responseData.message || JSON.stringify(responseData)));

            }
        }, "PUT", requestData, token);
    }

    // Attach Event Listeners to Edit Buttons Dynamically
    document.addEventListener("click", function (event) {
        if (event.target.matches(".editCharacterBtn")) {
            const characterId = event.target.getAttribute("data-id");
            const characterName = event.target.getAttribute("data-name");
            const characterHouse = event.target.getAttribute("data-house");

            openEditModal(characterId, characterName, characterHouse);
        }
    });

    // Attach Submit Event to Modal Form
    editCharacterForm.addEventListener("submit", updateCharacter);
});


//level-up character 

    document.addEventListener("DOMContentLoaded", function () {
        const token = localStorage.getItem("token");
        if (!token) return;

        // Function to send level-up request
        function levelUpCharacter(event) {
            event.preventDefault();

            const characterId = localStorage.getItem("selectedCharacterId");
            if (!characterId) {
                alert("No character selected for level-up.");
                return;
            }

            fetchMethod(currentUrl + `/api/characters/level_up/${characterId}`, function(responseStatus, responseData) {
                console.log("Level-up Response:", responseStatus, responseData);

                if (responseStatus === 200) {
                    location.reload(); // Refresh page to show updated level
                } else {
                    alert("Failed to level up.\n" + (responseData.message || JSON.stringify(responseData)));
                }
            }, "PATCH", null, token);
        }

        // Attach event listener to Level-up buttons dynamically
        document.addEventListener("click", function (event) {
            if (event.target.matches(".levelUpBtn")) {
                const characterId = event.target.getAttribute("data-id");
                localStorage.setItem("selectedCharacterId", characterId);
                levelUpCharacter(event);
            }
        });
    });



    //POST CHARACTER
    document.addEventListener("DOMContentLoaded", function () {
        const token = localStorage.getItem("token");
        if (!token) return;

        const createCharacterForm = document.getElementById("createCharacterForm");

        // Open Modal When "Create Character!" Button is Clicked
        document.getElementById("createCharacter").addEventListener("click", function () {
            let modal = new bootstrap.Modal(document.getElementById("createCharacterModal"));
            modal.show();
        });

        // Function to Create a New Character Using fetchMethod
        function createCharacter(event) {
            event.preventDefault(); // Prevent default form submission

            const characterName = document.getElementById("characterName").value.trim();
            const characterHouse = document.getElementById("characterHouse").value.trim();

            if (!characterName || !characterHouse) {
                alert("Please fill out all fields.");
                return;
            }

            const requestData = {
                name: characterName,
                house: characterHouse
            };

            fetchMethod(currentUrl + "/api/characters", function(responseStatus, responseData) {
                console.log("Character Created:", responseStatus, responseData);

                if (responseStatus === 201) {

                    // Close Modal
                    let modalElement = document.getElementById("createCharacterModal");
                    let modalInstance = bootstrap.Modal.getInstance(modalElement);
                    modalInstance.hide();

                    createCharacterForm.reset(); // Reset Form Fields
                    location.reload(); // Refresh page to show the new character
                } else {
                    alert("Failed to create character.\n" + (responseData.message || JSON.stringify(responseData)));
                }
            }, "POST", requestData, token);
        }

        // Attach Submit Event to Form
        createCharacterForm.addEventListener("submit", createCharacter);
    });
