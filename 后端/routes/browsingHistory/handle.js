const database = require("../../database/index");
const dayjs = require("dayjs");

// 添加浏览记录
exports.add = (req, res) => {
    const info = req.body;
    const sql1 = 'select * from browsing_history where user_id = ? and activity_id = ?';
    const sql2 = 'insert into browsing_history set ?';
    const created = dayjs().format("YYYY-MM-DD HH:mm:ss");

    database.query(sql1, [info.user_id, info.activity_id], function (err, results) {
        if (err) return res.response(err);

        // 如果已存在记录，不再插入记录
        if (results.length > 0) {
            return res.response("已存在浏览记录", 0);
        }

        // 否则插入新记录
        database.query(
            sql2,
            { ...info, created },
            function (err2) {
                if (err2) return res.response(err2);
                res.response("添加成功", 0);
            }
        );
    });
};
