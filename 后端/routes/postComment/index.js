const express = require("express");
const router = express.Router();

const handle = require("./handle");

// 添加
router.post("/post/comment/add", handle.add);
// 删除
router.post("/post/comment/delete", handle.delete);
// 修改
router.post("/post/comment/edit", handle.edit);

// 查询帖子详情评论
router.post("/post/comment/details", handle.details);
module.exports = router;
