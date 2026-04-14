var router = require("express").Router();
var User = require("../models/User");
var bcrypt = require("bcryptjs");
var jwt = require("jsonwebtoken");

router.post("/register", async (req,res)=>{
  var hashed = await bcrypt.hash(req.body.password,10);
  var user = new User({...req.body, password: hashed});
  await user.save();
  res.send("User Registered");
});

router.post("/login", async (req,res)=>{
  var user = await User.findOne({email:req.body.email});
  if(!user) return res.send("User not found");

  var valid = await bcrypt.compare(req.body.password, user.password);
  if(!valid) return res.send("Wrong password");

  var token = jwt.sign({id:user._id}, "secretkey");
  res.json({token});
});

module.exports = router;