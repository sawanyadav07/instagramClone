const express = require("express");
const router = express.Router();

const authRoute = require("./auth");
const postRoute = require("./posts");
const userRoute = require("./users");

router.use("/auth", authRoute);   // must be a router
router.use("/post", postRoute);
router.use("/user", userRoute);

module.exports = router;
