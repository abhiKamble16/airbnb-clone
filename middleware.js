const Listing = require("./modules/listing");
const reviewSchema = require("./modules/review.js");
const {reviewSchemaJoi} = require("./schema.js");
const {listingSchema} = require("./schema.js");
const ExpressError = require("./utils/expressError.js")
const mongoose = require("mongoose");

module.exports.isLoggedIn = (req, res, next) => {
    console.log(req.originalUrl);
    req.session.redirectUrl = req.originalUrl;
    if (!req.isAuthenticated()) {
        req.flash("error", "You must be logged in");
        return res.redirect("/login");
    }
    next();
}

module.exports.saveRedirectUrl = (req,res,next)=> {
    if (req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
}

module.exports.isOwner = async(req, res, next) => {
    let {id} = req.params;
    let listing = await Listing.findById(id);
    if (!listing.owner.equals(res.locals.currUser._id)) {
        req.flash("error", "You are not the owner of this listing");
        return res.redirect(`/listings/${id}`);
    }
    next();
}

module.exports.validateListing = (req, res, next)=> {
    let {error} = listingSchema.validate(req.body);
        if(error) {
            let errMsg = error.details.map((el) => el.message).join(",");
            throw new ExpressError(400, errMsg);
        } else {
            next();
        }
}

module.exports.validateReview = (req, res, next)=> {
    let {error} = reviewSchemaJoi.validate(req.body);
        if(error) {
            let errMsg = error.details.map((el) => el.message).join(",");
            throw new ExpressError(400, errMsg);
        } else {
            next();
        }
}

module.exports.isReviewOwner = async(req, res, next) => {
    let {id ,reviewId} = req.params;
    let review = await reviewSchema.findById(reviewId);
    if (!review.author.equals(res.locals.currUser._id)) {
        req.flash("error", "You are not the Author of this Review");
        return res.redirect(`/listings/${id}`);
    }
    next();
}

module.exports.isValidObjectId = (req, res, next) => {
    let { id, reviewId } = req.params;
    if (id && !mongoose.Types.ObjectId.isValid(id)) {
        req.flash("error", "Listing you requested for does not exist");
        return res.redirect("/listings");
    }
    if (reviewId && !mongoose.Types.ObjectId.isValid(reviewId)) {
        req.flash("error", "Review you requested for does not exist");
        return res.redirect(`/listings/${id || ""}`);
    }
    next();
}


