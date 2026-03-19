const express = require("express");
const router = express.Router();
const handle = require("./handle");
// 系统管理员登录
router.post("/admin/login", handle.login);
// 修改
router.post("/admin/edit", handle.edit);
// 主席管理员登录
router.post("/admin/presidentLogin", handle.presidentLogin);
// 普通管理员登录
router.post("/admin/generalLogin", handle.generalLogin);
module.exports = router;