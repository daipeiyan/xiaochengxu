const express = require("express");
const router = express.Router();
const handle = require("./handle");
// 添加
router.post("/apply/add", handle.add);
// 删除
router.post("/apply/delete", handle.delete);
// 修改
router.post("/apply/edit", handle.edit);
// 查询
router.post("/apply/list", handle.list);
router.post("/apply/list/user", handle.listUser);
module.exports = router;
