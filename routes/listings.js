const express = require("express");
// using express router to restructure listings route:
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer  = require('multer');
const { storage } = require("../cloudconfig.js");
const upload = multer({ storage });

 
router.route("/")
    .get(wrapAsync(listingController.index))
    .post(
        isLoggedIn,
        upload.single("listing[image]"),
        validateListing,
        wrapAsync(listingController.addNewListing)
    );
    
// Add new listing:
router.get("/new", isLoggedIn, listingController.addNew);

// Edit route:
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingController.editListingForm));

router.route("/:id")
    .put(isLoggedIn, isOwner, upload.single("listing[image]"), validateListing ,wrapAsync(listingController.editListing))
    .delete(isLoggedIn, isOwner, wrapAsync(listingController.destroyRoute))
    .get(wrapAsync(listingController.showListing));


module.exports = router;

