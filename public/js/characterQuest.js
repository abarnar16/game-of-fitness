
document.addEventListener("DOMContentLoaded", function () {
    url = new URL(document.URL);
    const urlParams = url.searchParams;
    const characterId = urlParams.get("character_id");
    const token = localStorage.getItem("token");

    const callbackForUserInfo = (responseStatus, responseData) => {
      console.log("responseStatus:", responseStatus);
      console.log("responseData:", responseData);

      const questData = responseData['quests']
      const questList = document.getElementById("questList");
      questData.forEach((quest) => {
        const displayItem = document.createElement("div");
        displayItem.className =
          "col-12";
        displayItem.innerHTML = `
          <div class="quest-card">
              <div class="quest-card-body" style="background-image: url('../images/quests/quest_${quest.quest_id}.png');">
                  <div class="quest-card-text">
           <span class="corner-id">${quest.quest_id}</span>
                       <h3>${quest.quest_name}</h3>
                      ${quest.quest_description}<br>
                  </div>
              </div>
          </div>
          `;
          questList.appendChild(displayItem);
      });
    };
  
    fetchMethod(currentUrl + `/api/characters/stats/${characterId}`,callbackForUserInfo, "GET", null, token);
  });
