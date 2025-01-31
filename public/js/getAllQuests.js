document.addEventListener("DOMContentLoaded", function () {
    const callback = (responseStatus, responseData) => {
      console.log("responseStatus:", responseStatus);
      console.log("responseData:", responseData);
  
      const questList = document.getElementById("questList");
      responseData.forEach((quest) => {
        const displayItem = document.createElement("div");
        displayItem.className =
          "col-lg-3 col-md-4 col-sm-6 col-xs-12 p-3";
        displayItem.innerHTML = `
          <div class="quest-card">
              <div class="quest-card-body" >
              <img src="./images/quest_${quest.quest_id}.jpg" class="quest-card-img">
                  <p class="quest-card-text">
                      Quest id: ${quest.quest_id}<br>
                      Name: ${quest.name}<br>
                      Description : ${quest.description}<br>
                      Required Skillpoints: ${quest.required_skillpoints}<br>
                      Reward points: ${quest.reward_points}<br>
                  </p>

                 <div class="col-12 mb-2">
    <a class="btn btn-danger w-100 startBtn" data-quest-id="${quest.quest_id}">Start Quest!</a>
</div>
              </div>
          </div>
          `;
          questList.appendChild(displayItem);
      });
    };
  
    fetchMethod(currentUrl + "/api/quests", callback);
  });



  // START QUEST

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

        // Function to start quest
        function startQuest(event) {
            event.preventDefault();

            const questId = event.target.getAttribute("data-quest-id");
            if (!questId) {
                alert("Error: Quest ID not found.");
                return;
            }

            // Store quest_id in localStorage
            localStorage.setItem("selectedQuestId", questId);

            const requestData = {
                quest_id: questId
            };

            fetchMethod(currentUrl + `/api/quests/start/${characterId}`, function(responseStatus, responseData) {
                console.log("Start Quest Response:", responseStatus, responseData);

                if (responseStatus === 200 || responseStatus === 201) {
                    alert("Quest started successfully!");

                    // Redirect to characterStats.html with character_id
                    window.location.href = `/characterStats.html?character_id=${characterId}`;
                } else {
                    alert("Failed to start quest.\n" + (responseData.message || JSON.stringify(responseData)));
                }
            }, "POST", requestData, token);
        }

        // Attach event listener to Start Quest buttons dynamically
        document.addEventListener("click", function (event) {
            if (event.target.matches(".startBtn")) {
                startQuest(event);
            }
        });
    });
