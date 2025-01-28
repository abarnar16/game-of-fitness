const randomInt = Math.floor(Math.random() * 6) + 1;

document.addEventListener("DOMContentLoaded", function () {
    const userId = localStorage.getItem("user_id");
  
    if (!userId) {
      console.error("User ID not found in localStorage");
      return;
    }

 
    const callback = (responseStatus, responseData) => {
      console.log("Response Status:", responseStatus);
      console.log("Response Data:", responseData);
  
      if (responseStatus === 200) {
        const characterList = document.getElementById("characterList");
        if (!characterList) {
          console.error("characterList element not found in the DOM");
          return;
        }

        const user = responseData[0];
        const displayItem = document.createElement("div");
        displayItem.className = "col-12 p-3";
        displayItem.innerHTML = `
              <div class="profile-body row">
    <div class="profile-img col-lg-5 col-md-6">
      <img src="./images/profile_${randomInt}.jpg" alt="${user.username}" class="img-fluid">
    </div>
    <div class="profile-text col-lg-7 col-md-6">
      <div class="name">${user.username}</div>
      <div class="email">${user.email}</div>
      <div class="id">User ID: ${user.user_id}</div>
      <div class="points">Skillpoints: ${user.skillpoints}</div>
        
    </div>
    
  </div>

        `;
        characterList.appendChild(displayItem);
      } else {
        console.error("Failed to fetch user data. Status:", responseStatus);
      }
    };
  
    fetchMethod(currentUrl + `/api/users/${userId}`, callback);
  });
  