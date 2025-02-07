const express = require('express');
const router = express.Router();

const controller = require('../controllers/characterController');
const jwtMiddleware = require('../middlewares/jwtMiddleware');

// ##############################################################
//  GET /characters
//  - Retrieves all characters from the database. (Status 200)
// ##############################################################
router.get('/', controller.getCharacters);

// ##############################################################
//  POST /characters
//  - Requires JWT authentication.
//  - Validates required fields (Name and House).
//  - Ensures the user exists before creating a character. (Status 404)
//  - Checks if the user has enough skill points (5 points required). (Status 400)
//  - Ensures the character name is unique. (Status 409)
//  - Creates a new character, deducts 5 skill points from the user. (Status 201)
// ##############################################################
router.post('/', jwtMiddleware.verifyToken, controller.validationNewChar, controller.subtractSkillpoints, controller.checkNameExistence, controller.insertNewCharacter);

// ##############################################################
//  PUT /characters/:character_id
//  - Requires JWT authentication.
//  - Ensures the character exists before updating. (Status 404)
//  - Verifies if the user owns the character. (Status 403)
//  - Ensures the character name is unique before updating. (Status 409)
//  - Validates required fields in the request body. (Status 400)
//  - Updates the character's details in the database. (Status 200)
// ##############################################################
router.put('/:character_id', jwtMiddleware.verifyToken, controller.validateOwnership, controller.checkNameExistence, controller.updateCharacter);

// ##############################################################
//  DELETE /characters/:character_id
//  - Requires JWT authentication.
//  - Ensures the character exists before deletion. (Status 404)
//  - Verifies if the user owns the character. (Status 403)
//  - Deletes the character from the characters, userArtifact, and userQuest tables. (Status 200)
// ##############################################################
router.delete('/:character_id', jwtMiddleware.verifyToken, controller.validateOwnership, controller.deleteCharacter);

// ##############################################################
//  POST /characters/battle/:character_id
//  - Requires JWT authentication.
//  - Ensures the character and opponent exist. (Status 404)
//  - Verifies if the user owns the character. (Status 403)
//  - Checks for missing required fields. (Status 400)
//  - Ensures the user has at least 10 skill points to battle. (Status 400)
//  - Deducts 10 skill points from the user.
//  - Awards 20 experience points if the user’s character has more artifacts than the opponent. (Status 201)
// ##############################################################
router.post('/battle/:character_id', jwtMiddleware.verifyToken, controller.validateOwnership, controller.validationBattle, controller.subtractSkillpoints, controller.retreiveArtifactCount, controller.addExperiencePoints);

// ##############################################################
//  PATCH /characters/level_up/:character_id
//  - Requires JWT authentication.
//  - Ensures the character exists. (Status 404)
//  - Verifies if the user owns the character. (Status 403)
//  - Ensures the character has at least 50 experience points to level up. (Status 400)
//  - Deducts 50 experience points from the character and increments its level. (Status 200)
// ##############################################################
router.patch('/level_up/:character_id', jwtMiddleware.verifyToken, controller.validateOwnership, controller.validatePointsLevelUp, controller.subtractExperiencePoints);

// ##############################################################
//  GET /characters/stats/:character_id
//  - Requires JWT authentication.
//  - Ensures the character exists. (Status 404)
//  - Verifies if the user owns the character. (Status 403)
//  - Retrieves and displays the character's details, including artifact and quest history. (Status 200)
// ##############################################################
router.get('/stats/:character_id', jwtMiddleware.verifyToken, controller.validateOwnership, controller.getCharacterHistory);

// ##############################################################
//  GET /characters/leaderboard
//  - Retrieves the top 10 characters ranked by highest experience points. (Status 200)
// ##############################################################
router.get('/leaderboard', controller.getLeaderboard);

// ##############################################################
//  GET /characters/house/ranks
//  - Ranks all houses by their total experience points. (Status 200)
// ##############################################################
router.get('/house/ranks', controller.getHouseRank);

// ##############################################################
//  GET /characters/id
//  - Requires JWT authentication.
//  - Retrieves characters owned by the authenticated user. (Status 200)
// ##############################################################
router.get('/id', jwtMiddleware.verifyToken, controller.getCharactersById);


module.exports = router;