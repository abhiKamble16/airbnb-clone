const express = require("express");
const router = express.Router({ mergeParams: true});
const Listing = require("../modules/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/expressError.js");
const {listingSchema} = require("../schema.js");
const { isLoggedIn, isOwner, validateListing, isValidObjectId } = require("../middleware.js");

const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

const listingController = require("../controller/listing.js");

router.route("/").get(wrapAsync(listingController.index))
.post(validateListing, upload.single("listing[image]"), wrapAsync(listingController.createNewListing));

router.get("/new",isLoggedIn, wrapAsync(listingController.createListingPageRender));

router.route("/:id").get(isValidObjectId, wrapAsync(listingController.showListing))
.put(isValidObjectId, isLoggedIn, isOwner, upload.single("listing[image]"), wrapAsync(listingController.editListing))
.delete(isValidObjectId, isLoggedIn, isOwner, wrapAsync(listingController.destroyListing));

router.get("/:id/edit",isValidObjectId, isLoggedIn, isOwner, listingController.editListingPageRender);


module.exports = router;