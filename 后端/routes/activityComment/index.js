const express = require("express");
const router = express.Router();

const handle = require("./handle");

// 添加
router.post("/activity/comment/add", handle.add);
// 删除
router.post("/activity/comment/delete", handle.delete);
// 修改
router.post("/activity/comment/edit", handle.edit);

// 查询帖子详情评论
router.post("/activity/comment/details", handle.details);
module.exports = router;
