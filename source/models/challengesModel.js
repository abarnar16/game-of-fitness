const pool = require('../services/db');

// ##############################################################
//  QN 4) POST /challenges
// ##############################################################

// Function to insert new challenge into challenges table
module.exports.insertNewChallenge = (data, callback) => {
    const SQLSTATEMENT = `
        INSERT INTO fitnessChallenge (creator_id, challenge, skillpoints)
        VALUES (?, ?, ?);
    `;

    const VALUES = [data.creator_id, data.challenge, data.skillpoints];

    pool.query(SQLSTATEMENT, VALUES, callback);
};


// ##############################################################
//  QN 5) GET /challenges
// ##############################################################
module.exports.retrieveAllChallenges = (callback) =>
    {
        const SQLSTATMENT = `
        SELECT * FROM fitnessChallenge;
        `;
    
    pool.query(SQLSTATMENT, callback);
    };

// ##############################################################
//  QN 6) PUT /challenges/{challenge_id}
// ##############################################################

// Middleware function to check if Challenge_id exists
module.exports.validateChallengeId = (data, callback) => {
    const SQLSTATEMENT = `
        SELECT * FROM fitnesschallenge WHERE challenge_id = ?;
    `;
    const VALUES = [data.challenge_id];

    pool.query(SQLSTATEMENT, VALUES, callback);
};

// Middleware function to check if User created the challenge
module.exports.validateCreator = (data, callback) => {
    const SQLSTATEMENT = `
        SELECT creator_id FROM fitnessChallenge WHERE challenge_id = ?;
    `;
    const VALUES = [data.challenge_id];

    pool.query(SQLSTATEMENT, VALUES, callback);
};

// Function to update fitnessChallenge table
module.exports.updateChallengeById = (data, callback) => {
    const SQLSTATEMENT = `
        UPDATE fitnessChallenge
        SET creator_id = ?, challenge = ?, skillpoints = ?
        WHERE challenge_id = ?;
    `;
    const VALUES = [data.user_id, data.challenge, data.skillpoints, data.challenge_id];

    pool.query(SQLSTATEMENT, VALUES, callback);
};


// ##############################################################
//  QN 7) DELETE /challenges/{challenge_id}
// ##############################################################    
module.exports.deleteChallengeById = (data, callback) =>
    {
        const SQLSTATMENT = `
         DELETE fitnessChallenge, userCompletion
         FROM fitnessChallenge
         LEFT JOIN userCompletion ON fitnessChallenge.challenge_id = userCompletion.challenge_id
         WHERE fitnessChallenge.challenge_id = ?;
        `;

        const VALUES = [data.challenge_id];
        
        pool.query(SQLSTATMENT, VALUES, callback);
};

 // ##############################################################
//  QN 8) POST /challenges/{challenge_id}
// ##############################################################

// Function to check if User_id exists
module.exports.validateUserId = (data, callback) => {
    const SQLSTATEMENT = `
        SELECT * FROM User WHERE user_id = ?;
    `;
    const VALUES = [data.user_id];

    pool.query(SQLSTATEMENT, VALUES, callback);
};

// Function to retreive skillpoints
module.exports.retreiveSkillpoints = (data, callback) => {
    const SQLSTATEMENT = `
        SELECT skillpoints FROM fitnesschallenge WHERE challenge_id = ?;
    `;
    const VALUES = [data.challenge_id];
    
    pool.query(SQLSTATEMENT, VALUES, callback);
};
    
// Function to add skillpoints in the user table
module.exports.addSkillpoints = (data, callback) => {
    const SQLSTATEMENT = `
        UPDATE user SET skillpoints = skillpoints + ? WHERE user_id = ?;
    `;
    const VALUES = [data.skillpoints, data.user_id];
    
    pool.query(SQLSTATEMENT, VALUES, callback);
};

// Function to update the userCompletion table
module.exports.insertCompletion = (data, callback) => {
    const SQLSTATEMENT = `
        INSERT INTO usercompletion (challenge_id, user_id, completed, creation_date, notes)
        VALUES (?, ?, ?, ?, ?);
    `;
    const VALUES = [
        data.challenge_id,
        data.user_id,
        data.completed,
        data.creation_date,
        data.notes,
    ];

    pool.query(SQLSTATEMENT, VALUES, callback);
};



// ##############################################################
//  QN 9) GET /challenges/{challenge_id}
// ##############################################################

module.exports.retreiveUsersByChallengeId = (data, callback) => {
    const SQLSTATEMENT = `
    SELECT 
        user_id, 
        CASE 
            WHEN completed = 1 THEN 'true'
            ELSE 'false'
        END AS completed,
        creation_date, 
        notes 
    FROM usercompletion 
    WHERE challenge_id = ?;
`;
        
    const VALUES = [data.challenge_id];  
    pool.query(SQLSTATEMENT, VALUES, callback);
 };
    

 

 module.exports.retreiveChallengesByUserId = (data, callback) => {
    const SQLSTATEMENT = `
    SELECT *
    FROM fitnesschallenge 
    WHERE creator_id = ?;
`;
        
    const VALUES = [data.creator_id];  
    pool.query(SQLSTATEMENT, VALUES, callback);
 };


 module.exports.retreiveAttemptedChallenges = (data, callback) => {
    const SQLSTATEMENT = `
    SELECT *
    FROM userCompletion 
    WHERE user_id = ?;
`;
        
    const VALUES = [data.user_id];  
    pool.query(SQLSTATEMENT, VALUES, callback);
 };
    
