const express = require('express');
const router = express.Router();
const wrapAsync = require('../utils/wrapAsync.js');
const { saveRedirectUrl } = require('../middleware.js');
const passport = require("passport");
const userController = require("../controllers/users.js");

// Get request to render signup form
router.get("/signup" , userController.renderSignupForm);

// post request to save user data 
router.post("/signup" , wrapAsync(userController.signUp));

// Get request to render login form
router.get("/login" , userController.renderLoginForm);

// get request for logout page
router.get("/logout" , userController.logoutPage);

// post request to authenticate and login user:
router.post("/login" , saveRedirectUrl ,passport.authenticate("local" , {failureRedirect : '/login' , failureFlash : true}) , userController.authenticateAndLogin);

module.exports = router;