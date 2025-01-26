const express = require('express');
const router = express.Router();

const controller = require('../controllers/artifactController')
const characterController = require('../controllers/characterController');

// ##############################################################
//  GET /artifacts
// ##############################################################
router.get('/', controller.getArtifacts);

// ##############################################################
//  POST /artifacts/buy/:user_id/:character_id
// ##############################################################
// Character Id does not exist (Status 404)
// User does not own character (Status 403)
// Artifact Id does not exist (Status 404)
// Missing feilds (Status 400)
// Does not have enough skillpoints needed to buy artifact (based on artifact's power)(Status 400)
// Subtracts skillpoints from user, adds details to userArtifact table and displays results (Status 201)
router.post('/buy/:user_id/:character_id', characterController.validateOwnership, controller.checkSkillpoints, controller.subtractSkillpoints, controller.buyArtifact, controller.displayArtifact);


module.exports = router;