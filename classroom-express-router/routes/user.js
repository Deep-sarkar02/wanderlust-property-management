// step : 1/2
// see the power of express router
const express = require('express');

// CREATE THE ROUTER OBJECT
const app = express.Router();


app.get("/users", (req ,res) => {
  res.send("User index route");
});

// show users route
app.get("/users/:id", (req ,res) => {
    res.send("get for the user id");
}); 

// post users
app.post("/users", (req ,res) => {
    res.send("post for the user id");
});

// delete users
app.delete("/users/:id", (req ,res) => {
    res.send("delete for the user id");
});


module.exports = app;
// step 2/2
// now go to server.js and use this router