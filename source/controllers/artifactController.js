const model = require('../models/artifactModel.js');


// ##############################################################
//  GET /artifacts
// ##############################################################
module.exports.getArtifacts = (req, res, next) =>
{
    const callback = (error, results, feilds) =>{
        if(error){
            console.error("Error getArtifacts:", error);
        }else{
            res.status(200).json(results);
        }
    }
    model.getArtifacts(callback);
}

// ##############################################################
//  POST /artifacts/buy/:user_id/:character_id
// ##############################################################

// Function to check if body contains necessary feilds, if artifact Id exists and if User has enough skillpoints
    module.exports.checkSkillpoints = (req, res, next) => {
        if (!req.body.artifact_id) {
            return res.status(400).json({ 
                message: 'Missing required fields: artifact_id is mandatory.' 
            });
        }

        const data = {
            "user_id": req.params.user_id,
            "artifact_id" : req.body.artifact_id
        };
    
        const callback = (error, results) => {


            if (error) {
                console.error("Error checkSkillpoints skill:", error);
                return res.status(500).json({ error: "Internal Server Error" });
            }
            let [skillpoints, artifactPoints] = results

            if(!artifactPoints.length){
                return res.status(404).json({ 
                    message: "Artifact Id does not exist" 
                  });
            }

            if (skillpoints[0].skillpoints < artifactPoints[0].power) {
                return res.status(400).json({ 
                    message: `Insufficient skillpoints. Extra skillpoints needed: ${-(skillpoints[0].skillpoints - artifactPoints[0].power)}` 
                  });
                  
            }

            req.points = artifactPoints[0].power
            
            next();
        };
    
        model.checkSkillpoints(data, callback);
    };

// Function to subtract skillpoints from User
     module.exports.subtractSkillpoints = (req, res, next) => {
        
            const data = {
                points: req.points,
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

// Function to add details to UserArtifact table
 module.exports.buyArtifact = (req, res, next) => {
            const data = {
                user_id: req.params.user_id,
                character_id: req.params.character_id,
                artifact_id: req.body.artifact_id,
            };
        
            const callback = (error) => {
                if (error) {
                    console.error("Error in buyArtifact:", error);
                    return res.status(500).json({ error: "Internal Server Error" });
                }
        
                next();
            };
        
            model.buyArtifact(data, callback);
        };
        
// Function to display results
        module.exports.displayArtifact = (req, res) => {
            const data = {
                character_id: req.params.character_id,
                artifact_id: req.body.artifact_id,
            };
        
            const callback = (error, result) => {
                if (error) {
                    console.error("Error in displayArtifact:", error);
                    return res.status(500).json({ error: "Internal Server Error" });
                }

                let [characterInfo, artifactInfo] = result

                const response = {
                    message: "Artifact successfully bought!",
                    
                    ...characterInfo[0], 
                    "artifact purchased": artifactInfo[0]
                    
                }
        
                return res.status(201).json(response);
            };
        
            model.displayArtifact(data, callback);
        };
        
