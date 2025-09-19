const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressErrors.js");
const { listingSchema, reviewSchema } = require("../schema.js");
const Listing = require("../models/listing.js");
const Review = require("../models/review.js");
const express = require('express');
const app = express.Router();
//const { reviewSchema } = require("../schema.js");

const validateReview = (req, res, next) => {
  // Handle either nested { review: {...} } or flat { rating, comment }
  const dataToValidate = (req.body && req.body.review) ? req.body : { review: req.body };
  const { error } = reviewSchema.validate(dataToValidate);
  if (error) {
    const msg = error.details.map(el => el.message).join(', ');
    return next(new ExpressError(400, msg));
  }
  next();
};

const isLoggedIn = (req, res , next)=>
{
       if(!req.isAuthenticated())
  {
    req.flash("error" , "login to access!")
    // redirect to the login page
    return res.redirect("/login")
  }
  next();
}


const isReviewAuthor = async(req ,res , next)=>
{
  let {id , reviewId} = req.params;
  let review = await Review.findById(reviewId);
  if(!review.author.equals(res.locals.currUser._id))
  {
    req.flash("error" , "Action not authorised !!")
    return res.redirect(`/listings/${id}`)
  }
  next()
}



const reviewcontroller = require("../controllers/reviews.js")

// Add review to listing
app.post("/listings/:id/reviews", isLoggedIn,validateReview, wrapAsync(reviewcontroller.createreview));

// Delete review from listing
app.delete("/listings/:id/reviews/:reviewId",  isLoggedIn,isReviewAuthor,wrapAsync(reviewcontroller.deletereview));

module.exports = app;