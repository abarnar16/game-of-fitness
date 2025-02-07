// Get character List
document.addEventListener("DOMContentLoaded", function () {
    const token = localStorage.getItem("token");

    function refreshCharacterList() {
        fetchMethod(currentUrl + "/api/characters/id", (responseStatus, responseData) => {
            if (responseStatus === 200) {
                const characterList = document.getElementById("characterList");
                characterList.innerHTML = "";

                // If no characters exist, display an error message
                if (!responseData || responseData.length === 0) {
                    characterList.innerHTML = `
                        <div class="userChar-error text-center mt-3 col-8">
                            <h3>No characters found</h3>
                            <p>You currently don't own any characters.</p>
                            <a href="characters.html" class="btn btn-primary mt-2">Create Characters</a>
                        </div>
                    `;
                    return;
                }

                // Create a fresh carousel
                const newCarousel = document.createElement("div");
                newCarousel.id = "characterCarousel";
                newCarousel.className = "carousel slide";
                newCarousel.setAttribute("data-bs-ride", "carousel");
                newCarousel.innerHTML = `
                    <div class="carousel-inner"></div>
                    <button class="carousel-control-prev" type="button" data-bs-target="#characterCarousel" data-bs-slide="prev">
                        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span class="visually-hidden">Previous</span>
                    </button>
                    <button class="carousel-control-next" type="button" data-bs-target="#characterCarousel" data-bs-slide="next">
                        <span class="carousel-control-next-icon" aria-hidden="true"></span>
                        <span class="visually-hidden">Next</span>
                    </button>
                `;

                characterList.appendChild(newCarousel);
                const carouselInner = newCarousel.querySelector(".carousel-inner");

                // Populate the carousel with characters
                responseData.forEach((character, index) => {
                    const isActive = index === 0 ? "active" : "";
                    const randomInt = Math.floor(Math.random() * 5) + 1; // Generates a number between 1 and 5

                    const carouselItem = document.createElement("div");
                    carouselItem.className = `carousel-item ${isActive}`;
                    carouselItem.innerHTML = `
                        <div class="container">
                            <div class="row align-items-center">
                                <div class="col-md-4 d-flex justify-content-center align-items-center mt-3">
                                    <div class="d-grid">
                                        <button class="btn circular-btn editCharacterBtn" data-id="${character.character_id}" data-name="${character.name}" data-house="${character.house}">Edit</button>
                                        <button class="btn circular-btn levelUpBtn" data-id="${character.character_id}">Level-up!</button>
                                        <a href="game.html?character_id=${character.character_id}" class="btn circular-btn">Select</a>
                                    </div>
                                </div>
                                <div class="col-md-4 text-center character-container">
                                    <img src="../images/characters/caro_${character.name}.png" 
                                         class="img character-image" 
                                         alt="${character.name}" 
                                         onerror="this.onerror=null; this.src='../images/characters/new/char_${randomInt}.png'">
                                </div>
                                <div class="col-md-4 character-stats">
                                    <h1 class="stat-text">${character.character_id}</h1>
                                    <p class="stat-text character-name">${character.name}</p>
                                    <p class="stat-text character-level">Level: ${character.level}</p>
                                    <p class="stat-text">House: ${character.house}</p>
                                    <p class="stat-text character-points">Points: ${character.experience_points}</p>
                                </div>
                            </div>
                        </div>
                    `;
                    carouselInner.appendChild(carouselItem);
                });
            } else {
                console.error("Failed to refresh character list.");
            }
        }, "GET", null, token);
    }

    refreshCharacterList();


    // Edit Character
    const editCharacterForm = document.getElementById("editCharacterForm");

    function openEditModal(characterId, currentName, currentHouse) {
        localStorage.setItem("selectedCharacterId", characterId);
        document.getElementById("editCharacterName").value = currentName || "";
        document.getElementById("editCharacterHouse").value = currentHouse || "";
        new bootstrap.Modal(document.getElementById("editCharacterModal")).show();
    }

    function updateCharacter(event) {
        event.preventDefault();
        const characterId = localStorage.getItem("selectedCharacterId");
        if (!characterId) return alert("No character selected.");

        const updatedName = document.getElementById("editCharacterName").value.trim();
        const updatedHouse = document.getElementById("editCharacterHouse").value.trim();
        if (!updatedName || !updatedHouse) return alert("Please fill in all fields.");

        fetchMethod(currentUrl + `/api/characters/${characterId}`, function(responseStatus, responseData) {
            if (responseStatus === 200) {
                bootstrap.Modal.getInstance(document.getElementById("editCharacterModal")).hide();
                refreshCharacterList();
            } else {
                alert(responseData.message);
            }
        }, "PUT", { character_id: characterId, name: updatedName, house: updatedHouse }, token);
    }

    document.addEventListener("click", function (event) {
        if (event.target.matches(".editCharacterBtn")) {
            openEditModal(event.target.getAttribute("data-id"), event.target.getAttribute("data-name"), event.target.getAttribute("data-house"));
        }
    });
    editCharacterForm.addEventListener("submit", updateCharacter);

    // Level-up Character
    document.addEventListener("click", function (event) {
        if (event.target.matches(".levelUpBtn")) {
            const characterId = event.target.getAttribute("data-id");
            localStorage.setItem("selectedCharacterId", characterId);

            fetchMethod(currentUrl + `/api/characters/level_up/${characterId}`, function(responseStatus, responseData) {
                if (responseStatus === 200) {
                    refreshCharacterList();
                } else {
                    alert("Failed to level up.\n" + (responseData.message || JSON.stringify(responseData)));
                }
            }, "PATCH", null, token);
        }
    });

    // Create Character
    const createCharacterForm = document.getElementById("createCharacterForm");
    document.getElementById("createCharacter").addEventListener("click", function () {
        new bootstrap.Modal(document.getElementById("createCharacterModal")).show();
    });

    createCharacterForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const characterName = document.getElementById("characterName").value.trim();
        const characterHouse = document.getElementById("characterHouse").value.trim();

        if (!characterName || !characterHouse) {
            alert("Please fill out all fields.");
            return;
        }

        fetchMethod(currentUrl + "/api/characters", function(responseStatus, responseData) {
            if (responseStatus === 201) {
                bootstrap.Modal.getInstance(document.getElementById("createCharacterModal")).hide();
                createCharacterForm.reset();
                refreshCharacterList();
            } else {
                alert("Failed to create character.\n" + (responseData.message || JSON.stringify(responseData)));
            }
        }, "POST", { name: characterName, house: characterHouse }, token);
    });
});

// Snowflake Animation
document.addEventListener("DOMContentLoaded", function () {
    function createSnowflakes(num) {
        for (let i = 0; i < num; i++) {
            let snowflake = document.createElement("div");
            snowflake.classList.add("snowflake");
            snowflake.style.left = Math.random() * 100 + "vw";
            snowflake.style.animationDuration = Math.random() * 3 + 2 + "s";
            snowflake.style.opacity = Math.random();
            document.body.appendChild(snowflake);

            setTimeout(() => {
                snowflake.remove();
            }, 5000);
        }
    }

    setInterval(() => {
        createSnowflakes(5);
    }, 1000);
});
