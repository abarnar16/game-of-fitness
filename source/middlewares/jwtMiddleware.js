//////////////////////////////////////////////////////
// REQUIRE DOTENV MODULE
//////////////////////////////////////////////////////
require("dotenv").config();
//////////////////////////////////////////////////////
// REQUIRE JWT MODULE
//////////////////////////////////////////////////////
const jwt = require("jsonwebtoken");

//////////////////////////////////////////////////////
// SET JWT CONFIGURATION
//////////////////////////////////////////////////////
const secretKey = process.env.JWT_SECRET_KEY;
const tokenDuration = process.env.JWT_EXPIRES_IN;
const tokenAlgorithm = process.env.JWT_ALGORITHM;

//////////////////////////////////////////////////////
// MIDDLEWARE FUNCTION FOR GENERATING JWT TOKEN
//////////////////////////////////////////////////////
module.exports.generateToken = (req, res, next) => {
  console.log("Before Generating Token, User ID:", res.locals.userId);
  if (!res.locals.userId) {
      console.error("Error: Missing userId before generating token");
      return res.status(400).json({ error: "Missing userId in token generation" });
  }

  const payload = {
      userId: res.locals.userId,  // ✅ Ensure userId is included
      timestamp: new Date().toISOString(),
  };

  const options = {
      algorithm: tokenAlgorithm || "HS256", // Set default HS256 algorithm
      expiresIn: tokenDuration || "15m", // Default expiration of 15 mins
  };

  try {
      const token = jwt.sign(payload, secretKey, options); // ✅ Remove callback
      res.locals.token = token; // ✅ Store the token properly
      console.log("Generated Token:", token); // Debugging
      next();
  } catch (err) {
      console.error("JWT Sign Error:", err);
      return res.status(500).json({ error: "Failed to generate token" });
  }
};


//////////////////////////////////////////////////////
// MIDDLEWARE FUNCTION FOR SENDING JWT TOKEN
//////////////////////////////////////////////////////
module.exports.sendToken = (req, res, next) => {
    res.status(200).json({
        message: res.locals.message,
        token: res.locals.token
    })
};

//////////////////////////////////////////////////////
// MIDDLEWARE FUNCTION FOR VERIFYING JWT TOKEN
//////////////////////////////////////////////////////


module.exports.verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ error: "No token provided" });
    }

    const token = authHeader.substring(7);

    try {
        const decoded = jwt.verify(token, secretKey);
        console.log("Decoded JWT Payload:", decoded); // ✅ Debugging line

        res.locals.userId = decoded.userId;
        res.locals.tokenTimestamp = decoded.timestamp;
        
        if (!res.locals.userId) {
            return res.status(401).json({ error: "Invalid token: userId is missing" });
        }

        next();
    } catch (err) {
        console.error("JWT Verification Error:", err);
        return res.status(401).json({ error: "Invalid token" });
    }
};

