const express = require('express');
const router = express.Router();

const controller = require('../controllers/characterController');
const jwtMiddleware = require('../middlewares/jwtMiddleware');

// ##############################################################
//  GET /characters 
// ##############################################################
router.get('/', controller.getCharacters);

// ##############################################################
//  POST /characters
// ##############################################################
// User Id does not exist (Status 404)
// User does not have enough skillpoints to post new character (5 skillpoints will be deducted to create a new character) (Status 400)
// Character name already exists (Status 409)
// Missing feilds in body (Status 400) --> Name and house needed
// New character added to characters table and 5 skillpoints deducted from user (Status 201)
router.post('/', jwtMiddleware.verifyToken, controller.validationNewChar, controller.subtractSkillpoints,controller.checkNameExistence, controller.insertNewCharacter);


// ##############################################################
//  PUT /characters/:character_id
// ##############################################################
// Character Id does not exist (Status 404)
// User does not own character (Status 403)
// Character name already exists (Status 409)
// Missing feilds in body (Status 400)
// Updated character added to characters table (Status 200)
router.put('/:character_id',jwtMiddleware.verifyToken, controller.validateOwnership, controller.checkNameExistence, controller.updateCharacter );

// ##############################################################
//  DELETE /characters/:character_id
// ##############################################################
// Character Id does not exist (Status 404)
// User does not own character (Status 403)
// Deletes character from characters, userartifact and userquest tables (Status 200)
router.delete('/:character_id',jwtMiddleware.verifyToken, controller.validateOwnership, controller.deleteCharacter );

// ##############################################################
//  POST /characters/battle/:character_id
// ##############################################################
// Character Id does not exist (Status 404)
// User does not own character (Status 403)
// Opponent Id does not exist (Status 404)
// Missing feilds (Status 400)
// Does not have minimum 10 skillpoints needed to battle (Status 400)
// Subtracts 10 skillpoints from User, add 20 experience_points if user_character has more artifacts than opponent character, else no points added. Returns results (Status 201)
router.post('/battle/:character_id',jwtMiddleware.verifyToken, controller.validateOwnership, controller.validationBattle, controller.subtractSkillpoints, controller.retreiveArtifactCount, controller.addExperiencePoints);

// ##############################################################
//  PATCH /characters/level_up/:character_id
// ##############################################################
// Character Id does not exist (Status 404)
// User does not own character (Status 403)
// Does not have minimum experience_points of 50 to level up (Status 400)
// Subtracts 50 experience_points from character, and increments level. Returns results (Status 200)
router.patch('/level_up/:character_id',jwtMiddleware.verifyToken, controller.validateOwnership, controller.validatePointsLevelUp, controller.subtractExperiencePoints);

// ##############################################################
//  GET /characters/stats/:character_id
// ##############################################################
// Character Id does not exist (Status 404)
// User does not own character (Status 403)
// Displays character's details, including its artifact and quest history (Status 200)
router.get('/stats/:character_id', jwtMiddleware.verifyToken, controller.validateOwnership, controller.getCharacterHistory);

// ##############################################################
//  GET /characters/leaderboard/
// ##############################################################
// Displays top 10 characters, ranking them by highest experience_points (Status 200)
router.get('/leaderboard', controller.getLeaderboard);

// ##############################################################
//  GET /characters/house/ranks
// ##############################################################
// Ranks houses by total experience_points (Status 200)
router.get('/house/ranks', controller.getHouseRank);


router.get('/id',jwtMiddleware.verifyToken, controller.getCharactersById);


module.exports = router;