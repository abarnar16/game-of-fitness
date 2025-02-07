const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');
const  bcryptMiddleware= require('../middlewares/bcryptMiddleware');
const jwtMiddleware = require('../middlewares/jwtMiddleware');

// ##############################################################
//  USER LOGIN (POST /users/login)
//  - Checks if the user exists in the database.
//  - Compares the provided password with the stored hashed password.
//  - Generates a JWT token upon successful authentication.
//  - Sends the generated token back to the client.
// ##############################################################
router.post('/',userController.checkLogin, bcryptMiddleware.comparePassword,  jwtMiddleware.generateToken, jwtMiddleware.sendToken);

module.exports = router;
