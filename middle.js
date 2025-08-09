const Listing  = require("./models/listing.js");
const Review = require("./models/review.js");
module.exports.logmid  = (req,res,next) => {
    console.log(req.originalUrl);
    if(!req.isAuthenticated()){
        req.session.redirectUrl = req.originalUrl;
        req.flash("error","user not logged in");
        return res.redirect("/login");
    }
    next();
}
module.exports.saveRedirectUrl = (req,res,next) => {
    if(req.session.redirectUrl){
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
}
module.exports.isOwner = async(req,res,next) => {
    let {id} = req.params;
    let listing = await Listing.findById(id);
    if(!listing.owner.equals(res.locals.currUser._id)){
        req.flash("error","You dont have the persmission to edit or delete");
        return res.redirect(`/list/${id}`);
    }
    next();
}
module.exports.isAuthor = async(req,res,next) => {
    let {id,reviewId} = req.params;
    let review = await Review.findById(reviewId);
    if(!review.author._id.equals(res.locals.currUser._id)){
        req.flash("error","You dont have the persmission to delete");
        return res.redirect(`/list/${id}`);
    }
    next();
}
