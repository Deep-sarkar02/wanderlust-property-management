// aall the backed logic for the listing will be here


//index rout
const Listing = require("../models/listing")
module.exports.index = async (req, res) => {
  const allListings = await Listing.find({});
  res.render("listings/index.ejs", { allListings });
}

// new route
module.exports.renderrnewform = (req, res) => {
  // here we will check thst the user is logged in or not
  /// print the user info
  console.log(req.user)
    if(!req.isAuthenticated())
  {
    
    req.flash("error" , "login in add listings !")
    // redirect to the login page
    return res.redirect("/login")
  }
  // the logic will be in the middleware.js --. step:2/1
  res.render("listings/new.ejs");
}


// show route
module.exports.showroute = async (req, res) => {
  
  //step :3/6 
  // now we will show the wowner along with the listings

  // step: 1//10 for all the review we will also populate the author id for it and pass it to show.ejs
  const listing = await Listing.findById(req.params.id)
  .populate({path : "reviews",
    // it measn that for each of the review we will populate the author path
    populate :{path : "author"}
  })
  // and now we will show it in the show.ejs rroute
  .populate("owner");
  if (!listing) {
   
    req.flash("error", "Listing not found")
    // show we will redirect to  main
    res.redirect("/listings")

  }
  // print the owner info
  console.log(listing.owner.username)
  // and we will print the username in the show.ejs
  // inside the listing folder
  res.render("listings/show.ejs", { listing });
}



module.exports.post = async (req, res) => {
      console.log(req.user)
     if(!req.isAuthenticated())
  {
    req.flash("error" , "login in to add listings !")
    
    // redirect to the login page
    return res.redirect("/login")
  }
  // step:2/7
  // now we will ge the access of the req body
  let url = req.file.path;
  let filename = req.file.filename

  const newListing = new Listing(req.body);
  newListing.owner = req.user._id; // add the id of the user with the owner
  // add the image  and save it to db
  newListing.image = {url , filename}
  await newListing.save();
  
  

  req.flash("success" , "new listing created")
  console.log("New listing saved.");
  res.redirect("/listings");
}



//edit route
module.exports.edit = async (req, res) => {
    console.log(req.user)
     if(!req.isAuthenticated())
  {
    req.flash("error" , "login in edit listings !")
    // redirect to the login page
    return res.redirect("/login")
  }
  // isowner check:-
  const { id } = req.params;
  // step :1/8
  // we will find the listing by the id 
  // then check that the user which are trying to update this lisitng
  // if they are not the onwer then this action will not be allowed
  let listing = await Listing.findById(id);
  // now check if the ownwer and the id are not same 
  if(!listing.owner.equals(res.locals.currUser._id))
  {
    req.flash("error" , "you dont have permission to update")
    return res.redirect(`/listings/${id}`);// redirect to the show route
  }
  //const listing = await Listing.findById(req.params.id);
   if (!listing) {
    //throw new ExpressError(404, "Listing not found");
    // step: 1/10
    req.flash("error", "Listing not found")
    // show we will redirect to  main
    res.redirect("/listings")

  }
  res.render("listings/edit.ejs", { listing });
}


//update listing
module.exports.updatelisting = async (req, res) => {
    console.log(req.user)
     if(!req.isAuthenticated())
  {
    req.flash("error" , "login in update listings !")
    // redirect to the login page
    return res.redirect("/login")
  }
  const { id } = req.params;
  // step :1/8
  // we will find the listing by the id 
  // then check that the user which are trying to update this lisitng
  // if they are not the onwer then this action will not be allowed
  let listing = await Listing.findById(id);
  // now check if the ownwer and the id are not same 
  if(!listing.owner.equals(res.locals.currUser._id))
  {
    req.flash("error" , "you dont have permission to update")
    return res.redirect(`/listings/${id}`);// redirect to the show route
  }

  // if this  is same  then we will find and update:-
  // step: 3/1
  let lst = await Listing.findByIdAndUpdate(id, req.body, { runValidators: true });
  // fetch the imgae from the file
  if(typeof req.file !== 'undefined') // if the data is updated then we need to do this
  { 
    let url = req.file.path;
  let filename = req.file.filename
  lst.image = {url , filename}
  await lst.save() // save it again
  }
  
  console.log("Listing updated.");
  req.flash("success" ,"Listing Updated")
  res.redirect(`/listings/${id}`);
}



module.exports.deletelisting = async (req, res) => {
      console.log(req.user)
     if(!req.isAuthenticated())
  {
    req.flash("error" , "login in delete listings !")
    // redirect to the login page
    return res.redirect("/login")
  }
  const { id } = req.params;
  //const { id } = req.params;
  // step :1/8
  // we will find the listing by the id 
  // then check that the user which are trying to update this lisitng
  // if they are not the onwer then this action will not be allowed
  let listing = await Listing.findById(id);
  // now check if the ownwer and the id are not same 
  if(!listing.owner.equals(res.locals.currUser._id))
  {
    req.flash("error" , "you dont have permission to update")
    return res.redirect(`/listings/${id}`);// redirect to the show route
  }
  await Listing.findByIdAndDelete(id);
  console.log("Listing deleted.");
  req.flash("success" ,"Listing Deleted")
  res.redirect("/listings");
}