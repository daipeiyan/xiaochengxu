const express = require("express");
const router = express.Router();
const handle = require("./handle");
// 添加
router.post("/browsing/history/add", handle.add);
module.exports = router;
