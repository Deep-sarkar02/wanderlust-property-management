// require mongoose
let mongoose = require("mongoose");

// require the data
let fresh_data = require("./data.js");

// require the Listing model
let Listing = require("../models/listing.js");

// MongoDB URL
let MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

// async function to connect with MongoDB shell
async function main() {
  await mongoose.connect(MONGO_URL);
  console.log('connection success');
  await initDB();
}

// function to clean DB and add all data
async function initDB() {
  try {
    // delete all existing listings
    await Listing.deleteMany({});
    //step: 2/6 add the owner with each of the listings
const enrichedData = fresh_data.data.map(obj => ({
  ...obj,
  owner: '68c7ac9e41b5f5fe53b66f74'
}));
await Listing.insertMany(enrichedData);
    console.log("data is initialised.....");
    process.exit(0);
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
}

// Call main() to start connection and initialization
main();
