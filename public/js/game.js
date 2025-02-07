const randomInt = Math.floor(Math.random() * 5) + 1;

document.addEventListener("DOMContentLoaded", function () {
    const menuButtons = document.querySelectorAll(".menu-btn");
    const sections = document.querySelectorAll(".game-section");

    menuButtons.forEach(button => {
        button.addEventListener("click", function () {
            const target = this.getAttribute("data-target");

            // Remove active class from all buttons
            menuButtons.forEach(btn => btn.classList.remove("active"));
            this.classList.add("active");

            // Hide all sections and show the selected one
            sections.forEach(section => section.classList.remove("active"));
            document.getElementById(target).classList.add("active");
        });
    });
});


function fetchCharacterStats() {
    const token = localStorage.getItem("token");

    // Get character_id from URL params
    const urlParams = new URLSearchParams(window.location.search);
    const characterId = urlParams.get("character_id");

    if (!characterId) {
        console.error("Character ID not found in URL.");
        return;
    }

    fetchMethod(`${currentUrl}/api/characters/stats/${characterId}?t=${new Date().getTime()}`, (responseStatus, responseData) => {
        if (responseStatus !== 200 || !responseData) {
            console.error("Failed to fetch character stats");
            return;
        }

        // Retrieve latest skill points dynamically from API (not from local storage)
        fetchUserSkillpoints();

        const characterLevel = responseData.level; // Fetch character level from API

        // Store the character level in local storage
        localStorage.setItem("character_level", characterLevel);

        // Select the character display sections
        const charImgContainer = document.querySelector(".char_img");
        const charStatsContainer = document.querySelector(".char_stats");

        // Dynamically set the character image
        charImgContainer.innerHTML = `
            <div class="character position-relative">
                <img src="../images/characters/caro_${responseData.character_name}.png" 
                     class="img character-image" 
                     alt="${responseData.character_name}" 
                     onerror="this.onerror=null; this.src='../images/characters/new/char_${randomInt}.png'">
                <div class="XP-container">
                    <div class="XP">XP: ${responseData.experience_points}</div>
                    <div class="XP">Skillpoints: <span id="skillpoints">Loading...</span></div>
                    <div class="XP">Level: <span id="character-level">${characterLevel}</span></div>
                </div>
            </div>
        `;

        // Group artifacts by name & count duplicates
        const artifactCounts = {};
        responseData.artifacts.forEach(artifact => {
            if (artifactCounts[artifact.artifact_name]) {
                artifactCounts[artifact.artifact_name].count++;
            } else {
                artifactCounts[artifact.artifact_name] = { ...artifact, count: 1 };
            }
        });

        // Group quests by name & count duplicates
        const questCounts = {};
        responseData.quests.forEach(quest => {
            if (questCounts[quest.quest_name]) {
                questCounts[quest.quest_name].count++;
            } else {
                questCounts[quest.quest_name] = { ...quest, count: 1 };
            }
        });

        // Create the game-like menu for stats
        charStatsContainer.innerHTML = `
            <div class="stats-menu">
                <button class="menu-btn active" id="artifact-btn">Artifact History</button>
                <button class="menu-btn" id="quest-btn">Quest History</button>
            </div>
            <div class="stats-content">
                <div id="artifact-section" class="stats-section scrollable-content" style="display: block;">
                    <div class="container">
                        <div class="row">
                            ${Object.values(artifactCounts).length > 0 ? Object.values(artifactCounts).map(artifact => `
                                <div class="col-lg-2 col-md-3 col-sm-6 text-center">
                                    <div class="artifact-img position-relative">
                                        <img src="/images/artifacts/artifact_${artifact.artifact_name}.png" 
                                             class="img-fluid artifact-image"
                                             alt="${artifact.artifact_name}">
                                        ${artifact.count > 1 ? `<span class="artifact-count">x${artifact.count}</span>` : ""}
                                    </div>
                                </div>
                            `).join("") : `<p class="no-data">No artifacts found.</p>`}
                        </div>
                    </div>
                </div>
                <div id="quest-section" class="stats-section scrollable-content" style="display: none;">
                    <div class="container">
                        <div class="row">
                            ${Object.values(questCounts).length > 0 ? Object.values(questCounts).map(quest => `
                                <div class="col-12">
                                    <div class="card stat-card">
                                        <h4>${quest.quest_name} ${quest.count > 1 ? `<span class="quest-count">x${quest.count}</span>` : ""}</h4>
                                        <p>${quest.quest_description}</p>
                                    </div>
                                </div>
                            `).join("") : `<p class="no-data">No quests found.</p>`}
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Event listeners to switch tabs properly
        document.getElementById("artifact-btn").addEventListener("click", function () {
            document.getElementById("artifact-section").style.display = "block";
            document.getElementById("quest-section").style.display = "none";
            this.classList.add("active");
            document.getElementById("quest-btn").classList.remove("active");
        });

        document.getElementById("quest-btn").addEventListener("click", function () {
            document.getElementById("quest-section").style.display = "block";
            document.getElementById("artifact-section").style.display = "none";
            this.classList.add("active");
            document.getElementById("artifact-btn").classList.remove("active");
        });
    }, "GET", null, token);
}

// Function to fetch user skillpoints dynamically
function fetchUserSkillpoints() {
    const token = localStorage.getItem("token");

    fetchMethod(`${currentUrl}/api/users?t=${new Date().getTime()}`, (responseStatus, responseData) => {
        if (responseStatus === 200 && responseData.length > 0) {
            const userSkillpoints = responseData[0].skillpoints; // Fetch latest skillpoints

            // Store skillpoints in local storage
            localStorage.setItem("skillpoints", userSkillpoints);

            // Update UI dynamically with the latest skillpoints
            const skillpointsElement = document.getElementById("skillpoints");
            if (skillpointsElement) {
                skillpointsElement.textContent = userSkillpoints;
            }
        } else {
            console.error("Failed to fetch user skillpoints.");
        }
    }, "GET", null, token);
}

// Automatically fetch character stats and skill points on page load
document.addEventListener("DOMContentLoaded", function () {
    fetchCharacterStats();
    fetchUserSkillpoints();
});



// GET ALL QUESTS
document.addEventListener("DOMContentLoaded", function () {
    
    const callback = (responseStatus, responseData) => {
        console.log("responseStatus:", responseStatus);
        console.log("responseData:", responseData);

        const questsContainer = document.getElementById("quests");

        // Clear previous content and create a Bootstrap row
        questsContainer.innerHTML = `<div class="row g-3" id="questsRow"></div>`;
        const questsRow = document.getElementById("questsRow");

        responseData.forEach((quest) => {
            const displayItem = document.createElement("div");
            displayItem.className = "col-lg-4 col-md-6 col-sm-12"; // Responsive grid
            displayItem.innerHTML = `
                <div class="quest-card p-3 text-center">
                    <h3 class="quest-title" 
                        data-bs-toggle="modal" 
                        data-bs-target="#questModal"
                        data-id="${quest.quest_id}"
                        data-name="${quest.name}"
                        data-description="${quest.description}"
                        data-level="${quest.level}"
                        data-skillpoints="${quest.required_skillpoints}"
                        data-reward="${quest.reward_points}">
                        ${quest.name}
                    </h3>
                </div>
            `;
            questsRow.appendChild(displayItem);
        });

        // Add event listeners to quest titles to open modal
        document.querySelectorAll(".quest-title").forEach(title => {
            title.addEventListener("click", function () {
                const questId = this.getAttribute("data-id");
                const questName = this.getAttribute("data-name");
                const questDescription = this.getAttribute("data-description");
                const questLevel = parseInt(this.getAttribute("data-level"));
                const questSkillPoints = parseInt(this.getAttribute("data-skillpoints"));
                const questReward = this.getAttribute("data-reward");

                // Retrieve stored skillpoints and level
                const userSkillpoints = parseInt(localStorage.getItem("skillpoints") || 0);
                const characterLevel = parseInt(localStorage.getItem("character_level") || 1);

                // Set modal content
                document.getElementById("modalQuestTitle").innerText = questName;
                document.getElementById("modalQuestDescription").innerHTML = `
                    <p><strong>Level:</strong> ${questLevel}</p>
                    <p><strong>Required Skill Points:</strong> ${questSkillPoints}</p>
                    <p><strong>Reward:</strong> ${questReward} XP</p>
                    <p>${questDescription}</p>
                `;

                // Store quest ID in the button
                const startButton = document.getElementById("modalStartBtn");
                startButton.setAttribute("data-quest-id", questId);

                // Check if the user meets the quest requirements
                if (userSkillpoints >= questSkillPoints && characterLevel >= questLevel) {
                    startButton.disabled = false;
                    startButton.innerText = "Start Quest";
                    startButton.classList.remove("disabled-btn"); // Remove disabled styling
                } else {
                    startButton.disabled = true;
                    startButton.innerText = "Requirements Not Met";
                    startButton.classList.add("disabled-btn"); // Apply disabled styling
                }
            });
        });

        // Add event listener to "START QUEST" button inside modal
        document.getElementById("modalStartBtn").addEventListener("click", function () {
            if (this.disabled) {
                return; // Prevent click action if button is disabled
            }

            const questId = this.getAttribute("data-quest-id"); // Get quest ID from button
            
            // Retrieve characterId from the URL parameters
            const urlParams = new URLSearchParams(window.location.search);
            const characterId = urlParams.get("character_id"); // Ensure it's passed in the URL

            if (!characterId) {
                alert("Character ID is missing!"); // Debugging check
                return;
            }

            // Construct URL with query parameters
            const gameUrl = `catch_game.html?questId=${questId}&characterId=${characterId}`;

            // Open the game in a new tab with the parameters
            window.open(gameUrl, "_blank");
        });
    };

    fetchMethod(`${currentUrl}/api/quests`, callback);
});

document.addEventListener("DOMContentLoaded", function () {
    const urlParams = new URLSearchParams(window.location.search);
    const excludedCharacterId = Number(urlParams.get("character_id")); // Convert to Number

    const callback = (responseStatus, responseData) => {
        console.log("responseStatus:", responseStatus);
        console.log("responseData:", responseData);

        const characterList = document.getElementById("battles");

        // Ensure container exists
        if (!characterList) {
            console.error("Element with ID 'battles' not found.");
            return;
        }

        // Clear existing content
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

        // Filter out the character with the excluded ID
        const filteredCharacters = responseData.filter(character => character.character_id !== excludedCharacterId);

        if (filteredCharacters.length === 0) {
            carouselInner.innerHTML = `<p class="text-center">No available characters for battle.</p>`;
            return;
        }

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
                                <button class="btn circular-btn battleBtn" data-id="${character.character_id}" data-name="${character.name}" data-house="${character.house}">Battle</button>
                            </div>
                        </div>
                        <!-- Character Image (Center) -->
                        <div class="col-md-4 text-center character-container">
                           <img src="../images/characters/caro_${character.name}.png" 
                                         class="img character-image" 
                                         alt="${character.character_name}" 
                                         onerror="this.onerror=null; this.src='../images/characters/new/char_${randomInt}.png'">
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



  // Battle Functionality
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

        const opponentId = event.target.getAttribute("data-id"); // Retrieve opponent ID from button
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
            // Prepare battle result message
                
const battleResult = responseData.battleResult;
const yourCharacterName = responseData.yourCharacter.name;
const opponentName = responseData.opponent.name;

// Construct battle message
const battleMessage = `
    <p><strong>Battle Result:</strong></p>
    <p>${battleResult}</p>
    <hr>
    <div class="row">
        <div class="col-6 text-center">
            <h4>Your Character</h4>
            <p><strong>Name:</strong> ${yourCharacterName}</p>
            <p><strong>Artifacts Owned:</strong> ${responseData.yourCharacter.artifacts}</p>
        </div>
        <div class="col-6 text-center">
            <h4>Opponent</h4>
            <p><strong>Name:</strong> ${opponentName}</p>
            <p><strong>Artifacts Owned:</strong> ${responseData.opponent.artifacts}</p>
        </div>
    </div>
`;
                // Update modal content
                document.getElementById("battleModalBody").innerHTML = battleMessage;

                // Show the modal
                let battleModal = new bootstrap.Modal(document.getElementById("battleModal"));
                battleModal.show();

                // Refresh the page after modal closes
                document.getElementById("battleModal").addEventListener("hidden.bs.modal", function () {
                    // Update UI instead of reloading
                    fetchUserSkillpoints();  // Refresh skill points dynamically
                    fetchCharacterStats();
                
                });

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

document.addEventListener("DOMContentLoaded", function () {
    const callback = (responseStatus, responseData) => {
        console.log("responseStatus:", responseStatus);
        console.log("responseData:", responseData);

        const artifactList = document.getElementById("game");

        // Clear previous content and create a Bootstrap row
        artifactList.innerHTML = `<div class="row g-3" id="artifactRow"></div>`;
        const artifactRow = document.getElementById("artifactRow");

        responseData.forEach((artifact) => {
            const displayItem = document.createElement("div");
            displayItem.className = "col-lg-3 col-md-4 col-sm-6"; // 4 per row on large, 3 on medium, 2 on small screens
            displayItem.innerHTML = `
                <div class="artifact-card p-3 text-center">
                    <div class="main-artifact-img">
                        <img src="/images/artifacts/artifact_${artifact.name}.png" 
                             class="img-fluid artifact-image"
                             alt="${artifact.name}"
                             data-bs-toggle="modal" 
                             data-bs-target="#artifactModal"
                             data-id="${artifact.artifact_id}"
                             data-name="${artifact.name}"
                             data-description="${artifact.description}"
                             data-rarity="${artifact.rarity}"
                             data-power="${artifact.power}">
                    </div>
                </div>
            `;
            artifactRow.appendChild(displayItem);
        });

        // Add event listener to images to populate modal
        document.querySelectorAll(".artifact-image").forEach(image => {
            image.addEventListener("click", function () {
                const artifactId = this.getAttribute("data-id");
                const artifactName = this.getAttribute("data-name");
                const artifactDescription = this.getAttribute("data-description");
                const artifactRarity = this.getAttribute("data-rarity");
                const artifactPower = this.getAttribute("data-power");

                // Set modal content
                document.getElementById("modalArtifactTitle").innerText = artifactName;
                document.getElementById("modalArtifactDescription").innerHTML = `
                    <p><strong>Rarity:</strong> ${artifactRarity}</p>
                    <p><strong>Power:</strong> ${artifactPower}</p>
                    <p>${artifactDescription}</p>
                `;
                document.getElementById("modalBuyBtn").setAttribute("data-artifact-id", artifactId);
            });
        });

        // Add event listener to Buy button inside modal
        document.getElementById("modalBuyBtn").addEventListener("click", function () {
            const artifactId = this.getAttribute("data-artifact-id");
            console.log(`Buying artifact with ID: ${artifactId}`);
            // Add fetchMethod or API call to process the purchase
        });
    };

    fetchMethod(currentUrl + "/api/artifacts", callback);
});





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

    // Function to handle Buy button click
    function buyArtifact(artifactId) {
        if (!artifactId) {
            alert("Error: Artifact ID not found.");
            return;
        }

        const requestData = { artifact_id: artifactId };

        fetchMethod(currentUrl + `/api/artifacts/buy/${characterId}`, function (responseStatus, responseData) {
            console.log("Buy Artifact Response:", responseStatus, responseData);

            if (responseStatus === 201) {
                alert("Artifact purchased successfully!");
                fetchCharacterStats();
                fetchUserSkillpoints();
            } else {
                alert("Failed to purchase artifact.\n" + (responseData.message || JSON.stringify(responseData)));
            }
        }, "POST", requestData, token);
    }

    // Attach event listener to dynamically handle Buy button clicks
    document.addEventListener("click", function (event) {
        if (event.target.classList.contains("buyBtn")) {
            const artifactId = event.target.getAttribute("data-artifact-id");
            buyArtifact(artifactId);
        }
    });

    // Attach event listener for modal Buy button
    const modalBuyBtn = document.getElementById("modalBuyBtn");
    if (modalBuyBtn) {
        modalBuyBtn.addEventListener("click", function () {
            const artifactId = this.getAttribute("data-artifact-id");
            buyArtifact(artifactId);
        });
    }
});
