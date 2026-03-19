const database = require("../../database/index");
const dayjs = require("dayjs");

// 新增
exports.add = (req, res) => {
    const created = dayjs().format("YYYY-MM-DD HH:mm:ss");
    const sql = "insert into post set ?";
    database.query(
        sql,
        {
            ...req.body,
            created,
        },
        (err) => {
            if (err) return res.response(err);
            res.response("添加成功！", 0);
        }
    );
};

// 删除
exports.delete = (req, res) => {
    const { id } = req.body;
    const sql = "delete from post where id=?";
    database.query(sql, id, (err, result) => {
        if (err) return res.response(err);
        res.response("删除成功！", 0);
    });
};

// 编辑
exports.edit = (req, res) => {
    const { id } = req.body;
    const sql = "update post set ? where id=?";
    const updated_time = dayjs().format("YYYY-MM-DD HH:mm:ss");
    database.query(sql, [{ ...req.body, updated_time }, id], (err, result) => {
        if (err) return res.response(err);
        res.response("编辑成功", 0);
    });
};
// 编辑
exports.editLove = (req, res) => {
    const { id, isAdd } = req.body;
    let sql1 = "UPDATE post SET `love` = `love` - 1 where id = ?";
    if (isAdd) {
        sql1 = "UPDATE post SET `love` = `love` + 1 where id = ?";
    };
    database.query(sql1, [id], (err, result) => {
        if (err) return res.response(err);
        res.response("编辑成功", 0);
    });
};

// 查询
exports.list = (req, res) => {
    const { user_id, content, page, pageSize } = req.body;
    let params = [];
    let sql = "select post.*,user.username,user.nickname,user.picture from post JOIN user ON post.user_id = user.id";
    let countSql = "select count(*) as total from post JOIN user ON post.user_id = user.id";
    if (content) {
        if (sql.includes("where")) {
            sql += " and post.content like? or user.username like? or nickname like?";
        } else {
            sql += " where post.content like? or user.username like? or nickname like?";
        }
        params.push(`%${content}%`, `%${content}%`, `%${content}%`);
    }
    if (user_id) {
        if (sql.includes("where")) {
            sql += " and post.user_id =?";
        } else {
            sql += " where post.user_id =?";
        }
        params.push(user_id);
    }
    sql += " ORDER BY post.created DESC";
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
                message: "查询成功",
                total,
                result,
            });
        });
    });
};

// 查询
exports.details = (req, res) => {
    // isAddNum 是否是添加浏览量 
    const { id, isAddNum } = req.body;
    let sql = "select post.*,user.username,user.nickname,user.picture from post JOIN user ON post.user_id = user.id where post.id=?";
    database.query(sql, id, function (err, result) {
        if (err) return res.response(err);
        setTimeout(() => {
            return res.send({
                code: 0,
                message: "success",
                result,
            });
        }, 100);
    });
    if (isAddNum) {
        const sql1 = "UPDATE post SET `num` = `num` + 1 where id = ?";
        database.query(sql1, [id], (err, result) => {
            if (err) return res.response(err);
        });
    };

};


