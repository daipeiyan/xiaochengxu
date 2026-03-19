const database = require("../../database/index");
const dayjs = require("dayjs");

// 消息列表新增
exports.add = (req, res) => {
    const created = dayjs().format("YYYY-MM-DD HH:mm:ss");
    const sql = "INSERT INTO chat_list SET ?";
    const data = { ...req.body, created };

    database.query(sql, data, (err) => {
        if (err) {
            res.send({ code: 1, message: err.message });
            return;
        }
        res.send({ code: 0, message: "新增成功" });
    });
};

// 消息列表删除
exports.delete = (req, res) => {
    const { id } = req.body;
    const sql = "DELETE FROM chat_list WHERE id=?";

    database.query(sql, [id], (err) => {
        if (err) {
            res.send({ code: 1, message: err.message });
            return;
        }
        res.send({ code: 0, message: "删除成功" });
    });
};

// 消息列表编辑
exports.edit = (req, res) => {
    const { id } = req.body;
    const updated = dayjs().format("YYYY-MM-DD HH:mm:ss");
    const sql = "UPDATE chat_list SET ? WHERE id=?";
    const data = { ...req.body, updated };

    database.query(sql, [data, id], (err) => {
        if (err) {
            res.send({ code: 1, message: err.message });
            return;
        }
        res.send({ code: 0, message: "编辑成功" });
    });
};

// 消息列表查询
exports.list = (req, res) => {
    const { sender_id, receiver_id, user_id, user_ids } = req.body;
    let sql = "SELECT * FROM chat_list";
    let params = [];

    // 1. 双方聊天记录
    if (sender_id && receiver_id) {
        sql +=
            " WHERE (user_a = ? AND user_b = ?) OR (user_a = ? AND user_b = ?)";
        params = [sender_id, receiver_id, receiver_id, sender_id];
    }
    // 2. 单用户相关记录
    else if (user_id) {
        sql += " WHERE user_a = ? OR user_b = ?";
        params = [user_id, user_id];
    }

    // 3. 多用户查询（IN 子句）
    if (user_ids && Array.isArray(user_ids) && user_ids.length > 0) {
        if (params.length > 0) {
            sql += " AND";
        } else {
            sql += " WHERE";
        }
        sql += " (user_a IN (?) OR user_b IN (?))";
        params.push(user_ids.join(","), user_ids.join(","));
    }

    database.query(sql, params, (err, results) => {
        if (err) {
            res.send({ code: 1, message: err.message });
            return;
        }
        res.send({
            code: 0,
            message: "success",
            result: results,
        });
    });
};
