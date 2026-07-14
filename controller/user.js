const User = require("../modules/user");

module.exports.signUpPageRender = (req, res)=> {
    res.render("users/signup.ejs");
}

module.exports.signUp = async (req, res, next)=> {
  try {
      let {username, email, password} = req.body;
    const newUser = new User({username, email});
    const userRegistered = await User.register(newUser, password);
    console.log(userRegistered);
    req.login(userRegistered, (err) => {
      if(err) {
        return next(err);
      }
      req.flash("alertMsg", "Welcome to Airbnb!");    
      let redirectUrl = req.session.redirectUrl || "/listings";
      if (redirectUrl.includes("/login") || redirectUrl.includes("/signup")) {
          redirectUrl = "/listings";
      }
      delete req.session.redirectUrl;
      res.redirect(redirectUrl);
    })
  } catch (error) {
    req.flash("error", error.message);
    res.redirect("/signup")
  }
}

module.exports.loginPageRender = (req, res)=> {
  res.render("users/login.ejs");
}

module.exports.login = (req, res)=> {
  req.flash("alertMsg", "Welcome back to Airbnb!");
  let redirectUrl = res.locals.redirectUrl || "/listings";
  if (redirectUrl.includes("/login") || redirectUrl.includes("/signup")) {
      redirectUrl = "/listings";
  }
  res.redirect(redirectUrl);
}

module.exports.logOut = (req, res, next) => {
  req.logout((err)=> {
    if (err) {
      return next(err);
    }
    req.flash("alertMsg", "You are logged out");
    res.redirect("/listings");
  });
};