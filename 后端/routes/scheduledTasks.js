const axios = require("axios");
const config = require("./config");
const database = require("../database/index");
const cron = require("node-cron");

let accessToken = null;
let accessTokenExpireTime = null;

// 获取 access_token
const getAccessToken = async () => {
    if (accessToken && Date.now() < accessTokenExpireTime) {
        return accessToken;
    }
    const url = `https://api.weixin.qq.com/cgi-bin/token?grant_type=client_credential&appid=${config.appid}&secret=${config.appsecret}`;
    try {
        const { data } = await axios.get(url);
        accessToken = data.access_token;
        accessTokenExpireTime = Date.now() + (data.expires_in - 200) * 1000;
        return accessToken;
    } catch (err) {
        console.log("获取 access_token 出错：", err);
    }
};

// 发送活动消息
const sendSubscriptionMessage = async (info) => {
    try {
        const { openid, activity_name, activity_time, activity_address, activity_id } = info;
        const accessToken = await getAccessToken();
        const url = `https://api.weixin.qq.com/cgi-bin/message/subscribe/send?access_token=${accessToken}`;
        const params = {
            touser: openid,
            template_id: 'TeLkByDcBZqgbxOTaKXXLmjLSYDuTNl_cUASZ6TEjDw', // 模板ID
            page: `/views/activityDetails/index?id=${activity_id}`, // 点击跳转页面
            miniprogram_state: 'developer',//跳转小程序类型：developer为开发版；trial为体验版；formal为正式版；默认为正式版
            data: {
                thing1: { value: `${activity_name} 即将开始，请按时参加` },
                thing2: { value: activity_name },
                time17: { value: activity_time },
                thing6: { value: activity_address },
            },

        };
        const res = await axios.post(url, params);
        console.log(res.data);
    } catch (err) {
        console.log("发送提醒失败：", err.response?.data || err.message);
    }
};



const checkAndSendActivities = async () => {
    // 定时任务：每小时执行一次
    // 查询未来 1 小时内开始的活动及其报名用户
    const sql = `
   SELECT 
       user.openid,
       activity.name AS activity_name,
       activity.time AS activity_time,
       activity.address AS activity_address,
       activity.id AS activity_id
   FROM activity
   INNER JOIN apply ON apply.activity_id = activity.id
   INNER JOIN user ON user.id = apply.user_id
   WHERE activity.time BETWEEN NOW() AND DATE_ADD(NOW(), INTERVAL 1 HOUR)
   AND apply.status = '2'
`;

    database.query(sql, [], async (err, result) => {
        if (err) {
            console.log(err);
            return;
        }

        if (!result || result.length === 0) {
            console.log("暂无需要提醒的活动");
            return;
        }

        console.log(`📢 共 ${result.length} 位用户需要发送提醒。`);

        // 逐条发送，防止微信接口频率限制
        for (const info of result) {
            if (!info.openid) {
                continue; // 跳过该用户
            }
            await sendSubscriptionMessage(info);
            await new Promise(r => setTimeout(r, 500)); // 每次延迟 0.5 秒
        }
    });
}
// 启动时立即执行一次
checkAndSendActivities();

// 每小时整点执行一次
cron.schedule("0 * * * *", checkAndSendActivities);

