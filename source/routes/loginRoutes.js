const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');
const  bcryptMiddleware= require('../middlewares/bcryptMiddleware');
const jwtMiddleware = require('../middlewares/jwtMiddleware');

router.post('/login',userController.checkLogin, bcryptMiddleware.comparePassword,  jwtMiddleware.generateToken, jwtMiddleware.sendToken);


module.exports = router;
