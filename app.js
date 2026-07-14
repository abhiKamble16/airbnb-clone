if (process.env.NODE_ENV != "production") {
  require("dotenv").config();
}

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const listingRouter = require("./routers/listing.js");
const reviewRouter = require("./routers/review.js");
const userRouter = require("./routers/user.js");
const session = require("express-session");
const flash = require("connect-flash");
const User = require("./modules/user.js");

const passport = require("passport");
const possportLocal = require("passport-local");
const passportLocalMongoose = require("passport-local-mongoose");

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

const mongodbURL =
  "mongodb://abhijeetkamble2412_db_user:PXJ2LGVPKCevIwXb@ac-edd44su-shard-00-00.rmfrzf6.mongodb.net:27017,ac-edd44su-shard-00-01.rmfrzf6.mongodb.net:27017,ac-edd44su-shard-00-02.rmfrzf6.mongodb.net:27017/AirBnb?ssl=true&replicaSet=atlas-awku3a-shard-0&authSource=admin&appName=AirBnb";

main()
  .then(() => {
    console.log("DB Connection successful");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(mongodbURL);
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "/public")));

const sessionOptions = {
  secret: "myBiggestSecret",
  resave: false,
  saveUninitialized: true,
  cookie: {
    expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true,
  },
};

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new possportLocal(async (username, password, done) => {
  try {
    const user = await User.findOne({
      $or: [
        { username: username },
        { email: username }
      ]
    });
    if (!user) {
      return done(null, false, { message: "Password or username is incorrect" });
    }
    User.authenticate()(user.username, password, (err, authenticatedUser, info) => {
      if (err) return done(err);
      if (!authenticatedUser) {
        return done(null, false, { message: "Password or username is incorrect" });
      }
      return done(null, authenticatedUser);
    });
  } catch (err) {
    return done(err);
  }
}));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req, res, next) => {
  res.locals.alertMsg = req.flash("alertMsg");
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user;
  next();
});

app.use("/listings", listingRouter);
app.use("/listings/:id/review", reviewRouter);
app.use("/", userRouter);

app.use((err, req, res, next) => {
  const { statusCode = 500, message = "Something went wrong" } = err;
  res.status(statusCode).render("error.ejs", { err });
});

app.listen(3000, () => {
  console.log("Listening on 3000");
});
