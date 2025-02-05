document.addEventListener("DOMContentLoaded", function () {
    const callback = (responseStatus, responseData) => {
        console.log("responseStatus:", responseStatus);
        console.log("responseData:", responseData);

        const artifactList = document.getElementById("game");

        // Clear previous content and create a Bootstrap row
        artifactList.innerHTML = `<div class="row g-3" id="artifactRow"></div>`;
        const artifactRow = document.getElementById("artifactRow");

        responseData.forEach((artifact) => {
            const displayItem = document.createElement("div");
            displayItem.className = "col-lg-3 col-md-4 col-sm-6"; // 4 per row on large, 3 on medium, 2 on small screens
            displayItem.innerHTML = `
                <div class="artifact-card p-3 text-center">
                    <div class="main-artifact-img">
                        <img src="/images/artifacts/artifact_${artifact.name}.png" 
                             class="img-fluid artifact-image"
                             alt="${artifact.name}"
                             data-bs-toggle="modal" 
                             data-bs-target="#artifactModal"
                             data-id="${artifact.artifact_id}"
                             data-name="${artifact.name}"
                             data-description="${artifact.description}"
                             data-rarity="${artifact.rarity}"
                             data-power="${artifact.power}">
                    </div>
                </div>
            `;
            artifactRow.appendChild(displayItem);
        });

        // Add event listener to images to populate modal
        document.querySelectorAll(".artifact-image").forEach(image => {
            image.addEventListener("click", function () {
                const artifactId = this.getAttribute("data-id");
                const artifactName = this.getAttribute("data-name");
                const artifactDescription = this.getAttribute("data-description");
                const artifactRarity = this.getAttribute("data-rarity");
                const artifactPower = this.getAttribute("data-power");

                // Set modal content
                document.getElementById("modalArtifactTitle").innerText = artifactName;
                document.getElementById("modalArtifactDescription").innerHTML = `
                    <p><strong>Rarity:</strong> ${artifactRarity}</p>
                    <p><strong>Power:</strong> ${artifactPower}</p>
                    <p>${artifactDescription}</p>
                `;
                document.getElementById("modalBuyBtn").setAttribute("data-artifact-id", artifactId);
            });
        });

        // Add event listener to Buy button inside modal
        document.getElementById("modalBuyBtn").addEventListener("click", function () {
            const artifactId = this.getAttribute("data-artifact-id");
            console.log(`Buying artifact with ID: ${artifactId}`);
            // Add fetchMethod or API call to process the purchase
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
    function buyArtifact(artifactId) {
        if (!artifactId) {
            alert("Error: Artifact ID not found.");
            return;
        }

        const requestData = { artifact_id: artifactId };

        fetchMethod(currentUrl + `/api/artifacts/buy/${characterId}`, function (responseStatus, responseData) {
            console.log("Buy Artifact Response:", responseStatus, responseData);

            if (responseStatus === 201) {
                alert("Artifact purchased successfully!");
                window.location.reload();
            } else {
                alert("Failed to purchase artifact.\n" + (responseData.message || JSON.stringify(responseData)));
            }
        }, "POST", requestData, token);
    }

    // Attach event listener to dynamically handle Buy button clicks
    document.addEventListener("click", function (event) {
        if (event.target.classList.contains("buyBtn")) {
            const artifactId = event.target.getAttribute("data-artifact-id");
            buyArtifact(artifactId);
        }
    });

    // Attach event listener for modal Buy button
    const modalBuyBtn = document.getElementById("modalBuyBtn");
    if (modalBuyBtn) {
        modalBuyBtn.addEventListener("click", function () {
            const artifactId = this.getAttribute("data-artifact-id");
            buyArtifact(artifactId);
        });
    }
});
