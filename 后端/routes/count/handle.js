const database = require("../../database/index");

exports.listNum = (req, res) => {
    let userSql = "select count(*) as userTotal from user";
    let clubSql = "select count(*) as clubTotal from club";
    let activitySql = "select count(*) as activityTotal from activity";

    let result = {}; // 创建一个空对象来存储查询结果

    // 查询用户总数
    database.query(userSql, function (err, userResult) {
        if (err) return res.response(err);
        result.userTotal = userResult[0].userTotal;

        // 查询部门总数
        database.query(clubSql, function (err, daResult) {
            if (err) return res.response(err);
            result.clubTotal = daResult[0].clubTotal;

            // 查询活动总数
            database.query(activitySql, function (err, repairResult) {
                if (err) return res.response(err);
                result.activityTotal = repairResult[0].activityTotal;

                // 返回查询结果
                return res.send({
                    code: 0,
                    message: "查询成功",
                    result: result
                });
            });
        });
    });
};



// 通过部门分组查询对应的活动数量
exports.listActivity = (req, res) => {
    const sql = "SELECT club.name AS name, COUNT(activity.id) AS value FROM activity JOIN club ON activity.club_id = club.id GROUP BY activity.club_id";
    database.query(sql, function (err, result) {
        if (err) return res.response(err);
        return res.send({
            code: 0,
            message: "success",
            result,
        });
    });
};
exports.topActivityParticipation = (req, res) => {
    const sql = `
        SELECT 
            activity.id,
            activity.name AS activity_name,
            COUNT(apply.id) AS participation_count,
            activity.number AS limit_number
        FROM activity
        LEFT JOIN apply ON activity.id = apply.activity_id AND apply.status = '2'
        WHERE activity.s_status = 2 AND activity.c_status = 2
        GROUP BY activity.id, activity.name, activity.number
        ORDER BY participation_count DESC
        LIMIT 10
    `;

    database.query(sql, function (err, result) {
        if (err) return res.response(err);
        return res.send({
            code: 0,
            message: "success",
            result,
        });
    });
};
exports.activityReviewStatus = (req, res) => {
    const sql = `
        SELECT 
            CASE 
                WHEN s_status = 2 AND c_status = 2 THEN '通过'
                WHEN s_status = 3 OR c_status = 3 THEN '拒绝'
                ELSE '审核中'
            END AS name,
            COUNT(id) AS value
        FROM activity
        GROUP BY 
            CASE 
                WHEN s_status = 2 AND c_status = 2 THEN '通过'
                WHEN s_status = 3 OR c_status = 3 THEN '拒绝'
                ELSE '审核中'
            END
    `;

    database.query(sql, function (err, result) {
        if (err) return res.response(err);
        return res.send({
            code: 0,
            message: "success",
            result,
        });
    });
};