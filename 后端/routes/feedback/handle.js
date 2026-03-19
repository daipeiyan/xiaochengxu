const database = require("../../database/index");
const dayjs = require("dayjs");

// 添加反馈
exports.add = (req, res) => {
    const userInfo = req.body;
    const sql = "insert into feedback set ?";
    const created = dayjs().format("YYYY-MM-DD HH:mm:ss");
    database.query(
        sql,
        {
            ...userInfo,
            created
        },
        function (err, results) {
            if (err) return res.response(err);
            res.response("添加成功", 0);
        }
    );
};

// 删除反馈
exports.delete = (req, res) => {
    const { id } = req.body;
    const sql = "delete from feedback where id=?";
    database.query(sql, id, (err) => {
        if (err) return res.response(err);
        res.response("删除成功", 0);
    });
};

// 修改反馈
exports.edit = (req, res) => {
    const { id } = req.body;
    let sql = "update feedback set ? where id=?";
    const updated = dayjs().format("YYYY-MM-DD HH:mm:ss");
    database.query(sql, [{ ...req.body, updated }, id], (err) => {
        if (err) return res.response(err);
        res.response("修改成功", 0);
    });
};

// 查询反馈
exports.list = (req, res) => {
    const { content, page, pageSize, user_id } = req.body;
    let sql = "select feedback.*, user.name as user_name,user.mobile as user_mobile from feedback left join user on feedback.user_id=user.id";
    let countSql = "select count(*) as total from feedback left join user on feedback.user_id=user.id";
    let params = [];
    if (content) {
        sql += sql.includes("where") ? " and (user.name like? or user.mobile like? or feedback.content like ? or feedback.reply like ?)" : " where (user.name like? or user.mobile like? or feedback.content like ? or feedback.reply like ?)";
        countSql += countSql.includes("where") ? " and (user.name like? or user.mobile like? or feedback.content like ? or feedback.reply like ?)" : " where (user.name like? or user.mobile like? or feedback.content like ? or feedback.reply like ?)";
        params.push(`%${content}%`, `%${content}%`, `%${content}%`, `%${content}%`)
    };
    if (user_id) {
        if (sql.includes("where")) {
            sql += " and feedback.user_id =?";
        } else {
            sql += " where feedback.user_id =?";
        }
        params.push(user_id);
    }
    database.query(countSql, params, function (countErr, countResult) {
        if (countErr) return res.response(countErr);
        const total = countResult[0] ? countResult[0].total : 0;
        if (page && pageSize) {
            const offset = (page - 1) * pageSize;
            sql += " LIMIT ? OFFSET ?";
            params.push(Number(pageSize), offset);
        }
        database.query(sql, params, function (err, result) {
            if (err) return res.response(err);
            return res.send({
                code: 0,
                feedback: "查询成功",
                total,
                result,
            });
        });
    });
};

