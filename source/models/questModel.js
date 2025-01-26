const pool = require('../services/db');


// ##############################################################
//  GET /quests
// ##############################################################
module.exports.getQuests = (callback) =>
    {
        const SQLSTATMENT = `
        SELECT * FROM Quest;
        `;
    
    pool.query(SQLSTATMENT, callback);
    };



// ##############################################################
//  POST /quests/start/:user_id/:character_id
// ##############################################################

// Checks if  quest_id exists, if character level is at a minimum level 3, if user has enough required skillpoints needed to start quest
module.exports.checkCredentials = (data, callback) => {
    const SQLSTATEMENT = `
        SELECT skillpoints FROM User WHERE user_id = ?;
        SELECT name,level FROM characters WHERE character_id = ?;
        SELECT * FROM quest WHERE quest_id = ?;
    `;
    const VALUES = [data.user_id, data.character_id, data.quest_id];

    pool.query(SQLSTATEMENT, VALUES, (error, results) => {
        if (error) return callback(error);

        callback(null, results);
    });
};

// Updates User table by subtracting skillpoints and updates character table by adding its reward experience points
module.exports.updatePoints = (data, callback) => {
    const SQLSTATEMENT = `
        UPDATE user SET skillpoints = skillpoints - ? WHERE user_id = ?;
        UPDATE characters SET experience_points = experience_points + ? WHERE character_id = ?;

    `;
    const VALUES = [data.skillpoints, data.user_id, data.experience_points, data.character_id];

    pool.query(SQLSTATEMENT, VALUES, callback);
};

// Inserts detilas to userQuest table
module.exports.questComplete = (data, callback) => {
    const SQLSTATEMENT = `
        INSERT INTO UserQuest (user_id, character_id, quest_id)
        VALUES (?, ?, ?);
    `;
    const VALUES = [
        data.user_id,
        data.character_id,
        data.quest_id

    ];

    pool.query(SQLSTATEMENT, VALUES, callback);
};

// Displays response
module.exports.displayQuest = (data, callback) => {
    const SQLSTATEMENT = `
        SELECT experience_points FROM Characters WHERE character_id = ?;
    `;
    const VALUES = [
        data.character_id,

    ];

    pool.query(SQLSTATEMENT, VALUES, callback);
};
