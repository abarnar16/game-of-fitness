const model = require('../models/reviewModel.js');

// Function to post a review 
module.exports.insertReviews = (req, res, next) => {
    if (!req.body.stars || !req.body.review) {
        return res.status(400).json({ message: "Missing feilds" });
    }

    if (req.body.stars>5 || req.body.stars<0) {
        return res.status(400).json({ message: "Star rating has to be between 0-5" });
    }
    
    const data = {
        user_id: res.locals.userId,
        challenge_id: req.params.challenge_id,
        review: req.body.review,
        stars: req.body.stars
    };

    const callback = (error, results) => {
        if (error) {
            console.error("Error insertReviews:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }

        const response = {
            challenge_id: data.challenge_id,
            user_id: data.user_id,
            review: data.review,
            stars: data.stars
        };

        return res.status(200).json(response);
    };

    model.insertReviews(data, callback);
};


module.exports.retreiveReviews = (req, res, next) => {
    
    const data = {
        challenge_id: req.params.challenge_id,
    };

    const callback = (error, results) => {
        if (error) {
            console.error("Error insertReviews:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }

        if(!results.length){
            return res.status(404).json({ message: "Challenge does not have any reviews" });
        }

        return res.status(200).json(results);
    };

    model.retreiveReviews(data, callback);
};


module.exports.updateReview = (req, res, next) => {
    const data = {
        "review": req.body.review,  
        "stars": req.body.stars,  
        "review_id": req.params.review_id  
    };

    const callback = (error, results) => {
        if (error) {
            console.error("Error updateReview: ", error);
            return res.status(500).json({ "error": "Internal Server Error" });  
        }
        
        res.status(200).json({
            "message": "Review successfully updated!"
        });
    };

    model.updateReview(data, callback);
};


module.exports.deleteReview = (req, res, next) => {
    const data = {
        "review_id": req.params.review_id  
    };

    const callback = (error, results) => {
        if (error) {
            console.error("Error updateReview: ", error);
            return res.status(500).json({ "error": "Internal Server Error" });  
        }

        if(!results.affectedRows){
            return res.status(404).json({ message: "Review Id does not exist" });
        }
        
        res.status(200).json({message:"Review deleted successfully"});
    };

    model.deleteReview(data, callback);
};