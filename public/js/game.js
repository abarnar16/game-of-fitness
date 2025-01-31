    document.addEventListener("DOMContentLoaded", function () {
        // Retrieve character_id from URL parameters
        const urlParams = new URLSearchParams(window.location.search);
        const characterId = urlParams.get("character_id");

        if (characterId) {
            // Update button links dynamically
            document.getElementById("artifactsBtn").href = `artifacts.html?character_id=${characterId}`;
            document.getElementById("questsBtn").href = `quests.html?character_id=${characterId}`;
            document.getElementById("battleBtn").href = `characters.html?character_id=${characterId}`;
        } else {
            console.error("Character ID not found in URL parameters.");
        }
    });
