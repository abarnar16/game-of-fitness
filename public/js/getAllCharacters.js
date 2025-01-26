document.addEventListener("DOMContentLoaded", function () {
    const callback = (responseStatus, responseData) => {
      console.log("responseStatus:", responseStatus);
      console.log("responseData:", responseData);
  
      const characterList = document.getElementById("characterList");
      responseData.forEach((character) => {
        const displayItem = document.createElement("div");
        displayItem.className =
          "col-lg-3 col-md-4 col-sm-6 col-xs-12 p-3";
        displayItem.innerHTML = `
          <div class="card">
              <div class="card-body" id = "card${character.character_id}" >
              <img  src="./images/card_${character.name}.jpg" class="card-img">
                  <h5 class="card-title">${character.name}</h5>
                  <p class="card-text">
                      Character id: ${character.character_id}<br>
                      Name: ${character.name}<br>
                      Level: ${character.level} <br>
                      House: ${character.house}<br>
                  </p>
              </div>
          </div>
          `;
        characterList.appendChild(displayItem);
      });
    };
  
    fetchMethod(currentUrl + "/api/characters", callback);
  });