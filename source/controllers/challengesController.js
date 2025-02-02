const model = require('../models/challengesModel.js');


// ##############################################################
//  QN 4) POST /challenges
// ##############################################################

// Middleware function to check if body contains all required feilds
module.exports.validateChallengeData = (req, res, next) => {
    if ( req.body.challenge === undefined || req.body.skillpoints === undefined) {
        return res.status(400).send({ message: "Missing required fields: challenge and skillpoints are mandatory" });
    };
    next();
};

// Function to insert new challenge and display response
module.exports.insertNewChallenge = (req, res, next) => {
    const data = {
        challenge: req.body.challenge,
        creator_id: res.locals.userId,
        skillpoints: req.body.skillpoints, 
    };
    
    const callback = (error, result) => {
        if (error) {
            console.error("Error insertNewChallenge:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        };

        const response = {
            challenge_id: result.insertId,
            ...data
        };

        return res.status(201).json(response);
    };
    
    model.insertNewChallenge(data, callback);
};

// ##############################################################
//  QN 5) GET /challenges
// ##############################################################
module.exports.retrieveAllChallenges = (req, res, next) => {
    const callback = (error, results, fields) => {
        if (error) {
            console.error("Error retrieveAllChallenges:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        } else {
            res.status(200).json(results);
        };
    };

    model.retrieveAllChallenges(callback);
};


// ##############################################################
//  QN 6) PUT /challenges/{challenge_id}
// ##############################################################

// Middleware function to check if Challenge_id exists
module.exports.validateChallengeId = (req, res, next) => {
    const data = {
        challenge_id: req.params.challenge_id
    };

    const callback = (error, results, fields) => {
        if (error) {
            console.error("Error validateChallengeId:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }

        if (!results.length) {
            return res.status(404).json({ message: "Challenge Id not found." });
        }

        next();
    };

    model.validateChallengeId(data, callback);
};

// Middleware function to check if User created the challenge
module.exports.validateCreator = (req, res, next) => {
    const data = {
        challenge_id: req.params.challenge_id
    };

    const callback = (error, results) => {
        if (error) {
            console.error("Error in validateCreator:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }

        if (results[0].creator_id != res.locals.userId) {
            return res.status(403).json({ message: "Creator did not make this challenge." });
        }

        next();
    };

    model.validateCreator(data, callback);
};

// Function to update fitnessChallenge table and display results
module.exports.updateChallengeById = (req, res, next) => {
    const data = {
        user_id: res.locals.userId,
        challenge: req.body.challenge,
        skillpoints: req.body.skillpoints,
        challenge_id: req.params.challenge_id
    };

    const callback = (error, results) => {
        if (error) {
            console.error("Error updateChallengeById:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }

        const response = {
            challenge_id: req.params.challenge_id,
            challenge: req.body.challenge,
            creator_id: res.locals.userId,
            skillpoints: req.body.skillpoints
        };

        return res.status(200).json(response);
    };

    model.updateChallengeById(data, callback);
};

// ##############################################################
//  QN 7) DELETE /challenges/{challenge_id}
// ##############################################################
module.exports.deleteChallengeById = (req, res, next) => {
    const data = {
        challenge_id: req.params.challenge_id
    };

    const callback = (error, results, fields) => {
        if (error) {
            console.error("Error deleteChallengeById:", error);
            res.status(500).json(error);
        }
        return res.status(204).send(); // No Content
    };

    model.deleteChallengeById(data, callback);
};



// ##############################################################
//  QN 8) POST /challenges/{challenge_id}
// ##############################################################

// Middleware function to check if User_id exists
module.exports.validateUserId = (req, res, next) => {
    const data = {
        user_id: res.locals.userId
    };

    const callback = (error, results, fields) => {
        if (error) {
            console.error("Error validateUserId:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }

        if (!results.length) {
            return res.status(404).json({ message: "User Id not found." });
        }

        next();
    };

    model.validateUserId(data, callback);
};

// Middleware function to check if body contained creation_date
module.exports.validateChallengePointData = (req, res, next) => {
    if (req.body.creation_date === undefined) {
        return res.status(400).send({ message: "Missing required fields: creation_date is mandatory" });
    };
    next();
};
// Middleware function to retreive skillpoints and pass it to the next function
module.exports.retreiveSkillpoints = (req, res, next) => {
    const data = {
        challenge_id: req.params.challenge_id,
        user_id: res.locals.userId,
    };

    const callback = (error, results) => {
        if (error) {
            console.error("Error in retreiveSkillpoints:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }

        req.challengePoints = results[0].skillpoints; // Pass challengePoints to the next middleware
        next();
    };

    model.retreiveSkillpoints(data, callback);
};

// Middleware function to add skillpoints in the user table
module.exports.addSkillpoints = (req, res, next) => {
    let points;
    if (req.body.completed === true) {
        points = req.challengePoints; // Get the skillpoints from the challenge
    } else {
        points = 5; // If not completed, default to 5 points
    }

    const data = {
        skillpoints: points,
        user_id: res.locals.userId,
    };

    const callback = (error) => {
        if (error) {
            console.error("Error in addSkillpoints:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }

        next();
    };

    model.addSkillpoints(data, callback);
};

// Function to update the userCompletion table and display results
module.exports.insertCompletionStatus = (req, res) => {
    
    const data = {
        challenge_id: req.params.challenge_id,
        user_id: res.locals.userId,
        completed: req.body.completed,
        creation_date: req.body.creation_date,
        notes: req.body.notes,
    };

    const callback = (error, result) => {
        if (error) {
            console.error("Error in insertCompletionStatus:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }

        res.status(201).json({
            complete_id: result.insertId,
            ...data,
        });
    };

    model.insertCompletion(data, callback);
};


// ##############################################################
//  QN 9) GET /challenges/{challenge_id}
// ##############################################################

module.exports.retreiveUsersByChallengeId = (req, res, next) => {
    const data = { challenge_id: req.params.challenge_id };  
    const callback = (error, results, fields) => {
        if (error) {
            console.error("Error retreiveAllUsers:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        };
        if(!results.length) {
            return res.status(404).json({message: "Challenge has no User attempts."}); 
        };

        res.status(200).json(results); 

    };

    model.retreiveUsersByChallengeId(data, callback);  
};


module.exports.retreiveChallengesByUserId = (req, res, next) => {
    const data = { creator_id: res.locals.userId };  
    const callback = (error, results, fields) => {
        if (error) {
            console.error("Error retreiveAllUsers:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        };
        if(!results.length) {
            return res.status(404).json({message: "You have not created any challenges"}); 
        };

        res.status(200).json(results); 

    };

    model.retreiveChallengesByUserId(data, callback);  
};



module.exports.retreiveAttemptedChallenges = (req, res, next) => {
    const data = { user_id: res.locals.userId };  
    const callback = (error, results, fields) => {
        if (error) {
            console.error("Error retreiveAttemptedChallenges:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        };
        if(!results.length) {
            return res.status(404).json({message: "You have not attempted any challenges"}); 
        };

        res.status(200).json(results); 

    };

    model.retreiveAttemptedChallenges(data, callback);  
};


