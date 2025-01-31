const model = require('../models/userModel.js');

// ##############################################################
//  QN 1) POST /users
// ##############################################################

// Middleware function to check if username is in the body, and if it already exists
module.exports.checkUsernameExistence = (req, res, next) => {
    if (!req.body.username) {
        return res.status(400).json({
            message: 'Missing required fields: username is mandatory.',
        });
    }

    const data = {
        username: req.body.username,
    };

    const callback = (error, results) => {
        if (error) {
            console.error("Error checkUsernameExistence:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }

        if (results[0].count > 0) {
            return res.status(409).json({ message: "Username already exists" });
        }

        next();
    };

    model.checkUsernameExistence(data, callback);
};


// Function to insert new user in database and display response 
module.exports.insertNewUser = (req, res, next) => {
    const data = {
        username: req.body.username,
    };

    const callback = (error, result) => {
        if (error) {
            console.error("Error insertNewUser:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }

        const response = {
            user_id: result.insertId,
            username: data.username,
            skillpoints: 0,
        };

        return res.status(201).json(response);
    };

    model.insertNewUser(data, callback);
};

// ##############################################################
//  QN 2) GET /users
// ##############################################################
module.exports.retrieveAllUsers = (req, res, next) => {
    const callback = (error, results, fields) => {
        if (error) {
            console.error("Error retrieveAllUsers:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        } else {
            res.status(200).json(results);
        }
    };

    model.retrieveAllUsers(callback);
};


// ##############################################################
//  QN 3) PUT /users/{user_id}
// ##############################################################

// Middleware function to check if user_id exists
module.exports.checkUserId = (req, res, next) => {
    const data = {
        user_id: req.params.user_id,
    };

    const callback = (error, results) => {
        if (error) {
            console.error("Error checkUserId: ", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }

        if (!results.length) {
            return res.status(404).json({ message: "User_id not found." });
        }

        next();
    };

    model.checkUserId(data, callback);
};

// Function to update User and display response
module.exports.updateUserById = (req, res, next) => {
    const data = {
        user_id: res.locals.userId,
        username: req.body.username,
        email: req.body.email
    };

    const callback = (error, results) => {
        if (error) {
            console.error("Error updateUserById: ", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }

        res.status(200).json(data);
    };

    model.updateUserById(data, callback);
};




// ##############################################################
//  Check user for registration
// ##############################################################
module.exports.checkUser = (req, res, next) => {
    const data = {
      username: req.body.username,
      email: req.body.email,
    };
  
    const callback = (error, results, fields) => {
      if (error) {
        console.error("Error checkUser:", error);
        return res.status(500).json({ error: 'Error checking user' });
      }
  
      const usernameCount = results[0].usernameCount;
      const emailCount = results[0].emailCount;
  
      if (usernameCount > 0 || emailCount > 0) {
        return res.status(409).json({ message: 'Username or email already exists' });
      }
  
      // Proceed to the next middleware if no issues
      res.locals.hash = req.body.password;
      next();
    };
  
    model.checkUser(data, callback);
  };
  



// ##############################################################
// Insert User into User table
// ############################################################## 
  module.exports.insertUser = (req, res, next) => {
    const data = {
      username: req.body.username,
      email: req.body.email,
      password: res.locals.hash
    };
  
    const callback = (error, results, fields) => {
      if (error) {
        console.error("Error insertUser:", error);
        return res.status(500).json({ error: 'Error inserting user' });
      }

      
      res.locals.userId = results.insertId;
      res.locals.message = `User ${data.username} created successfully.`
      
      next(); // Don't send response yet
    };
  
    model.insertUser(data, callback);
  };



// ##############################################################
// Check details for Login
// ############################################################## 
module.exports.checkLogin = (req, res, next) => {
    const data = {
        username: req.body.username,
    };

    const callback = (error, results, fields) => {
        if (error) {
            console.error("Error checkLogin:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }

        if (!results.length) {
            return res.status(404).json({ message: "User not found" });
        }

        res.locals.hash = results[0].password; // ✅ Ensures hash is properly stored
        res.locals.userId = results[0].user_id; // ✅ Ensures userId is properly stored

        console.log("User ID Retrieved:", res.locals.userId); // ✅ Debugging
        console.log("Hashed Password Retrieved:", res.locals.hash); // ✅ Debugging

        next(); // ✅ Only call next() after data is successfully retrieved
    };

    model.checkLogin(data, callback);
};




    module.exports.retreiveUserById = (req, res, next) => {
        const data = {
            user_id: res.locals.userId
        };
    
        const callback = (error, results, fields) => {
            if (error) {
                console.error("Error retrieveUserById:", error);
                return res.status(500).json({ error: "Internal Server Error" });
            }
    
            if (!results.length) {
                return res.status(404).json(res.locals.userId); // ✅ Added return to stop execution
            }
    
            return res.status(200).json(results); // ✅ Use return to prevent multiple responses
        };
    
        model.checkUserId(data, callback);
    };
    