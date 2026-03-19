const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require("cors");
const app = express();
const { expressjwt } = require("express-jwt");
const config = require("./routes/config");
require("./routes/scheduledTasks")
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(function (req, res, next) {
  res.response = function (err, code = 1) {
    res.send({
      code,
      message: err instanceof Error ? err.message : err,
    });
  };
  next();
});
app.use("/public/", express.static("./public"));
const excludedPaths = [
  /\/api\/code/,
  /\/api\/upload/,
  /\/api\/admin\/login/,
  /\/api\/admin\/presidentLogin/,
  /\/api\/admin\/generalLogin/,
  /\/api\/user\/login/,
  /\/api\/club\/admin\/login/,
  /\/api\/carousel\/list/,
  /\/api\/category\/list/,
  /\/api\/product\/list/,
  /\/api\/news\/list/,
  /\/api\/announcement\/list/,
  /\/api\/club\/list/,
  /\/api\/post\/list/,
  /\/api\/post\/details/,
  /\/api\/post\/comment\/details/,
  /\/api\/member\/list\/user/,
  /\/api\/activity\/list/,
  /\/api\/message\/add/,
];
app.use(
  expressjwt({ secret: config.jwtSecretKey, algorithms: ["HS256"] }).unless({
    path: excludedPaths,
  })
);
const code = require("./routes/code");
const upload = require('./routes/upload/index');
const admin = require('./routes/admin/index');
const user = require('./routes/user/index');
const club = require('./routes/club/index');
const carousel = require('./routes/carousel/index');
const collegeCategory = require('./routes/collegeCategory/index');
const clubAdmin = require('./routes/clubAdmin/index');
const activity = require('./routes/activity/index');
const apply = require('./routes/apply/index');
const feedback = require('./routes/feedback/index');
const news = require('./routes/news/index');
const count = require('./routes/count/index');
const post = require("./routes/post");
const postComment = require("./routes/postComment");
const announcement = require("./routes/announcement");
const chatHistory = require('./routes/chatHistory/index');
const chatList = require('./routes/chatList/index');
const activityComment = require('./routes/activityComment/index');
const browsingHistory = require('./routes/browsingHistory/index');
// 注册路由
app.use('/api', code, admin, user, carousel, collegeCategory, clubAdmin, club, activity, apply, news, feedback, count, post, postComment, announcement, upload, chatHistory, chatList, activityComment, browsingHistory);
app.use(function (err, req, res, next) {
  if (err.name === "UnauthorizedError")
    return res.response("身份认证失败", 401);
  res.response(err);
});
module.exports = app;
