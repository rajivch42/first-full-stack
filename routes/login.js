const express = require("express");
const router = express.Router();
const wrapAsync = require("../utility/wrapAs.js");
const passport = require("passport");
const {saveRedirectUrl} = require("../middle.js");
const { signupPage, signupDetails, loginDetails, logoutPage, loginPage } = require("../controllers/login.js");

router.route("/signup")
.get(signupPage)
.post(wrapAsync(signupDetails));

router.route("/login")
.get(loginPage)
.post(saveRedirectUrl,passport.authenticate ('local', { failureRedirect: '/login', failureFlash:true }),loginDetails);

router.get("/logout",logoutPage)

module.exports = router;