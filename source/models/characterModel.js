const pool = require('../services/db');


// ##############################################################
//  GET /characters
// ##############################################################
// Function to get all characters from characters table
module.exports.getCharacters = (callback) => {
        const SQLSTATMENT = `
        SELECT * FROM characters;
        `;
    
    pool.query(SQLSTATMENT, callback);
};



// ##############################################################
//  POST /characters/:user_id
// ##############################################################

// Function to retreive User's skillpoints
module.exports.validationNewChar = (data, callback) => {
        const SQLSTATEMENT = `
            SELECT skillpoints FROM User WHERE user_id = ?;
        `;
        const VALUES = [data.user_id];
    
        pool.query(SQLSTATEMENT, VALUES, (error, results) => {
            if (error) return callback(error);
    
            callback(null, results);
        });
};

// Function to check if Username already exists
module.exports.checkNameExistence = (data, callback) => {
    const SQLSTATEMENT = `
        SELECT COUNT(*) AS count FROM Characters WHERE name = ?;
    `;
    const VALUES = [data.name];

    pool.query(SQLSTATEMENT, VALUES, (error, results) => {
        if (error) return callback(error);

        callback(null, results);
    });
};

// Function to subtract skillpoints from user
module.exports.subtractSkillpoints = (data, callback) => {
    const SQLSTATEMENT = `
        UPDATE user SET skillpoints = skillpoints - ? WHERE user_id = ?;
    `;
    const VALUES = [data.points, data.user_id];

    pool.query(SQLSTATEMENT, VALUES, callback);
};

// Function to insert new character in characters table
    module.exports.insertNewCharacter = (data, callback) => {
        const SQLSTATEMENT = `
            INSERT INTO characters (user_id, name, level, house, experience_points)
            VALUES (?, ?, 1, ?, 0);

            
        `;
        const VALUES = [
            data.user_id,
            data.name,
            data.house
        ];
    
        pool.query(SQLSTATEMENT, VALUES, callback);
    };


// ##############################################################
//  PUT /characters/:user_id/:character_id
// ##############################################################

// Function to check if character_id exists and if User owns character
module.exports.validateOwnership = (data, callback) => {
    const SQLSTATEMENT = `
        SELECT user_id FROM Characters WHERE character_id = ?;
        
    `;
    const VALUES = [
        data.character_id
    ];

    pool.query(SQLSTATEMENT, VALUES, callback);
};

// Function to update character 
module.exports.updateCharacter = (data, callback) =>
    {
        const SQLSTATMENT = `
        UPDATE Characters
        SET name = ?, house = ?
        WHERE character_id = ?;

        SELECT * FROM Characters WHERE character_id = ?;

        `;
        const VALUES = [data.name, data.house, data.character_id, data.character_id];
    
        pool.query(SQLSTATMENT, VALUES, callback);
    };



// ##############################################################
//  DELETE /characters/:user_id/:character_id
// ##############################################################
module.exports.deleteCharacter = (data, callback) => {
    const deleteUserArtifact = `
        DELETE FROM UserArtifact
        WHERE character_id = ?;
    `;
    
    const deleteUserQuest = `
        DELETE FROM UserQuest
        WHERE character_id = ?;
    `;
    
    const deleteCharacter = `
        DELETE FROM Characters
        WHERE character_id = ?;
    `;

    const values = [data.character_id];

    // Delete from UserArtifact
    pool.query(deleteUserArtifact, values, (err) => {
        if (err) {
            return callback(err);
        }

        // Delete from UserQuest
        pool.query(deleteUserQuest, values, (err) => {
            if (err) {
                return callback(err);
            }

            // delete from Characters
            pool.query(deleteCharacter, values, (err) => {
                if (err) {
                    return callback(err);
                }

                callback(null, { message: 'Character and related data deleted successfully.' });
            });
        });
    });
};




// ##############################################################
//  POST /characters/battle/:user_id/:character_id
// ##############################################################

// Function to check if User has at least 10 skillpoints (needed to battle)
module.exports.validationBattle = (data, callback) => {
    const SQLSTATEMENT = `
        SELECT skillpoints FROM User WHERE user_id = ?;
    `;
    const VALUES = [data.user_id];

    pool.query(SQLSTATEMENT, VALUES, (error, results) => {
        if (error) return callback(error);

        callback(null, results);
    });
};

// Function to retreive Artifact count and names from both characters
module.exports.retreiveArtifactCount = (data, callback) => {
    // First selects name from both characters
    // Selects count of character_id in UserArtifact table
    // ORDER BY FEILD -> ensures that results is in specific set order
    // LEFT JOIN to ensure even character_ids that are not in userArtifact would be associated so artifact_count will be null instead of 0. 
    
    const SQLSTATEMENT = `
    SELECT name 
    FROM Characters 
    WHERE character_id IN (?, ?)
    ORDER BY FIELD(character_id, ?, ?);

    SELECT 
        c.character_id, 
        COUNT(user_artifact_id) AS artifact_count
    FROM 
        Characters c
    LEFT JOIN 
        UserArtifact ua ON c.character_id = ua.character_id
    WHERE 
        c.character_id IN (?, ?)
    GROUP BY 
        c.character_id
    ORDER BY 
        FIELD(c.character_id, ?, ?);
`;

const VALUES = [ 
    data.character_id,      
    data.opponent_id,       
    data.character_id,     
    data.opponent_id,       
    data.character_id,   
    data.opponent_id,      
    data.character_id,  
    data.opponent_id     
];


    pool.query(SQLSTATEMENT, VALUES, callback);
};


// Function to add experience points
module.exports.addExperiencePoints = (data, callback) => {
    const SQLSTATEMENT = `
        UPDATE characters SET experience_points = experience_points + ? WHERE character_id = ?;
        
    `;
    const VALUES = [data.points, data.character_id];

    pool.query(SQLSTATEMENT, VALUES, callback);
};


// ##############################################################
//  PATCH /characters/level_up/:user_id/:character_id
// ##############################################################

// Function to check if character has minimum 50 experience points to level up
module.exports.validatePointsLevelUp = (data, callback) => {
    const SQLSTATEMENT = `
        SELECT experience_points FROM characters WHERE character_id = ?;
    `;
    const VALUES = [data.character_id];

    pool.query(SQLSTATEMENT, VALUES, (error, results) => {
        if (error) return callback(error);

        callback(null, results);
    });
};

// Function to subtract 50 experience points from character and increment level
module.exports.subtractExperiencePoints = (data, callback) => {
    const SQLSTATEMENT = `
       UPDATE Characters
SET 
    experience_points = experience_points - 50,
    level = level + 1
WHERE character_id = ?;
SELECT * FROM Characters WHERE character_id = ?;

    `;
    const VALUES = [data.character_id, data.character_id];

    pool.query(SQLSTATEMENT, VALUES, callback);
};

// ##############################################################
//  GET /characters/stats/:user_id/:character_id
// ##############################################################
module.exports.getCharacterHistory = (data, callback) => {
    // Selects Character Info, then Artifact info, and Quest Info lastly.
    // LEFT JOIN - if there is no associated character_id in either UserQuest or UserArtifact tables, null will be returned instead of 0 rows in results
    const SQLSTATMENT = `
        SELECT 
            c.character_id, 
            c.name AS character_name, 
            c.level, 
            c.experience_points, 
            c.house
        FROM 
            Characters c
        WHERE 
            c.character_id = ?;

        SELECT 
            a.artifact_id,
            a.name AS artifact_name,
            a.description AS artifact_description
        FROM 
            Artifact a
        LEFT JOIN 
            UserArtifact ua ON a.artifact_id = ua.artifact_id
        WHERE 
            ua.character_id = ?;

        SELECT 
            q.quest_id,
            q.name AS quest_name,
            q.description AS quest_description,
            q.reward_points AS quest_reward
        FROM 
            Quest q
        LEFT JOIN 
            UserQuest uq ON q.quest_id = uq.quest_id
        WHERE 
            uq.character_id = ?;
    `;

    const VALUES = [data.character_id, data.character_id, data.character_id];

    pool.query(SQLSTATMENT, VALUES, callback);
};


    module.exports.getCharactersById= (data, callback) => {
        // Selects Character Info, then Artifact info, and Quest Info lastly.
        // LEFT JOIN - if there is no associated character_id in either UserQuest or UserArtifact tables, null will be returned instead of 0 rows in results
        const SQLSTATMENT = `
            

SELECT * FROM characters
WHERE user_id = ?;
        `;
    
        const VALUES = [data.user_id];
    
        pool.query(SQLSTATMENT, VALUES, callback);
    };

// ##############################################################
//  GET /characters/leaderboard/
// ##############################################################
 module.exports.getLeaderboard = ( callback) =>{
    const SQLSTATMENT = `
    SELECT 
    c.character_id,
    c.user_id,
    c.name AS character_name,
    c.level,
    c.experience_points,
    c.house
    FROM 
    Characters c
    ORDER BY 
    c.experience_points DESC
    LIMIT 10; `;
    
    pool.query(SQLSTATMENT, callback);
};

// ##############################################################
//  GET /characters/house/ranks
// ##############################################################
module.exports.getHouseRank = (callback) => {
    const SQLSTATMENT = `
    SELECT 
        c.house,
        SUM(c.experience_points) AS total_experience_points
    FROM 
        Characters c
    GROUP BY 
        c.house
    ORDER BY 
        total_experience_points DESC
    LIMIT 5;
`;
    
    pool.query(SQLSTATMENT, callback);
};

        
    