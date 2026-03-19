const express = require("express");
const router = express.Router();
const handle = require("./handle");

// 聊天列表新增
router.post("/chat/list/add", handle.add);

// 聊天列表删除
router.post("/chat/list/delete", handle.delete);

// 聊天列表修改
router.post("/chat/list/edit", handle.edit);

// 聊天列表查询
router.post("/chat/list/list", handle.list);
module.exports = router;