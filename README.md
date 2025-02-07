
## Info about source code
├─ source                       
│  ├─ configs                
│  │  ├─ createSchema.js     
│  │  └─ initTables.js       
│  ├─ controllers            
│  │  ├─ artifactController.js  
│  │  ├─ challengesController.js 
│  │  ├─ characterController.js  
│  │  ├─ questController.js  
│  │  └─ userController.js  
│  ├─ models                 
│  │  ├─ artifactModel.js       
│  │  ├─ challengesModel.js 
│  │  ├─ characterModel.js       
│  │  ├─ questModel.js       
│  │  └─ userModel.js       
│  ├─ routes                 
│  │  ├─ artifactRoutes.js       
│  │  ├─ challengesRoutes.js      
│  │  ├─ characterRoutes.js
│  │  ├─ mainRoutes.js      
│  │  ├─ questRoutes.js      
│  │  └─ userRoutes.js      
│  ├─ services               
│  │  └─ db.js                
│  └─ app.js   
├─ .env
├─ .gitignore                 
├─ index.js   
├─ package-lock.json               
├─ package.json               
└─ README.md                  
```

---

## **Prerequisites**
```
- Node.js v16+
- MySQL Database
- JWT authentication
```

### **Installation**
1. Clone the repository:
   ```
   git clone https://github.com/ST0503-BED/bed-ca1-abarnar16
   ```
2. Install dependencies:
   ```
   npm install
   ```
3. Set up your `.env` file:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD='Premakiru#16'
   DB_DATABASE=bed_ca1
   JWT_SECRET=your_jwt_secret_key
   ```
4. Start the server:
   ```
   npm run dev
   ```

---

## **Files for Section B**
```
Model Files:
  - characterModel.js
  - artifactModel.js
  - questModel.js

Controller Files:
  - characterController.js
  - artifactController.js
  - questController.js

Route Files:
  - characterRoutes.js
  - artifactRoutes.js
  - questRoutes.js
```

---

# **API Endpoints Documentation**

## **Authentication**
### `POST /auth/login`
- Authenticates a user and returns a **JWT token**.
- Required fields: `username`, `password`.

### `POST /auth/register`
- Registers a new user and generates a JWT token.

---

## **Character Endpoints**
All **character-related endpoints require authentication** via JWT.
#### **Header Requirement**
```json
Authorization: Bearer <JWT_TOKEN>
```

### `GET /api/characters`
- Retrieves a list of all characters.
- **Protected:** Requires JWT.

### `POST /api/characters`
- Creates a new character for the authenticated user.
- Deducts **5 skill points**.
- **Validations**:
  - Missing fields → `400`
  - Duplicate names → `409`
  - Insufficient skill points → `400`
- **Protected:** Requires JWT.

### `PUT /api/characters/:character_id`
- Updates an existing character's details.
- **Validations**:
  - Ownership verification → `403`
  - Duplicate names → `409`
- **Protected:** Requires JWT.

### `DELETE /api/characters/:character_id`
- Deletes a character owned by the authenticated user.
- Removes related data from relevant tables.
- **Protected:** Requires JWT.

### `POST /api/characters/battle/:character_id`
- Initiates a battle for the authenticated user’s character.
- Deducts **10 skill points** and awards **experience points** based on **artifact count**.
- **Validations**:
  - Character and opponent exist → `404`
  - Ownership verification → `403`
  - Insufficient skill points → `400`
- **Protected:** Requires JWT.

### `PATCH /api/characters/level_up/:character_id`
- Levels up a character by:
  - **Subtracting 50 experience points**.
  - **Incrementing the level**.
- **Validations**:
  - Character exists → `404`
  - Ownership verification → `403`
  - Insufficient XP → `400`
- **Protected:** Requires JWT.

### `GET /api/characters/stats/:character_id`
- Displays a character's details, including **artifact and quest history**.
- **Protected:** Requires JWT.

### `GET /api/characters/leaderboard`
- Retrieves the **top 10 characters** ranked by **experience points**.
- **Public Access**.

### `GET /api/characters/house/ranks`
- Ranks **houses based on total experience points**.
- **Public Access**.

---

## **Artifact Endpoints**
All **artifact-related endpoints require authentication** via JWT.

### `GET /api/artifacts`
- Retrieves a list of all artifacts.
- **Public Access**.

### `POST /api/artifacts/buy/:character_id`
- Allows a character to **buy an artifact**.
- Deducts **skill points** and saves the transaction.
- **Protected:** Requires JWT.

---

## **Quest Endpoints**
All **quest-related endpoints require authentication** via JWT.

### `GET /api/quests`
- Retrieves a list of **all available quests**.
- **Public Access**.

### `POST /api/quests/start/:character_id`
- Starts a quest for the specified character.
- **Validations**:
  - Ownership verification → `403`
  - Quest and character exist → `404`
  - Insufficient skill points → `400`
  - Minimum character level required → `400`
- Deducts required **skill points**, awards **reward points**, and logs quest completion.
- **Protected:** Requires JWT.

---

# **Frontend Implementation**
The frontend is designed to **dynamically interact with the backend**, ensuring smooth **character selection, battles, quest participation, and skill point tracking**.

### **Key Features:**
- **Dynamic API Calls:** The frontend uses `fetch()` functions to retrieve data without refreshing the page.
- **Event Handling & UI Updates:** 
  - Character stats and quest details are dynamically updated.
  - **Battle interactions** and **quest starts** are handled through event listeners.
- **Error Handling & Form Validation:** 
  - Errors from API responses are **logged** and displayed to users.
  - **Quest modals validate level and skill points**, disabling the "Start Quest" button if requirements are not met.
- **JWT Token Storage:** 
  - Users must **log in** before making API calls.
  - Tokens are stored in `localStorage` and sent in the **Authorization header**.

### **Frontend API Examples**
1. **Fetching Character Stats**
   ```js
   fetch(`/api/characters/stats/${characterId}`, {
       method: "GET",
       headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` }
   })
   ```
2. **Starting a Quest**
   ```js
   fetch(`/api/quests/start/${characterId}`, {
       method: "POST",
       headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` },
       body: JSON.stringify({ quest_id: selectedQuestId })
   })
   ```
3. **Battle System**
   ```js
   fetch(`/api/characters/battle/${characterId}`, {
       method: "POST",
       headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` },
       body: JSON.stringify({ opponent_id: selectedOpponentId })
   })
   ```
