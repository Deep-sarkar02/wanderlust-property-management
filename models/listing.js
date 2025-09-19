 const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const listingSchema = new Schema({
  title: { type: String, required: true },
  description: String,
  image: {

    // step: 1/7
    url:String,
    filename:String
  },
  price: Number,
  location: String,
  country: String,
  reviews: [
    { type: Schema.Types.ObjectId, ref: "Review" } // references to Review documents
  ] ,
  // step: 1/6 add the owner for each of the listings
  owner : {
    type : Schema.Types.ObjectId,
    ref : "User",
  }
});


// create the post middleware to delete associated reviews when a listing is deleted
// use of review model
const Review = require('./review');
listingSchema.post("findOneAndDelete", async (listing)=> {
    if(listing)
    {
        await Review.deleteMany({ _id: { $in: listing.reviews } })
    }
    
    console.log("Associated reviews deleted.");
});
// now this is a middleware that will be triggered after a listing is deleted using findOneAndDelete
// go to p_1.js to see how it is used
// for the listing deletion route
// it will be used





    // Create model
const Listing = mongoose.model("Listing", listingSchema);

// Export model
module.exports = Listing;
