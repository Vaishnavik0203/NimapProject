let express=require("express");
let bodyParser=require("body-parser");
let db=require("../db.js");
let router=require("./routes/route.js");
require("dotenv").config();
let app=express();
app.use((req, res, next) => {
  res.setHeader(
    "Content-Security-Policy",
    "default-src 'self'"
  );
  next();
});
app.use(express.static("public"));
app.use(bodyParser.urlencoded({extended:true}));
app.set("view engin","ejs");
app.use(express.json());
app.use("/",router);

module.exports=app;