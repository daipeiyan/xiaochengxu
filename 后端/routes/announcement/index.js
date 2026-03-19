const express = require("express");
const router = express.Router();
const handle = require("./handle");
// 添加
router.post("/announcement/add", handle.add);
// 删除
router.post("/announcement/delete", handle.delete);
// 修改
router.post("/announcement/edit", handle.edit);
// 查询
router.post("/announcement/list", handle.list);
module.exports = router;
