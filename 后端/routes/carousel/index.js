const express = require("express");
const router = express.Router();
const handle = require("./handle");
// 添加
router.post("/carousel/add", handle.add);
// 删除
router.post("/carousel/delete", handle.delete);
// 修改
router.post("/carousel/edit", handle.edit);
// 查询
router.post("/carousel/list", handle.list);
module.exports = router;
