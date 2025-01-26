const pool = require('../services/db');

// ##############################################################
//  GET /artifacts
// ##############################################################
module.exports.getArtifacts = (callback) =>
    {
        const SQLSTATMENT = `
        SELECT * FROM Artifact;
        `;
    
    pool.query(SQLSTATMENT, callback);
    };
    


// ##############################################################
//  POST /artifacts/buy/:user_id/:character_id
// ##############################################################

// Function to retreive skillpoints from User and power points from artifact
module.exports.checkSkillpoints = (data, callback) => {
    const SQLSTATEMENT = `
        SELECT skillpoints FROM User WHERE user_id = ?;
        SELECT power FROM Artifact WHERE artifact_id = ?;

    `;
    const VALUES = [data.user_id, data.artifact_id];

    pool.query(SQLSTATEMENT, VALUES, (error, results) => {
        if (error) return callback(error);

        callback(null, results);
    });
};

// Function to subtract skillpoints from User
module.exports.subtractSkillpoints = (data, callback) => {
    const SQLSTATEMENT = `
        UPDATE user SET skillpoints = skillpoints - ? WHERE user_id = ?;
    `;
    const VALUES = [data.points, data.user_id];

    pool.query(SQLSTATEMENT, VALUES, callback);
};

// Function to add details to UserArtifact table
module.exports.buyArtifact = (data, callback) => {
    const SQLSTATEMENT = `
        INSERT INTO UserArtifact (user_id, character_id, artifact_id)
        VALUES (?, ?, ?);
    `;
    const VALUES = [
        data.user_id,
        data.character_id,
        data.artifact_id

    ];

    pool.query(SQLSTATEMENT, VALUES, callback);
};

// Function to display results
module.exports.displayArtifact = (data, callback) => {
    const SQLSTATEMENT = `
        SELECT character_id, user_id FROM Characters WHERE character_id = ?;
        SELECT * FROM Artifact WHERE artifact_id = ?;
    `;
    const VALUES = [
        data.character_id,
        data.artifact_id

    ];

    pool.query(SQLSTATEMENT, VALUES, callback);
};
