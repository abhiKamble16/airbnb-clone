const listing = require("../modules/listing");
const Listing = require("../modules/listing");
const ExpressError = require("../utils/expressError.js");

module.exports.index = async (req,res)=>{
 const allListings = await Listing.find({});
 res.render("./listings/index.ejs", {allListings});
};

module.exports.createListingPageRender =  async (req,res)=>{
    res.render("./listings/newList.ejs");
};

module.exports.showListing = async (req,res) => {
    let {id} = req.params;
    const list = await Listing.findById(id).populate({path: "review", populate: {path: "author"}}).populate("owner");
    if (!list) {
        req.flash("error", "Listing you requested for not exist");
        res.redirect("/listings"); 
    } else {
    res.render("./listings/show.ejs", { list });
    }
}

module.exports.createNewListing = async (req, res, next)=> {
        let url = req.file.path;
        let filename = req.file.filename;
        const newListing = new Listing(req.body.listing);
        newListing.owner = req.user._id;
        newListing.image = { url, filename };
        await newListing.save();
        req.flash("alertMsg", "new Listing added");
        res.redirect("/listings");
};

module.exports.editListingPageRender = async (req, res)=> {
    let {id} = req.params;
    let newList = await Listing.findById(id);

    let orginalImageURL = newList.image.url;
    orginalImageURL = orginalImageURL.replace("/upload", "/upload/w_250");

    if (!newList) {
        req.flash("error", "Listing you requested for not exist");
        res.redirect("/listings"); 
    } else { 
    res.render("./listings/edit.ejs", {newList , orginalImageURL});
    }
};

module.exports.editListing = async (req, res)=> {
      if(!req.body.listing) {
        throw new ExpressError(400, "Send valid data for listing");
    }
    let {id} = req.params;
    let listingUp = await Listing.findByIdAndUpdate(id, {...req.body.listing});

    if (typeof req.file !== "undefined") {
        let url = req.file.path;
        let filename = req.file.filename;
        listingUp.image = { url, filename };
        await listingUp.save();   
    }

    req.flash("alertMsg", "Listing Updated");
    res.redirect("/listings");
}

module.exports.destroyListing = async (req, res)=> {
    let {id} = req.params;
    await Listing.findByIdAndDelete(id);
     req.flash("alertMsg", "Listing Deleted");
     res.redirect("/listings");
}