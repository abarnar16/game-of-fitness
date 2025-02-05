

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
                <div class="userChar-error text-center mt-3 col-8">
                    <h3>No characters found</h3>
                    <p>You currently don't own any characters.</p>
                    <a href="characters.html" class="btn btn-primary mt-2">Create Characters</a>
                </div>
            `;
            characterList.appendChild(emptyMessage);
            return;
        }

        // Create the carousel structure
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

        responseData.forEach((character, index) => {
            const isActive = index === 0 ? "active" : "";
            const carouselItem = document.createElement("div");
            carouselItem.className = `carousel-item ${isActive}`;
            carouselItem.innerHTML = `
               <div class="container">
    <div class="container">
    <div class="row align-items-center">
      

        <!-- Buttons (Left Side) -->
        <div class="col-md-4 d-flex justify-content-center align-items-center mt-3">
            <div class="d-grid">
                <button class="btn circular-btn editCharacterBtn" data-id="${character.character_id}" data-name="${character.name}" data-house="${character.house}">Edit</button>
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


    
    document.addEventListener("DOMContentLoaded", function () {
        function createSnowflakes(num) {
            for (let i = 0; i < num; i++) {
                let snowflake = document.createElement("div");
                snowflake.classList.add("snowflake");
                snowflake.style.left = Math.random() * 100 + "vw"; // Random X position
                snowflake.style.animationDuration = Math.random() * 3 + 2 + "s"; // Random falling speed
                snowflake.style.opacity = Math.random(); // Random opacity
                document.body.appendChild(snowflake);
    
                // Remove snowflake after animation ends
                setTimeout(() => {
                    snowflake.remove();
                }, 5000);
            }
        }
    
        setInterval(() => {
            createSnowflakes(5); // Generate 5 snowflakes every second
        }, 1000);
    });
    