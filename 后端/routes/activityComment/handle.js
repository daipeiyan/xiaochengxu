const database = require("../../database/index");
const dayjs = require("dayjs");

// 新增
exports.add = (req, res) => {
    const created = dayjs().format("YYYY-MM-DD HH:mm:ss");
    const sql = "insert into activity_comment set ?";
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
    const sql = "delete from activity_comment where id=?";
    const sq2 = "delete from activity_comment where p_id=?";
    database.query(sql, id, (err, result) => {
        if (err) return res.response(err);
        res.response("删除成功！", 0);
    });
    database.query(sq2, id, (err, result) => {
        if (err) return res.response(err);
    });
};

// 编辑
exports.edit = (req, res) => {
    const { id } = req.body;
    const sql = "update activity_comment set ? where id=?";
    const updated_time = dayjs().format("YYYY-MM-DD HH:mm:ss");
    database.query(sql, [{ ...req.body, updated_time }, id], (err, result) => {
        if (err) return res.response(err);
        res.response("编辑成功", 0);
    });
};



// 通过帖子查询所有评论和回复
exports.details = async (req, res) => {
    try {
        let { post_id, content, page, pageSize } = req.body;
        let sql = "select activity_comment.*,user.username,user.nickname,user.picture,activity.name as title from activity_comment JOIN user ON activity_comment.user_id = user.id JOIN activity ON activity_comment.post_id = activity.id ";
        let countSql = "select count(*) as total from activity_comment JOIN user ON activity_comment.user_id = user.id JOIN activity ON activity_comment.post_id = activity.id ";
        let params = [];
        if (post_id) {
            params.push(post_id);
            sql += ' where activity_comment.post_id=?'
        } else {
            sql += ' where activity_comment.post_id IS NOT NULL'
        };
        if (content != undefined) {
            if (sql.includes("where")) {
                sql += " and activity.name like ?";
                countSql += " and activity.name like ?";
            } else {
                sql += " where activity.name like ?";
                countSql += " where activity.name like ?";
            }
            params.push(`%${content}%`);
        };
        sql += " ORDER BY activity_comment.created DESC"
        const result = await new Promise((resolve, reject) => {
            database.query(sql, params, function (err, result) {
                if (err) return reject(err);
                resolve(result);
            });
        });
        for (let i = 0; i < result.length; i++) {
            let id = result[i].id;
            let sql2 = "select activity_comment.*,user.username,user.nickname,user.picture from activity_comment JOIN user ON activity_comment.user_id = user.id  where p_id=? ORDER BY activity_comment.created DESC";
            const [result2] = await Promise.all([
                queryDatabase(sql2, [id])
            ]);
            for (let i = 0; i < result2.length; i++) {
                let t_user_id = result2[i].t_user_id;
                let sql3 = "select * from user where id=?";
                const [result3] = await Promise.all([
                    queryDatabase(sql3, [t_user_id])
                ]);
                result2[i].target = result3[0];
            };
            result[i].sub_comments = result2;
        };
        database.query(countSql, params, function (countErr, countResult) {
            if (countErr) return res.response(countErr);
            const total = countResult[0] ? countResult[0].total : 0;
            if (page && pageSize) {
                const offset = (page - 1) * pageSize;
                sql += " LIMIT ? OFFSET ?";
                params.push(Number(pageSize), offset);
            }
            return res.send({
                code: 0,
                message: "查询成功",
                total,
                result,
            });
        });

    } catch (err) {
        return res.response(err);
    }

};
function queryDatabase(sql, params) {
    return new Promise((resolve, reject) => {
        database.query(sql, params, function (err, result) {
            if (err) return reject(err);
            resolve(result);
        });
    });
};


