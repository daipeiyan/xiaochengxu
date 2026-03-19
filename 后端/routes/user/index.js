const express = require("express");
const router = express.Router();
const handle = require("./handle");
// 登录
router.post("/user/login", handle.login);
// 添加
router.post("/user/add", handle.add);
// 删除
router.post("/user/delete", handle.delete);
// 修改
router.post("/user/edit", handle.edit);
// 查询
router.post("/user/list", handle.list);
router.post("/user/list1", handle.list1);


// 获取openid
router.post("/user/getOpenId", handle.getOpenId);
module.exports = router;
