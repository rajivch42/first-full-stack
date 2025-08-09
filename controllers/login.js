const User = require("../models/userlogin.js");


module.exports.signupPage = (req,res) => {
    res.render("login/signup.ejs");
}
module.exports.signupDetails = async(req,res) => {
    try{
        let {username,email,password} = req.body;
        let newUser = new User({username,email});
        let registeredUser = await User.register(newUser,password);
        console.log(registeredUser);
        req.login(registeredUser,(err) => {
            if(err){
                return next(err);
            }
        req.flash("success","sign up done successfull");
        res.redirect("/list");
        })
    }
    catch(e){
        req.flash("error",e.message);
        res.redirect("/signup");
    }
}
module.exports.loginPage = (req,res) => {
    res.render("login/Log.ejs");
}
module.exports.loginDetails = async(req,res) => {
    
    req.flash("success","welcome back to wanderlust");
    const redirect = res.locals.redirectUrl || "/list";
    res.redirect(redirect);
}
module.exports.logoutPage = async(req,res) => {
    req.logout((err) => {
        if(err){
            return next(err);
        }
        req.flash("success","You are logged out");
        res.redirect("/list");
    })
}