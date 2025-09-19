const wrapAsync = require("../utils/wrapAsync.js");
const { listingSchema, reviewSchema } = require("../schema.js");
const ExpressError = require("../utils/ExpressErrors.js");
const express = require('express');
const Listing = require("../models/listing.js");
const Review = require("../models/review.js");
const {isLoggedin} = require("../middleware.js")
// router instance
const app = express.Router();
const listingcontroller  = require("../controllers/listings.js")
// step: 2/4 require and inititlise the multertr
const multer = require("multer")
// step: 2/6
// require the cloudinary details
 const {storage} = require('../cloudConfig.js')
// now we want to store the datain the cloud

const upload = multer({storage}) // this will take the file from the form data and store it to the automatically createed upload folder
// ========================================




const validateListing = (req, res, next) => {
  const { error } = listingSchema.validate(req.body);
  if (error) {
    const msg = error.details.map(el => el.message).join(', ');
    return next(new ExpressError(400, msg));
  }
  next();
};


// step: 1/2 --> we will restructure it by the router.route


// 
// first the define the route
// /listings route --> if the get and the post request are coming on the route then hoe they will be handled
app.route("/listings")
.get(wrapAsync(listingcontroller.index) )
// updated post for image upload
.post(upload.single('image') ,validateListing ,wrapAsync(listingcontroller.post));

app.get("/listings/new",listingcontroller.renderrnewform);

app.route("/listings/:id")
.get( wrapAsync(listingcontroller.showroute))
// step: 2/1--> update  to add the imgae
// also do the chnages in the controller
.put( upload.single('image') ,validateListing, wrapAsync(listingcontroller.updatelisting))
.delete( wrapAsync(listingcontroller.deletelisting));





// Create listing
//app.post("/listings", validateListing, wrapAsync(listingcontroller.post));


//sshow listings
// app.get("/listings/:id", wrapAsync(listingcontroller.showroute));

// Edit listing form
app.get("/listings/:id/edit", wrapAsync(listingcontroller.edit));

// Update listing
// app.put("/listings/:id", validateListing, wrapAsync(listingcontroller.updatelisting));

// Delete listing
// app.delete("/listings/:id", wrapAsync(listingcontroller.deletelisting));

module.exports = app;

