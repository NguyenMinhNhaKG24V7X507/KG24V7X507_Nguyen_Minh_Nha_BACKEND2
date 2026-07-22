console.log("user.route loaded");

const express = require("express");
const users = require("../controllers/user.controller");

const router = express.Router();

router.post("/register", (req, res, next) => {
    console.log(">>> REGISTER API CALLED");
    next();
}, users.register);

router.post("/login", (req, res, next) => {
    console.log(">>> LOGIN API CALLED");
    next();
}, users.login);

module.exports = router;