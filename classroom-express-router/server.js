const express = require('express');
const cookieParser = require("cookie-parser");

const app = express();
const port = 3000;

// ---------- Middleware ----------
app.use(express.json());
app.use(cookieParser());


// express -session

// step : 1/1 ===================================
const session = require("express-session");
// now we will use the sessions middleware
// and inside that we can add diff options --> check fromt  the npm page
// use the secret option
// required option--> this is a secret to sign the session id cookie
// resave measn that if our session is not changes or the id is not changed but 
// the data will still be stored but we will set the value to false
// saveuninitilised --> measn trhat the sesssion , which is not started yet , but it will be stored
app.use(session({secret : "matalhatirampati" , resave: false ,saveUninitialized :true }))
// test the server
app.get("/test" , (req , res)=>
{
  res.send("test successfull"); // the s_id will be sent to teh frontend
})
//=================================================

// step :1/2==========================================
app.get("/count" , (req , res)=>
{
  if(req.session.count) // it will track a single session and track the count , 
  {
    req.session.count++;

  }
  else{
    req.session.count = 1
  }
  
  res.send(`it is counted ${req.session.count} times`);
})
//=====================================================


// step : 1/3========================================
// first store the extra data
const session_options = {
  secret : "matalsankar", 
  resave : false,
  saveUninitialized :true
}
// now use the seesions
app.use(session(session_options));
// register route
// app.get('/register' , (req , res)=> // get the data from the query string
// {
//   let{name = "unknown"} = req.query; // if no name then unknown
//   // store the name in the in the session
//   req.session.name = name;
//   console.log(req.session.name); // so we will send the session or the name in the cookies
//   // res.send(name);
//   res.redirect("/hello")

// })
// hwllo 
// app.get('/hello' , (req, res) =>
// {
//   res.send(`hello,${req.session.name}`); // as the data is saved inthe cookies so we can access the cookies from the diff pages so we can print  the data
// })

// now we can store the data in the session , and then also access the data
//=====================================================================






//==========================connect-flash===========================
//strep: 1/4 ==========================
const con_f = require("connect-flash");
const path = require("path");
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(session(session_options));
app.use(con_f())
app.get('/register' , (req , res)=> // get the data from the query string
{
  let{name = "unknown"} = req.query; // if no name then unknown
  // store the name in the in the session
  req.session.name = name;
  console.log(req.session.name); // so we will send the session or the name in the cookies
  // now if we want to flash a message
  // function will take 2 params
  // one is the the string 
  // and another is the value
  
  // if the name is not known
  if(name === "unknown")
  {
    req.flash("error" ,"user jani na" )
  }
  else{
    req.flash("key" , "this is value")
  }

  // but to render thsi in the client side we need another folder of ejs data
  res.redirect("/hello")

})
// hwllo 

// app.get('/hello', (req, res) => {
//   res.render("page.ejs", { 
//       name: req.session.name,
//       flash: req.flash("key") // this key value will be passd to the ejs file 
//   });
// });

//========================================

// step:1/5=============================
app.get('/hello', (req, res) => {
  res.locals.flash  = req.flash("key"); // this flash will be automatically be passed to teh server
  res.locals.f2 = req.flash("unknown");
  res.render("page.ejs" , {name : req.session.name})
})
//=======================================









// ---------- Server ----------
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});