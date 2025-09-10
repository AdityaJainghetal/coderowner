const express = require("express");
const router = express.Router();
const Configuration = require("../controller/usercontroller.js");

router.post("/", Configuration.usercreate);

router.get("/:id", Configuration.displaywithId);

router.put("/:id", Configuration.updatedata);
router.delete("/:id", Configuration.deleteUser);

module.exports = router;
