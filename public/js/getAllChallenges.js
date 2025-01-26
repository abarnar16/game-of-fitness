document.addEventListener("DOMContentLoaded", function () {
    const callback = (responseStatus, responseData) => {
      console.log("responseStatus:", responseStatus);
      console.log("responseData:", responseData);
  
      const challengeList = document.getElementById("challengeList");
      responseData.forEach((challenge) => {
        const displayItem = document.createElement("div");
        displayItem.className =
          "col-lg-3 col-md-4 col-sm-6 col-xs-12 p-3";
        displayItem.innerHTML = `
          <div class="challenge-card">
              <div class="card-body" id = "card${challenge.challenge_id}" >
              <img  src="./images/challenge_${challenge.challenge_id}.jpg" class="challenges-card-img">
                  <h5 class="challenges-card-title">${challenge.challenge}</h5>
                  <p class="card-text">
                      Challenge id: ${challenge.challenge_id}<br>
                      Creator id: ${challenge.creator_id}<br>
                      Skillpoints: ${challenge.skillpoints} <br>
                  </p>
              </div>
          </div>
          `;
          challengeList.appendChild(displayItem);
      });
    };
  
    fetchMethod(currentUrl + "/api/challenges", callback);
  });