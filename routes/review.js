const express = require("express");
const router = express.Router({mergeParams:true});
const expressError = require("../utility/exError.js")
const {reviewSchema} = require("../schema.js");
const {logmid,isAuthor} = require("../middle.js");
const wrapAsync = require("../utility/wrapAs.js")
const {submitReview, deleteReview} = require("../controllers/review.js")

const validateReview = (req,res,next) => {
    const { error } = reviewSchema.validate(req.body);
    if (error) {
        let errMsg = error.details.map((el) => el.message).join(", ");
        throw new expressError(400, errMsg);
    } else {
        next();
    }
}

router.post("/", validateReview,logmid,wrapAsync(submitReview));
router.delete("/:reviewId",isAuthor,wrapAsync(deleteReview));

module.exports = router;