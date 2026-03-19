const database = require("../../database/index");
const dayjs = require("dayjs");

// 添加部门
exports.add = (req, res) => {
    const userInfo = req.body;
    const sql = "insert into club set ?";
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

// 删除部门
exports.delete = (req, res) => {
    const { id } = req.body;
    const sql = "delete from club where id=?";
    database.query(sql, id, (err) => {
        if (err) return res.response(err);
        res.response("删除成功", 0);
    });
};

// 修改部门
exports.edit = (req, res) => {
    const { id } = req.body;
    let sql = "update club set ? where id=?";
    const updated = dayjs().format("YYYY-MM-DD HH:mm:ss");
    database.query(sql, [{ ...req.body, updated }, id], (err) => {
        if (err) return res.response(err);
        res.response("修改成功", 0);
    });
};

// 查询部门
exports.list = (req, res) => {
    const { content, page, pageSize, id, random, college_category_id } = req.body;
    let sql = "select club.*,college_category.name as college_category_name from club left join college_category on club.college_category_id=college_category.id ";
    let countSql = "select count(*) as total from club left join college_category on club.college_category_id=college_category.id";
    let params = [];
    if (id) {
        sql += " where club.id=?";
        countSql += " where club.id=?";
        params.push(id)
    };
    if (content) {
        sql += sql.includes("where") ? " and (club.name like?)" : " where (club.name like?)";
        countSql += countSql.includes("where") ? " and (club.name like?)" : " where (club.name like?)";
        params.push(`%${content}%`)
    };
    if (college_category_id) {
        sql += sql.includes("where") ? " and (club.college_category_id =?)" : " where (club.college_category_id =?)";
        countSql += countSql.includes("where") ? " and (club.college_category_id =?)" : " where (club.college_category_id =?)";
        params.push(college_category_id)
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

