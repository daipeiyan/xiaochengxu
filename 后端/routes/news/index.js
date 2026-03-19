const express = require("express");
const router = express.Router();
const handle = require("./handle");
// 添加
router.post("/news/add", handle.add);
// 删除
router.post("/news/delete", handle.delete);
// 修改
router.post("/news/edit", handle.edit);
// 查询
router.post("/news/list", handle.list);
module.exports = router;
