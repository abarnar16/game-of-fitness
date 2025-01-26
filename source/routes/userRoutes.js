const express = require('express');
const router = express.Router();

const controller = require('../controllers/userController');

// ##############################################################
//  QN 1) POST /users
// ##############################################################
router.post('/', controller.checkUsernameExistence ,controller.insertNewUser);

// ##############################################################
//  QN 2) GET /users
// ##############################################################
router.get('/', controller.retrieveAllUsers);

// ##############################################################
//  QN 3) PUT /users/{user_id}
// ##############################################################
router.put('/:user_id', controller.checkUserId, controller.checkUsernameExistence,  controller.updateUserById);


module.exports = router;