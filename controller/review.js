const Listing = require("../modules/listing.js")
const reviewSchema = require("../modules/review.js");

module.exports.addNewReview = async(req, res)=> {
    let listing = await Listing.findById(req.params.id);
    let newReview = new reviewSchema(req.body.review);
    newReview.author = req.user._id;
    
    listing.review.push(newReview);

    await listing.save();
    await newReview.save();

    req.flash("alertMsg", "new Review added");
    res.redirect(`/listings/${listing.id}`);
}

module.exports.destroyReview = async(req, res)=> {
    let {id, reviewId} = req.params;
    await Listing.findByIdAndUpdate(id, {$pull:{ review: reviewId}});
    await reviewSchema.findByIdAndDelete(reviewId);

    req.flash("alertMsg", "Review Deleted");
    res.redirect(`/listings/${id}`);
}