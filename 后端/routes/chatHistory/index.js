const express = require("express");
const router = express.Router();
const handle = require("./handle");

// 聊天记录新增
router.post("/chat/history/add", handle.add);

// 聊天记录删除
router.post("/chat/history/delete", handle.delete);


// 聊天记录查询
router.post("/chat/history/list", handle.list);
module.exports = router;