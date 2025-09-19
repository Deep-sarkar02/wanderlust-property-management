// here all the backend info for the user.js routess
const User = require("../models/users");
// Route for signup form submission
module.exports.usersignupform = async (req, res, next) => {
    let { username, email, password } = req.body;
    const newUser = new User({ email, username });
    const registeredUser = await User.register(newUser, password);
    req.login(registeredUser, (err) => {
        if (err) {
            return next(err);
        }
        req.flash("success", "User registration successful!!");
        res.redirect("/listings");
    });
}

// user signup
module.exports.usersignup = (req, res) => {
    res.render("users/signup.ejs");
}


// route for login form page
module.exports.loginform = (req, res) => {
    res.render("users/login.ejs");
}

// login form
module.exports.login = (req, res) => {
        req.flash("success", "Welcome to Yanzoo! You are logged in");
        const redirectUrl = res.locals.redirectUrl || "/listings";
        delete req.session.redirectUrl;
        res.redirect(redirectUrl);
    }

//logout
module.exports.logout = (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }
        req.flash("success", "Logged out successfully!!");
        res.redirect("/listings");
    });
}