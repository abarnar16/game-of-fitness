const express = require('express');
const router = express.Router();

const controller = require('../controllers/userController');
const jwtMiddleware = require('../middlewares/jwtMiddleware');


// ##############################################################
//  RETRIEVE ALL USERS (GET /users/all)
//  - Retrieves a list of all users (No token required).
// ##############################################################
router.get('/all', controller.retrieveAllUsers);

// ##############################################################
//  RETRIEVE USER BY ID (GET /users)
//  - Requires JWT token for authentication.
//  - Fetches the currently authenticated user's details.
// ##############################################################
router.get('/', jwtMiddleware.verifyToken, controller.retreiveUserById);

// ##############################################################
//  UPDATE USER DETAILS (PUT /users)
//  - Requires JWT token for authentication.
//  - Checks if the username exists before updating user details.
// ##############################################################
router.put('/', jwtMiddleware.verifyToken, controller.checkUsernameExistence, controller.updateUserById);

module.exports = router;