const model = require('../models/characterModel.js');

// ##############################################################
//  GET /characters
// ##############################################################
// Function to get all characters from characters table
module.exports.getCharacters = (req, res, next) =>
{
    const callback = (error, results, feilds) =>{
        if(error){
            console.error("Error getCharacters:", error);
        }else{
            res.status(200).json(results);
        };
    };
    model.getCharacters(callback);
};

// ##############################################################
//  POST /characters/:user_id
// ##############################################################

// Function to check if User  exists and if they have at least 5 skillpoints
    module.exports.validationNewChar = (req, res, next) => {
        const data = {
            "user_id": req.params.user_id,
        };
    
        const callback = (error, results) => {
            if (error) {
                console.error("Error validationNewChar skill:", error);
                return res.status(500).json({ error: "Internal Server Error" });
            };

            if (!results.length) {
                return res.status(404).json({ message: "User Id not found" });
            };
            
            if (results[0].skillpoints < 5) {
                return res.status(400).json({ message: "Insufficient skillpoints, minimum required: 5." });
            };

            next();
        };
    
        model.validationNewChar(data, callback);
    };

// Function to check if User and House is in the body and if character name already exists
    module.exports.checkNameExistence = (req, res, next) => {
        if (!req.body.name|| !req.body.house) {
            return res.status(400).json({ 
                message: 'Missing required fields: name and house  are mandatory.' 
            });
        };

        const data = {
            name: req.body.name
        };
    
        const callback = (error, results) => {
            if (error) {
                console.error("Error checkNameExistence skill:", error);
                return res.status(500).json({ error: "Internal Server Error" });
            };

            if (results[0].count > 0) {
                return res.status(409).json({ message: "Character name already exists" });
            };

            next();
        };
    
        model.checkNameExistence(data, callback);
    };
    
// Function to subtract 5 skillpoints from User
    module.exports.subtractSkillpoints = (req, res, next) => {
    
        const data = {
            points: 5,
            user_id: req.params.user_id,
        };
    
        const callback = (error) => {
            if (error) {
                console.error("Error in subtractSkillpoints:", error);
                return res.status(500).json({ error: "Internal Server Error" });
            }
            next(); 
        };
    
        model.subtractSkillpoints(data, callback); 
    };

// Function to insert new character in characters table
    module.exports.insertNewCharacter = (req, res) => {
        const data = {
            user_id: req.params.user_id,
            name: req.body.name,
            house: req.body.house,
        };

    
        const callback = (error, result) => {
            if (error) {
                console.error("Error in insertNewCharacter:", error);
                return res.status(500).json({ error: "Internal Server Error" });
            };

            const response = {
                character_id: result.insertId,
                user_id :req.params.user_id,
                name: data.name,
                level: 1,
                house: data.house, 
                experience_points: 0
            };
    
            res.status(201).json({
                message: `New character '${data.name}' successfully created!`,
                character: response
            });
        };
    
        model.insertNewCharacter(data, callback);
    };
    

// ##############################################################
//  PUT /characters/:user_id/:character_id
// ##############################################################

// Middleware Function to check if character_id exists and if User owns character
module.exports.validateOwnership = (req, res, next) => { 
    const data = {
        "character_id": req.params.character_id  
    };

    const callback = (error, results) => {
        if (error) {
            console.error("Error in validateOwnership:", error);
            return res.status(500).json({ "error": "Internal Server Error" });  
        } 
        if(!results.length){
            return res.status(404).json({ "message": "Character Id does not exist" });  
 
        }
        if (results[0].user_id != req.params.user_id) {
            return res.status(403).json({ "message": "User does not own this character" });  
        }

        next(); 
    };

    model.validateOwnership(data, callback); 
};

// Function to update character and display results
module.exports.updateCharacter = (req, res, next) => {
    const data = {
        "name": req.body.name,  
        "house": req.body.house,  
        "character_id": req.params.character_id  
    };

    const callback = (error, results) => {
        if (error) {
            console.error("Error updateCharacter: ", error);
            return res.status(500).json({ "error": "Internal Server Error" });  
        }
        
        res.status(200).json({
            "message": `Character successfully updated!`,  
            "character": results[1][0]
        
        });
    };

    model.updateCharacter(data, callback);
};


// ##############################################################
//  DELETE /characters/:user_id/:character_id
// ##############################################################
module.exports.deleteCharacter = (req, res, next) =>
    {
        const data = {
            character_id: req.params.character_id
        }
    
        const callback = (error, results, fields) => {
            if (error) {
                console.error("Error deleteCharacter:", error);
                res.status(500).json(error);
            } else {
                 res.status(200).send({ "message": `Character successfully deleted!`});           
            }
        }
    
        model.deleteCharacter(data, callback);
    };






// ##############################################################
//  POST /characters/battle/:user_id/:character_id
// ##############################################################

// Function to check if User has at least 10 skillpoints (needed to battle), and if opponent_id is in body
module.exports.validationBattle = (req, res, next) => {
    if (!req.body.opponent_id) {
        return res.status(400).json({ 
            message: 'Missing required fields: opponent_id is mandatory.' 
        });
    }; 

    const data = {
        "user_id": req.params.user_id,
    };

    const callback = (error, results) => {
        if (error) {
            console.error("Error validationBattle skill:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }
        
        if (results[0].skillpoints < 10) {
            return res.status(400).json({ message: "Insufficient skillpoints from user, minimum required to battle : 10." });
        }

        next();
    };

    model.validationBattle(data, callback);
};

// Function to subtract skillpoints from user
module.exports.subtractSkillpoints = (req, res, next) => {
    
    const data = {
        points: 10,
        user_id: req.params.user_id,
    };

    const callback = (error) => {
        if (error) {
            console.error("Error in subtractSkillpoints:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }
        next(); 
    };

    model.subtractSkillpoints(data, callback); 
};

// Function to retreive Artifact count from both characters, checks if opponent_id exists
module.exports.retreiveArtifactCount = (req, res, next) => {
    
    const data = {
        character_id: req.params.character_id,
        opponent_id: req.body.opponent_id,
    };

    const callback = (error, results) => {
        if (error) {
            console.error("Error in retreiveArtifactCount:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        };

        if (results[0].length < 2) {
            return res.status(404).json({ 
                message: 'Opponent_id does not exist. Please pick an existing character to battle.' 
            });
        };

        //res.locals.countResults 
        req.countResults = results;

        next(); 
    };

    model.retreiveArtifactCount(data, callback); 
};

// Function to check which character has more artifacts, adds experience points to character and displays response
module.exports.addExperiencePoints = (req, res, next) => {

    let count = req.countResults;
    let charName = count[0][0]; 
    let oppName = count[0][1];  
    let charCount = count[1][0];
    let oppCount = count[1][1]; 

    let points;

    if(charCount.artifact_count > oppCount.artifact_count){
        points = 20
    }else{
        points = 0
    }
    
    const data = {
        points: points,
        character_id: req.params.character_id,
    };

    const callback = (error) => {
        if (error) {
            console.error("Error in addExperiencePoints:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }

        let string
        if (data.points==20){
            string = " wins the battle! Gained 20 experience points."


        }else{
            string  = " loses the battle. No experience points gained. To buy more artifacts, earn more skillpoints!"
        }

        const response = {
            battleResult: charName.name + string,
            yourCharacter: {
                name: charName.name,
                artifacts: charCount.artifact_count
            },
            opponent: {
                name: oppName.name,
                artifacts: oppCount.artifact_count
            }
        };

        return res.status(201).json(response);

    };

    model.addExperiencePoints(data, callback); 
};

// ##############################################################
//  PATCH /characters/level_up/:user_id/:character_id
// ##############################################################

// Function to check if character has minimum 50 experience points to level up
module.exports.validatePointsLevelUp = (req, res, next) => {
    const data = {
        "character_id": req.params.character_id,
    };

    const callback = (error, results) => {
        if (error) {
            console.error("Error validatePointsLevelUp skill:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }

        if (results[0].experience_points < 50) {
            return res.status(400).json({ message: "Insufficient experience_points for level-up, minimum required: 50. To earn more, battle with other characters" });
        }

        
        next();
    };

    model.validatePointsLevelUp(data, callback);
};

// Function to subtract 50 experience points from character, increment level and display response
module.exports.subtractExperiencePoints = (req, res, next) => {
    
    const data = {
        character_id: req.params.character_id
    };

    const callback = (error, results) => {
        if (error) {
            console.error("Error in subtractExperiencePoints:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }

        return res.status(200).json({
            message : `Character ${(results[1])[0].name} successfully leveled-up!`,
            updatedCharacter : results[1]

    });

    };

    model.subtractExperiencePoints(data, callback); 
};



// ##############################################################
//  GET /characters/stats/:user_id/:character_id
// ##############################################################
module.exports.getCharacterHistory = (req, res, next) =>
{
    const data = {
        character_id : req.params.character_id
    }
    const callback = (error, results, feilds) =>{
        if(error){
            console.error("Error getCharacterHistory:", error);
            return res.status(500).json({ error: "Internal Server Error" });

        }else{
            response = {
                ...results[0][0],
                artifacts: results[1],
                quests: results[2]
            }
            res.status(200).json(response);
        }
    }
    model.getCharacterHistory(data, callback);
}

module.exports.getCharactersById = (req, res, next) =>
    {
        const data = {
            user_id : req.params.user_id
        }
        const callback = (error, results, feilds) =>{
            if(error){
                console.error("Error getCharactersHistory:", error);
                return res.status(500).json({ error: "Internal Server Error" });
    
            }else{
               
                res.status(200).json(results);
            }
        }
        model.getCharactersById(data, callback);
    }

// ##############################################################
//  GET /characters/leaderboard/
// ############################################################## 
module.exports.getLeaderboard = (req, res, next) =>
{
    const callback = (error, results, feilds) =>{
        if(error){
            console.error("Error getLeaderboard:", error);
            return res.status(500).json({ error: "Internal Server Error" });

        }else{
             const leaderboard = results.map((character, index) => ({
                rank: index + 1,  
                ...character,
            }));

            const response = {
                message : "Here are the top 10 characters with the highest experience_points!",
                leaderboard: leaderboard
            }
            res.status(200).json(response);
        }
    }
    model.getLeaderboard(callback);
}


// ##############################################################
//  GET /characters/house/ranks
// ##############################################################
module.exports.getHouseRank = (req, res, next) =>
    {
        const callback = (error, results, feilds) =>{
            if(error){
                console.error("Error getHouseRank:", error);
            return res.status(500).json({ error: "Internal Server Error" });

            }else{
                 const rank = results.map((house, index) => ({
                    rank: index + 1,  
                    ...house,
                }));
    
                const response = {
                    message : "Here are the ranks of houses based on experience_points!",
                    houseRanks: rank
                }
                res.status(201).json(response);
            }
        }
        model.getHouseRank(callback);
};