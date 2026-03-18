var express = require("express");
var router = express.Router();

/* GET home page. */
router.get("/", function (req, res, next) {
  res.render("index", {
    title: "Backend with NodeJS & Express",
    subtitle: "Coding Classes @LaCapsule",
  });
});

router.get("/home", function (req, res, next) {
  res.render("index2", {
    title: "Page Home: première page créée !",
    temp: Math.floor(Math.floor(Math.random() * 40)),
  });
});

router.get("/userinfo", function (req, res, next) {
  res.render("userinfo", {
    firstname: "John",
    lastname: "Doe",
    age: 40,
    animals: 2,
    born: "New York",
  });
});

router.get("/order", function (req, res, next) {
  res.render("index", { title: "Page Order: troisième page créée !" });
});

module.exports = router;
