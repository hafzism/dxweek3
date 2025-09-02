const express = require("express");
const path = require("path");
const app = express();

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.render("welcome");
});

const usersarr = ["john", "jacob", "nivin"];

app.get("/users", (req, res) => {
  res.render("users", { title: "users", usersarr });
});

app.get("/login", (req, res) => {
  res.render("login", { caption: "" });
});
app.get("/register", (req, res) => {
  res.render("register",{message:''});
});

app.post("/login", (req, res) => {
  const { uname, pword } = req.body;
  if (uname == "admin" && pword === "123") {
    res.render("login", { caption: "loginsuccess" });
  } else {
    res.status(500).render("login", { caption: "didnt match" });
  }
});

app.post("/register", (req, res) => {
  const { uname, name, pword1, pword2 } = req.body;
  let msg;
  if (name && uname && pword1 === pword2) {
    msg = "registered";
  } else {
    msg = "check your inputs";
  }
  res.render('register',{message:msg})
});

app.listen(3000, () => {
  console.log("listeninng");
});
