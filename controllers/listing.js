const Listing = require("../models/listing");
const Review = require("../models/review");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken});
module.exports.index = async (req,res) => {
    let allList = await Listing.find({});
    for (let listing of allList) {
    try {
      let response = await geocodingClient.forwardGeocode({
        query: listing.location,
        limit: 1
      }).send();

      if (response.body.features.length > 0) {
        listing.geometry = response.body.features[0].geometry;
        await listing.save();
      } else {
        console.log(`No geocode result for: ${listing.title}`);
      }
    } catch (err) {
      console.error(`Error updating ${listing.title}:`, err.message);
    }
  }

    res.render("listings/index.ejs",{allList});
}
module.exports.renderNewform = (req,res) => {
    res.render("listings/newform.ejs");
}
module.exports.newListingData = async (req,res) => {
        let {title,description,image,price,location,country} = req.body;
        let list1 = new Listing({
            title:title,
            description:description,
            image:image,
            price:price,
            location:location,
            country:country,
        })
        let url = req.file.path;
        let filename = req.file.filename;
        list1.owner = req.user._id;
        list1.image = {url,filename};
        let response = await geocodingClient.forwardGeocode({
            query: location,
            limit: 1,
        })
        .send();
        list1.geometry = response.body.features[0].geometry;
        await list1.save();
        
        req.flash("success","New Listing Created!");
        res.redirect("/list");
} 
module.exports.viewListingData = async (req,res) => {
    let {id} = req.params;
    
    
    let listing = await Listing.findById(id).populate({path:"reviews",populate:{
        path:"author",
    },
    }).populate("owner");
    if(!listing){
        req.flash("error","Listing you are trying to access doesn't exist!");
        return res.redirect("/list");
    }
    res.render("listings/show.ejs",{listing});
}
module.exports.editListingForm = async (req,res) => {
    let {id} = req.params;
    
    let listing = await Listing.findById(id);
    if(!listing){
        req.flash("error","Listing you are trying to access doesn't exist!");
        return res.redirect("/list");
    } 
    console.log(listing);
    let originalUrl = listing.image.url;
    originalUrl = originalUrl.replace("/upload","/upload/c_fill,h_300,w_250");
    res.render("listings/editform.ejs",{listing,originalUrl});
}
module.exports.editListingData = async(req,res) => {
    let {id} = req.params;
    let listing = await Listing.findByIdAndUpdate(id,{...req.body});
    if(typeof req.file !== "undefined") {
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = {url,filename};
        await listing.save();
    }
    req.flash("success","listing updated");
    res.redirect(`/list`);
}
module.exports.deleteListingData = async(req,res) => {
    let {id} = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success","listing deleted");
    res.redirect("/list");
}