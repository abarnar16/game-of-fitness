const { skillpoints } = require('../models/challengesModel.js');
const model = require('../models/questModel.js');


// ##############################################################
//  GET /quests
// ###################################################################
module.exports.getQuests = (req, res, next) =>
{
    const callback = (error, results, feilds) =>{
        if(error){
            console.error("Error getQuests:", error);
        }else{
            res.status(200).json(results);
        }
    }
    model.getQuests(callback);
}



// ##############################################################
//  POST /quests/start/:user_id/:character_id
// ##############################################################
 
// Checks if body has quest_id and if quest_id exists, if character level is at a minimum level 3, if user has enough required skillpoints needed to start quest
 module.exports.checkCredentials = (req, res, next) => {
        if (!req.body.quest_id) {
            return res.status(400).json({ 
                message: 'Missing required fields: quest_id is mandatory.' 
            });
        }

        const data = {
            "user_id": res.locals.userId,
            "character_id" : req.params.character_id,
            "quest_id" : req.body.quest_id,

        };
    
        const callback = (error, results) => {

            if (error) {
                console.error("Error checkSkillpoints skill:", error);
                return res.status(500).json({ error: "Internal Server Error" });
            }
            let [userInfo, chracterInfo, questInfo] = results

            // quest_id does not exist
            if(!questInfo.length){
                return res.status(404).json({ 
                    message: "Quest Id does not exist" 
                  });
            }

            // character not at minimum level 3 
            if (chracterInfo[0].level < questInfo[0].level) {
                return res.status(400).json({ 
                    message: `The character's level is too low to start a quest. A minimum level of ${questInfo[0].level} is required. Current level : ${chracterInfo[0].level}` 
                  });
                  
            }

            // user does not have enough skillpoints
            if (userInfo[0].skillpoints < questInfo[0].required_skillpoints) {
                return res.status(400).json({ 
                    message: `User has insufficient skillpoints required to start this quest. Extra skillpoints needed : ${-(userInfo[0].skillpoints - questInfo[0].required_skillpoints)}` 
                  });
                  
            }

            req.results = results
            
            next();
        };
    
        model.checkCredentials(data, callback);
    };


// Updates User table by subtracting skillpoints and updates character table by adding its reward experience points
     module.exports.updatePoints = (req, res, next) => {
        let [userInfo, chracterInfo, questInfo] = req.results
        
            const data = {
                skillpoints : questInfo[0].required_skillpoints,
                user_id: res.locals.userId,
                experience_points: questInfo[0].reward_points,
                character_id: req.params.character_id

            };
        
            const callback = (error, results) => {
                if (error) {
                    console.error("Error in updatePoints:", error);
                    return res.status(500).json({ error: "Internal Server Error" });
                }

                next(); 
            };
        
            model.updatePoints(data, callback); 
        };

// Inserts detilas to userQuest table
 module.exports.questComplete = (req, res, next) => {
            const data = {
                user_id: res.locals.userId,
                character_id: req.params.character_id,
                quest_id: req.body.quest_id,
            };
        
            const callback = (error) => {
                if (error) {
                    console.error("Error in questComplete:", error);
                    return res.status(500).json({ error: "Internal Server Error" });
                }
        
                next();
            };
        
            model.questComplete(data, callback);
};

// Displays response
module.exports.displayQuest = (req, res) => {
            const data = {
                character_id: req.params.character_id,
            };

        let [userInfo, chracterInfo, questInfo] = req.results

        
            const callback = (error, result) => {
                if (error) {
                    console.error("Error in displayQuest:", error);
                    return res.status(500).json({ error: "Internal Server Error" });
                }


                const response = {
                    message: "Quest completed successfully!",
                    character: {
                        character_id : req.params.character_id,
                        name: chracterInfo[0].name,
                        level: chracterInfo[0].level,
                        experience_points : result[0].experience_points,
                        quest_completed : {
                            quest_id: questInfo[0].quest_id,
                            name: questInfo[0].name,
                            description: questInfo[0].description,

                        }

                    }
                    
                }
        
                return res.status(201).json(response);
            };
        
            model.displayQuest(data, callback);
        };