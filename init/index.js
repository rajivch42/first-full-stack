require('dotenv').config({ path: '../.env' })
const mongoose = require("mongoose");
const {data } = require("./data.js");
const Listing = require("../models/listing.js");
const dbUrl = process.env.ATLASDB_URL;

if (!dbUrl) {
  console.error("❌ MONGODB_URI is not defined in .env");
  process.exit(1);
}

async function main() {
  await mongoose.connect(dbUrl);
  console.log("✅ Connected to MongoDB");
}

main().catch(err => console.log(err));

const initDB = async() => {
  await Listing.deleteMany({});
  let modifiedData  = data.map((obj) => {
    return {...obj,owner:"68965fc603f656de56ce2b58"};
  })
  await Listing.insertMany(modifiedData );
  console.log("Database initialised");
}
initDB();
