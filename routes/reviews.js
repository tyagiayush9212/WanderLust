const express = require("express");
const router = express.Router({mergeParams : true});  // merges attributes of parent route with child route
const wrapAsync = require("../utils/wrapAsync.js");
const {isLoggedIn , validateReview, isAuthor} = require("../middleware.js");
const reviewController = require("../controllers/reviews.js");

// using express router to restructure reviews route:

// POST route for reviews
router.post("/", validateReview, isLoggedIn , wrapAsync(reviewController.addReview));

// Delete route for reviews:
router.delete("/:reviewID" , isLoggedIn ,isAuthor ,wrapAsync(reviewController.destroyReview));


module.exports = router;