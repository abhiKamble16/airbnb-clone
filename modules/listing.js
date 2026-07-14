const { ref, string } = require('joi');
const mongoose = require('mongoose');
const schema = mongoose.Schema;
const review = require("./review.js");

const listingSchema = new schema({
    title:{
        type: String
    },
    description:{
        type: String
    },
    image:{
        url: String,
        filename: String
    },
    price:{
        type: Number
    },
    location:{
        type: String
    },
    country:{
        type: String
    },
    review: [
    {
        type: schema.Types.ObjectId,
        ref: "review"
    }
    ],
    owner: {
        type: schema.Types.ObjectId,
        ref: "User"
    }
})

listingSchema.post("findOneAndDelete", async(listing)=> {
    if(listing) {
        await review.deleteMany({_id: {$in: listing.review}})
    }
});

const listing = mongoose.model("listings", listingSchema);
module.exports = listing;