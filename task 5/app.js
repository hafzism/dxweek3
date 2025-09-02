const express = require("express");
const path = require("path");
const bcrypt = require("bcrypt");
const flash = require("connect-flash");
const session = require("express-session");
const {
  createUser,
  findUser,
  showUsers,
  statusUpdate,
} = require("./services/userQueries");
const app = express();

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.use(flash());

app.use(
  session({
    secret: "mysecretkey",
    saveUninitialized: false,
    resave: false,
  })
);
app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  next();
});

function isAuth(req, res, next) {
  if (req.session.user) {
    next();
  } else {
    res.redirect("/login");
  }
}
function isAdmin(req, res, next) {
  if (req.session.user && req.session.user.username === "admin") {
    next();
  } else {
    res.status(403).send("access denied ,only for admins");
  }
}
app.get("/users", isAdmin, async (req, res) => {
  const result = await showUsers();
  res.render("users", { users: result
  });
});

app.get("/users/:id/enable", isAuth, isAdmin, async (req, res) => {
  const result = await statusUpdate(req.params.id, "active");
  console.log(result);
  req.flash("success", "User account enabled successfully!");
  res.redirect("/users");
});

app.get("/users/:id/disable", isAuth, isAdmin, async (req, res) => {
  const result = await statusUpdate(req.params.id, "inactive");
  req.flash("success", "User account disabled successfully!");
  console.log(result);
  res.redirect("/users");
});

app.get("/login", (req, res) => {
  res.render("login", { caption: "" });
});
app.get("/register", (req, res) => {
  res.render("register", { message: "" });
});

app.post("/login", async (req, res) => {
  const { uname, pword } = req.body;
  const result = await findUser(uname);
  if (result) {
    const { username, email, password, status } = result;
    const passcheck = await bcrypt.compare(pword, password);
    if (passcheck && status === "active") {
      req.session.user = { username, email };
      res.redirect("/home");
    } else {
      res.render("login", { caption: "authentication failed" });
    }
  } else {
    res.render("login", { caption: "no user found" });
  }
});

app.get("/home", isAuth, (req, res) => {
  res.render("home", { email: req.session.user.username });
});

app.post("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/login");
  });
});

app.post("/register", async (req, res) => {
  const { uname, email, pword1, pword2 } = req.body;
  if (uname && email && pword1 && pword2) {
    if (pword1 === pword2) {
      const hash = await bcrypt.hash(pword1, 10);
      const result = await createUser(uname, email, hash);
      console.log(result);
      console.log(hash);
      res.redirect("/login");
    } else {
      res.render("register", { message: "both password must be the same " });
    }
  } else {
    res.render("register", { message: "one or more field is empty" });
  }
});

app.listen(3000, () => {
  console.log("listeninng");
});
