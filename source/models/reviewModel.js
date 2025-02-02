const pool = require('../services/db');

 // Function to add review to reviews table
 module.exports.insertReviews = (data, callback) => {
    const SQLSTATEMENT = `
        INSERT INTO challengereviews (challenge_id, user_id, review, stars)
        VALUES (?, ?, ?, ?);
    `;
    const VALUES = [
        data.challenge_id,
        data.user_id,
        data.review,
        data.stars,
    ];

    pool.query(SQLSTATEMENT, VALUES, callback);
};

//Function to get reviews based on challenge id
module.exports.retreiveReviews = (data, callback) =>
    {
        const SQLSTATMENT = `
        SELECT * FROM challengereviews
        WHERE challenge_id = ?;
        `;
        const VALUES = [
            data.challenge_id
        ];
    
    pool.query(SQLSTATMENT, VALUES, callback);
};


module.exports.updateReview = (data, callback) =>
    {
        const SQLSTATMENT = `
        UPDATE challengereviews
        SET review = ?, stars = ?
        WHERE review_id = ?;

        `;
        const VALUES = [data.review, data.stars, data.review_id];
    
        pool.query(SQLSTATMENT, VALUES, callback);
    };


    module.exports.deleteReview = (data, callback) =>
        {
            const SQLSTATMENT = `
            DELETE FROM challengereviews
WHERE review_id = ?;

    
            `;
            const VALUES = [data.review_id];
        
            pool.query(SQLSTATMENT, VALUES, callback);
        };