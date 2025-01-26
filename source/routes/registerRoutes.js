const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');
const  bcryptMiddleware= require('../middlewares/bcryptMiddleware');
const jwtMiddleware = require('../middlewares/jwtMiddleware');


router.post('/register',userController.checkUser, bcryptMiddleware.hashPassword,  userController.insertUser, jwtMiddleware.generateToken, jwtMiddleware.sendToken);

module.exports = router;
