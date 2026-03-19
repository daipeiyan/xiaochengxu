const express = require("express");
const router = express.Router();
const handle = require("./handle");
// 添加/编辑
router.post("/club/admin/add", handle.add);
router.post("/club/admin/login", handle.login);
router.post("/club/admin/edit", handle.edit);
module.exports = router;
