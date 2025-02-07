const express = require('express');
const router = express.Router();

const controller = require('../controllers/reviewController');
const jwtMiddleware = require('../middlewares/jwtMiddleware');

// ##############################################################
//  CREATE A REVIEW (POST /reviews/:challenge_id)
//  - Requires JWT token for authentication.
//  - Adds a new review for the specified challenge.
// ##############################################################
router.post('/:challenge_id', jwtMiddleware.verifyToken, controller.insertReviews);

// ##############################################################
//  RETRIEVE REVIEWS FOR A CHALLENGE (GET /reviews/:challenge_id)
//  - Fetches all reviews for a specific challenge.
// ##############################################################
router.get('/:challenge_id', controller.retreiveReviews);

// ##############################################################
//  UPDATE A REVIEW (PUT /reviews/:review_id)
//  - Updates an existing review based on review_id.
// ##############################################################
router.put('/:review_id', controller.updateReview);

// ##############################################################
//  DELETE A REVIEW (DELETE /reviews/:review_id)
//  - Removes a review from the database based on review_id.
// ##############################################################
router.delete('/:review_id', controller.deleteReview);

module.exports = router;
