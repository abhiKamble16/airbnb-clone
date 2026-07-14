const { string, date, ref } = require("joi");
const mongoose = require("mongoose");
const schema = mongoose.Schema;

const reviewSchema = new schema({
    rating : {
        type: Number,
        min:0,
        max:5
    },
    comment : String,
    createdAt: {
        type: Date,
        default: Date.now()
    },
    author: {
        type: schema.Types.ObjectId,
        ref: "User"
    }
})

const review = mongoose.model("review", reviewSchema);
module.exports = review;
