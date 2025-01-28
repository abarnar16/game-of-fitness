
document.addEventListener("DOMContentLoaded", function () {
    url = new URL(document.URL);
    const urlParams = url.searchParams;
    const characterId = urlParams.get("character_id");
    const userId = localStorage.getItem("user_id");
  
    const callbackForUserInfo = (responseStatus, responseData) => {
      console.log("responseStatus:", responseStatus);
      console.log("responseData:", responseData);

      const questData = responseData['quests']
      const questList = document.getElementById("questList");
      questData.forEach((quest) => {
        const displayItem = document.createElement("div");
        displayItem.className =
          "col-lg-3 col-md-4 col-sm-6 col-xs-12 p-3";
        displayItem.innerHTML = `
          <div class="quest-card">
              <div class="quest-card-body" >
              <img src="./images/quest_${quest.quest_id}.jpg" class="quest-card-img">
                  <p class="quest-card-text">
                      Quest id: ${quest.quest_id}<br>
                      Name: ${quest.quest_name}<br>
                      Description : ${quest.quest_description}<br>
                      Reward points: ${quest.quest_reward}<br>
                  </p>
              </div>
          </div>
          `;
          questList.appendChild(displayItem);
      });
    };
  
    fetchMethod(currentUrl + `/api/characters/stats/${userId}/${characterId}`, callbackForUserInfo);
  });