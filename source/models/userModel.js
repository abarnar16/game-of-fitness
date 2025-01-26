const pool = require('../services/db');

// ##############################################################
//  QN 1) POST /users
// ##############################################################

// Middleware function - to check if username already exists
module.exports.checkUsernameExistence = (data, callback) => {
    const SQLSTATEMENT = `
        SELECT COUNT(*) AS count FROM user WHERE username = ?;
    `;
    const VALUES = [data.username];

    pool.query(SQLSTATEMENT, VALUES, (error, results) => {
        if (error) return callback(error);

        callback(null, results);
    });
};

// Function to update user table with new user 
module.exports.insertNewUser = (data, callback) => {
    const SQLSTATEMENT = `
    INSERT INTO User (username, skillpoints)
    VALUES (?, 0);
    `;
    const VALUES = [data.username];

    pool.query(SQLSTATEMENT, VALUES, (error, results) => {
        if (error) return callback(error);

        callback(null, results);
    });
};

// ##############################################################
//  QN 2) GET /users
// ##############################################################
module.exports.retrieveAllUsers = (callback) => {
    const SQLSTATEMENT = `
        SELECT * FROM User;
    `;

    pool.query(SQLSTATEMENT, callback);
};

// ##############################################################
//  QN 3) PUT /users/{user_id}
// ##############################################################

// Function to check if user_id exists
module.exports.checkUserId = (data, callback) => {
    const SQLSTATMENT = `
        SELECT * FROM User
        WHERE user_id = ?;
    `;
    const VALUES = [data.user_id];

    pool.query(SQLSTATMENT, VALUES, callback);
};

// Function to update User
module.exports.updateUserById = (data, callback) => {
    const SQLSTATMENT = `
        UPDATE User
        SET username = ?, skillpoints = ?
        WHERE user_id = ?;
    `;
    const VALUES = [data.username, data.skillpoints, data.user_id];

    pool.query(SQLSTATMENT, VALUES, callback);
};



module.exports.checkUser = (data, callback) =>
    {
        const SQLSTATMENT = `
                SELECT 
            SUM(CASE WHEN username = ? THEN 1 ELSE 0 END) AS usernameCount,
            SUM(CASE WHEN email = ? THEN 1 ELSE 0 END) AS emailCount
        FROM User;
        `;
    const VALUES = [data.username, data.email];
    
    pool.query(SQLSTATMENT, VALUES, callback);    
    };


    module.exports.insertUser = (data, callback) =>
        {
            const SQLSTATMENT = `
            INSERT INTO User (username, email, password, created_on, updated_on, last_login_on)
            VALUES (?, ?, ?, NOW(), NOW(), NOW());
            `;
        const VALUES = [data.username, data.email, data.password];
        
        pool.query(SQLSTATMENT, VALUES, callback);    
        };


        module.exports.checkLogin = (data, callback) =>
            {
                const SQLSTATMENT = `
                        SELECT password FROM User
                        WHERE username = ?;
                `;
            const VALUES = [data.username];
            
            pool.query(SQLSTATMENT, VALUES, callback);    
            };