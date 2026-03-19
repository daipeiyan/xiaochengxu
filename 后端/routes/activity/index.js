const express = require("express");
const router = express.Router();
const handle = require("./handle");
// 添加
router.post("/activity/add", handle.add);
// 删除
router.post("/activity/delete", handle.delete);
// 修改
router.post("/activity/edit", handle.edit);
// 查询
router.post("/activity/list", handle.list);
// 推荐活动
router.post("/activity/recommend", handle.recommend);
module.exports = router;
