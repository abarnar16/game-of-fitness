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
//  START A QUEST (POST /quests/start/:character_id)
//  - Requires JWT token for authentication.
//  - Validates if the character belongs to the user.
//  - Checks if all required fields are present.
//  - Ensures the quest and character exist before proceeding.
//  - Checks if the user has enough skill points to start the quest.
//  - Ensures the character is at minimum required level to participate.
//  - If all checks pass:
//      - Deducts required skill points from the user.
//      - Adds reward points (experience) to the character.
//      - Records quest details in the userQuest table.
//      - Returns quest completion details upon success (Status 201).
// ##############################################################
router.post('/start/:character_id',jwtMiddleware.verifyToken, characterController.validateOwnership, controller.checkCredentials, controller.updatePoints, controller.questComplete, controller.displayQuest);


module.exports = router;
