const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');
const  bcryptMiddleware= require('../middlewares/bcryptMiddleware');
const jwtMiddleware = require('../middlewares/jwtMiddleware');

// ##############################################################
//  REGISTER A NEW USER (POST /users)
//  - Checks if the username already exists in the database.
//  - Hashes the user's password securely using bcrypt.
//  - Inserts the new user into the database.
//  - Generates a JWT token upon successful registration.
//  - Sends the generated token back to the client.
// ##############################################################
router.post('/',userController.checkUser, bcryptMiddleware.hashPassword,  userController.insertUser, jwtMiddleware.generateToken, jwtMiddleware.sendToken);

module.exports = router;
