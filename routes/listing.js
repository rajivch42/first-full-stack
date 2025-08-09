const express = require("express");
const router = express.Router({mergeParams:true});
const wrapAsync = require("../utility/wrapAs.js")
const {logmid,isOwner} = require("../middle.js");
const {index,renderNewform, newListingData, viewListingData, editListingData, editListingForm, deleteListingData} = require("../controllers/listing.js");
const multer  = require('multer');
const {storage} = require("../cloudConfig.js");
const upload = multer({ storage})
router.get("/",wrapAsync(index));

router.route("/new")
.get(logmid,renderNewform)
.post(logmid,upload.single('image'),wrapAsync (newListingData));


router.route("/:id")
.get(wrapAsync(viewListingData))
.put(logmid,isOwner,upload.single('image'),wrapAsync(editListingData))
.delete(logmid,isOwner,wrapAsync(deleteListingData));

router.get("/:id/edit",logmid,isOwner,wrapAsync(editListingForm));

module.exports = router;