const database = require("../../database/index");
const dayjs = require("dayjs");

// 消息新增
exports.add = (req, res) => {
    const created = dayjs().format("YYYY-MM-DD HH:mm:ss");
    const sql = "INSERT INTO chat_history SET ?";
    const data = { ...req.body, created };

    database.query(sql, data, (err) => {
        if (err) {
            res.send({ code: 1, message: err.message });
            return;
        }
        res.send({ code: 0, message: "新增成功" });
    });
};

// 消息删除
exports.delete = (req, res) => {
    const { id } = req.body;
    const sql = "DELETE FROM chat_history WHERE id=?";

    database.query(sql, [id], (err) => {
        if (err) {
            res.send({ code: 1, message: err.message });
            return;
        }
        res.send({ code: 0, message: "删除成功" });
    });
};

// 消息查询
exports.list = (req, res) => {
    const { sender_id, receiver_id } = req.body;
    let sql = "SELECT * FROM chat_history";
    let params = [];

    if (sender_id && receiver_id) {
        sql +=
            " WHERE (sender_id = ? AND receiver_id = ?) OR (sender_id = ? AND receiver_id = ?)";
        params = [sender_id, receiver_id, receiver_id, sender_id];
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
