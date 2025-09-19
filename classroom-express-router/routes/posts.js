// step : 1/2
// see the power of express router
const express = require('express');
// CREATE THE ROUTER OBJECT
const app = express.Router();
// posts routes
app.get("/posts", (req ,res) => {
    res.send("posts index route");
  });


// show posts route
app.get("/posts/:id", (req ,res) => {
      res.send("get for the post id");
  });

// post posts
app.post("/posts", (req ,res) => {
      res.send("post for the post id");
  });

// delete posts
app.delete("/posts/:id", (req ,res) => {
      res.send("delete for the post id");
  });


  module.exports = app;
// step 2/2
// now go to server.js and use this router