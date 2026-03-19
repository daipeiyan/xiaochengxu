const database = require("../../database/index");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const config = require("../config");
const dayjs = require("dayjs");
// 系统管理员登录
exports.login = (req, res) => {
    const userinfo = req.body;
    if (!userinfo.username) {
        return res.response("用户名不能为空");
    };
    if (!userinfo.password) {
        return res.response("密码不能为空");
    };
    const sql = `select * from admin where username=?`;
    database.query(sql, userinfo.username, function (err, results) {
        if (err) return res.response(err);
        if (results.length !== 1) return res.response("管理员不存在");
        //使用 bcrypt 对比密码
        const isMatch = bcrypt.compareSync(userinfo.password, results[0].password);
        if (!isMatch) {
            return res.send({ code: 1, message: "密码错误" });
        }
        const { id, username } = results[0];
        let user = {
            id,
            username,
        };
        const token = jwt.sign(user, config.jwtSecretKey, {
            expiresIn: config.expiresIn,
        });
        res.send({
            code: 0,
            message: "登录成功！",
            result: {
                token: "Bearer " + token,
                userInfo: results[0],
            },
        });
    });
};
// 修改
exports.edit = (req, res) => {
    const { id, password } = req.body;
    let sql = "update admin set ? where id=?";
    const updated = dayjs().format("YYYY-MM-DD HH:mm:ss");
    if (password) {
        const salt = bcrypt.genSaltSync(10);
        const hashedPassword = bcrypt.hashSync(password, salt);
        req.body.password = hashedPassword;
    }
    database.query(sql, [{ ...req.body, updated }, id], (err) => {
        if (err) return res.response(err);
        res.response("修改成功", 0);
    });
};


// 主席管理员登录
exports.presidentLogin = (req, res) => {
    const { username, password } = req.body;

    if (!username) return res.response("用户名不能为空");
    if (!password) return res.response("密码不能为空");

    // 先查出主席管理员对应的用户
    const sqlQuery = `
      SELECT 
        user.*, 
        club.id AS club_id, 
        club.name AS club_name
      FROM user
      INNER JOIN club ON user.id = club.c_user_id
      WHERE user.username = ?;
    `;

    database.query(sqlQuery, [username], (error, results) => {
        if (error) return res.response(error);

        // 没查到说明不是主席管理员
        if (results.length === 0) {
            return res.response("管理员不存在");
        }
        const user = results[0];

        // 校验密码
        const isMatch = bcrypt.compareSync(password, user.password);
        if (!isMatch) {
            return res.send({ code: 1, message: "密码错误" });
        }
        //登录成功，生成 token
        const token = jwt.sign(
            { id: user.id, username: user.username, club_id: user.club_id },
            config.jwtSecretKey,
            { expiresIn: config.expiresIn }
        );

        res.send({
            code: 0,
            message: "登录成功！",
            result: {
                token: "Bearer " + token,
                userInfo: {
                    id: user.id,
                    username: user.username,
                    name: user.name,
                    club_id: user.club_id,
                    club_name: user.club_name,
                    picture: user.picture
                },
            },
        });
    });
};

// 普通管理员登录
exports.generalLogin = (req, res) => {
    const { username, password } = req.body;

    if (!username) return res.response("用户名不能为空");
    if (!password) return res.response("密码不能为空");

    // 先查出是否是普通管理员用户（g_user_id 里含有该用户）
    const sqlQuery = `
      SELECT 
        user.*, 
        club.id AS club_id, 
        club.name AS club_name,
        club.g_user_id
      FROM user
      INNER JOIN club ON FIND_IN_SET(user.id, club.g_user_id)
      WHERE user.username = ?;
    `;

    database.query(sqlQuery, [username], (error, results) => {
        if (error) return res.response(error);

        // 没查到说明该用户不是任何部门的普通管理员
        if (results.length === 0) {
            return res.response("管理员不存在");
        }

        const user = results[0];

        // 校验密码
        const isMatch = bcrypt.compareSync(password, user.password);
        if (!isMatch) {
            return res.send({ code: 1, message: "密码错误" });
        }

        // 登录成功，生成 token
        const token = jwt.sign(
            { id: user.id, username: user.username, club_id: user.club_id },
            config.jwtSecretKey,
            { expiresIn: config.expiresIn }
        );

        res.send({
            code: 0,
            message: "登录成功！",
            result: {
                token: "Bearer " + token,
                userInfo: {
                    id: user.id,
                    username: user.username,
                    name: user.name,
                    club_id: user.club_id,
                    club_name: user.club_name,
                    picture: user.picture
                },
            },
        });
    });
};

