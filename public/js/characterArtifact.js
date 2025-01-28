
document.addEventListener("DOMContentLoaded", function () {
    url = new URL(document.URL);
    const urlParams = url.searchParams;
    const characterId = urlParams.get("character_id");
    const userId = localStorage.getItem("user_id");
  
    const callbackForUserInfo = (responseStatus, responseData) => {
      console.log("responseStatus:", responseStatus);
      console.log("responseData:", responseData);

      const artifactData = responseData['artifacts']
      const artifactList = document.getElementById("artifactList");
      artifactData.forEach((artifact) => {
        const displayItem = document.createElement("div");
        displayItem.className =
          "col-lg-3 col-md-4 col-sm-6 col-xs-12 p-3";
        displayItem.innerHTML = `
            <div class="artifact-card">
              <div class="artifact-card-body" >
              <img src="./images/artifact_${artifact.artifact_id}.jpg" class="artifact-card-img">
                  <p class="artifact-card-text">
                      Artifact id: ${artifact.artifact_id}<br>
                      Name: ${artifact.name}<br>
                      Description : ${artifact.description}<br>
                      Rarity: ${artifact.rarity}<br>
                      Power: ${artifact.power}<br>
                  </p>
              </div>
          </div>
          `;
          artifactList.appendChild(displayItem);
      });
    };
  
    fetchMethod(currentUrl + `/api/characters/stats/${userId}/${characterId}`, callbackForUserInfo);
  });