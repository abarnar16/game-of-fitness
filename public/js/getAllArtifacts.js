document.addEventListener("DOMContentLoaded", function () {
    const callback = (responseStatus, responseData) => {
      console.log("responseStatus:", responseStatus);
      console.log("responseData:", responseData);
  
      const artifactList = document.getElementById("artifactList");
      responseData.forEach((artifact) => {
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

                  <div class="col-12 mb-2">
    <a class="btn btn-danger w-100 buyBtn" data-artifact-id="${artifact.artifact_id}">Buy</a>
</div>

              </div>
          </div>
          `;
          artifactList.appendChild(displayItem);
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
        function buyArtifact(event) {
            event.preventDefault();

            const artifactId = event.target.getAttribute("data-artifact-id");
            if (!artifactId) {
                alert("Error: Artifact ID not found.");
                return;
            }

            const requestData = {
                artifact_id: artifactId
            };

            fetchMethod(currentUrl + `/api/artifacts/buy/${characterId}`, function(responseStatus, responseData) {
                console.log("Buy Artifact Response:", responseStatus, responseData);

                if (responseStatus === 201) {
                    window.location.href = `http://localhost:3000/characterStats.html?character_id=${characterId}`; // Refresh page after purchase
                } else {
                    alert("Failed to purchase artifact.\n" + (responseData.message || JSON.stringify(responseData)));
                }
            }, "POST", requestData, token);
        }

        // Attach event listener to Buy buttons dynamically
        document.addEventListener("click", function (event) {
            if (event.target.matches(".buyBtn")) {
                buyArtifact(event);
            }
        });
    });
