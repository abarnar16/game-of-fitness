const express = require('express');
const router = express.Router();

const userRoutes = require('./userRoutes');
router.use("/users", userRoutes);

const challengesRoutes = require('./challengesRoutes');
router.use("/challenges", challengesRoutes);

const characterRoutes = require('./characterRoutes');
router.use("/characters", characterRoutes);

const artifactRoutes = require('./artifactRoutes');
router.use("/artifacts", artifactRoutes);

const questRoutes = require('./questRoutes');
router.use("/quests", questRoutes);


const registerRoutes = require('./registerRoutes');
router.use("/register", registerRoutes);


const loginRoutes = require('./loginRoutes');
router.use("/login", loginRoutes);

const reviewRoutes = require('./reviewRoutes');
router.use("/review", reviewRoutes);




module.exports = router;