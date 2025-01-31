const express = require('express');
const router = express.Router();

const controller = require('../controllers/questController');
const characterController = require('../controllers/characterController');
const jwtMiddleware = require('../middlewares/jwtMiddleware');


// ##############################################################
//  GET /quests
// ##############################################################
router.get('/', controller.getQuests);


// ##############################################################
//  POST /quests/start/:user_id/:character_id
// ##############################################################
// Character Id does not exist (Status 404)
// User does not own character (Status 403)
// Quest Id does not exist (Status 404)
// Missing feilds (Status 400)
// Does not have enough skillpoints needed to start quest (based on quest's required_skillpoints)(Status 400)
// Character is not at a minimum level 3 (Status 400)
// Subtracts skillpoints from user, adds reward_points (experience_points) to character, adds details to userQuest table and displays results (Status 201)
router.post('/start/:character_id',jwtMiddleware.verifyToken, characterController.validateOwnership, controller.checkCredentials, controller.updatePoints, controller.questComplete, controller.displayQuest);


module.exports = router;
