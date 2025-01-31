const express = require('express');
const router = express.Router();

const controller = require('../controllers/challengesController');
const jwtMiddleware = require('../middlewares/jwtMiddleware');

// ##############################################################
//  QN 4) POST /challenges
// ##############################################################
router.post('/',jwtMiddleware.verifyToken, controller.validateChallengeData ,controller.insertNewChallenge);
router.get('/attempts',jwtMiddleware.verifyToken, controller.retreiveAttemptedChallenges);


// ##############################################################
//  QN 5) GET /challenges
// ##############################################################
router.get('/', controller.retrieveAllChallenges);

// ##############################################################
//  QN 6) PUT /challenges/{challenge_id}
// ##############################################################
router.put('/:challenge_id',jwtMiddleware.verifyToken, controller.validateChallengeId, controller.validateChallengeData, controller.validateCreator, controller.updateChallengeById);

// ##############################################################
//  QN 7) DELETE /challenges/{challenge_id}
// ##############################################################
router.delete('/:challenge_id',jwtMiddleware.verifyToken, controller.validateChallengeId, controller.deleteChallengeById);

// ##############################################################
//  QN 8) POST /challenges/{challenge_id}
// ##############################################################
router.post('/:challenge_id',jwtMiddleware.verifyToken, controller.validateChallengeId, controller.validateUserId ,controller.validateChallengePointData,controller.retreiveSkillpoints, controller.addSkillpoints ,controller.insertCompletionStatus );


// ##############################################################
//  QN 9) GET /challenges/user
// ##############################################################
router.get('/user', jwtMiddleware.verifyToken, controller.retreiveChallengesByUserId);

// ##############################################################
//  QN 9) GET /challenges/{challenge_id}
// ##############################################################
router.get('/:challenge_id', controller.retreiveUsersByChallengeId);




module.exports = router;