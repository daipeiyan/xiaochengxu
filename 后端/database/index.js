const mysql = require("mysql");
const db = mysql.createPool({
  host: "127.0.0.1",
  user: "root", //数据库用户名
  password: "123456", //数据库密码
  database: "school_activity",//数据库名称
  dateStrings: true,
});
module.exports = db;
