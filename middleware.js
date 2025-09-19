/// step: 2/1
// if the user is authenticated then we will call the next

const isLoggedIn = (req, res, next) =>
{
     if(!req.isAuthenticated())
  {
    // then save the data to the redirectUrl
    req.session.redirectUrl = req.originalUrl
    req.flash("error" , "login in add listings !")
    // redirect to the login page
    return res.redirect("/login")
  }
  // if the user is loggedin
  next();
}

module.exports.savedredirectUrl = (req, res , next)=>
{
    if(req.session.redirectUrl)
    {
        console.log(req.session.redirectUrl)
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next()
}

// now require this in the listing.js and use it

  
 