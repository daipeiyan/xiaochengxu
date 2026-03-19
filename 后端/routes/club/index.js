const express = require("express");
const router = express.Router();
const handle = require("./handle");
// 添加
router.post("/club/add", handle.add);
// 删除
router.post("/club/delete", handle.delete);
// 修改
router.post("/club/edit", handle.edit);
// 查询
router.post("/club/list", handle.list);
module.exports = router;
