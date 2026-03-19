const express = require("express");
const router = express.Router();
const handle = require("./handle");
// 添加
router.post("/college/category/add", handle.add);
// 删除
router.post("/college/category/delete", handle.delete);
// 修改
router.post("/college/category/edit", handle.edit);
// 查询
router.post("/college/category/list", handle.list);
module.exports = router;
