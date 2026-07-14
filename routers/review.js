const express = require("express");
const Listing = require("../modules/listing.js")
const wrapAsync = require("../utils/wrapAsync.js");
const reviewSchema = require("../modules/review.js");
const {reviewSchemaJoi} = require("../schema.js");
const { isLoggedIn, validateReview, isReviewOwner, isValidObjectId } = require("../middleware.js");
const router = express.Router({ mergeParams: true});

const reviewController = require("../controller/review.js");

router.post("/", isValidObjectId, isLoggedIn, validateReview, wrapAsync(reviewController.addNewReview));

//delete review
router.delete("/:reviewId", isValidObjectId, isLoggedIn, isReviewOwner, wrapAsync(reviewController.destroyReview));

module.exports = router;