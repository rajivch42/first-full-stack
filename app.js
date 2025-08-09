if(process.env.NODE_ENV != 'production')
require('dotenv').config();
const express = require("express");
const app = express();
const path = require("path");
const mongoose = require("mongoose");
const engine = require("ejs-mate");
const expressError = require("./utility/exError.js")
var methodOverride = require('method-override');
const listings = require("./routes/listing.js");
const reviews = require("./routes/review.js");
const login = require("./routes/login.js");
const session = require("express-session");
const flash = require("connect-flash");
const passport = require("passport");
const localStrategy = require("passport-local");
const User = require("./models/userlogin.js");
const MongoStore = require("connect-mongo");
const dbUrl = process.env.ATLASDB_URL;
main()
.then(() => {
    console.log("Connection Succesfull");
})
.catch((err) => console.log(err));

async function main() {
  await mongoose.connect(dbUrl);
}
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride('_method'));

app.engine('ejs',engine);
app.use(express.static(path.join(__dirname,"/public")));
const store = MongoStore.create({
    mongoUrl:dbUrl,
    crypto:{
        secret:process.env.SECRET,
    },
    touchAfter:24*60*60,
})
store.on("error",() => {
    console.log("ERROR IN MONGO SESSION",err);
})
const sessionOptions = {
    store,
    secret:process.env.SECRET,
    resave:false,
    saveUninitialized:true,
    cookie:{
        expires:Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge:7 * 24 * 60 * 60 * 1000,
        httpOnly:true,
    }
}

app.use(session(sessionOptions));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());
passport.use(new localStrategy(User.authenticate()));
app.use((req,res,next) => {
    res.locals.successMsg  = req.flash("success");
    res.locals.errorMsg = req.flash("error");
    res.locals.currUser = req.user;
    next();
});
app.use("/list",listings);
app.use("/list/:id/reviews",reviews);
app.use("/",login);
// app.get("/",(req,res) =>{
//     res.send("send to root");
// });

// app.all("/list/*x", (req, res, next) => {
//     next(new expressError(404, "Page not found"));
// });
app.all("*x", (req, res, next) => {
    next(new expressError(404, "Page not found"));
});

app.use((err,req,res,next) => {
    let {status = 500,message = "Something went wrong"} = err;
    // res.send("Something went wrong");
  
    res.status(status).render("view.ejs",{message});
});

app.listen(8080,() => {
    console.log(`Listening on port 8080`);
});
