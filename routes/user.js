const express = require("express");
const app = express.Router();
const User = require("../models/users");
const wrapAsync = require("../utils/wrapAsync");
const ExpressError = require("../utils/ExpressErrors");
const passport = require("passport");

// Route for signup form page
const usercontroller = require("../controllers/user")


// step : 1/2
//make the routes section compact
// by the app.router
app.route("/signup")
.get(usercontroller.usersignup)
.post(wrapAsync(usercontroller.usersignupform));




// app.get("/signup", usercontroller.usersignup);

// Route for signup form submission
// call baCK IN THE controller section

// app.post("/signup", wrapAsync(usercontroller.usersignupform));

// Route for login form page
app.get("/login", usercontroller.loginform);

// Middleware to check if user is logged in
const isLoggedIn = (req, res, next) => {
    if (!req.isAuthenticated()) {
        req.session.redirectUrl = req.originalUrl;
        req.flash("error", "Login to add listings!");
        return res.redirect("/login");
    }
    next();
};

// Middleware to save redirect URL
const savedredirectUrl = (req, res, next) => {
    if (req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
};

// Route to handle login form submission
app.post("/login",
    savedredirectUrl,
    passport.authenticate("local", {
        failureRedirect: "/login",
        failureFlash: true
    }),
    usercontroller.login
);

// Route to handle logout
app.get("/logout", usercontroller.logout);

module.exports = app;
