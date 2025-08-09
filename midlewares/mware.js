const express = require("express");
const app = express();
const exError = require("./expressError");
app.listen(8080, () => {
    console.log(`Listening on port 8080`);
});

// custom error handler - throw new Error("ACCESS DENIED!") instead of res.send
// browser send the get request 


app.use("/api",(req,res,next) => {
    let {token} = req.query;
    if(token === "givenaccess"){
        return next();
    }
    throw new exError(401,"ACESS DENIED");
});
// app.use("/api",(req,res,next) => {
//     next(err);
// });
app.use((req,res) => {
    abcd = abcd;
})
app.use((err,req,res,next) => {
    console.log("-----11")
    next(err);
});
app.use((err,req,res,next) => {
    console.log("-----22")
    next(err);
});
app.use((err,req,res,next) => {
    let {status=500,message} = err;
    console.log("error was called");
    res.status(status).send(message);
});

