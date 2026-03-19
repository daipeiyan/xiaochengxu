const database = require("../../database/index");
const dayjs = require("dayjs");

// 添加活动
exports.add = (req, res) => {
    const userInfo = req.body;
    const sql = "insert into activity set ?";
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

// 删除活动
exports.delete = (req, res) => {
    const { id } = req.body;
    const sql = "delete from activity where id=?";
    database.query(sql, id, (err) => {
        if (err) return res.response(err);
        res.response("删除成功", 0);
    });
};

// 修改活动
exports.edit = (req, res) => {
    const { id } = req.body;
    let sql = "update activity set ? where id=?";
    const updated = dayjs().format("YYYY-MM-DD HH:mm:ss");
    database.query(sql, [{ ...req.body, updated }, id], (err) => {
        if (err) return res.response(err);
        res.response("修改成功", 0);
    });
};

// 查询活动
exports.list = (req, res) => {
    // isAddNum 是否是添加浏览量 
    const { content, page, pageSize, club_id, id, user_id, isAddNum, hot, c_status, s_status } = req.body;
    let sql = `
        SELECT 
            activity.*, 
            club.name as club_name,
            (SELECT COUNT(*) FROM apply where apply.activity_id = activity.id) AS apply_count 
        FROM activity 
        LEFT JOIN club ON activity.club_id = club.id`;
    let countSql = `
        SELECT COUNT(*) as total 
        FROM activity 
        LEFT JOIN club ON activity.club_id = club.id`;
    let params = [];

    // 使用标志位记录是否已经有 WHERE 条件
    let hasWhere = false;

    if (id) {
        sql += " where activity.id=?";
        countSql += " where activity.id=?";
        params.push(id);
        hasWhere = true;
    };

    if (content) {
        sql += hasWhere ? " AND (activity.name LIKE ?)" : " where (activity.name LIKE ?)";
        countSql += hasWhere ? " AND (activity.name LIKE ?)" : " where (activity.name LIKE ?)";
        params.push(`%${content}%`);
        hasWhere = true;
    }

    if (club_id) {
        sql += hasWhere ? " AND activity.club_id = ?" : " where activity.club_id = ?";
        countSql += hasWhere ? " AND activity.club_id = ?" : " where activity.club_id = ?";
        params.push(club_id);
        hasWhere = true;
    }

    if (user_id) {
        sql += hasWhere ? " AND activity.user_id = ?" : " where activity.user_id = ?";
        countSql += hasWhere ? " AND activity.user_id = ?" : " where activity.user_id = ?";
        params.push(user_id);
        hasWhere = true;
    };

    if (c_status) {
        sql += hasWhere ? " AND activity.c_status = ?" : " where activity.c_status = ?";
        countSql += hasWhere ? " AND activity.c_status = ?" : " where activity.c_status = ?";
        params.push(c_status);
        hasWhere = true;
    }

    if (s_status) {
        sql += hasWhere ? " AND activity.s_status = ?" : " where activity.s_status = ?";
        countSql += hasWhere ? " AND activity.s_status = ?" : " where activity.s_status = ?";
        params.push(s_status);
        hasWhere = true;
    }

    // 添加排序逻辑
    if (hot) {
        // 如果 hot 为真，按照 num 倒序排列
        sql += " ORDER BY activity.num DESC";
    } else {
        // 默认按创建时间倒序
        sql += " ORDER BY activity.created DESC";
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
                message: "查询成功",
                total,
                result,
            });
        });
    });

    if (isAddNum) {
        const sql1 = "UPDATE activity SET `num` = `num` + 1 where id = ?";
        database.query(sql1, [id], (err, result) => {
            if (err) return res.response(err);
        });
    };
};

// 推荐活动
exports.recommend = async (req, res) => {
    const { user_id, limit = 3 } = req.body;
    if (!user_id) return res.response("缺少用户id", 1);
    try {
        // 获取用户参加过的活动（只取标题）
        const joinedSql = `
            SELECT activity.name
            FROM apply
            JOIN activity ON apply.activity_id = activity.id
            where apply.user_id = ?`;
        const joined = await queryAsync(joinedSql, [user_id]);

        // 获取用户浏览过的活动（只取标题）
        const viewedSql = `
            SELECT activity.name
            FROM browsing_history
            JOIN activity ON browsing_history.activity_id = activity.id
            where browsing_history.user_id = ?`;
        const viewed = await queryAsync(viewedSql, [user_id]);

        // 如果没有历史记录，就不推荐
        if (joined.length === 0 && viewed.length === 0) {
            return res.send({
                code: 0,
                message: "暂无推荐",
                result: []
            });
        }

        // 提取用户关键词
        const userKeywords = extractKeywords([...joined, ...viewed]);

        // 获取候选活动（未参加的）
        const candidateSql = `
        SELECT id, name, introduce, picture
        FROM activity
        where s_status = 2 AND c_status = 2
        AND id NOT IN (
            SELECT activity_id FROM apply where user_id = ?
        )`;
        const candidates = await queryAsync(candidateSql, [user_id]);

        // 计算匹配度（仅比对标题）
        const scored = candidates.map(a => {
            const score = calcScore(userKeywords, a.name);
            return { ...a, score };
        });

        // 7排序 + 截取
        const sorted = scored
            .filter(a => a.score > 0)
            .sort((a, b) => b.score - a.score)
            .slice(0, limit);

        return res.send({
            code: 0,
            message: "推荐成功",
            result: sorted
        });
    } catch (err) {
        console.error(err);
        res.response("服务器错误", 1);
    }
};

// Promise 封装
function queryAsync(sql, params) {
    return new Promise((resolve, reject) => {
        database.query(sql, params, (err, results) => {
            if (err) reject(err);
            else resolve(results);
        });
    });
}

// 提取关键词
function extractKeywords(list) {
    const words = {};
    const stopWords = ["活动", "俱乐部", "协会", "体验", "学习", "中心", "报名", "比赛", "组织"];
    list.forEach(item => {
        const text = item.name || "";
        const splitWords = text
            .replace(/[^\u4e00-\u9fa5a-zA-Z0-9]/g, " ") // 去掉标点
            .split(/\s+/)
            .filter(w => w && !stopWords.includes(w) && w.length > 1);
        splitWords.forEach(w => {
            words[w] = (words[w] || 0) + 1;
        });
    });
    return words;
}

// 计算匹配分数（标题关键词匹配）
function calcScore(userKeywords, text) {
    let score = 0;
    for (const [word, weight] of Object.entries(userKeywords)) {
        if (text.includes(word)) {
            score += weight;
        }
    }
    return score;
}


