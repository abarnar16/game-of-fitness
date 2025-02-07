const express = require('express');
const router = express.Router();

const controller = require('../controllers/challengesController');
const jwtMiddleware = require('../middlewares/jwtMiddleware');

// ##############################################################
//  CREATE A NEW CHALLENGE (POST /challenges)
//  - Requires JWT authentication.
//  - Validates required fields in the challenge data. (Status 400)
//  - Inserts a new challenge into the database. (Status 201)
// ##############################################################
router.post('/', jwtMiddleware.verifyToken, controller.validateChallengeData, controller.insertNewChallenge);

// ##############################################################
//  RETRIEVE ATTEMPTED CHALLENGES (GET /challenges/attempts)
//  - Requires JWT authentication.
//  - Retrieves a list of challenges attempted by the authenticated user. (Status 200)
// ##############################################################
router.get('/attempts', jwtMiddleware.verifyToken, controller.retreiveAttemptedChallenges);

// ##############################################################
//  RETRIEVE ALL CHALLENGES (GET /challenges)
//  - Fetches all challenges from the database. (Status 200)
// ##############################################################
router.get('/', controller.retrieveAllChallenges);

// ##############################################################
//  UPDATE A CHALLENGE (PUT /challenges/:challenge_id)
//  - Requires JWT authentication.
//  - Ensures the challenge exists before updating. (Status 404)
//  - Validates required challenge data. (Status 400)
//  - Ensures the authenticated user is the creator of the challenge. (Status 403)
//  - Updates the challenge details in the database. (Status 200)
// ##############################################################
router.put('/:challenge_id', jwtMiddleware.verifyToken, controller.validateChallengeId, controller.validateChallengeData, controller.validateCreator, controller.updateChallengeById);

// ##############################################################
//  DELETE A CHALLENGE (DELETE /challenges/:challenge_id)
//  - Requires JWT authentication.
//  - Ensures the challenge exists before deleting. (Status 404)
//  - Deletes the specified challenge from the database. (Status 200)
// ##############################################################
router.delete('/:challenge_id', jwtMiddleware.verifyToken, controller.validateChallengeId, controller.deleteChallengeById);

// ##############################################################
//  ATTEMPT A CHALLENGE (POST /challenges/:challenge_id)
//  - Requires JWT authentication.
//  - Ensures the challenge exists. (Status 404)
//  - Validates the user attempting the challenge. (Status 403)
//  - Checks if the user has enough skill points. (Status 400)
//  - Retrieves and deducts skill points accordingly.
//  - Records challenge completion status in the database. (Status 201)
// ##############################################################
router.post('/:challenge_id', jwtMiddleware.verifyToken, controller.validateChallengeId, controller.validateUserId, controller.validateChallengePointData, controller.retreiveSkillpoints, controller.addSkillpoints, controller.insertCompletionStatus);

// ##############################################################
//  RETRIEVE CHALLENGES CREATED BY USER (GET /challenges/user)
//  - Requires JWT authentication.
//  - Retrieves all challenges created by the authenticated user. (Status 200)
// ##############################################################
router.get('/user', jwtMiddleware.verifyToken, controller.retreiveChallengesByUserId);

// ##############################################################
//  RETRIEVE USERS WHO ATTEMPTED A CHALLENGE (GET /challenges/:challenge_id)
//  - Retrieves a list of users who have attempted the specified challenge. (Status 200)
// ##############################################################
router.get('/:challenge_id', controller.retreiveUsersByChallengeId);

module.exports = router;