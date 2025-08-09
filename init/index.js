const mongoose = require("mongoose");
const {data } = require("./data.js");
const Listing = require("../models/listing.js");

main()
.then(() => {
    console.log("Connection Succesfull");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
}

const initDB = async() => {
  await Listing.deleteMany({});
  let modifiedData  = data.map((obj) => {
    return {...obj,owner:"688e33273870edeca377e1b1"};
  })
  await Listing.insertMany(modifiedData );
  console.log("Database initialised");
}
initDB();
