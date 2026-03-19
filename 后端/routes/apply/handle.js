const database = require("../../database/index");
const dayjs = require("dayjs");

// 添加报名
exports.add = (req, res) => {
    const userInfo = req.body;
    const sql = "insert into apply set ?";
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

// 删除报名
exports.delete = (req, res) => {
    const { id } = req.body;
    const sql = "delete from apply where id=?";
    database.query(sql, id, (err) => {
        if (err) return res.response(err);
        res.response("删除成功", 0);
    });
};

// 修改报名
exports.edit = (req, res) => {
    const { id } = req.body;
    let sql = "update apply set ? where id=?";
    const updated = dayjs().format("YYYY-MM-DD HH:mm:ss");
    database.query(sql, [{ ...req.body, updated }, id], (err) => {
        if (err) return res.response(err);
        res.response("修改成功", 0);
    });
};

// 查询报名
exports.list = (req, res) => {
    const { page, pageSize,
        content, club_id, user_id, join, activity_id, } = req.body;
    let sql = "select apply.*,activity.name as activity_name,activity.picture,activity.time,activity.address,activity.point,user.name as user_name,user.mobile as user_mobile from apply left join activity on apply.activity_id=activity.id left join user on apply.user_id=user.id";
    let countSql = "select count(*) as total from apply left join activity on apply.activity_id=activity.id left join user on apply.user_id=user.id";
    let params = [];
    if (content) {
        sql += sql.includes("where") ? " and (activity.name like?)" : " where (activity.name like?)";
        countSql += countSql.includes("where") ? " and (activity.name like?)" : " where (activity.name like?)";
        params.push(`%${content}%`)
    };
    if (club_id) {
        sql += sql.includes("where") ? " and (apply.club_id =?)" : " where (apply.club_id =?)";
        countSql += countSql.includes("where") ? " and (apply.club_id =?)" : " where (apply.club_id =?)";
        params.push(club_id);
    };
    if (user_id) {
        sql += sql.includes("where") ? " and (apply.user_id =?)" : " where (apply.user_id =?)";
        countSql += countSql.includes("where") ? " and (apply.user_id =?)" : " where (apply.user_id =?)";
        params.push(user_id);
    };
    if (join) {
        sql += sql.includes("where") ? " and (apply.join =?)" : " where (apply.join =?)";
        countSql += countSql.includes("where") ? " and (apply.join =?)" : " where (apply.join =?)";
        params.push(join);
    };
    if (activity_id) {
        sql += sql.includes("where") ? " and (apply.activity_id =?)" : " where (apply.activity_id =?)";
        countSql += countSql.includes("where") ? " and (apply.activity_id =?)" : " where (apply.activity_id =?)";
        params.push(activity_id);
    };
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
exports.listUser = (req, res) => {
    const { user_id, activity_id, status } = req.body;

    let sql = "select * from apply where user_id=? and activity_id=?";
    let params = [user_id, activity_id];

    // 处理 status 数组
    if (status && Array.isArray(status) && status.length > 0) {
        // 生成占位符 ?,?,?
        const placeholders = status.map(() => '?').join(',');
        sql += ` and status IN (${placeholders})`;
        // 将数组元素展开添加到参数中
        params.push(...status);
    };

    database.query(sql, params, function (err, result) {
        if (err) return res.response(err);
        return res.send({
            code: 0,
            message: "查询成功",
            result,
        });
    });
}
