const express = require('express');
const router = express.Router();

const controller = require('../controllers/reviewController');
const jwtMiddleware = require('../middlewares/jwtMiddleware');

router.post('/:challenge_id', jwtMiddleware.verifyToken, controller.insertReviews);
router.get('/:challenge_id', controller.retreiveReviews);
router.put('/:review_id', controller.updateReview);
router.delete('/:review_id', controller.deleteReview);


module.exports = router;
