//step: 2/5
// require and config the .env file
//if not in procuction 
// then we will config
if(process.env.NODE_ENV != "production")
{
  require("dotenv").config()
}

// prin the data of the env var
// console.log(process.env.SECRET) --> BY THIS WE CAN ACCESS THE ENV





const express = require('express');
const app = express();
const mongoose = require('mongoose');
const ejsMate = require('ejs-mate');
const path = require('path');

const wrapAsync = require("./utils/wrapAsync.js");
const ExpressError = require("./utils/ExpressErrors.js");
const { listingSchema, reviewSchema } = require("./schema.js");

const Listing = require("./models/listing.js");
const Review = require("./models/review.js");
const methodOverride = require('method-override');
const s = require("express-session")
const flash = require("connect-flash")
// step: 1/2 -- use the passport and the localstrategy
const passport = require("passport")
const localstrategy = require("passport-local")
const user = require("./models/users.js")




// Connect to MongoDB
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

async function main() {
  await mongoose.connect(MONGO_URL);
}
main()
  .then(() => {
    console.log('MongoDB connection success');
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
  });

// View engine setup with ejs-mate (supports layouts)
app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));


//======================================================
// step : 1/6
// const sop = 
// {
//   secret : "matalsankar",
//   resave : false,
//   saveuninitialised: true
// }

// // use the express sessions
// app.use(s(sop)); // it will send a cookie to the site
//====================================================== 



// =======================step: 1/7=========================
const sop = 
{
  secret : "matalsankar",
  resave : false,
  saveuninitialised: true,
  cookie :
  {
    expires :Date.now()+7*24*60*60*1000, // this is the expire fo the cookies
    maxAge:7*24*60*60*1000,
    httpOnly : true //to prevent the cross scipting attacks  it will be true
  }
}





// Routes

// Home route (simple response - customize as needed)
app.get("/", (req, res) => {
  res.send("Server is working properly...");
});

// use the express sessions
app.use(s(sop)); // it will send a cookie to the site
// ======================================================

//====================step:-1/8=======================
app.use(flash());
// now we want that whwn a new listin is create  then automaticallly the 
// msg will flash 
// now go to listing.js in the routes folder

//to impliment passport we will  write the code here
app.use(passport.initialize())// so for all the requuiest the passport will be initialised

app.use(passport.session()) // to know that the user are part of the which session

// now use the passport.use
passport.use(new localstrategy(user.authenticate()));
// it measn that all the users must be authenticated through the local strategy 
// and we will use the authenticate method for that
// this is a static method
passport.serializeUser(user.serializeUser()); // to serialise the user
passport.deserializeUser(user.deserializeUser()) // deserialise the user



// now use of middleware
// step: 3/8
app.use((req, res ,next)=>
{
  // create a success msg in the locals
  res.locals.success =  req.flash("success");// get from the key
  res.locals.error = req.flash("error"); // step: 2/10
  //console.log(res.locals.success)
  // now we willstore teh data that can be sued in the navbar.ejs
  res.locals.currUser = req.user;
  next();
})

// step: 1/3
app.get("/demo-user" , async(req, res) =>
{
  // so we will create  anew user and store it into the db
  let fakeuser = new user(
    {
      email : "st@vit.com",
      username : "1234@user",
      // but in the user.js we have defined only the email but here we are deining the usename also 
      // since the plm will automatically add the pass and the username to the schema

    }
  )
  // now wew ill store the data
  // by the register methos
  let registerduser = await user.register(fakeuser , "password"); // 2nd string will be the password
  // and this method atuomatically checks that the username is unique or not
  res.send(registerduser);
})





app.use("/", require("./routes/listing.js"));

//+++++++++++++++++++++==============================++++++++++++++++++++++



//for the review routes
app.use("/", require("./routes/review.js"));
app.use("/" , require("./routes/user.js"))

// 404 handler for all unmatched routes
app.all("*", (req, res, next) => {
  next(new ExpressError(404, "Page not found"));
});

// Global error handler
app.use((err, req, res, next) => {
  const { statuscode = 500, message = "Something went wrong" } = err;
  res.status(statuscode).render("error.ejs", { message });
});

// Start server
app.listen(8080, () => {
  console.log("Server is listening on port 8080");
});
