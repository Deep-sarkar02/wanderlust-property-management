
const Listing = require("../models/listing")
const Review = require("../models/review")
//contrroller for the review
module.exports.createreview = async (req, res) => {
  const listing = await Listing.findById(req.params.id);
  if (!listing) {
    throw new ExpressError(404, "Listing not found");
  }
  const newReview = new Review(req.body.review);
  // now put the author
  // step: 3/9
  newReview.author = req.user._id;
  console.log(newReview)
  listing.reviews.push(newReview);
  await newReview.save();
  await listing.save();
  console.log("New review added.");
  req.flash("success" , "New Rview Added");
  res.redirect(`/listings/${listing._id}`);
}

// for the delete route
module.exports.deletereview = async (req, res) => {
  const { id, reviewId } = req.params;
  await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId }});
  await Review.findByIdAndDelete(reviewId);
  console.log("Review deleted.");
   req.flash("success" , " Rview Deleted");
  res.redirect(`/listings/${id}`);
}