const express = require('express');
const router = express.Router();

const controller = require('../controllers/userController');
const jwtMiddleware = require('../middlewares/jwtMiddleware');


// ##############################################################
//  QN 1) POST /users
// ##############################################################
router.post('/', controller.checkUsernameExistence ,controller.insertNewUser);


// ##############################################################
//  QN 1) GET /users/:user_id
// ##############################################################
router.get('/all', controller.retrieveAllUsers);



// // ##############################################################
// //  QN 2) GET /users
// // ##############################################################
router.get('/',jwtMiddleware.verifyToken, controller.retreiveUserById);

// // ##############################################################
// //  QN 3) PUT /users/
// // ##############################################################
router.put('/', jwtMiddleware.verifyToken, controller.checkUsernameExistence,  controller.updateUserById);



module.exports = router;