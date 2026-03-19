const database = require("../../database/index");
const dayjs = require("dayjs");

// 添加新闻
exports.add = (req, res) => {
    const sql = "insert into news set ?";
    const created = dayjs().format("YYYY-MM-DD HH:mm:ss");
    database.query(
        sql,
        {
            ...req.body,
            created
        },
        function (err, results) {
            if (err) return res.response(err);
            res.response("添加成功", 0);
        }
    );
};

// 删除新闻
exports.delete = (req, res) => {
    const { id } = req.body;
    const sql = "delete from news where id=?";
    database.query(sql, id, (err) => {
        if (err) return res.response(err);
        res.response("删除成功", 0);
    });
};

// 修改新闻
exports.edit = (req, res) => {
    const { id } = req.body;
    let sql = "update news set ? where id=?";
    const updated = dayjs().format("YYYY-MM-DD HH:mm:ss");
    database.query(sql, [{ ...req.body, updated }, id], (err) => {
        if (err) return res.response(err);
        res.response("修改成功", 0);
    });
};

// 查询新闻
exports.list = (req, res) => {
    const { content, page, pageSize, id, random, club_id } = req.body;
    let sql = "select news.*,club.name as club_name from news left join club on news.club_id=club.id";
    let countSql = "select count(*) as total  from news left join club on news.club_id=club.id";
    let params = [];
    if (id) {
        sql += " where news.id=?";
        countSql += " where news.id=?";
        params.push(id)
    };
    if (club_id) {
        sql += " where news.club_id=?";
        countSql += " where news.club_id=?";
        params.push(club_id)
    };
    if (content) {
        sql += sql.includes("where") ? " and (news.name like? or club.name like?)" : " where (news.name like? or club.name like?)";
        countSql += countSql.includes("where") ? " and (news.name like? or club.name like?)" : " where (news.name like? or club.name like?)";
        params.push(`%${content}%`, `%${content}%`)
    };
    if (random) {
        sql += " ORDER BY created DESC, RAND() LIMIT ?";
        params.push(random);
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

