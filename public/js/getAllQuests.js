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
              </div>
          </div>
          `;
          questList.appendChild(displayItem);
      });
    };
  
    fetchMethod(currentUrl + "/api/quests", callback);
  });