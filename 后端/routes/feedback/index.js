const express = require("express");
const router = express.Router();
const handle = require("./handle");
// 添加
router.post("/feedback/add", handle.add);
// 删除
router.post("/feedback/delete", handle.delete);
// 修改
router.post("/feedback/edit", handle.edit);
// 查询
router.post("/feedback/list", handle.list);
module.exports = router;
