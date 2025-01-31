
document.addEventListener("DOMContentLoaded", function () {
    url = new URL(document.URL);
    const urlParams = url.searchParams;
    const characterId = urlParams.get("character_id");
    const token = localStorage.getItem("token");

    const callbackForUserInfo = (responseStatus, responseData) => {
      console.log("responseStatus:", responseStatus);
      console.log("responseData:", responseData);

      const artifactData = responseData['artifacts']
      const artifactList = document.getElementById("artifactList");
      artifactData.forEach((artifact) => {
        const displayItem = document.createElement("div");
        displayItem.className =
          "col-lg-4 col-md-4 col-sm-6 col-xs-12 p-3";
        displayItem.innerHTML = `

          <div class="card mx-auto" style="background-image: url('../images/artifacts/artifact_${artifact.artifact_name}.jpg');">
    <div class="front"></div>
    <div class="back">
        ${artifact.artifact_name}<br>
        ID: ${artifact.artifact_id}<br>
        Description: ${artifact.artifact_description}<br>
    </div>
</div>

          `;
          artifactList.appendChild(displayItem);
      });
    };

    fetchMethod(currentUrl + `/api/characters/stats/${characterId}`, callbackForUserInfo, "GET", null, token);
  });