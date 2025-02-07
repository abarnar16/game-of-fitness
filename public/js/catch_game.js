var game = document.querySelector(".game"); 
var basket = document.querySelector(".basket"); 
var prizes = document.querySelector(".prizes"); 

// Ensure game dimensions are updated dynamically
var gameHeight = window.innerHeight * 0.8; // 80% of viewport height
var gameWidth = window.innerWidth * 0.9; // 90% of viewport width
game.style.height = gameHeight + "px";
game.style.width = gameWidth + "px";

// Ensure basket is centered on page load
var basketLeft = basket.getBoundingClientRect().left;
var basketBottom = parseInt(window.getComputedStyle(basket).getPropertyValue("bottom"));

// Initialize game state
var score = 0; 
var gameRunning = false; 

// Retrieve token from localStorage
const token = localStorage.getItem("token");

// Get characterId and questId from URL
const urlParams = new URLSearchParams(window.location.search);
const characterId = urlParams.get("characterId");
const questId = urlParams.get("questId");

// Function to set game background based on questId
function setGameBackground(questId) {
    const backgrounds = {
        "1": "url('images/quests/quest_1.png')",
        "2": "url('images/quests/quest_2.png')",
        "3": "url('images/quests/quest_3.png')",
        "4": "url('images/quests/quest_4.png')",
        "5": "url('images/quests/quest_5.png')",
    };

    if (backgrounds[questId]) {
        game.style.backgroundImage = backgrounds[questId];
    } else {
        game.style.backgroundImage = "url('images/default-bg.jpg')"; // Default background
    }

    game.style.backgroundSize = "cover";
    game.style.backgroundPosition = "center";
}

// Function to set basket image dynamically based on questId
function setBasketImage(questId) {
    basket.style.backgroundImage = `url('images/quests/baskets/basket_${questId}.png')`;
    basket.style.backgroundSize = "contain";
    basket.style.backgroundRepeat = "no-repeat";
}

// Function to set prize image dynamically based on questId
function setPrizeImage(prize) {
    prize.style.backgroundImage = `url('images/quests/prizes/prize_${questId}.png')`;
    prize.style.backgroundSize = "contain";
    prize.style.backgroundRepeat = "no-repeat";
}

// Move basket left
function moveBasketLeft() {
    if (basketLeft > 0 && gameRunning) {
        basketLeft -= gameWidth * 0.05; // Move basket by 5% of game width
        basket.style.left = Math.max(basketLeft, 0) + 'px'; // Ensure it doesn't go off-screen
    }
}

// Move basket right
function moveBasketRight() {
    var maxBasketLeft = gameWidth - basket.offsetWidth;
    if (basketLeft < maxBasketLeft && gameRunning) {
        basketLeft += gameWidth * 0.05; // Move basket by 5% of game width
        basket.style.left = Math.min(basketLeft, maxBasketLeft) + 'px'; // Ensure it doesn't go off-screen
    }
}

// Handle keypress events for basket movement
function control(e) {
    if (gameRunning) {
        if (e.key === 'ArrowLeft') moveBasketLeft();
        if (e.key === 'ArrowRight') moveBasketRight();
    }
}

// Function to complete the quest
function completeQuest(score) {
    console.log("Checking quest completion... Score:", score);

    if (score >= 5) {
        alert("Quest Complete!");

        console.log("Character ID:", characterId, "Quest ID:", questId);

        if (!characterId || !questId) {
            alert("Missing character or quest ID!");
            return;
        }

        // Construct API URL
        const apiUrl = `/api/quests/start/${characterId}`;

        // Prepare POST data
        const postData = { quest_id: questId };

        console.log("Posting to:", apiUrl, "Data:", postData);

        // Send POST request with token
        fetchMethod(currentUrl + apiUrl, (responseStatus, responseData) => {
            console.log("Quest Completion Response:", responseStatus, responseData);

            if (responseStatus === 201) {
                alert(responseData.message || "Quest successfully recorded!");
                const characterId = responseData.character?.character_id || characterId;
                const url = `game.html?character_id=${characterId}`;
                window.location.href = url;

            } else {
                alert(responseData.message || "Failed to record quest. Please try again.");
            }
        }, "POST", postData, token);
        
    } else {
        console.log("Score not high enough for quest completion.");
    }
}

// Function to generate falling prizes
function generatePrizes() {
    if (!gameRunning) return;

    var prizeBottom = gameHeight - 100;
    var prizeLeft = Math.floor(Math.random() * (gameWidth - 40));
    var prize = document.createElement('div');
    prize.classList.add("prize");

    // Set prize image based on questId
    setPrizeImage(prize);

    prizes.appendChild(prize);

    function fallDownPrize() {
        if (
            prizeBottom < basketBottom + 50 &&
            prizeBottom > basketBottom &&
            prizeLeft > basketLeft - 30 &&
            prizeLeft < basketLeft + 80
        ) {
            prizes.removeChild(prize);
            clearInterval(fallInterval);
            score++;
        }
    
        if (prizeBottom < basketBottom) {
            clearInterval(fallInterval);
            clearTimeout(prizeTimeout);
        
            console.log("Game Over! Final Score:", score);
        
            // Ensure `completeQuest` is called
            completeQuest(score);
        
            alert('Game Over!\nYour Score is: ' + score);
    
            // Show "Start Game" button again
            const startGameBtn = document.getElementById("startGameBtn");
            startGameBtn.style.display = "block"; // Make button visible again
            gameRunning = false; // Stop the game loop
    
            return;
        }
    
        prizeBottom -= gameHeight * 0.02; // Prizes fall at 2% of game height per interval
        prize.style.bottom = prizeBottom + 'px';
        prize.style.left = prizeLeft + 'px';
    }
    

    var fallInterval = setInterval(fallDownPrize, 40);
    var prizeTimeout = setTimeout(generatePrizes, 2000);
}

// Start the game
function startGame() {
    gameRunning = true;
    score = 0; // Reset score

    // Hide the start button
    document.getElementById("startGameBtn").style.display = "none";

    // Clear existing prizes before starting a new game
    document.querySelector(".prizes").innerHTML = "";

    generatePrizes();
}



// Attach event listeners
document.addEventListener("keydown", control);
document.getElementById("startGameBtn").addEventListener("click", startGame);

// Adjust game size on window resize
window.addEventListener("resize", function() {
    gameWidth = window.innerWidth * 0.9;
    gameHeight = window.innerHeight * 0.8;
    game.style.width = gameWidth + "px";
    game.style.height = gameHeight + "px";
});

// Set game background, basket, and prize image when the page loads
setGameBackground(questId);
setBasketImage(questId);
