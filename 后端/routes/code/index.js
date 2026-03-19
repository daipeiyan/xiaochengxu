const express = require("express");
const router = express.Router();
const svgCaptcha = require('svg-captcha');
router.post("/code", (req, res) => {
    const newCaptcha = svgCaptcha.create({
        size: 4, //验证码长度
        fontSize: 40, //验证码字号
        ignoreChars: '0o1i',
        noise: 0, //干扰线条数目
        width: 120, //宽度
        height: 32, //高度
        // color: true, //验证码字符是否有颜色
        // background: '#fff' //背景色
    });
    return res.send({
        code: 0,
        message: 'success',
        result: {
            url: newCaptcha.data,
            code: newCaptcha.text
        }
    });
});
module.exports = router;